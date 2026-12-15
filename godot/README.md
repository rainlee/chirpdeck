# No-repeat pickup sounds for Godot 4

[Try the WAV pool maker](https://chirpdeck.pages.dev/godot/?ref=github) · [Download the kit](https://chirpdeck.pages.dev/godot/Chirpdeck-Godot-Coins-1.0.zip)

Stop a line of coins from playing the same note twice in a row. This kit pairs three 48 kHz mono WAVs with two native Godot resources. No plugin, project script or login is needed.

1. Extract the ZIP. Copy just the **Chirpdeck** folder into your Godot project and wait for WAV import.
2. Select an AudioStreamPlayer. Drag **shuffle.tres** into its Stream field for random playback without adjacent repeats, or **cycle.tres** for soft → mid → high in order.
3. Call play() on the player when the coin is collected. For quick pickups try setting Max Polyphony to 3 so the next cue can start before the previous one ends.

## Use your own recordings

Open Preview.html locally or use the browser tool. Select 2–64 WAVs from one folder. Use numbered names to control the order. Review the list, choose a mode and save the .tres next to the exact WAVs it references. Keep the files together. The export contains references only. No audio is uploaded.

Both modes were checked with Godot 4.4.1, including nested folders and filenames with spaces. The browser demonstrates playback modes, not Godot’s exact random sequence. Godot must be able to import each WAV.

[Compare six coin variations from Pocket 72](https://chirpdeck.pages.dev/?audition=0&ref=godot). [Buy the separate collection on itch.io · US$9](https://sparkfarm.itch.io/pocket-72) for 72 WAVs and 12 ready-made Godot sound pools. All the files needed for this free kit are included.

## Usage

The three WAVs come from the Chirpdeck Game Jam Kit. You may include them and these resources in personal and commercial games, apps and videos. Credit is optional. Please do not redistribute the sounds as a standalone library. Your own audio retains its original permissions. The tool and synthesized sounds were created in code with AI assistance.
