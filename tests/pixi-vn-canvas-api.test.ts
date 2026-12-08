import { transitions } from "@drincs/pixi-vn/canvas";
import { expect, test } from "vitest";

// The Ink handler calls these exit transitions on the real `@drincs/pixi-vn/canvas` module.
// The handler tests mock that module, so this test checks that the installed Pixi'VN version
// still provides them.
test.each(["removeWithDissolve", "removeWithFade", "moveOut", "zoomOut", "pushOut"] as const)(
    "@drincs/pixi-vn/canvas provides transitions.%s",
    (name) => {
        expect(typeof transitions[name]).toBe("function");
    },
);
