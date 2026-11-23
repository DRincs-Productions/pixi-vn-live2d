# Live2D integration for Pixi’VN

<p align="left">
  <a href="https://www.npmjs.com/package/@drincs/pixi-vn-live2d" rel="noopener noreferrer nofollow"><img src="https://img.shields.io/npm/v/@drincs/pixi-vn-live2d?label=version" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@drincs/pixi-vn-live2d" rel="noopener noreferrer nofollow"><img src="https://img.shields.io/npm/dm/@drincs/pixi-vn-live2d" alt="npm downloads per month"></a>
  <a target="_blank" href="https://www.jsdelivr.com/package/npm/@drincs/pixi-vn-live2d" rel="noopener noreferrer nofollow"><img alt="jsDelivr hits (npm)" src="https://img.shields.io/jsdelivr/npm/hm/@drincs/pixi-vn-live2d?logo=jsdeliver"></a>
  <a href="https://www.npmjs.com/package/@drincs/pixi-vn-live2d" rel="noopener noreferrer nofollow"><img alt="NPM License" src="https://img.shields.io/npm/l/@drincs/pixi-vn-live2d"></a>
  <a target="_blank" href="https://discord.gg/E95FZWakzp" rel="noopener noreferrer nofollow"><img alt="Discord" src="https://img.shields.io/discord/1263071210011496501?color=7289da&label=discord"></a>
</p>

`@drincs/pixi-vn-live2d` is a lightweight wrapper around [`untitled-pixi-live2d-engine`](https://github.com/Untitled-Story/untitled-pixi-live2d-engine), designed specifically to integrate **Live2D** models into **Pixi’VN** projects.

The library provides Pixi’VN-friendly abstractions for using Live2D models inside visual novels, making it easier to load, manage, and display Live2D content within the Pixi’VN ecosystem.

## Installation

In a Pixi’VN template created with `create-pixi-vn`, add the package and its setup with:

```npm
npm create pixi-vn@latest add live2d
```

To install it manually in an existing JavaScript project:

```npm
npm install @drincs/pixi-vn-live2d
```

## Example

```ts
import { canvas } from "@drincs/pixi-vn";
import { extensions } from "pixi.js";
import { Live2DPlugin } from "@drincs/pixi-vn-live2d/core";
import { Live2D } from "@drincs/pixi-vn-live2d";

// Register the Live2D render pipe before creating the Pixi'VN canvas application
extensions.add(Live2DPlugin);
Assets.add({ alias: "haru", src: "https://example.com/model/model3.json" });

const live2d = new Live2D({ source: "haru" });
await live2d.ready;
live2d.anchor.set(0.5);
live2d.x = canvas.width / 2;
live2d.y = canvas.height;

live2d.motion("Idle");

canvas.add("live2d", live2d);
```

## Build

To build the library, run the following command:

```bash
npm run build
```

## Agent Skills

Pixi’VN Live2D includes [Agent Skills](https://www.skills.sh/) for AI coding assistants,
covering the TypeScript integration and Ink commands.

**Codex**:

```bash
npx skills@latest add DRincs-Productions/pixi-vn-live2d@latest --skill '*' --agent codex -g -y
```

**Claude Code**:

```bash
npx skills@latest add DRincs-Productions/pixi-vn-live2d@latest --skill '*' --agent claude-code -g -y
```

**Other agents (Universal)**:

```npm
npx skills@latest add DRincs-Productions/pixi-vn-live2d@latest --skill '*' --agent universal -g -y
```

Available skills:

- [pixi-vn-live2d](skills/getting-started/SKILL.md) — runtime setup, model loading,
  positioning, expressions, motions and saved state.
- [pixi-vn-live2d-ink](skills/ink/SKILL.md) — registering and using Live2D Ink
  commands, source aliases and entrance/exit transitions.
