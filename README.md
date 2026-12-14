# macOS Portfolio — Rajath Vinod

An interactive macOS-inspired developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zustand**.

## Features

- **Boot Sequence**: Interactive 3D laptop power-on animation, fullscreen launch, startup chime, pixel-art avatar loader, and animated cursive "hello" SVG (plus a skip option).
- **macOS Desktop Environment**: Draggable desktop icons, right-click desktop context menu, customizable wallpapers, display brightness control, Apple Menu (`About This Mac`, `Lock Screen`, `Restart`), and Control Center.
- **Window Manager**: Drag, resize, minimize, maximize, edge-snap (left / right / full), cascading window placement, and active/inactive traffic-light states.
- **Spotlight Search (`Cmd/Ctrl + Space`)**: Keyboard-navigable search across apps, portfolio sections, and files.
- **Interactive Apps**:
  - **Safari**: Portfolio site with 1-click dev server launch, bookmarks bar, and integrated `Resume.pdf` viewer.
  - **VS Code**: Syntax-highlighted resume & project explorer powered by Shiki with an integrated terminal (`npm run dev`).
  - **Terminal**: Interactive zsh-style shell (`help`, `neofetch`, `ls`, `cat`, `open`, `code .`, command history).
  - **Finder**: Working sidebar navigation (`Desktop`, `Applications`, `Documents`, `Downloads`, `Recents`, `AirDrop`).
  - **Notes**: Multi-note editor with `localStorage` persistence and direct email composer.
  - **Preview**: Image viewer with zoom and rotation controls.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

Configured with `output: "export"` in `next.config.ts` and deployed automatically to GitHub Pages via `.github/workflows/nextjs.yml`.
