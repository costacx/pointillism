# Pointillism

**A pointillism skill for AI agents.** You draw a simple flat picture, and the painter covers it with about a hundred thousand dots of pure colour. There are only 24 paints: your eye does the mixing. Big dots in the sky, small dots in the eyes. From very near it is only paint, and from far away it is a picture. And the dots can leave. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="Very near there are only thick dots of paint. The camera goes back and they are a robot with a straw hat in a boat. A lost red dot sits on its nose, the robot sneezes, and all the dots of the sky fly away and come back as the signature"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. The camera is so near that there are only thick dots of paint. It goes back, and they are an eye, a face, a robot in a boat at sunset. In the second row a lost red dot comes and sits on its nose. The robot sneezes, and all the dots of the sky fly away. When they come back it is night, with stars and a signature. The address has no dot between its two words, so the red one goes there.

## Install

```bash
npx skills add costacx/pointillism
```

Or copy `skills/pointillism/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the pointillism skill. Vertical 10-second pointillist video: we are inside a brown cloud of dots. The camera goes back and it is a warm loaf in a window at six in the morning. No prices.

> Use the pointillism skill. A harbour at noon. A wind takes the dots away and brings back the same harbour at night, with its lights in the water.

More prompts, and a step-by-step guide, in the [mini manual](skills/pointillism/MANUAL.md).

## What it does

- **Dots of pure colour,** from a box of 24 paints. The mixing happens in your eye.
- **Two sizes by itself:** big dots for air and water, small dots for faces and letters.
- **Thick paint.** Each dot has its own shape, light and brush marks.
- **A lens from 1 to 30,** from the whole picture to six dots.
- **Wind.** Say where the dots are loose, and they fly and come back as another picture.
- **Waves** that push the dots when something hits the canvas.
- **Free dots** that do not belong to the picture.
- **MP4 export** in any size, with a waltz, pops and splashes.

## Frames

| | | |
|---|---|---|
| ![Near: an eye, and thick paint](media/frame-1.jpg) | ![Far: a robot in a boat at sunset](media/frame-2.jpg) | ![The dots have come back as a signature](media/frame-3.jpg) |

## A second example

![Five frames of a red and yellow balloon made of dots that a wind takes away and brings back](media/example-2.jpg)

A balloon over a field. A small wind takes its dots away, and then brings all of them back. The scene is in [`examples/balloon.js`](skills/pointillism/examples/balloon.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/pointillism/scripts/requirements.txt
python3 skills/pointillism/scripts/capture.py skills/pointillism/assets sheet   # contact sheet
python3 skills/pointillism/scripts/capture.py skills/pointillism/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/pointillism/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
