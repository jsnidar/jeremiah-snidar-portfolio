# Jeremiah Snidar Portfolio

A React 19 portfolio built with Vite and React Bootstrap.

## Requirements

- Node.js 26.x LTS, version 26.15.0 or newer
- npm 11 or newer

The repository includes `.nvmrc`, while `.npmrc` makes npm reject unsupported Node versions. With nvm installed, run:

```sh
nvm install
nvm use
```

## Development

```sh
npm install
npm start
```

The development server runs at the URL printed by Vite.

## Verification

```sh
npm run verify
```

This runs lint, tests, a production build, and the npm security audit. The same checks run in `.github/workflows/ci.yml` on Node 26.

## Production build

```sh
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deployment routing

The included `public/_redirects` file supports single-page application routing on Netlify-compatible hosts. `netlify.toml` selects the current patched Node 26 line, but applies only when this repository is deployed through Netlify. Other hosts need equivalent Node 26 and TLS policy configuration.
