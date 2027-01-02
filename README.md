# 🪥 Brush Blast!

A tooth-brushing timer for iPhone that kids actually want to watch.

The look is flat and chunky: bold solid colors, big rounded type, 3D "squishy" buttons,
a thick glossy progress bar and speech bubbles. The star is **Chompy**, an original tooth
mascot drawn entirely in code. Chompy blinks, talks while the narrator speaks, looks toward
the side of the mouth being brushed, scrubs with a toothbrush and wears a costume per theme
(jetpack, snorkel mask, dino spikes, unicorn horn, robot antenna).

![Chompy in all five costumes](chompy-preview.png)

<img src="timer-preview.png" width="300" alt="Brushing screen mockup">

*(Brushing screen mockup, drawn from the same shapes and sizes as the app.)*

<img src="new-timers-preview.png" width="700" alt="Marble, sand and tile timers">

<img src="update-preview.png" width="700" alt="Home screen, crab jar and tile board">

- **8 themes** kids pick from: 🔴 Marble Drop, 🏜️ Sand Art, 🧩 Secret Picture, 🚀 Rocket Brush, 🐠 Ocean Dive,
  🦖 Dino Stomp, 🦄 Unicorn Magic, 🤖 Robot Power.
- **Each new theme has its own kind of timer:**
  - *Marble Drop* — a plinko board: marbles bounce down the pegs and pile up row by row into a picture (ice cream, ladybug, rainbow, mushroom, hot air balloon, butterfly, watermelon, snowman; a different one each time), finished the moment time runs out.
  - *Sand Art* — rainbow sand piles up on a beach in the shape of one of 20 painted animals (also from `web/critters.js`), a new one each time. Every brushing zone adds a new color layer, and the face appears at the end.
  - *Ocean Dive* — the same sand timer, in a crab-shaped jar.
  - *Rocket Brush* (web) — a spaceship cockpit: stars and comets stream past the window, the Moon, Mars and Jupiter grow closer and fly by, Planet Zoom fills the window on arrival, and a big gauge counts down the miles left.
  - *Dino Stomp* (web) — a coloring book with 8 cartoon pages (T. rex, triceratops, longneck, stegosaurus, parasaurolophus, ankylosaurus, pterodactyl and a hatching baby), drawn in code by `web/dinos.js`. A crayon colors in the dinosaur and its scene, part by part, until the page is done.
  - *Secret Picture* — a 10×12 grid of little tiles that wobble and flip away one by one, leaving the eyes and ears for last. When time's up, one of 20 storybook animals is revealed (koala, sloth, monkey, red panda, axolotl…), all painted in code by `web/critters.js`.
  - The other themes use the big countdown ring with Chompy inside.
  Each one has its own colors, floating background art, hero character, music loop and **its own narrator voice**.
- **Spoken brushing coaching** made with [Kokoro TTS](https://github.com/hexgrad/kokoro) (Apache-2.0).
  The mouth is split into 8 zones (top front → top left → top right → top insides → bottom front → …).
  At each zone the narrator says where to brush ("Rocket over to the top teeth on the left side!"),
  a mouth map lights up the right teeth, and a little 🪥 scrubs there. There are cheers in between too.
- **Timer**: 30 seconds, 1 minute or 90 seconds (the narrator talks a little faster on the short ones). The hero flies around a glowing ring
  toward its goal (🚀 → 🪐, 🦖 → 🌋, 🤖 → 🔋 …). Big 5-4-3-2-1 countdown at the end.
- **The payoff** (web: a prize wheel with lights; flick it or tap Spin. Every space is a trophy you don't have yet, plus one grand-prize legendary; the 3D "shows" (rocket launch, disco, fireworks, robot dance) only appear once all 48 trophies are collected): white flash + screen shake + explosion + confetti and emoji fireworks, the goal
  blows up, the narrator celebrates, then a **mystery gift** drops in. Tap it → it rattles → POP →
  a spinning sunburst reveals a **collectible sticker** (common, rare or ✨LEGENDARY✨).
- **Trophy case** (web) with 48 different 3D emoji trophies to collect: every one has its own shape, finish
  (candy, glitter, neon, crystal, gold, silver, rose gold or holographic) and stand. The prize wheel only offers trophies
  you don't have yet, so you never win the same one twice. Uncollected ones are mystery silhouettes. Also a
  **daily streak** 🔥 — reasons to come back tomorrow.
- Plays even with the silent switch on, keeps the screen awake while brushing, haptic buzzes,
  music ducks while the narrator talks, music/voice toggles on the home screen.

## Use it in a browser (no Xcode needed)

`web/` is a browser version of the whole app: same themes, narrator, timers, sounds and sticker book.
It's published as a web page you can open in Safari on the iPhone and add to the Home Screen
(Share → Add to Home Screen). Stickers and the streak are saved in that browser.

It's hosted with GitHub Pages at **https://danhammonddesign.github.io/TimerApp/**
(served from the `docs/` folder). After changing anything in `web/` or the audio, rebuild that folder:

```bash
python3 tools/build_site.py
```

## Run it on your iPhone

You need a Mac with **Xcode 15 or newer** (free on the Mac App Store), or **Swift Playgrounds** on iPad/Mac.

1. Open `BrushBlast.swiftpm` in Xcode (double-click it).
2. Plug in your iPhone and pick it as the run destination at the top of the window.
3. Xcode will ask for a signing team the first time: choose your Apple ID
   (a free Apple ID works; the app then needs re-installing every 7 days. A $99/yr developer account removes that).
4. Press ▶ Run. On the phone, the first time: *Settings → General → VPN & Device Management* → trust your developer profile.

Tip for grown-ups: **long-press the time** under the big timer ring for 1.5 s to jump to the
last few seconds — handy for testing the finale without brushing for 2 minutes.

## Project layout

```
BrushBlast.swiftpm/
  Package.swift              app settings (name, bundle id, icon placeholder)
  App/BrushBlastApp.swift    app entry + screen switching
  Models/Theme.swift         ⭐ the 5 themes + their stickers — easiest place to customize
  Models/BrushZone.swift     the 8 mouth zones
  Models/BrushSession.swift  the timer engine (zones, cheers, countdown)
  Models/RewardStore.swift   sticker collection, streak, saved settings
  Audio/AudioManager.swift   narrator queue, sound effects, music + ducking, haptics
  Views/Mascot.swift         Chompy the tooth mascot + costumes
  Views/Timers/              Plinko board, sand jar, tile reveal, cat/puppy art
  Views/Design.swift         colors, chunky buttons, progress bar, speech bubble, background, confetti
  Views/                     Home, Brushing, Finale, Sticker Book screens
  Resources/Audio/           all generated sounds (voice_*.m4a, sfx_*.wav, music_*.wav)
tools/
  voice_lines.json           every narrator line + which Kokoro voice each theme uses
  generate_voices.py         Kokoro → voice clips
  generate_sfx.py            synthesizes all sound effects and music loops from scratch
```

## Changing the voices

Edit the text (or the `voice`) in `tools/voice_lines.json`, then:

```bash
pip install kokoro-onnx soundfile          # also needs ffmpeg installed
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
python3 tools/generate_voices.py                 # all themes
python3 tools/generate_voices.py --only dino     # just one theme
```

Voices used now: space `am_puck`, ocean `af_bella`, dino `bm_george` (British), rainbow `af_heart`, robot `am_echo`.
Other fun ones to try: `am_santa`, `bf_emma`, `af_sky`, `am_fenrir`, `bm_fable`, `af_nova`.
Your kid's name works too — e.g. `"intro": "Welcome aboard, Captain Maya!"`.

## Sound effects & music

The web app's music is eight original tunes, one per theme, played on **recordings of real instruments** from two
free, public-domain (CC0) collections: [VCSL](https://github.com/sgossner/VCSL) and
[VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE). The tunes are written in `tools/music/scores.py`;
`python3 tools/music/render.py` plays them into `web/music/` (its first lines say what it needs).

Every sound effect, and the iPhone project's simpler music loops, are **synthesized from math** by `tools/generate_sfx.py`
(chimes, sparkles, countdown beeps, whoosh, explosion, gift rattle, pop, fanfare, and a chiptune loop
per theme), so they're 100% original with no license strings attached. Tweak and re-run `python3 tools/generate_sfx.py`.

If you want richer / more "real" sounds, these are great **free** sources — just drop files into
`Resources/Audio/` with the same names (e.g. replace `sfx_boom.wav`):

| Source | License | Good for |
|---|---|---|
| [Kenney.nl audio packs](https://kenney.nl/assets/category:Audio) | CC0 (public domain) | UI clicks, interface, sci-fi, impact, "jingles" packs — perfect for this app |
| [Freesound.org](https://freesound.org) (filter by *Creative Commons 0*) | CC0 / CC-BY | explosions, fireworks, bubbles, dino roars |
| [OpenGameArt.org](https://opengameart.org) | CC0 / CC-BY / GPL (check each) | chiptune music loops, fanfares |
| [jsfxr](https://sfxr.me) / [ChipTone](https://sfbgames.itch.io/chiptone) | you own what you make | instantly make retro "power-up", "coin", "explosion" sounds |
| [Pixabay Sound Effects](https://pixabay.com/sound-effects/) | Pixabay license (free, not open source) | big library, no attribution needed |
| [Sonniss GDC bundles](https://sonniss.com/gameaudiogdc) | royalty-free | Hollywood-quality explosions & whooshes |

Kokoro itself is Apache-2.0, so the generated narration is fine to ship in an app.

## Ideas for next steps

- Real app icon (replace `.placeholder(icon: .sparkle)` in `Package.swift`).
- Kid's name in the narration, multiple kids with their own sticker books.
- Morning / evening reminders with local notifications.
- More themes: add a `Theme` in `Theme.swift`, a block in `voice_lines.json`, a `music(...)` line in `generate_sfx.py`, regenerate.
