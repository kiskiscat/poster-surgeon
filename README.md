# Poster Surgeon

Give a struggling gig poster three considered edits.

[Open the live demo](https://kiskiscat.github.io/poster-surgeon/)

![Poster Surgeon running in Chromium](docs/preview.png)

## Repair the proof

Apply each of the three corrections to the concert poster. Switch between the original and the edited proof and compare the reported contrast, measure and leading.

## Run locally

Tested with Node.js 26.12 and pnpm 12.15. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local app](http://127.0.0.1:5315/). The app runs locally in the browser. The repository includes its visual assets.

## How it works

The same proof settings drive both CSS and the measurement readout. Contrast is calculated from relative luminance of the actual grayscale ink and paper. Start with [src/proof.ts](src/proof.ts).

## Checks

Tests check that the contrast increases and that leading can change independently. The browser applies all three edits and compares both versions. Playwright runs the scenario at desktop width and at 375 pixels. Stop the development server before the browser check so its port is available.

```sh
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm build` includes strict TypeScript checking. Individual component checks are in [tests](tests), and the browser journey is in [e2e/session.spec.ts](e2e/session.spec.ts).

## Scope

Line measure is a CSS width limit in ch. The actual character count varies with the viewport.

React · Vite · TypeScript. The heading typeface is Barlow Condensed, distributed locally under the [SIL Open Font License](public/fonts/OFL.txt). Code style follows selected naming and typing conventions from the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).
