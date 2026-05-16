# MiGuide - Xiaomi Product Helper

A small React app that helps a customer pick a Xiaomi product based on what they actually need. Users describe a use case in plain words and MiGuide replies with a suggested phone, tablet, or smart home device, plus a short reason why it fits.

The recommendation rules run locally in the browser, so no API key, backend, or paid service is required to run the demo.

## Live Demo

Live build deploys from the `main` branch via GitHub Pages.

After Pages is enabled on the repo, the site will be available at:
`https://daretoleapp.github.io/miguide-xiaomi-product-helper/`

## Preview

Desktop layout:

![Desktop preview](docs/screenshots/desktop.png)

Mobile layout:

![Mobile preview](docs/screenshots/mobile.png)

## Features

- Chat-style product helper with sample prompts
- Suggests a phone, tablet, or smart home device based on the question
- Returns a short reason for the recommendation and a runner-up option
- Curated list of Xiaomi products as the "memory" of the helper
- Responsive layout for desktop and mobile
- No backend, no API keys, no tracking

## Tech Stack

- React 19
- Vite 8
- Plain CSS

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Project Structure

```text
src/
  App.jsx       Helper interface and recommendation rules
  App.css       Page styling
  index.css     Base styles
docs/
  screenshots/  Preview images used in this README
```

## How the Recommendation Works

Each product carries a small set of tags such as `camera`, `gaming`, `automation`, or `air`. When a user sends a message, MiGuide scores every product based on how many tags appear in the text, then returns the highest scoring product and one runner-up.

The logic is deliberately simple. It is meant to demonstrate UI thinking and product framing, not to replace a real recommendation system.

## Possible Next Steps

- Connect to a real Xiaomi product feed
- Add a product comparison view
- Add Indonesian and English language toggle
- Persist chat history across sessions
- Replace the rule-based scorer with an actual model

## Disclaimer

This is an independent portfolio project and is not affiliated with Xiaomi. Product names are used only as examples.
