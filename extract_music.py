
import yt_dlp
import pandas as pd
import re

PLAYLISTS = [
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
    "https://youtube.com/playlist?list=RD9_dOiqnDGP8",
    "https://youtube.com/playlist?list=RD-ollGwMwYdM",
    "https://youtube.com/playlist?list=RDAB-I3vsUk6g",
    "https://youtube.com/playlist?list=RDxXfAVXNo7fo",
    "https://youtube.com/playlist?list=RDhI89-TzlUhI",
    "https://youtube.com/playlist?list=RDayAxUae48uI"
]

options = {
    "extract_flat": "in_playlist",
    "quiet": True,
    "ignoreerrors": True,
    "skip_download": True,
    "no_warnings": True
}

tracks = {}

with yt_dlp.YoutubeDL(options) as ydl:
    for playlist_url in dict.fromkeys(PLAYLISTS):
        print("Processing:", playlist_url)

        try:
            info = ydl.extract_info(
                playlist_url,
                download=False
            )

            if not info:
                continue

            playlist_id = info.get("id", "")

            for entry in info.get("entries") or []:
                if not entry:
                    continue

                video_id = entry.get("id")

                if not video_id:
                    continue

                tracks[video_id] = {
                    "track_id": video_id,
                    "title": entry.get("title", ""),
                    "artist": (
                        entry.get("artist")
                        or entry.get("uploader")
                        or entry.get("channel")
                        or ""
                    ),
                    "duration_seconds": entry.get("duration"),
                    "youtube_video_id": video_id,
                    "youtube_url": (
                        "https://www.youtube.com/watch?v="
                        + video_id
                    ),
                    "source_playlist": playlist_id,
                    "thumbnail_url": entry.get("thumbnail", ""),
                    "genre": "",
                    "language": "",
                    "mood": "",
                    "category": ""
                }

        except Exception as error:
            print("Playlist error:", error)

df = pd.DataFrame(tracks.values())

df.to_csv(
    "music_dataset.csv",
    index=False,
    encoding="utf-8-sig"
)

df.to_json(
    "music_dataset.json",
    orient="records",
    indent=2,
    force_ascii=False
)

print("Total unique tracks:", len(df))
print("Dataset exported successfully.")
