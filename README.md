![Chirpdeck game jam kit. Twelve sounds and an offline editor.](cover.svg)

# Chirpdeck · Game Jam Kit

[Play in your browser](https://chirpdeck.pages.dev/?ref=github) · [Download the kit](https://github.com/rainlee/chirpdeck/releases/latest) · [Browse the WAVs](sfx/)

Give a small game a consistent set of sounds without installing a synthesizer. Drop the WAVs into your asset folder or open **Chirpdeck.html** from the extracted ZIP to make changes offline. The editor runs locally and makes no network requests.

### Add typing sounds to a caption

[Compare a 3-second title with a 6-second take](https://github.com/rainlee/chirpdeck/releases/tag/type-track-timing-1). Download both WAV and SRT pairs to try the timing in your editor.

[Open Type Track in your browser](https://chirpdeck-type.pages.dev/?ref=github). Enter a line, set its duration, then download the WAV and SRT. Place both at the same time in your editor. Each visible character gets a keystroke. Spaces stay quiet.

Try the three built-in sounds or import [button-in.wav](sfx/button-in.wav) from this kit. The tool is free, runs locally and was built with AI assistance. The web version counts actions without uploading your text or audio.

[Download the offline ZIP](https://github.com/rainlee/chirpdeck/raw/refs/heads/main/type-track/Type-Track.zip) · [View the source](type-track/Type-Track.html). Extract the single HTML file and open it in a browser. The offline edition has no analytics.

[Browse 72 sounds by duration](pocket-72/) · [Compare six coin pickups](https://chirpdeck.pages.dev/?audition=0&ref=github) · [Try six menu clicks](https://chirpdeck.pages.dev/?audition=6&ref=github) · [Hear all 12 game actions in nine seconds](https://chirpdeck.pages.dev/pocket-72/?ref=github)

Choose **Play all six** to compare timing and tone, or tap one variation to hear it alone. These previews are from Pocket 72, a separate pack of 72 WAVs. [Buy Pocket 72 on itch.io · US$9](https://sparkfarm.itch.io/pocket-72). One person can use and modify the sounds in unlimited personal and commercial games, apps and videos. No credit required.

[![A fox catches a row of gold coins. Play a ten-second sound comparison.](pocket-72/coin-run.jpg)](https://chirpdeck.pages.dev/pocket-72/?ref=ghrun#coin-run)

[Hear a coin streak at game speed](https://chirpdeck.pages.dev/pocket-72/?ref=ghrun#coin-run) · At four pickups a second, a 196 ms chime leaves a brief gap. A 565 ms chime overlaps the next two. The same run plays twice so you can listen for that difference.

## Godot 4 · AudioStreamRandomizer

[Build a WAV pool](https://chirpdeck.pages.dev/godot/?ref=github) · [Download the free ZIP](https://chirpdeck.pages.dev/godot/Chirpdeck-Godot-Coins-1.0.zip) · [Setup guide](godot/)

Drop the Chirpdeck folder into a Godot project. Put **shuffle.tres** on an AudioStreamPlayer to avoid repeating the same coin pickup twice in a row, or **cycle.tres** for a rising streak. The included offline tool also builds a resource for your own WAVs. Tested with Godot 4.4.1.

## Pixel Pairs · free 16×16 game icons and sounds

[![Three coin pickups, button press and release, menu, jump, heal, hint, unlock, error and clear](pixel-pairs/preview.png)](https://chirpdeck.pages.dev/pixel-pairs/?ref=github)

[Tap an icon to hear it](https://chirpdeck.pages.dev/pixel-pairs/?ref=github) · [Download the offline ZIP](https://github.com/rainlee/chirpdeck/releases/download/pixel-pairs-v1.0.0/Chirpdeck-Pixel-Pairs-1.0.zip) · [Browse the PNGs](pixel-pairs/)

Pair [heal.png](pixel-pairs/16/heal.png) with [heal.wav](sfx/heal.wav), or play the numbered coins in order. The ZIP includes the 12 free WAVs above, 36 transparent PNGs in 16, 32 and 64 px sizes and an offline soundboard. Slice [atlas.png](pixel-pairs/atlas.png) into 16 px cells with no padding. [index.csv](pixel-pairs/index.csv) maps the cells to WAV paths from the project root.

You can adapt the icons for personal and commercial games, apps and videos. Credit is optional. Please do not redistribute the files as an asset library. The pixel art was drawn in code with AI assistance.

## Score a gameplay clip with an agent

[Chirpdeck SFX skill](skills/chirpdeck-sfx/SKILL.md) · [Hear the 1.6-second example](https://raw.githubusercontent.com/rainlee/chirpdeck/main/examples/jump-pass.wav)

A jump, three rising pickups, a landing and a win. Give your coding agent the event times, or run this command from a checkout with Python 3.9+. It works offline with no dependencies.

```sh
python3 skills/chirpdeck-sfx/scripts/render.py --out jump-pass hop@0 coin@180 coin+4@345 coin+7@510 land@690 win@910
```

Open `jump-pass/preview.wav` to hear the timing. Use the individual WAVs in your game and keep `events.csv` for the timing sheet. You can change the pitch without moving the cue boundaries. The skill has eight procedural recipes. For the twelve editor sounds, see the [free WAV catalog](https://chirpdeck.pages.dev/sounds/v1/catalog.json).

## Make a three-note pickup

[Open the coin preset](https://chirpdeck.pages.dev/?ref=github#0,0,80,25) and choose **3 pitches**. Listen to **Repeat**, then **Rising**. Pick a step of 1, 2 or 4 semitones. **Save 3 WAVs** downloads a ZIP with low, mid and high notes, their settings and usage terms. Keep the low note for a single pickup and play the other two when the player collects a streak.

The [browser WAV generator](https://chirpdeck.pages.dev/?ref=github) and the current [offline editor](Chirpdeck.html) include two Godot 4 [AudioStreamRandomizer](https://docs.godotengine.org/en/stable/classes/class_audiostreamrandomizer.html) resources in each three-note ZIP. Put the WAVs and .tres files together in one project folder. After import, drag **coin-cycle.tres** into the Stream field of an AudioStreamPlayer for a rising streak, or use **coin-shuffle.tres** for random playback without adjacent repeats.

The older v1.1.0 editor exports WAVs and settings only. For an existing trio, rename the WAVs with 01, 02 and 03 in low-to-high order before using the [pool maker](https://chirpdeck.pages.dev/godot/?ref=github).

## Add sounds to a JavaScript game

[Try the 12 sounds and copy a working example](https://chirpdeck.pages.dev/web-audio/?ref=github) · [API guide and source](web-audio/)

Use one 4.5 kB module to play the free cues without downloading WAV files. Call the player on the first click to start audio. For a run of pickups, alternate the three coin notes. A shared volume control and a four-voice limit keep overlapping sounds manageable. [Download the npm archive](https://chirpdeck.pages.dev/web-audio/chirpdeck-game-audio-1.0.1.tgz) into your project folder before running this command.

```sh
npm install ./chirpdeck-game-audio-1.0.1.tgz
```

## Play Orchard Drift

[Play in your browser](https://chirpdeck.pages.dev/orchard-drift/?ref=github) · [Download for offline play](https://github.com/rainlee/chirpdeck/releases/download/orchard-drift-v1.0.0/Orchard-Drift.html)

Can you catch all twelve without a miss? Drag to line up a fruit with the moving basket, then release. Watch the leaves for changes in the wind. Made with AI assistance.

[![Orchard Drift, a hillside orchard with a moving basket and a trail of falling fruit](orchard-card.png)](https://chirpdeck.pages.dev/orchard-drift/?ref=github)

## Play Tideletter

[Start a voyage](https://chirpdeck.pages.dev/tideletter/?ref=github) · [Try the daily chart](https://chirpdeck.pages.dev/tideletter/?daily=1&ref=github) · [Save the offline game](Tideletter.html)

Guide a mail boat to the lighthouse. Pick up every letter exactly once. You can drag, tap, or use the arrow keys. Try all 24 voyages or compare the same UTC daily puzzle with a friend.

[![Tideletter playing on the Honey Cove chart](tideletter-card.png)](https://chirpdeck.pages.dev/tideletter/?ref=github)

This AI-assisted browser game uses a different set of synthesized chimes from the free sound kit. Puzzles and audio work offline.

## Play Glow Chime

[Play the 20-second game](https://chirpdeck.pages.dev/glow/?ref=github) · [Play on AI Arcade](https://aiarcade.games/play/glow-chime-kwrhlk) · [Download the offline game](https://github.com/rainlee/chirpdeck/raw/refs/heads/main/Glow-Chime.html)

Tap or press Space when the firefly reaches the gold arc. Three consecutive hits play the soft, mid and high coin sounds in order. The third hit earns 20 extra points. A miss resets the melody.

[Watch the 12-second gameplay clip](https://chirpdeck.pages.dev/glow/?ref=github#demo) to hear the three-note streak and the reset after a miss.

**How it was built.** Codex wrote the game code, including the timing logic, pixel landscape, Web Audio playback and procedural sound synthesis. The game uses plain JavaScript and the HTML Canvas API. The clip uses scripted taps in the same game code, with the original WAV cues synchronized to the hits.

Save [Glow-Chime.html](Glow-Chime.html) and open it directly in your browser to play without a connection. The v1.0.0 sound kit is unchanged.

## Try a sound

| Event | Files | Open a preset |
| --- | --- | --- |
| Pickups | coin-soft, coin-mid, coin-high | [Coin](https://chirpdeck.pages.dev/?ref=github#0,0,80,25) |
| Menu | button-in, button-out, menu-open | [Open](https://chirpdeck.pages.dev/?ref=github#1,2,83,45) |
| Movement and feedback | hop, heal, hint | [Hop](https://chirpdeck.pages.dev/?ref=github#2,1,80,25) |
| Progress | unlock, invalid, stage-clear | [Stage clear](https://chirpdeck.pages.dev/?ref=github#11,0,95,45) |

The three coin cues share their timing and brightness. Play them in ascending order for a streak, or alternate between them so a row of coins feels less repetitive.

## Make a variation

1. In the editor, tap any pad. You can also use 1–6 and Q, W, E, R, T, Y.
2. Move Pitch by two semitones or shorten Length to 80%. Press Play to check your edit.
3. Choose **Download WAV**. The volume slider only affects the preview.

Each WAV is 48 kHz, 16-bit mono PCM. [presets.csv](presets.csv) lists the exact settings, duration, an editor link and SHA-256 for each file. The online editor supports sharing a sound as a link.

## Usage

You can include the twelve WAVs and your own editor exports in personal or commercial games, apps and videos. Credit is optional. Please link here instead of repackaging the sounds for distribution as an audio library.

The sounds are synthesized from oscillators, envelopes and deterministic noise. The editor and sound recipes were built with AI assistance. The offline file includes the dependency notices.
