# Chirpdeck for browser games

Play twelve synthesized sounds from one JavaScript module. The audio is generated on the device. There are no dependencies, audio fetches or usage reports. [Try the interactive example](https://chirpdeck.pages.dev/web-audio/?ref=github).

## Install

[Download the package](https://chirpdeck.pages.dev/web-audio/chirpdeck-game-audio-1.0.1.tgz) into your project folder, then run the command below from that folder. This file is hosted by Chirpdeck, outside the npm registry.

```sh
npm install ./chirpdeck-game-audio-1.0.1.tgz
```

Or [save the module](https://chirpdeck.pages.dev/web-audio/chirpdeck-1.0.0.js) to your project and import it by its local path. Serve the page over HTTP or HTTPS.

## Try the first tap

```js
import { createPlayer } from '@chirpdeck/game-audio';

const audio = createPlayer({ volume: 0.3, voices: 4 });
const notes = ['coin-soft', 'coin-mid', 'coin-high'];
let streak = 0;
document.querySelector('#pickup').addEventListener('click', () => {
  audio.play(notes[streak++ % 3]).catch(console.error);
});
```

Call `audio.play(name)` or `audio.unlock()` directly inside a click or key handler to start audio. Both return a promise for the audio context to resume. Playback may stay suspended when a browser blocks audio. A rejected promise indicates that the browser did not resume playback.

| Event | Sound keys |
| --- | --- |
| Collect | coin-soft, coin-mid, coin-high |
| Menu | button-in, button-out, menu-open |
| Feedback | hop, heal, hint |
| Progress | unlock, invalid, stage-clear |

`audio.setVolume(0)` mutes the player. Set a value up to 1 to restore it. `audio.stop()` cuts active sounds. `await audio.close()` releases the player. Supplying an existing AudioContext as the `context` option leaves that context open when you close the player. When all voices are busy, a new sound replaces the oldest one. Use 1–12 voices and keep the volume modest for overlapping sounds.

## Usage

You can include this player and its sounds in personal and commercial games, apps and videos. Credit is optional. Please do not redistribute them as a standalone sound library. This player was built with AI assistance.

Prefer audio files? [Get the free WAV kit](https://github.com/rainlee/chirpdeck/releases/tag/v1.0.0). For six variations per action, [listen to Pocket 72](https://chirpdeck.pages.dev/pocket-72/?ref=web-audio). The separate pack is in preview.
