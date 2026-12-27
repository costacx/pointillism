---
name: pointillism
description: >-
  Builds pointillist animations and videos in code: a flat picture becomes about 100,000 thick dots of pure colour that
  mix in the eye, with a zoom from single dots to the whole scene, and dots that fly away and regroup as something else,
  exported as MP4 (vertical 9:16 or any size). Use when something should look like pointillism, divisionism or a painting
  made of dots, or when the user asks for puntillismo. Not for halftone or comic dots, pixel art, tile mosaics, or
  stippling in black ink.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Pointillism

A pointillist picture has **two pictures: one from near and one from far**. `assets/dots.js` is the painter, `assets/stage.js` the clock, and `assets/scene.js` a finished example. You only draw flat shapes with soft changes of colour.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Pure colour.** Never brown for a shadow: blue or violet. Never white for a light: yellow, pink or pale blue.
2. **Shadows have the colour that is missing.** An orange sun gives blue shadows.
3. **Big quiet shapes.** Three or four in the whole picture. The dots already give a lot of life.
4. **Soft changes of colour** inside each shape. A flat colour is a dead one.
5. **Clear edges by contrast,** never with a black line: a light side against a dark one.
6. **Faces need room.** A face smaller than 100 units is lost.
7. **The dots stay on the canvas.** The picture moves under them, and that is why it shines.

## Steps

1. **Choose one place, one hour and one light.** Write the colour of the light and the colour of the shadows.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw what does not move once,** in its own canvas, and copy it in each picture.
4. **Write `draw(t, g, studio)`:** background, water, character, near things. All of it flat, from back to front.
5. **Then use the dots:** `studio.view` to go near, `studio.loose` for the wind, `studio.bursts` for a hit.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/balloon.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Slow things look best:** water, a boat, a cloud, a head that turns.
- **The lens goes back with patience.** Three seconds, and the face appears in the second one.
- **Change the picture while the dots fly.** When they come back, they are another thing.
- **Loose dots do not leave together.** Some are first and some are last, and this is already done.
- **After a hit,** the wave goes through the picture once. One is enough.

## Before rendering

- [ ] Half close your eyes: can you still see what it is?
- [ ] There is no grey, no brown and no black line.
- [ ] The face is read in the small sheet.
- [ ] Words have a dark edge or a dark sky behind them.
- [ ] For vertical social video: the words are in the upper third, and nothing important touches the edges.

## Do not

- Draw small details, thin lines or small text.
- Put noise or texture in the flat picture. The dots do it.
- Make the dots fly all the time. A picture has to rest.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
