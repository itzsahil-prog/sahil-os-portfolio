"""
Extract metadata from the supplied YouTube playlists.
Does NOT download audio or video.

Install:
    py -m pip install -U yt-dlp pandas

Run:
    py extract_music_playlists.py

Outputs:
    music_dataset_raw.csv
    music_dataset_raw.json
    extraction_report.txt
"""

import json
import re
from urllib.parse import urlparse, parse_qs

import pandas as pd
import yt_dlp

PLAYLIST_URLS = [
    "https://youtube.com/playlist?list=PLGXtZOxSW_8BdTDgodImMR7sf8vysdyHH",
    "https://youtube.com/playlist?list=RD2e35UfI_Q8w",
    "https://youtube.com/playlist?list=RDriVOHkYvzjI",
    "https://youtube.com/playlist?list=RD-fTqG6hEGm4",
    "https://youtube.com/playlist?list=RDEMbG6M0o7YPCai_G2bnilIZA",
    "https://youtube.com/playlist?list=RDfuTPxl-h_FQ",
    "https://youtube.com/playlist?list=RDRIofkrOFFSw",
    "https://youtube.com/playlist?list=RDcNgL40UfhbA",
    "https://youtube.com/playlist?list=RDfWvQOxew84s",
    "https://youtube.com/playlist?list=RDDeumyOzKqgI",
    "https://youtube.com/playlist?list=RDr7qovpFAGrQ",
    "https://youtube.com/playlist?list=RDHhjHYkPQ8F0",
    "https://youtube.com/playlist?list=RDAtnB0DbuFFU",
    "https://youtube.com/playlist?list=RDyANcfPr-EOM",
    "https://youtube.com/playlist?list=RDJdgNBHCaQdY",
    "https://youtube.com/playlist?list=RD8of5w7RgcTc",
    "https://youtube.com/playlist?list=RDWp0c7OtuS44",
    "https://youtube.com/playlist?list=RDgk6Jri1kGTs",
    "https://youtube.com/playlist?list=RDDnjFHvFF5VI",
    "https://youtube.com/playlist?list=RD-UocJuq2on4",
    "https://youtube.com/playlist?list=RDV9ubInQ7-iI",
    "https://youtube.com/playlist?list=RDllcnxNowkwM",
    "https://youtube.com/playlist?list=RDJFUoE0ArWd4",
    "https://youtube.com/playlist?list=RDb9D97ybeuAk",
    "https://youtube.com/playlist?list=RDxFQRO9Kv8Rs",
    # Duplicate source from the supplied list intentionally omitted:
    # https://youtube.com/playlist?list=RD-UocJuq2on4
    "https://youtube.com/playlist?list=RD9_dOiqnDGP8",
    "https://youtube.com/playlist?list=RD-ollGwMwYdM",
    "https://youtube.com/playlist?list=RDAB-I3vsUk6g",
    "https://youtube.com/playlist?list=RDxXfAVXNo7fo",
    "https://youtube.com/playlist?list=RDhI89-TzlUhI",
    "https://youtube.com/playlist?list=RDayAxUae48uI",
]

def playlist_id(url):
    return parse_qs(urlparse(url).query).get("list", [""])[0]

def clean_text(value):
    if value is None:
        return ""
    return re.sub(r"\s+", " ", str(value)).strip()

ydl_opts = {
    "extract_flat": "in_playlist",
    "skip_download": True,
    "ignoreerrors": True,
    "quiet": True,
    "no_warnings": True,
    "noplaylist": False,
}

tracks = {}
report = []

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    for number, url in enumerate(PLAYLIST_URLS, start=1):
        pid = playlist_id(url)
        print(f"[{number}/{len(PLAYLIST_URLS)}] Reading {pid} ...")

        try:
            info = ydl.extract_info(url, download=False)
            if not info:
                report.append(f"FAILED | {pid} | No playlist metadata returned")
                continue

            entries = info.get("entries") or []
            found = 0

            for position, entry in enumerate(entries, start=1):
                if not entry:
                    continue

                video_id = entry.get("id")
                if not video_id:
                    continue

                video_url = entry.get("url") or (
                    f"https://www.youtube.com/watch?v={video_id}"
                )

                row = {
                    "youtube_video_id": video_id,
                    "title": clean_text(entry.get("title")),
                    "artist_or_channel": clean_text(
                        entry.get("artist")
                        or entry.get("creator")
                        or entry.get("channel")
                        or entry.get("uploader")
                    ),
                    "album": clean_text(entry.get("album")),
                    "duration_seconds": entry.get("duration"),
                    "thumbnail_url": clean_text(entry.get("thumbnail")),
                    "youtube_url": video_url,
                    "source_playlist_id": pid,
                    "source_playlist_type": (
                        "regular" if pid.startswith("PL") else "radio_mix"
                    ),
                    "position_in_source": position,
                    "metadata_status": "raw_unverified",
                }

                if video_id in tracks:
                    existing = tracks[video_id]
                    sources = set(existing["source_playlist_ids"].split("|"))
                    sources.add(pid)
                    existing["source_playlist_ids"] = "|".join(sorted(sources))
                    existing["duplicate_source_count"] = len(sources)
                else:
                    row["source_playlist_ids"] = pid
                    row["duplicate_source_count"] = 1
                    tracks[video_id] = row

                found += 1

            report.append(f"OK | {pid} | entries_seen={len(entries)} | valid={found}")

        except Exception as exc:
            report.append(f"FAILED | {pid} | {type(exc).__name__}: {exc}")
            print("  Error:", exc)

df = pd.DataFrame(list(tracks.values()))

if not df.empty:
    df = df.sort_values(["title", "youtube_video_id"], na_position="last")
    df.to_csv("music_dataset_raw.csv", index=False, encoding="utf-8-sig")
    df.to_json(
        "music_dataset_raw.json",
        orient="records",
        indent=2,
        force_ascii=False,
    )
else:
    # Still create empty files with a predictable schema.
    columns = [
        "youtube_video_id", "title", "artist_or_channel", "album",
        "duration_seconds", "thumbnail_url", "youtube_url",
        "source_playlist_id", "source_playlist_type",
        "position_in_source", "metadata_status",
        "source_playlist_ids", "duplicate_source_count",
    ]
    pd.DataFrame(columns=columns).to_csv(
        "music_dataset_raw.csv", index=False, encoding="utf-8-sig"
    )
    Path("music_dataset_raw.json").write_text("[]", encoding="utf-8")

Path("extraction_report.txt").write_text(
    "\n".join(report)
    + f"\n\nUnique video IDs collected: {len(df)}\n"
    + f"Unique playlists attempted: {len(PLAYLIST_URLS)}\n",
    encoding="utf-8",
)

print("\nFinished.")
print("Unique video IDs:", len(df))
print("Files: music_dataset_raw.csv, music_dataset_raw.json, extraction_report.txt")
print("Upload all three files here so I can validate and enrich the catalogue.")
