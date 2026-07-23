# ActionAid Mission Intelligence

Concept website and interactive product demo developed by Streetbeat for
ActionAid International Italia ETS.

The presentation uses verified public figures from ActionAid’s 2025 Social
Report. Recommendations, alerts and forecasts inside the workspace are
explicitly labelled as illustrative scenarios.

## Routes

- `/` — product vision and sales presentation
- `/demo` — interactive ActionAid Mission Intelligence workspace

## Local development

Requires Node.js 22+ and pnpm.

```bash
pnpm install
pnpm run dev
pnpm test
pnpm run lint
```

## GitHub Pages

```bash
NEXT_PUBLIC_BASE_PATH=/streetbeat-actionaid-mission-intelligence pnpm run build:pages
```

The workflow in `.github/workflows/deploy-pages.yml` deploys the static export
after every push to `main`.

## Sources and assets

- ActionAid Bilancio Sociale 2025
- ActionAid official website and brand assets
- Streetbeat official logo and typography assets

This is a proposal concept, not an operational ActionAid system. Confirm image
reuse rights before using official ActionAid photography beyond the sales
prototype.
