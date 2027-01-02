# Mini Games

**English** · [Русский](docs/README.ru.md) · [Українська](docs/README.uk.md) · [Deutsch](docs/README.de.md) · [Français](docs/README.fr.md) · [Español](docs/README.es.md)

Eleven small games in an Obsidian tab: pick one, take a short break, and go back to your notes.

![Mini Games home page with eleven games](docs/screenshots/home.en.webp)

## Features

- **Works offline.** Games, questions, flags, and music are all inside the plugin.
- **Desktop and mobile.** Play with a keyboard, mouse, or touch.
- **Your progress stays.** Records, medals, stars, and unlocked levels are saved in your vault.
- **Music in every game.** Turn it on or off with the ♪ button.
- **Six languages.** English, Russian, Ukrainian, German, French, and Spanish, including all 1,004 quiz questions. Change the language at the top of the home page.

## Games

| | |
| --- | --- |
| ![Little Bird](docs/screenshots/little-bird.webp)<br>**Little Bird**<br>Tap to flap and steer the little bird through the gaps in the bamboo. Pixel art, medals and just one more try. | ![Doubles](docs/screenshots/doubles.webp)<br>**Doubles**<br>Slide the tiles with arrows or swipes: equal numbers add up. Reach 2048. |
| ![Motocross](docs/screenshots/motocross.webp)<br>**Motocross**<br>Ride a motorbike across an exercise book: throttle, brake and lean. 40 tracks in four packs, medals for time and a race against your own ghost. | ![Sweet Rows](docs/screenshots/sweet-rows.webp)<br>**Sweet Rows**<br>Line up three matching sweets. 15 levels with goals, ice and stones. |
| ![The Big Quiz](docs/screenshots/quiz.en.webp)<br>**The Big Quiz**<br>15 questions from easy to hard, a prize ladder up to a million coins and three lifelines. | ![World Flags](docs/screenshots/flags.en.webp)<br>**World Flags**<br>Guess the flags of 195 countries: a flag of the day to share, a marathon against the clock and continents to learn. |
| ![Rocket Pack](docs/screenshots/rocket-pack.webp)<br>**Rocket Pack**<br>A commando on a rocket pack races through the jungle and a military base. Hold to fly, dodge lasers and missiles, grab stars, finish missions and rise in rank. | ![Disco Blocks](docs/screenshots/disco-blocks.webp)<br>**Disco Blocks**<br>Falling blocks on a glowing dance floor: turn them, fill whole rows and keep the party going. Levels speed up the music. |
| ![Neon Rush](docs/screenshots/neon-rush.webp)<br>**Neon Rush**<br>A mirror-ball cube races through a neon disco to the beat. Tap to jump over spikes, bounce on pads, fly and flip gravity. 6 levels and a practice mode. | ![Neon Carnival](docs/screenshots/neon-carnival.webp)<br>**Neon Carnival**<br>A classic pinball table at a night carnival: flippers, plunger, pop bumpers, a roller-coaster ramp and a ferris-wheel loop. Finish missions, climb the ranks and chase the high score. Three visits to the magic hat start a multiball. |
| ![Owl Temple](docs/screenshots/owl-temple.webp)<br>**Owl Temple**<br>A stone owl guards an ancient temple. Shoot glossy stone balls into the rolling chain, match three of a colour and stop it before it reaches the abyss. 10 levels. |  |

## Install

Requires Obsidian **1.5.0 or newer**.

Download `manifest.json`, `main.js`, and `styles.css` from the [latest release](https://github.com/Denlev/obsidian-mini-games/releases) and put them in `<vault>/.obsidian/plugins/mini-games/`. Restart Obsidian and enable **Mini Games** under **Settings → Community plugins**.

## How to play

1. Press **Cmd+P** (**Ctrl+P** on Windows and Linux), type **Mini Games** and press Enter. Or click the gamepad icon in the ribbon.
2. Choose a game. The controls are shown under the playing field.
3. Press Esc or **All games** to return to the home page.

## Privacy

The plugin makes no network requests, has no telemetry, and needs no account. Progress and settings are stored in `data.json` in the plugin folder. The support link opens an external site only when you click it.

## Support

All games are free. If you enjoy them, you can [support the author on Donatello](https://donatello.to/denlev). Donations are voluntary and unlock nothing.

## Credits

Flag images come from [flag-icons](https://github.com/lipis/flag-icons) by Panayiotis Lipiridis (MIT licence), simplified to take less space. The games’ artwork and levels were made for this plugin.

## Licence

The code is under the [MIT licence](LICENSE).

## Development

Plain JavaScript, no build step. `dev/` holds the browser test page (`dev/harness.html`) and the sources used to build the quiz and flags data.
