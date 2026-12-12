# MMK · Interactive Star Atlas

A small, self-contained web app: a hand-plotted night sky you can explore.

![Preview](https://img.shields.io/badge/status-ready-brightgreen)

## What it is

A dark, premium-feeling star atlas — no build step, no dependencies, no network.

- **Living sky** — a canvas starfield with ~400 twinkling stars, soft nebula
  washes, a milky-way band and a vignette, all hand-drawn in code.
- **Shooting stars** — gold and ice-blue meteors drift through the sky every
  few seconds (toggle with the `Meteors` pill).
- **Six constellations** — Orion, Ursa Major, Cassiopeia, Cygnus, Scorpius
  and Lyra, plotted by hand from real asterisms with accurate names and
  magnitudes.
- **Explore** — hover to preview a constellation, click it (or its entry in
  the index) to open the field guide: the myth, the brightest star, distance,
  best season, and a list of every star in the plot.
- **Parallax** — the sky drifts gently with your cursor; the SVG layer
  moves more than the background for depth.
- **Keyboard friendly** — `←`/`→` browse constellations, `Esc` closes the
  panel, `N` toggles star names.

## How to run

Everything is static. From this folder:

```sh
python3 -m http.server 8080
# then open http://localhost:8080
```

or just open `index.html` in a browser.

## Files

| File           | Role                                          |
| -------------- | ---------------------------------------------- |
| `index.html`   | Markup & shell                                 |
| `styles.css`   | Dark, glassy, responsive design                |
| `app.js`       | Starfield, meteors, parallax, constellation SVG, panels |

## Notes

Star positions and asterisms are artistic approximations for a beautiful
figure, not an accurate sky chart. Brightest stars, distances and magnitudes
are real (sources: [Wikipedia](https://en.wikipedia.org), EarthSky,
Britannica). Designed for landscape and portrait; falls back to a bottom
index bar on small screens.
