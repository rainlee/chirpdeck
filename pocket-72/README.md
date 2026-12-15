# Pocket 72 · Game sound effect previews

[Hear a coin streak at game speed](https://chirpdeck.pages.dev/pocket-72/?ref=ghrun#coin-run) · [Hear 12 actions in nine seconds](https://chirpdeck.pages.dev/pocket-72/?ref=github) · [Watch the 30-second comparison](https://chirpdeck.pages.dev/pocket-72/?ref=github#compare)

Need a click shorter than 50 ms? Choose **Click** below and tap **Tiny**. For a reward that rings out for more than a second, try **Level up → Glass**.

Select a row to open that sound in your browser. Press **Play all six** or tap a single variation. These are listening previews for a separate collection, made with code and AI assistance. [Get the full pack on itch.io · US$9](https://sparkfarm.itch.io/pocket-72).

## Pick by duration

| Hear six takes | Try it for | Range in ms |
|:--|:--|--:|
| [Coin](https://chirpdeck.pages.dev/?audition=0&ref=github) | Pickups in a row | 196–565 |
| [Bubble](https://chirpdeck.pages.dev/?audition=1&ref=github) | Bubbles or a small pop | 130–374 |
| [Jump](https://chirpdeck.pages.dev/?audition=2&ref=github) | Takeoff | 167–484 |
| [Heart](https://chirpdeck.pages.dev/?audition=3&ref=github) | Health restored | 272–786 |
| [Star](https://chirpdeck.pages.dev/?audition=4&ref=github) | A bonus star | 336–970 |
| [Glitch](https://chirpdeck.pages.dev/?audition=5&ref=github) | A broken signal | 112–323 |
| [Click](https://chirpdeck.pages.dev/?audition=6&ref=github) | Short taps in a menu | 34–98 |
| [Switch](https://chirpdeck.pages.dev/?audition=7&ref=github) | Toggles | 90–259 |
| [Message](https://chirpdeck.pages.dev/?audition=8&ref=github) | Chat or a notification | 268–774 |
| [Unlock](https://chirpdeck.pages.dev/?audition=9&ref=github) | New area opened | 286–825 |
| [Error](https://chirpdeck.pages.dev/?audition=10&ref=github) | An invalid move | 150–432 |
| [Level up](https://chirpdeck.pages.dev/?audition=11&ref=github) | A level cleared | 461–1332 |

## What changes between takes?

[![Waveforms for six coin sounds on the same 600 ms time scale](coin.png)](https://chirpdeck.pages.dev/?audition=0&ref=github)

The first two notes in Candy are close together. Listen for the longer tail in Glass and the quick stop in Tiny. For a menu where the same tap should always sound the same, keep one take. To change the sound of each pickup, use a pool of variations.

<details>
<summary>Show all 72 durations in milliseconds</summary>

| Action | Velvet | Deep | Spark | Candy | Glass | Tiny |
|:--|--:|--:|--:|--:|--:|--:|
| Coin | 485 | 438 | 311 | 405 | 565 | 196 |
| Bubble | 322 | 290 | 206 | 269 | 374 | 130 |
| Jump | 415 | 375 | 267 | 347 | 484 | 167 |
| Heart | 675 | 610 | 433 | 565 | 786 | 272 |
| Star | 834 | 753 | 535 | 697 | 970 | 336 |
| Glitch | 277 | 250 | 178 | 232 | 323 | 112 |
| Click | 84 | 76 | 54 | 71 | 98 | 34 |
| Switch | 222 | 201 | 143 | 186 | 259 | 90 |
| Message | 665 | 600 | 427 | 556 | 774 | 268 |
| Unlock | 709 | 640 | 455 | 593 | 825 | 286 |
| Error | 371 | 335 | 238 | 310 | 432 | 150 |
| Level up | 1144 | 1033 | 734 | 957 | 1332 | 461 |

</details>

## Try a sound pool in Godot 4

[Download the free three-note example](https://chirpdeck.pages.dev/godot/?ref=github) and copy the **Chirpdeck** folder into your project. After import, assign **shuffle.tres** to an AudioStreamPlayer to avoid immediate repeats. For an ascending pattern, use **cycle.tres**. The free example uses different WAVs. [Setup guide and usage terms](../godot/)

Pocket 72 contains 72 mono 48 kHz, 16-bit PCM WAVs, a CSV index and 12 Godot 4 AudioStreamRandomizer resources. Each resource references all six variations for one action. Only the WAVs are needed in other engines.

**[Buy Pocket 72 · US$9](https://sparkfarm.itch.io/pocket-72)** · [License details and questions](https://chirpdeck.pages.dev/pocket-72/?ref=github#interest)

One person may use and modify the assets in unlimited personal and commercial games, apps and videos. Credit is optional. Distribute finished projects with the assets embedded. Do not share source files or redistribute the assets separately, even if modified.
