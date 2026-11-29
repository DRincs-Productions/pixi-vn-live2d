# Pixi'VN Live2D: setup

Part of the `pixi-vn-live2d` skill — read `SKILL.md` (the index) first. Projects created with `npm create pixi-vn@latest add live2d` are already set up as described here.

## Install and initialize

In a project created with `create-pixi-vn`, use `npm create pixi-vn@latest add live2d` (adds the dependency and registers the plugin). Otherwise install manually:

```sh
npm install @drincs/pixi-vn-live2d untitled-pixi-live2d-engine
```

The package requires `@drincs/pixi-vn` >= 1.5.13 and an engine version compatible
with its `^1.3.5` peer range. Ink and Zod are optional for TypeScript-only usage.

Load the external Cubism runtime before the application module imports the engine:
Cubism 2 models need the legacy `live2d.min.js`, while modern models need
`live2dcubismcore.min.js`. Use the runtime matching the model's export and follow
its distribution/license requirements. The repository's `playground/index.html`
shows both script tags; an app only needs the runtimes for its models.

Import the wrapper during startup so its `RegisteredCanvasComponents` registration
exists before restoring saves. Register `Live2DPlugin` before creating the Pixi
renderer, using the same PixiJS instance as Pixi'VN:

```ts
// main.ts, after the required runtime scripts have loaded
import "@drincs/pixi-vn-live2d";
import { Game } from "@drincs/pixi-vn";
import { extensions } from "@drincs/pixi-vn/pixi.js";
import { Live2DPlugin } from "@drincs/pixi-vn-live2d/core";

extensions.add(Live2DPlugin);
await Game.init(document.body, { width: 1920, height: 1080 });
```

## Related

- `SKILL.md` (this skill's index) — using the component, checking your work.
- `pixi-vn` (core skill set, its `setup.md` file) — `Game.init` and the rest of the boot sequence.
