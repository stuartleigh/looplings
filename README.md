# Sprunki Kids

[Play Sprunki Kids](https://stuartleigh.github.io/sprunki-kids/) · [Start in Spooky mode](https://stuartleigh.github.io/sprunki-kids/?mode=spooky)

A five-piece browser band with 12 original sounds. Press play, then drag a sound onto a performer or select a sound and tap a spot. Select a performer to mute, solo or remove them. Shuffle picks a new band. Reset stops playback and restores the starting lineup.

Tap the **moon** to switch to Spooky mode. Every performer gets a new costume and a new part in an 80 BPM minor-key arrangement. Tap the **sun** for the daytime mix. Switching keeps your lineup, playback position in beats, mute, solo and volume settings. The game starts in daylight by default. Add `?mode=spooky` to the game URL to start at night.

Use Space to play or pause, Tab and Enter to choose buttons, and Escape to close controls or cancel a selection.

## Run locally

Serve this folder over HTTP so the browser can load ES modules.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [the local mixer](http://127.0.0.1:4173/). No install, build step or API key is needed.

## Deployment

GitHub Pages publishes the root of `main` at [stuartleigh.github.io/sprunki-kids](https://stuartleigh.github.io/sprunki-kids/). Push changes to that branch to update the game. Keep the asset URLs relative and include `.nojekyll` so GitHub serves the static files directly.

## Swap sounds or artwork

The daytime sound bank lives in `sounds.js`. Keep the IDs and order to retain the four groups and starting lineup. Add optional local files to an entry, for example

```js
{
  id: 'cat', performer: 'Oren', role: 'Kick', color: '#ffac50',
  file: './assets/kit.wav',
  art: './assets/kit.svg',
  icon: './assets/kit-face.svg'
}
```

- **file** replaces the generated loop. Use seamless 4/4 audio starting on the first downbeat. The built-in parts run for 16 beats at 104 BPM (about 9.231 seconds). Audio with a different duration is resampled to fit, which changes pitch.
- **art** replaces the full performer. Use a transparent full-length image about twice as tall as it is wide. Keep the feet near the lower edge.
- **icon** optionally replaces the tray thumbnail. Use a square image with a transparent background.

The daytime band wears spring outfits in a sunny meadow (`assets/daytime/`). The performers hop on alternate beats unless reduced motion is enabled. Spooky mode uses a moonlit courtyard and 12 masquerade costumes (`assets/masquerade/`). Both modes use musical notes and lighting to show which performer is playing.

Each transparent WebP sheet holds four performers. The `daylight` and `masquerade` tables in `characters.js` specify the full-body and portrait crops in pixels. The Spooky arrangements in `midnight.js` run for 12 seconds per loop.

Only include files you have permission to publish. No external art, audio, libraries or fonts are fetched by the game.
