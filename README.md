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
| `party.html`, `party.js`, `party.css`, `party-clues.js`, `pics/` | Party mode: a separate page for a group on one screen, with its own clues. The daily game does not load or link to any of it |
| `privacy.html` | Privacy page linked from the first and last screens |
| `map.json` | Country outlines (Natural Earth 1:50m via the `world-atlas` package, public domain) |
| `relief.jpg` | Terrain picture drawn under the borders (Natural Earth 1:50m shaded relief, public domain) |

## Rules as built

- 5 clues a day, easy to hard, untimed. Same clues for everyone.
- Up to 100 points per clue: full marks within about 50 km (some large regions get a wider radius), then easing off gently: about 90 points at 500 km (300 miles) away, about 50 at 1,200 km, and close to nothing beyond 3,000 km.
- New puzzle at 9pm New York time, all year round.
- One play per day, remembered in the browser (`localStorage`), along with streak and best score.
- Closing the page mid-game resumes at the same clue.

## Party mode

Open `party.html` (for example `https://<your-site>/party.html`) on a laptop connected to the TV, or on one phone passed around.

- 2 to 6 players or teams take turns dropping a pin for the same clue. Pins stay hidden until everyone has had a go, and the order rotates each clue.
- Quick game: 5 clues. Full game: 10 clues. Same scoring as the daily game, and the final clue is worth double.
- Turn timer: 20, 30 (default) or 45 seconds, or off. It starts when the player taps the "Next up" cover. At zero, a pin already on the map is locked in; no pin scores nothing.
- Each game includes picture clues (1 in a quick game, 2 in a full one): a photo plus a hint. Tap the photo to see it full screen.
- The 39 clues in `party-clues.js` (32 text, 7 picture) are not in the daily bank. Clues already played on a device are skipped until a group runs out, so three full games in a row are all new.
- A game in progress survives a refresh ("Carry on with the game in progress"). It uses its own saved data and never touches daily results or streaks.
- The daily game has no link to it; share the address with whoever is hosting.

### Photo credits

The photos in `pics/` are from Wikimedia Commons, resized to 1280 pixels, and are used under their Creative Commons licences. The credit is also shown in the game with each answer.

| File | Photographer | Licence |
| --- | --- | --- |
| `san-gimignano.jpg` | Chensiyuan | CC BY-SA 4.0 |
| `carcassonne.jpg` | Chensiyuan | CC BY-SA 4.0 |
| `positano.jpg` | JeCCo | CC BY 4.0 |
| `pfalzgrafenstein.jpg` | Jörg Braukmann | CC BY-SA 4.0 |
| `ronda.jpg` | Mark Gilbert | CC BY 3.0 |
| `reims.jpg` | Gennadii Saus i Segura | CC BY-SA 4.0 |
| `sirmione.jpg` | Josep M. Gracia | CC BY-SA 4.0 |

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
