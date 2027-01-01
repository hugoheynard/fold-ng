import { describe, it, expect } from "vitest";
import {
  contrast,
  cssBlock,
  primitiveHexes,
  readTokenCss,
  resolve,
  roleValue,
} from "./color-math";

/**
 * Poster's status texts, on their OWN tint (WCAG 1.4.3).
 *
 * The other specs hold a status against the page; a callout or a soft button
 * lays the text on `<role>-surface`, over the page or a card. The ice ground is
 * darker than the paper of the light themes, which cost the alert text its
 * 4.5:1 when it borrowed their red.
 */
const TEXT = 4.5;
const WHITE = { r: 255, g: 255, b: 255 };
const refs = primitiveHexes();
const poster = cssBlock(readTokenCss("semantic.css"), '[data-theme="poster"]');

describe("poster · status text on its own tint", () => {
  for (const ground of ["bg-page", "surface-card"]) {
    const behind = resolve(roleValue(poster, ground), refs, WHITE);
    for (const role of ["primary", "info", "warning", "alert", "success"]) {
      it(`${role}-text clears 4.5:1 on ${role}-surface, over ${ground}`, () => {
        const tint = resolve(
          roleValue(poster, `${role}-surface`),
          refs,
          behind,
        );
        const ink = resolve(roleValue(poster, `${role}-text`), refs, tint);
        const ratio = contrast(ink, tint);
        expect(ratio, `${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(TEXT);
      });
    }
  }
});
