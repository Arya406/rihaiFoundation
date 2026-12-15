# Daily poster + reel kit

Branch `daily-agent` only. It is never merged into the website (Vercel builds are off here).

    pip install --break-system-packages qrcode playwright opencv-python-headless numpy
    python3 poster.py day.json poster.png     # 1080x1350
    python3 reel.py   day.json reel.mp4       # 1080x1920, about 19 s, under 3 MB

Needs Chrome/Chromium and ffmpeg. Copy `sample.json` to start a day's file.

- `poster.headline`: under 20 words. `*word*` is coloured, `|` breaks the line. `poster.note`: one optional line.
- `reel.lines`: 4 or 5 short lines, at most 3 rows each.
- `palette`: cream, sage, sky, rose, sand. `character`: 1, 2 or 3. `music`: a file name in `assets` without `.mp3`.
- `settings.json` holds the chosen character and music. `history.json` holds past topics and lines, to avoid repeats within 30 days.
- The scripts stop with an error if a text is too long or uses a banned word.

The reel carries a visible "AI से बना किरदार" label. Keep it, and also tick each site's AI-content option.

Characters: 1 woman in ivory kurta, 2 man in navy blazer, 3 woman in beige blazer. Each wears an ID card with the real phoenix logo; never redraw or blur it.

The four music tracks were composed for this kit in code. The characters are AI-generated, fictional people.
Never store visitor or follower numbers, names of people seeking help, or any address here: this repository is public.
