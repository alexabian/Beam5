# Beam5 — first implementation milestone

Beam5 is a browser-native, local-first projection design instrument. This milestone delivers the foundation requested in the brief: a strict TypeScript Vite application, dark three-panel editor, Canvas 2D render surface, editable procedural shape and pattern layers, local project persistence, and clean fullscreen projection output.

## Architecture

React owns editor UI and interaction; Zustand keeps serializable editor state; the Canvas 2D renderer composites a scene from serializable layer data; `localStorage` is an intentionally small Phase 1 persistence adapter. Its isolated module can be replaced with IndexedDB in the asset milestone without affecting the editor. Projects carry a version so migrations can be added at the persistence boundary.

Canvas 2D is the renderer for this initial release because it is universally browser-supported, needs no native dependency, and is well-suited to the two procedural layer types implemented here. The renderer consumes data rather than React components, keeping the future migration path to PixiJS/WebGL clear for higher layer counts, video, masks, and projective calibration.

## Folder structure

```
src/
  components/   editor panels
  persistence/  browser storage boundary
  renderer/     independent compositing canvas
  state/        Zustand state and project factories
  types/        serializable, versioned project model
```

## Run

Use `npm.cmd install`, then `npm.cmd run dev`. Run `npm.cmd test` for the core project-state tests and `npm.cmd run build` for the production build.

## Milestone scope

Implemented: central render canvas, one editable ellipse/rectangle shape, grid/dots/scanline patterns, layer selection and ordering display, inspector transform/color/opacity/blend controls, autosave/manual save, low-lumen visual state, keyboard shortcuts (`F`, `B`, `Space`), and fullscreen clean projection mode.

Next: IndexedDB-backed projects/assets, layer drag/handles, animation clock, scenes, four-corner WebGL calibration, and masks.
