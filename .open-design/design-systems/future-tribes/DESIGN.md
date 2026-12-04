# Future Tribes Design System

> The light visual system extracted from the Future Tribes React and Vite app.

## Rules

- Use the CSS variables in `tokens.css` for colors.
- Keep the dashboard structure aligned to the supplied reference: dark icon rail, light workspace, rounded pastel metric cards, and clear data hierarchy.
- Use the existing app components where appropriate. Mark new dashboard components with `data-od-component="new:<Name>"`.

## Colour

- `--orange`: #f47c20
- `--ink`: #111315
- `--navy`: #0b2d4a
- `--muted`: #58636b
- `--line`: #e3e7e8
- `--paper`: #f5f5f5
- `--navy-deep`: #061d31
- `--page`: #fff
- `--blue`: #0ea5e9
- `--card-dark`: #0a2238

## Typography

- Use the app's Bricolage Grotesque display font and system sans-serif fallbacks.

## Components

- **PageLayout** (`src/components/SiteLayout.jsx`)
- **PageRoute** (`src/components/PageRoute.jsx`)
- **SiteHeader** (`src/components/SiteLayout.jsx`)
- New dashboard components should use the `new:` component marker.