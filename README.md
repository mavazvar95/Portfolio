# Miguel Ángel Vázquez Varela

[Visit the portfolio](https://mavazvar95.github.io/Portfolio/)

Transport modelling, mobility data and interactive maps. This site includes selected projects, professional experience and a small Python experiment comparing travel times by bus, bike and metro.

## Develop locally

Run these commands from the root of the repository with Python 3.

```sh
python3 src/build.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local site](http://127.0.0.1:8000/). The standard build only needs the Python standard library. It also generates two standalone previews that Git ignores.

## Update the portfolio

- Edit personal projects and the career timeline in `src/content.py`. The professional project index is generated from `src/professional.py`, which also reuses the Aimsun project descriptions in `src/content.py`.
- Edit the page structure in `src/page.html` and the opening animation in `src/waves.js` and `src/waves.css`.
- The example in `src/commute.py` uses illustrative travel times. The build evaluates all 32 input combinations. Keep the displayed snippet in `src/page.html` consistent with the calculation.
- Run the build, preview the result, then commit the source and updated `docs/` files together. GitHub Pages serves `docs/` from `main`.

Everything committed to this repository is public, including source files outside the published site.

## Credits

The site includes local copies of Manrope, IBM Plex Mono and Newsreader. Their SIL Open Font License files are under `docs/`. Road data © Sistema Cartográfico Nacional, IGN Redes de Transporte, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recoloured and generalised. The interactive charging example includes route information, terrain credits and a link to the methodology.
