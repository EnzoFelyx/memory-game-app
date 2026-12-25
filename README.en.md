# Memory Game

A mobile memory game in React Native, with 3D cards and its own animation layer on top of Reanimated.

[Português](README.md) · **English**

**[Play in the browser](https://enzofelyx-dev.vercel.app/demos/memory-game)** · [Video](https://youtu.be/NkITKgMAV6U) · [Case study](https://enzofelyx-dev.vercel.app/apps/memory-game)

[![CI](https://github.com/EnzoFelyx/memory-game-app/actions/workflows/ci.yml/badge.svg)](https://github.com/EnzoFelyx/memory-game-app/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Reanimated](https://img.shields.io/badge/Reanimated-001A72)

<p align="center">
  <img src="docs/screenshots/jogada.gif" width="440" alt="Cards flipping in 3D, a matched pair, and a wrong pair that shakes before closing">
</p>

> **Status:** finished. It is a portfolio project based on a Rocketseat challenge. It runs entirely on the device, with no backend and no account. The interface is in Portuguese.

## What it does

- **Three themes and three difficulties:** languages, frameworks, or dev tools, with 60, 30, or 15 seconds for the same 12 cards.
- **A preview before you play:** a countdown, then two seconds with every card face up.
- **3D cards:** a card only flips when the move is valid, and a wrong pair shakes before closing.
- **Visible time:** the timer changes color at 30 s and pulses during the last 10 s. When it runs out, the cards fall.
- **History with a podium:** wins saved on the device, average time, and swipe to delete.
- **Guarded exit:** leaving mid-match pauses the game and asks for confirmation, on Android and iOS.

|                                       Challenges                                       |                                          Preview                                           |                                               Match                                               |                                         Victory                                          |                                               History                                               |
| :------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/home.png" width="150" alt="Theme and difficulty selection"> | <img src="docs/screenshots/preview.png" width="150" alt="Preview with every card face up"> | <img src="docs/screenshots/partida.png" width="150" alt="Match in progress, with two cards open"> | <img src="docs/screenshots/vitoria.png" width="150" alt="Victory message with confetti"> | <img src="docs/screenshots/historico.png" width="150" alt="History with a podium and average time"> |

## Technical decisions

The rules of a memory game are simple. What brings it to life is the time between things: how long a wrong card stays visible, how long it shakes, when it closes. That is why motion here is a layer with its own values, not a detail of each screen.

### The game rules use the animation's duration

The shake's duration is computed from the same values that create it, and the store schedules the card's closing with it. Changing the number of shake cycles adjusts the game on its own.

**The trade-off:** the usual way is to notify JavaScript at the end of every animation, or to guess a `setTimeout`. With a computed duration, `runOnJS` appears only twice in the project.

### Animations as an internal library

The [src/animations/](src/animations/) folder separates configuration, durations, orchestration, and eleven hooks. No hook renders UI: each one returns an animated style.

**The trade-off:** one hook per animation is easy to reuse, but the card's five styles take turns instead of adding up, because in React Native the last `transform` wins.

### Pure rules and a thin store

`GameService` receives the state and returns the new state, plus what happened: flipped, matched, missed, or invalid move. The store only handles the clock and the scheduling.

**The trade-off:** the store repeats the same shell for every action. In return, the rules are tested without rendering anything.

### Leaving a match on two platforms

On iOS, the screen left and was pulled back. The native gesture is turned off during a match, and a 24 px strip on the edge opens the same prompt as the Android back button.

**The trade-off:** turning off a system gesture and putting nothing in its place would make the app feel frozen.

The code for each decision, the confetti, the two-phase delete, and the ranking by difficulty are in [docs/architecture.md](docs/architecture.md).

## Quality

- **Tests** for the game rules, card shuffling, ranking, and opening sequence, with Jest.
- **CI on every PR:** lint, formatting, types, and tests.
- **Types that push back:** each View is typed by its ViewModel's return value, and a new difficulty level breaks the build wherever its time, color, or ranking weight is missing.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/en/) 22 (version in `.nvmrc`) and [Yarn](https://yarnpkg.com/)
- [Android Studio](https://developer.android.com/studio) or [Xcode](https://developer.apple.com/xcode/) (iOS on macOS only)

The project uses a native build, not Expo Go. There is no `.env`.

### Installation

```bash
git clone https://github.com/EnzoFelyx/memory-game-app.git
cd memory-game-app
yarn
```

### Running

```bash
yarn ios         # generates the native project and runs on iOS
yarn android     # the same, on Android
yarn start       # development server (with the app already installed)
yarn test        # tests
yarn lint        # lint
yarn typecheck   # type check
yarn build:demo  # web version used in the portfolio
```

## Stack and structure

| Technology                         | Role in the project                                 |
| ---------------------------------- | --------------------------------------------------- |
| React Native, Expo, and TypeScript | App foundation                                      |
| Expo Router                        | File-based routes, public and private               |
| Reanimated and Worklets            | All animation, on the UI thread                     |
| Gesture Handler                    | Swipe to delete in the history                      |
| Zustand and AsyncStorage           | Game state; session and ranking saved on the device |
| Jest                               | Tests for the rules                                 |

The app follows **MVVM**: the View only renders what the ViewModel returns.

```
src/
├── app/          # Expo Router routes: (public) and (private) groups
├── screens/      # Screens in MVVM: Auth, Home, Game, History
├── animations/   # Motion config, utils, store, and hooks
├── components/   # Global components: Text, ConfettiEffect
├── shared/       # Stores, pure rules (services), utils, and types
├── styles/       # Palette and gradients
└── assets/       # Logos and card images
```

## Known limits

- Only wins enter the history, so the average time looks better than it is.
- The card's five motions don't add up; merging them into one animated style would fix it.
- Screens and ViewModels have no tests yet.
- There is no APK to download: to try it without installing anything, use the browser version.

## Next steps

These are long-term goals: this is a demo project, and this is where I would take it.

- **Any subject becomes a game:** you type a topic or take a photo of your study notes, and AI creates the card pairs.
- **Live duels:** two players on the same board, in real time, with rankings and seasons.
- **A board that knows you:** the game learns which pairs you forget and brings each one back at the right time.

## Credits

Based on a [Rocketseat](https://www.rocketseat.com.br/) challenge. Some of the card icons come from [Icons8](https://icons8.com/). The other logos are trademarks of their owners and appear only as illustration, in an educational, non-commercial project. The typeface is [Baloo 2](https://fonts.google.com/specimen/Baloo+2), under the SIL Open Font License.

## License

[MIT](LICENSE) © Enzo Felix

## Author

**Enzo Felix**, software engineer focused on AI

[Portfolio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
