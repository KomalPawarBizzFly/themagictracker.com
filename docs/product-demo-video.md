# Adding the product demo video

The homepage has a video player in **How it works**, below the four steps. It stays
completely hidden until all of the items below are supplied.

## 1. Record

Record the real product with a demo account. Use made-up names and assets and show a
"Demo data" label. Confirm each step works this way before recording.

| Time   | Shot                                                              |
| ------ | ----------------------------------------------------------------- |
| 0-12s  | Import a spreadsheet of assets                                    |
| 12-22s | Generate and print a QR label                                     |
| 22-36s | Scan it with a phone camera in the browser; the asset record opens |
| 36-48s | Assign the asset to a person                                      |
| 48-55s | The register shows the new status                                 |

- 1920x1080, 30fps, 45-60 seconds. No voiceover is needed. If you add sound that
  carries information, the captions must include it.
- Zoom in on each action and add large step titles, so it is readable on a phone.
- Avoid flashing.

## 2. Add four files to `public/videos/`

Names must match exactly.

| File                       | Content                                                  |
| -------------------------- | -------------------------------------------------------- |
| `product-demo.webm`        | VP9, ideally under 8 MB                                  |
| `product-demo.mp4`         | H.264, "fast start" on, ideally under 8 MB               |
| `product-demo-poster.webp` | A real frame showing the asset record, under 150 KB      |
| `product-demo.en.vtt`      | WebVTT captions                                          |

With ffmpeg, from a recording called `recording.mov` (`-an` removes sound; drop it to keep sound):

```sh
ffmpeg -i recording.mov -vf scale=1920:1080,fps=30 -c:v libvpx-vp9 -b:v 0 -crf 34 -an product-demo.webm
ffmpeg -i recording.mov -vf scale=1920:1080,fps=30 -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart -an product-demo.mp4
ffmpeg -ss 00:00:34 -i recording.mov -frames:v 1 -vf scale=1920:1080 -quality 80 product-demo-poster.webp
```

For a recording that is not 16:9, crop or pad it first so it is not stretched.

Caption file layout (replace the text and timings with your own):

```text
WEBVTT

00:00:00.000 --> 00:00:12.000
Describe what is on screen during these seconds.
```

## 3. Add the transcript

In `src/data/media.ts`, fill `productDemo.transcript` with one sentence per step,
describing what is actually shown. Update `title` if the workflow differs.

## 4. Rebuild and check

Run `npm run build`; the files are checked at build time. If something is missing, the
build log says `Product demo video hidden. Still missing: ...`.

Then check on desktop and a phone: the poster shows, play works, captions appear, the
transcript opens, and nothing plays by itself.
