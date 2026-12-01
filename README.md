# Fudeo agents CDN

Public rendering assets for Fudeo's agents on Superagents, served by jsDelivr straight from this repository.

## Wireframe renderer

Used by the Designer Schermate agent. A canvas is an HTML fragment that loads the renderer and holds the frames:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Fudeo-it/fudeo-agents-cdn@1.1.1/wireframe/wf.css">
<div class="wf-root" data-ix-label="Mostra indici"><div class="wf-canvas">
  <!-- frames: <div><div class="wf-label">…</div><div class="wf-phone" data-wf="100">…</div></div> -->
</div></div>
<script src="https://cdn.jsdelivr.net/gh/Fudeo-it/fudeo-agents-cdn@1.1.1/wireframe/wf.js"></script>
```

- `wf.css` loads the latest Tabler 3 icon font and styles the canvas, the device frame and the component classes: app bar, bottom nav, page title, hero value, section with an optional link, stats, list rows, primary and secondary buttons, segmented control, chips, fields with focus and error states, toggle, bottom sheet and dialog over a scrim, empty state and keyboard.
- `wf.js` adds each frame's status bar and home indicator, fills an empty `.wf-keyboard` with key rows, adds the frame and element index badges (red for duplicates or numbers outside the frame's block), the index switch, labelled with the root's `data-ix-label` ("Mostra indici" when missing), and fits the zoom to the available width, switching a two-column canvas to one column when two would need a zoom below 0.6; a canvas with `data-zoom`, such as a journey, keeps its columns.
- Both hosts render the fragment in a sandboxed iframe that sizes itself to the content: Claude through `show_widget`, Codex through its visualize skill. Both allow `cdn.jsdelivr.net` and forbid `position: fixed`; overlays use `position: absolute` inside their frame. Text outside the frames reads Claude's theme variables, then Codex's, then a grey fallback.

## Versioning

Canvases always pin an exact tag. jsDelivr caches tagged files permanently, so a canvas already shown never changes.

To release a change: commit it, create the next tag (`1.1.1`, `1.2.0`…), push the tag, then update the version in the Designer Schermate playbook in the Superagents knowledge library. Never move or delete a published tag, and never point a canvas at a branch.
