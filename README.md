# World Cup Glory V2

A retro Championship Manager-style World Cup squad builder and tournament simulator.

## V2 features

- Starting XI selection
- Formation and style choices
- Captain bonus
- Save / continue tournament
- Richer live text commentary
- Player ratings
- Morale
- Injuries
- Editable squad database

## How to update your live GitHub Pages site

Upload these files over the existing files in your repository:

- `index.html`
- `style.css`
- `script.js`
- `data.js`
- `README.md`

Commit the changes. GitHub Pages will update automatically.

## Editing squads

Open `data.js`.

Player format:

```js
{
  name: "Harry Kane",
  pos: "FWD",
  atk: 92,
  def: 48,
  pas: 83,
  ldr: 92,
  sta: 82,
  morale: 82
}
```
