# Experiment demos: Turk & Phillips, agreement attraction in scene description

A static website that runs PCIbex demos of the four experiments and the verb codability
norming study in Turk & Phillips, *When do attractors attract? Controller viability gates
agreement attraction*. `index.html` links to each demo and shows the paper's figures of
its displays and trial structure.

The demos run entirely in the browser. They need no server, send nothing anywhere, and
record nothing beyond the open tab: each one stops on a final page that never advances,
so PennController never uploads recordings or sends results.

| Path | Content |
|---|---|
| `index.html` | landing page |
| `figures/` | paper Figures 2, 3, 6, 7, 11, 12 and 16 as PNG |
| `experiment1/` ... `experiment4/`, `codability_norming/` | one demo each; open `experiment.html?static=1` |
| `build_site.py` | rebuilds the demo folders and `figures/` |
| `.nojekyll` | tells GitHub Pages to serve the files as they are |

## Publishing on GitHub Pages

1. Create a public repository on GitHub and push the contents of this folder to its `main`
   branch.
2. In the repository, open Settings, then Pages, and set Source to "Deploy from a branch",
   branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repository>/`.

The `?static=1` in each demo link puts PCIbex in static mode. Without it the page tries
to reach a PCIbex server.

## Testing locally

```
python3 -m http.server 8000
```

then open http://localhost:8000 in Chrome.

## Rebuilding

The demos are built from the PCIbex projects in
`../zenodo/agreement_attraction_experiments/`, and the figures from
`../jml_submission/figures/`. After changing a project, run

```
python3 build_site.py <folder of a PCIbex Farm standalone download>
```

The standalone download ("Download standalone version" on PCIbex Farm)
supplies the Ibex framework files in `www/` and `other_includes/`. Figures are converted
with `mutool` (MuPDF).

The Experiment 1 speech audio was generated with ElevenLabs (elevenlabs.io) by
`make_audio.py` in `../zenodo/agreement_attraction_experiments/experiment1/`.

## Images

The Experiment 1 and 2 pictures are adapted from Momma and Ferreira (2019) and use
drawings from the UCSD International Picture Naming Project (Székely et al., 2004, 2005).
