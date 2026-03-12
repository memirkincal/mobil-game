# My Talking Pixel - Mobile Game (React Native + Expo)

A lightweight virtual pet game inspired by classic talking pet mechanics.

## Features
- Home screen with quick start flow
- Care simulation screen
- Stats system:
  - Hunger (Aclik)
  - Happiness (Mutluluk)
- Actions:
  - `Besle` lowers hunger and increases happiness
  - `Oyna` opens mini game screens
- Mini games:
  - Laser Catch
  - Paw Reflex
- Live HUD during mini games (hunger + happiness bars)
- Cross-navigation between mini games
- Rule engine:
  - If hunger reaches 100, cat cannot play and auto-returns to care screen
  - If hunger is above 70, happiness decays by 8 each second
  - Happiness decay stops at 50
  - If happiness is 50 or below, `Huysuz Mod` warning is shown

## Tech Stack
- React Native
- Expo SDK 55
- JavaScript

## Run Locally
```bash
npm install
npm run web
```

Then open the URL shown in terminal (usually `http://localhost:8081`).

## Project Files
- `App.js` -> Final app implementation
- `App_SKELETON.js` -> Initial basic skeleton
- `TESLIM_NOTLARI.md` -> Submission notes and prompt summary

## Screenshots
### Care Screen
![Care Screen](./screenshot-care.png)

### Grumpy Mode
![Grumpy Mode](./screenshot-grumpy.png)

### Game Screen
![Game Screen](./screenshot-game.png)

## Notes
This project was iterated from a basic challenge skeleton into a cleaner component-based structure with dynamic state-driven UI.
