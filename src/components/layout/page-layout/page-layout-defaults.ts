import { InjectionToken, type Provider } from "@angular/core";

/**
 * How a `fold-page-layout` shows its title:
 * - `"visible"` (default) — the `<h1>`, its subtitle and description, on screen.
 * - `"hidden"` — the same `<h1>` stays in the page for assistive technology
 *   (a screen-reader user still jumps to it by heading), but takes no room on
 *   screen. For an app whose navigation already says where you are — an active
 *   rail item, a tab — the visible title is a repeat, and it costs a row.
 *   Eyebrow and actions stay visible: they are controls, not a label.
 */
export type FoldPageTitleDisplay = "visible" | "hidden";

/** App-wide defaults for every `fold-page-layout`; a page's own input wins. */
export interface FoldPageLayoutDefaults {
  readonly titleDisplay?: FoldPageTitleDisplay;
}

export const FOLD_PAGE_LAYOUT_DEFAULTS =
  new InjectionToken<FoldPageLayoutDefaults>("FOLD_PAGE_LAYOUT_DEFAULTS");

/**
 * Provide app-wide page-layout defaults once at bootstrap.
 *
 * Hiding titles app-wide is accessible only if the browser tab names the page
 * (route `title`) and the navigation marks the current place
 * (`aria-current`). A detail page — whose title is the name of the thing
 * opened, which no navigation knows — sets `titleDisplay="visible"` back.
 *
 * @example
 * ```ts
 * providers: [provideFoldPageLayoutDefaults({ titleDisplay: "hidden" })];
 * ```
 */
export function provideFoldPageLayoutDefaults(
  defaults: FoldPageLayoutDefaults,
): Provider {
  return { provide: FOLD_PAGE_LAYOUT_DEFAULTS, useValue: defaults };
}
