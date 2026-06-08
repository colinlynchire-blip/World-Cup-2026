# World Cup Glory

A retro Championship Manager-style World Cup squad builder and tournament simulator.

## Upload to GitHub Pages

Upload these files to the root of a GitHub repository:

- `index.html`
- `style.css`
- `script.js`
- `data.js`
- `README.md`

Then enable **Settings → Pages → Deploy from branch → main → / root**.

## Editing squads

Open `data.js`.

Each team has:

- `name`
- `group`
- `rating`
- `players`

Player format:

```js
["Player Name", "Position", rating]
```

Positions are:

- GK
- DEF
- MID
- FWD

## Prototype notes

This is a kick-off prototype with editable starter data. Real confirmed final squads can be added by replacing the player arrays in `data.js`.
