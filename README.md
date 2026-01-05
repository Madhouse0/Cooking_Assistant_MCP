# Cooking Assistant

>A small Node.js toolkit for recipe conversions, scaling, and simple recipe lookup.

## Features

- Convert units and densities between systems (see `utils/units.js`, `utils/density.js`).
- Scale recipes and ingredients (`tools/scaleRecipes.js`).
- Find and retrieve recipes from the local dataset (`tools/findRecipes.js`, `tools/getRecipe.js`).
- Simple cooking timer utility (`tools/cookingTimer.js`).

## Requirements

- Node.js 14+ (CommonJS project)

## Install

Install dependencies:

```
npm install
```

## Run the app

Start the server (if used):

```
node server.js
```

Or run individual tools directly, for example:

```
node tools/findRecipes.js
node tools/getRecipe.js
node tools/scaleRecipes.js
node tools/convertUnits.js
```

Note: Each tool reads from `data/recipes.json` or the `tools/` and `utils/` modules. Inspect the top of each tool for expected CLI arguments and usage examples.

## Project Layout

- `server.js` — optional server/entry point.
- `package.json` — npm metadata and dependencies.
- `data/recipes.json` — recipe dataset.
- `tools/` — command-line tools (scaling, finding, conversion, timer).
- `utils/` — shared utilities (`units.js`, `density.js`).

## Contributing

Contributions welcome — open an issue or send a PR with small, focused changes.
