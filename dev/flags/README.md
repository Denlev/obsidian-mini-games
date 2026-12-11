# Flag data for «Флаги мира»

Source: npm package `flag-icons` 7.8.0 (MIT), 4x3 set, 195 flags (UN members + VA + PS).

1. `npm pack flag-icons@7.8.0 --ignore-scripts` into an empty folder, unpack.
2. `python3 -I pick.py <package dir>` → `continents.json`.
3. `python3 -I shrink.py <package dir> 1` → `flags.small.json` and `flags.small.b64.txt`
   (path coordinates rounded to half a pixel at 640 px width, then gzip + base64).
4. `flagdiff.html` compares original and shrunk renders pixel by pixel (needs `flags-orig.json` / `flags-small.json` next to it).
5. `sim.txt` — for each flag the 6 most similar flags (compared on 16×12 renders); goes to `FLAG_LOOKALIKES`.
6. The block at the end of main.js (`FLAG_CONTINENTS`, `FLAG_LOOKALIKES`, `FLAG_PACK`) is built from these files.
