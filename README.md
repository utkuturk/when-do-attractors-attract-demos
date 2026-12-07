# Experiment demos: Turk & Phillips, agreement attraction in scene description

A static website that runs PCIbex demos of the four experiments and the verb codability norming study in Turk & Phillips, *When do attractors attract? Controlling variability in agreement attraction in production*. `index.html` links to each demo and shows the paper's figures of its displays and trial structure.

The demos run entirely in the browser, and do not send data, results or recording to any server.

| Path | Content |
|---|---|
| `index.html` | landing page |
| `figures/` | paper Figures 2, 3, 6, 7, 11, 12 and 16 as PNG |
| `experiment1/` ... `experiment4/`, `codability_norming/` | one demo each; open `experiment.html?static=1` |
| `build_site.py` | rebuilds the demo folders and `figures/` |

The `?static=1` in each demo link puts PCIbex in static mode. Without it the page would try to reach a PCIbex server, and send data.

The Experiment 1 and 2 pictures are adapted from Momma and Ferreira (2019) and use drawings from the UCSD International Picture Naming Project (Székely et al., 2004, 2005). No proprietary image is shared.
