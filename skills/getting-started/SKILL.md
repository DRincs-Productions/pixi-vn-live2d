---

name: pixi-vn-live2d
description: Install and use @drincs/pixi-vn-live2d in Pixi'VN projects. Covers Cubism runtime setup, registering the render pipe, loading model sources, Live2D readiness, positioning, expressions, motions and saved state. For Live2D commands in .ink files, also read pixi-vn-live2d-ink. Installation, Cubism runtimes and Live2DPlugin registration are in its setup.md file; check your work with the core Vite endpoints and the window.pixiVN testing bridge.
---

# Pixi'VN Live2D

`@drincs/pixi-vn-live2d` integrates `untitled-pixi-live2d-engine` with Pixi'VN's
canvas and save system. Use the `Live2D` class from the root entry point for game
elements. The raw `Live2DModel` exported by `/core` does not implement this wrapper's
Pixi'VN positioning or memory integration.

For Ink commands, read [pixi-vn-live2d-ink](../ink/SKILL.md).
Use the base Pixi'VN skills when the task concerns general canvas, assets or saves.

## Setup

Most projects are created with `npm create pixi-vn@latest`; `npm create pixi-vn@latest add live2d`
adds this package already wired up (runtime scripts, plugin registration), and the project's own
`AGENTS.md`/README describes its folders — read that first. Installation, the Cubism runtime scripts,
the **required side-effect import** and the `Live2DPlugin` registration are in **`setup.md`** (in this
skill folder): read it to add the package by hand or when models don't render or saves fail to load.



## Sources and readiness

`source` is required: a URL for the model settings file (`.model.json` or
`.model3.json`), or an alias registered with Pixi's `Assets`. Register the settings
URL, not an individual texture or `.moc3` file. Preserve the relative URLs to the
model's textures, motions and expressions; cross-origin hosting must permit requests.
The factory loads model resources itself; `Assets.add` only registers the alias.

```ts
import { Assets, canvas } from "@drincs/pixi-vn";
import { Live2D } from "@drincs/pixi-vn-live2d";

Assets.add({ alias: "avatarModel", src: "/models/avatar/avatar.model3.json" });

const model = new Live2D({
    source: "avatarModel",
    anchorMode: "drawable",
    xAlign: 0.5,
    yAlign: 1,
    scale: 0.3,
});
await model.ready;
canvas.add("avatar", model);
```

`new Live2D(...)` starts asynchronous loading. Container properties passed in the
constructor are applied after loading. Await `ready` before adding the model to
the stage, inspecting dimensions, or calling engine methods. Errors reject `ready`.
`await Live2D.create(options)` constructs and awaits readiness in one call.
Neither anchor mode removes the need to wait for loading.

## Positioning

The default `anchorMode` is `"canvas"`, matching the engine. `"drawable"` resolves
the anchor against drawable geometry instead of the model's internal canvas.
These modes can produce different offsets; choose explicitly when alignment must
follow the visible figure.

Use `xAlign`/`yAlign` or `align` to align through Pixi'VN, without requiring an
explicit anchor. They can be constructor options or assigned later:

```ts
model.xAlign = 0.5;
model.yAlign = 1;
// Equivalent combined assignment:
model.align = { x: 0.5, y: 1 };
```

For direct anchor positioning, use an explicit anchor and pixel position:

```ts
model.anchor.set(0.5, 1);
model.position.set(canvas.width / 2, canvas.height);
```

`percentagePosition`/`percentageX`/`percentageY` position by screen percentage;
`align` additionally accounts for the element's dimensions. Assigning `x`, `y`
or `position` switches to pixel positioning.

Some models expose canvas fallback dimensions until the first render, even after
`ready`. The wrapper schedules an alignment refresh after rendering for `align`,
`xAlign` and `yAlign`. Do not calculate a permanent position by subtracting initial
`width`/`height` from the screen size. For the wrapper's own implementation, inspect
`getSuperPivot` and `reloadAlignAfterDrawableBoundsUpdate`; the proposed upstream
`drawableBoundsUpdated` event is not a required or assumed engine API.

## Expressions, motions and interaction

```ts
const avatar = canvas.find<Live2D>("avatar");
if (avatar) {
    await avatar.expression("smile"); // expression name or numeric index
    await avatar.motion("Idle", 0); // motion group and optional index
    avatar.stopMotions();
}
```

Use Pixi'VN 1.10 or later to combine a native model motion with a saved Anime.js
canvas sequence. For example, after adding the avatar to the canvas:

```ts
canvas.animate(
    avatar,
    { x: [canvas.width * 0.3, canvas.width * 0.7, canvas.width * 0.3] },
    { duration: 4, ease: "linear", loop: true },
);
```

Canvas sequence durations are in seconds. The Cubism motion started by
`avatar.motion("Idle", 0)` continues to run while the canvas moves the model.

Names and case come from the model's settings. Omitting the motion index chooses
a random motion in the group. The inherited `motion` signature accepts priority
and options such as `sound`, `volume`, `expression` and `resetExpression`.
Awaiting `motion` starts/loads the requested motion; it does not represent waiting
for the animation to finish. Inspect the installed engine types for advanced APIs
such as `parallelMotion`, `focus`, and completion callbacks.

The wrapper supports Pixi'VN listener handling through `on(...)`: the component
instance is appended to handler arguments, and an explicit listener context is
preserved. For model hit areas, use the engine's `hit` event and configured hit
testing; for Pixi pointer events, configure `eventMode` as appropriate.

## Check your work

The package has no Vite endpoints or testing bridge of its own; use the core ones (see the core
`pixi-vn` skill):

- **Asset aliases:** `GET /__pixi-vn/assets/manifest` on the running dev server (or the generated
  `assetAliasIds` in the core keys file) lists the model aliases you can use as a `Live2D` source.
  With ink, `GET /__pixi-vn-ink/hashtag-commands` lists the registered Live2D commands.
- **Running game:** `window.pixiVN` (the core `Game.testing` bridge) drives the story to the step that
  shows the model; `(await window.pixiVN.Game.exportGameState()).canvasData.elements[alias]` shows its saved
  memory (source, position, expression, motion) — the state that will be restored from a save.
- **What it looks like:** take a screenshot (e.g. Chrome DevTools MCP `take_screenshot`) and check the
  console and network requests for a missing Cubism runtime global or model files.

## Saved state and verification

`Live2D` provides `Live2DMemory`, including its source, container/positioning state,
current expression and motion state. Keep model source aliases resolvable when a
save is restored, and import the root package before restoration. Let Pixi'VN
export/restore canvas state rather than serializing the raw runtime object.
Callbacks and ticker objects are not serializable factory options.

For browser issues, inspect missing runtime globals, resource requests and console
errors before adjusting layout. The development playground's `base` and
`alignment-tests` labels cover positioning in a real renderer. See the project's
AGENTS.md and package scripts for local verification commands. Browser automation
can use Pixi'VN's testing bridge only if the installed Pixi'VN version supports it.
