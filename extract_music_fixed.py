from pathlib import Path
from urllib.parse import urlparse, parse_qs
import re
import json
import yt_dlp
import pandas as pd

PLAYLIST_IDS = [
    "PLGXtZOxSW_8BdTDgodImMR7sf8vysdyHH",
    "RD2e35UfI_Q8w", "RDriVOHkYvzjI", "RD-fTqG6hEGm4",
    "RDEMbG6M0o7YPCai_G2bnilIZA", "RDfuTPxl-h_FQ",
    "RDRIofkrOFFSw", "RDcNgL40UfhbA", "RDfWvQOxew84s",
    "RDDeumyOzKqgI", "RDr7qovpFAGrQ", "RDHhjHYkPQ8F0",
    "RDAtnB0DbuFFU", "RDyANcfPr-EOM", "RDJdgNBHCaQdY",
    "RD8of5w7RgcTc", "RDWp0c7OtuS44", "RDgk6Jri1kGTs",
    "RDDnjFHvFF5VI", "RD-UocJuq2on4", "RDV9ubInQ7-iI",
    "RDllcnxNowkwM", "RDJFUoE0ArWd4", "RDb9D97ybeuAk",
    "RDxFQRO9Kv8Rs", "RD9_dOiqnDGP8", "RD-ollGwMwYdM",
    "RDAB-I3vsUk6g", "RDxXfAVXNo7fo", "RDhI89-TzlUhI",
    "RDayAxUae48uI",
]

# Leave as None initially. If needed, yt-dlp supports cookiesfrombrowser,
# e.g. ("chrome",) or ("edge",). Use only your own browser profile.
COOKIES_FROM_BROWSER = None

def clean(value):
    return re.sub(r"\s+", " ", str(value or "")).strip()

def get_options():
    options = {
        "extract_flat": "in_playlist",
        "skip_download": True,
        "ignoreerrors": True,
        "quiet": True,
        "no_warnings": True,
        "noplaylist": False,
    }
    if COOKIES_FROM_BROWSER:
        options["cookiesfrombrowser"] = COOKIES_FROM_BROWSER
    return options

def urls_for(pid):
    # Try the playlist URL first. For RD mixes, also try opening the
    # underlying seed video with its radio list attached.
    urls = [f"https://www.youtube.com/playlist?list={pid}"]
    if pid.startswith("RD"):
        seed_video_id = pid[2:]
        urls.append(
            f"https://www.youtube.com/watch?v={seed_video_id}&list={pid}"
        )
    return urls

tracks = {}
report = []

with yt_dlp.YoutubeDL(get_options()) as ydl:
    for idx, pid in enumerate(PLAYLIST_IDS, 1):
        print(f"[{idx}/{len(PLAYLIST_IDS)}] {pid}")
        extracted = False
        last_error = "No metadata returned"

        for url in urls_for(pid):
            try:
                info = ydl.extract_info(url, download=False)
                if not info:
                    last_error = "No metadata returned"
                    continue

                entries = info.get("entries")
                if entries is None:
                    # A single seed video may be returned rather than a playlist.
                    entries = [info]

                valid = 0
                for position, entry in enumerate(entries, 1):
                    if not entry:
                        continue

                    video_id = entry.get("id")
                    if not video_id:
                        continue

                    video_url = entry.get("webpage_url") or (
                        entry.get("url")
                        if str(entry.get("url", "")).startswith("http")
                        else f"https://www.youtube.com/watch?v={video_id}"
                    )

                    if video_id not in tracks:
                        tracks[video_id] = {
                            "youtube_video_id": video_id,
                            "title": clean(entry.get("title")),
                            "artist_or_channel": clean(
                                entry.get("artist")
                                or entry.get("creator")
                                or entry.get("channel")
                                or entry.get("uploader")
                            ),
                            "album": clean(entry.get("album")),
                            "duration_seconds": entry.get("duration"),
                            "thumbnail_url": clean(entry.get("thumbnail")),
                            "youtube_url": video_url,
                            "source_playlist_ids": pid,
                            "source_playlist_type": (
                                "regular" if pid.startswith("PL") else "radio_mix"
                            ),
                            "metadata_status": "raw_unverified",
                        }
                    else:
                        sources = set(
                            tracks[video_id]["source_playlist_ids"].split("|")
                        )
                        sources.add(pid)
                        tracks[video_id]["source_playlist_ids"] = "|".join(
                            sorted(sources)
                        )

                    valid += 1

                if valid:
                    report.append(
                        f"OK | {pid} | tracks_seen={valid} | method={url}"
                    )
                    extracted = True
                    break
                last_error = "No valid video entries returned"

            except Exception as exc:
                last_error = f"{type(exc).__name__}: {exc}"

        if not extracted:
            report.append(f"FAILED | {pid} | {last_error}")
            print("  Could not extract this source.")

df = pd.DataFrame(list(tracks.values()))
if not df.empty:
    df = df.sort_values("title", na_position="last")
    df.to_csv("music_dataset_raw.csv", index=False, encoding="utf-8-sig")
    df.to_json(
        "music_dataset_raw.json",
        orient="records",
        indent=2,
        force_ascii=False,
    )
else:
    Path("music_dataset_raw.csv").write_text("", encoding="utf-8-sig")
    Path("music_dataset_raw.json").write_text("[]", encoding="utf-8")

successes = sum(line.startswith("OK |") for line in report)
failures = sum(line.startswith("FAILED |") for line in report)

summary = [
    *report,
    "",
    f"Playlist sources attempted: {len(PLAYLIST_IDS)}",
    f"Sources with extracted tracks: {successes}",
    f"Sources not extracted: {failures}",
    f"Unique video IDs collected: {len(df)}",
]
Path("extraction_report.txt").write_text("\n".join(summary), encoding="utf-8")

print("\nExtraction finished.")
print("Unique video IDs:", len(df))
print("Successful sources:", successes)
print("Failed sources:", failures)
print("Created: music_dataset_raw.csv, music_dataset_raw.json, extraction_report.txt")