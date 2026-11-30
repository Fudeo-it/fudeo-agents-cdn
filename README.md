# Fudeo agents CDN

Public rendering assets for Fudeo's agents on Superagents, served by jsDelivr straight from this repository.

## Wireframe renderer

Used by the Wireframe Designer agent. A canvas is an HTML fragment that loads the renderer and holds the frames:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Fudeo-it/fudeo-agents-cdn@1.0.1/wireframe/wf.css">
<div class="wf-root" data-ix-label="Mostra indici"><div class="wf-canvas">
  <!-- frames: <div><div class="wf-label">…</div><div class="wf-phone" data-wf="100">…</div></div> -->
</div></div>
<script src="https://cdn.jsdelivr.net/gh/Fudeo-it/fudeo-agents-cdn@1.0.1/wireframe/wf.js"></script>
```

- `wf.css` loads the Tabler icon font and styles the canvas, the device frame and the content classes.
- `wf.js` adds each frame's status bar and home indicator, the frame and element index badges, the index switch, labelled with the root's `data-ix-label` ("Show indices" when missing), and fits the zoom to the available width.

## Versioning

Canvases always pin an exact tag. jsDelivr caches tagged files permanently, so a canvas already shown never changes.

To release a change: commit it, create the next tag (`1.0.1`, `1.1.0`…), push the tag, then update the version in the agent instructions. Never move or delete a published tag, and never point a canvas at a branch.
