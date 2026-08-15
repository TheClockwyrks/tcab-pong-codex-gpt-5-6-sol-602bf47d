# Carom

Carom is a polished neon top-down paddle duel for the browser. Curve the ball with paddle motion, bank shots around fixed obstacles, and win by two in Solo or local Versus play.

## Run

```bash
npm ci
npm run dev
```

Open `http://localhost:4173`. To create the static production site:

```bash
npm run build
```

The complete site is written to `dist/` and can be served by any static file host.

## Controls

- Menus: `W`/`S` or arrow keys, `Enter`/`Space` to select, `Esc` to go back
- Solo: `W`/`S` or arrows move the left paddle
- Versus: `W`/`S` moves player one; arrows move player two
- Match: `P` or `Esc` pauses; `M` toggles sound
- Debug: backtick toggles the live simulation overlay

The game uses no runtime network requests or art files. All visuals are drawn with Canvas 2D and sound is synthesized with Web Audio.
