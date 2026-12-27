# Mini manual

## 1. Make your first picture

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/balloon.js`:

```js
// balloon.js: second example. A hot air balloon that is only dots, and a small wind. Copy it over assets/scene.js to see it.
import { run, ease, ramp, mix } from './stage.js';
import { W, H, fade, round, rect, oval, shape, line, leaves } from './dots.js';
const { sin, cos, PI, max } = Math;
run({ dur: 6, sounds: [[0.6, 'wave', 0.4], [2.2, 'wave', 0.6], ...[60, 64, 67, 72, 76].map((n, i) => [4 + i * 0.15, 'pluck', 0.5, n])], draw(t, g, studio) {
  rect(g, fade(g, 0, 0, 0, 900, [[0, '#3d8fdc'], [0.6, '#cfe8f5'], [1, '#ffd2bd']]), 0, 0, W, H); shape(g, fade(g, 0, 880, 0, 1050, [[0, '#7a5fc0'], [1, '#8cc4ee']]), [[-10, 1050], [-10, 960], [260, 870], [470, 960], [730, 890], [730, 1050]]); rect(g, fade(g, 0, 1000, 0, H, [[0, '#ffd93b'], [0.4, '#a9cf3f'], [1, '#1f7a43']]), 0, 1000, W, 280); for (let i = 0; i < 7; i++) line(g, i % 2 ? '#b04aa8' : '#58a83a', 15, [360 + (i - 3) * 40, 1005], [360 + (i - 3) * 210, H]); leaves(g, ['#ffb11f', '#f4551f', '#b71f3f'], 80, 940, 90, 110, 130, 5, 18);
  const x = 370 + 40 * sin(t * 0.8), y = 440 - 26 * t + 10 * sin(t * 2), r = 205; oval(g, '#e02a2a', x, y, r, r * 1.08); for (const [k, c] of [[0.78, '#ffd93b'], [0.5, '#f4551f'], [0.2, '#fff0a8']]) oval(g, c, x, y, r * k, r * 1.08); shape(g, '#e02a2a', [[x - 150, y + 150], [x + 150, y + 150], [x + 46, y + 290], [x - 46, y + 290]]); shape(g, '#ffd93b', [[x - 72, y + 190], [x + 72, y + 190], [x + 30, y + 290], [x - 30, y + 290]]); oval(g, round(g, x + 60, y + 60, 300, [[0.4, '#2b3f9f00'], [1, '#2b3f9fcc']], x - 60, y - 70), x, y, r, r * 1.08); for (const s of [-1, 1]) line(g, '#7a3d22', 6, [x + s * 40, y + 290], [x + s * 34, y + 350]); rect(g, fade(g, x - 45, 0, x + 45, 0, [[0, '#ffb11f'], [1, '#7a3d22']]), x - 46, y + 345, 92, 66, 12);
  // the wind takes the dots of the balloon away, and brings them back
  const k = ease(ramp(t, 2.2, 0.6)) * (1 - ease(ramp(t, 3.2, 1.2))), L = studio.loose; L.fillStyle = `rgba(255,255,255,${k})`; L.fillRect(x - 220, y - 240, 440, 660); studio.bursts.push([-100, y, 900 * (t - 1.9), t > 1.9 ? max(0, 1 - (t - 1.9)) : 0]);
} });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.3 2.6 4 7.9 12.6`. Render it: `python3 scripts/capture.py FOLDER video`.

**The picture is 720 × 1280 units:** x goes to the right and y goes down, as in canvas. `g` is a normal 2D canvas, so all that you know about canvas works.

## 2. The tools

| Tool | What it does |
|---|---|
| `fade(g, x0, y0, x1, y1, stops)` `round(g, x, y, r, stops)` | soft changes of colour, along a line or from a centre |
| `rect(g, color, x, y, w, h, corner)` `oval(g, color, x, y, a, b, turn)` | simple shapes |
| `ball(g, color, x, y, r, light, dark)` | a ball with its light and its blue shadow |
| `shape(g, color, [[x, y], [x, y, cx, cy], …])` `line(g, color, width, …points)` | a shape through points, straight or curved, and a line |
| `leaves(g, colors, x, y, a, b, n, seed, r)` | a tree or a bush, light above and dark below |
| `ripples(g, t, colors, x, y0, w, y1, n, seed)` | water that shines |
| `words(g, text, x, y, h, colors, {edge, wide})` | letters. It gives back the place of each one |
| `PALETTE` | the 24 paints |

| In `studio` | What it does |
|---|---|
| `view = [x, y, zoom]` | where the lens looks. 1 is the whole picture, and 30 is a few dots |
| `loose` | a second picture, black at the beginning. Where you paint white, the dots fly |
| `bursts.push([x, y, radius, strength])` | a wave that pushes the dots |
| `free.push([x, y, r, color])` | a dot that does not belong to the picture |
| `mixing` | 1 is a lot of different colours, 0 is the colour that you drew |

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. From one dot to the whole picture

```js
const k = ease(ramp(t, 1, 2.5)), zoom = Math.exp(mix(Math.log(30), 0, k)), c = (zoom - 1) / 29;
studio.view = [mix(360, 330, c ** 0.5), mix(640, 700, c ** 0.5), zoom];   // (330, 700) is the eye
```

## 4. The wind

```js
const k = ease(ramp(t, 3, 0.5)) * (1 - ease(ramp(t, 4.5, 1.2)));
studio.loose.fillStyle = `rgba(255,255,255,${k})`;
studio.loose.fillRect(0, 0, 720, 600);       // the sky flies
g.drawImage(t < 3.8 ? day : night, 0, 0);    // and it comes back as another sky
```

## Prompts to copy

**A bakery**
> Use the pointillism skill. Vertical 10-second pointillist video: we are inside a brown cloud of dots. The camera goes back and it is a warm loaf in a window at six in the morning. No prices.

**A travel page**
> Use the pointillism skill. A harbour at noon. A wind takes the dots away and brings back the same harbour at night, with its lights in the water.

**An optician**
> Use the pointillism skill. The picture begins with dots so big that nobody understands it. They become smaller and smaller until you can read a sentence.

**A garden centre**
> Use the pointillism skill. Dots fall like rain on an empty field, and where they fall there are poppies.

**A still**
> Use the pointillism skill. One vertical pointillist picture: a white cat on a balcony with lemons and the sea behind, at five in the afternoon. No words.

To correct a result, name the piece and the change: "I cannot see what it is":: Fewer things, bigger, with more contrast between light and dark.
"It looks like noise":: `studio.mixing = 0.5`.
"I want to see the dots more":: Make the last number of `studio.view` 1.6, or `mixing` 1.4.
"The colours are sad":: Remove brown and grey from the flat picture, and use violet in the shadows.
"The words are not clear":: Bigger letters, and `edge` with a dark blue.
"More like a morning":: Pale yellow light, blue and green shadows, and pink near the horizon..

## If it does not look right

| You see | Do this |
|---|---|
| Black page| Open it from a server, not as a file. The capture script does this. |
| The dots do not fly| `loose` is painted again in each picture. Paint it inside `draw`. |
| There are holes when they fly| It is the canvas under the paint, and it is part of the trick. Use a smaller white. |
| A small thing has disappeared| It is smaller than three dots. Make it bigger. |
| The colours change by themselves| It is normal when something moves behind the dots. Move the background slowly. |
