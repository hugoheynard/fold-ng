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
 * Status-tint contract.
 *
 * A callout writes `<status>-text` on `<status>-surface`, a translucent tint
 * that darkens whatever it lands on. Checking the ink against the bare page is
 * not enough: the tint takes the last tenths away.
 *
 * Covers the themes that hold the contract on every ground. Umbra, lumen,
 * bubbly and titan still have pairs under the floor: add each theme here when
 * its inks are fixed, never lower the floor.
 */

const AA_BODY = 4.5;
const STATUSES = ["info", "warning", "alert", "success"] as const;
const GROUNDS = ["bg-page", "surface-card", "surface-sunken"] as const;
const THEMES = ["navi", "poster"] as const;

const refs = primitiveHexes();
const semantic = readTokenCss("semantic.css");

describe("status-tint contrast contract", () => {
  for (const theme of THEMES) {
    const block = cssBlock(semantic, `[data-theme="${theme}"]`);

    for (const status of STATUSES) {
      // Regression: navi's warning callout read at 4.41:1 on the page.
      it.each(GROUNDS)(
        `${theme}: ${status}-text is legible on its tint over %s`,
        (ground) => {
          const page = resolve(roleValue(block, "bg-page"), refs, {
            r: 0,
            g: 0,
            b: 0,
          });
          const under = resolve(roleValue(block, ground), refs, page);
          const tint = resolve(
            roleValue(block, `${status}-surface`),
            refs,
            under,
          );
          const ink = resolve(roleValue(block, `${status}-text`), refs, tint);
          expect(contrast(ink, tint)).toBeGreaterThanOrEqual(AA_BODY);
        },
      );
    }
  }
});
