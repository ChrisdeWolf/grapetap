# GrapeTap

A daily wine map game for phones. Five trivia clues a day; every answer is a place.
Tap the map, and the closer you land the higher your rank, from Cellar Rat to Master of Wine.

Plain HTML, CSS and JavaScript. No build step, no server, no accounts.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `style.css` | Look and layout |
| `game.js` | Game logic, map drawing, scoring, sharing, daily lock |
| `clues.js` | The clue bank: 5 difficulty tiers × 34 clues = 34 days, then it loops |
| `consent.js` | Cookie banner. Ad and analytics scripts go in `loadAdsAndAnalytics()` so they only load after Accept |
| `privacy.html` | Privacy page linked from the banner and the first and last screens |
| `map.json` | Country outlines (Natural Earth 1:50m via the `world-atlas` package, public domain) |
| `relief.jpg` | Terrain picture drawn under the borders (Natural Earth 1:50m shaded relief, public domain) |

## Rules as built

- 5 clues a day, easy to hard, untimed. Same clues for everyone.
- Up to 100 points per clue: full marks within about 50 km (some large regions get a wider radius), then easing off gently: about 90 points at 500 km (300 miles) away, about 50 at 1,200 km, and close to nothing beyond 3,000 km.
- New puzzle at 9pm New York time, all year round.
- One play per day, remembered in the browser (`localStorage`), along with streak and best score.
- Closing the page mid-game resumes at the same clue.

## Run it locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. It needs a local server (not a double-clicked file) because the map is loaded with `fetch`.

Add `?day=7` to the address to preview any day's clues without affecting your saved result.

## Put it on GitHub Pages

1. Create a new public repository on GitHub and push this folder to it.
2. In the repository: Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute the game is live at `https://<your-username>.github.io/<repo-name>/`.

The share text uses whatever address the game is being played at, so nothing needs editing after deploy.

## Editing clues

Each clue in `clues.js` looks like this:

```js
{ c: "The clue text", a: "Answer shown after the tap", lat: 49.05, lng: 3.95, r: 60, f: "Fun fact" }
```

`r` is optional: the distance in km that still counts as a perfect tap (default 50).
To add more days, add the same number of clues to every tier (`T1` easiest to `T5` hardest).
The order is shuffled automatically (the same for every player), and reshuffled each time the bank loops.

To change when puzzle #1 falls, the rollover hour, or the scoring distances, edit the settings at the top of `game.js`.
