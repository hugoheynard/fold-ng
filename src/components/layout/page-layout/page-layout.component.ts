import {
  booleanAttribute,
  Component,
  computed,
  contentChild,
  Directive,
  inject,
  input,
} from "@angular/core";
import {
  FOLD_PAGE_LAYOUT_DEFAULTS,
  type FoldPageTitleDisplay,
} from "./page-layout-defaults";
import { FoldIconComponent } from "../../foundations/icon/icon.component";
import type { FoldIconName } from "../../foundations/icon/builtin-icons";

/**
 * Marks a custom page title projected into {@link FoldPageLayoutComponent} — put
 * it on inline heading content when the plain `icon` + `title` inputs aren't
 * enough (an avatar, a two-tone title, a live status). It renders inside the
 * page's `<h1>`, so keep it inline and text-like. Its presence switches the
 * header on in place of the input-driven title.
 *
 * @example
 * ```html
 * <fold-page-layout>
 *   <span pageTitle><fold-avatar … /> Acme Records</span>
 * </fold-page-layout>
 * ```
 */
@Directive({ selector: "[pageTitle]", standalone: true })
export class FoldPageTitleDirective {}

/**
 * `<fold-page-layout>` — the vertical scaffold for a settings/admin-style page:
 * an optional `icon` + `title` header with a description slot, an optional
 * top-right actions slot, and a body that stacks its children with a consistent
 * rhythm. Pair it with {@link FoldPageSectionComponent} for grouped sub-sections.
 *
 * **It owns the page gutter, not the width.** The `fold-app-shell` content region
 * is full-bleed (so a page can paint edge-to-edge); this component supplies the
 * themed margins via its own padding, and otherwise **fills whatever width it is
 * given**. It does *not* cap the column — narrowing a block to a readable measure
 * is the content's job (wrap that block in your own max-width container), never
 * the page scaffold's. The *horizontal* gutter is a single token,
 * `--fold-page-gutter` (fluid default `clamp(1rem, 4vw, 2rem)` — 16→32px) —
 * retune it per page/theme, or set it to `0` for a bleeding dashboard. A
 * {@link FoldPageSectionComponent} with `bleed` cancels exactly that token to
 * span the page edge-to-edge (a full-width band amid padded content), so the two
 * never desync — including on the fluid gutter. The *vertical* rhythm between
 * stacked elements is its own token, `--fold-page-gap` (fluid default
 * `clamp(1.25rem, 3vw, 2rem)` — 20→32px, a gentler curve than the gutter),
 * retunable the same way.
 *
 * Content projection:
 * - default slot → the page body (sections, cards, banners…).
 * - `[pageEyebrow]` → the row **above** the title: a {@link FoldBreadcrumbComponent}
 *   trail, a {@link FoldBackLinkComponent}, a kicker label. It is the one header
 *   row the layout does not restyle — a trail and a kicker share no typography,
 *   so what you project keeps its own face. A breadcrumb placed here should name
 *   the **ancestors only** (`[currentPage]="false"`): the page's own `<h1>` is
 *   the current page, and repeating it in the trail is noise. Projecting an
 *   eyebrow alone does **not** switch the header on — an eyebrow without a title
 *   is a label with nothing to label.
 * - `[pageTitle]` ({@link FoldPageTitleDirective}) → a custom title, rendered
 *   inside the `<h1>` in place of the `icon` + `title` inputs, for when a plain
 *   string won't do (an avatar, a two-tone title). Its presence alone switches
 *   the header on.
 * - `[titleBadge]` → an inline pill beside the title (e.g. a status/kind badge).
 * - `[pageSubtitle]` → the line **directly under the title**, set tight against
 *   it: the page's identifying FACTS (a reference, a category, a count), not
 *   prose. It is a different register from `[description]` and that is the whole
 *   reason it exists — a facts line pushed into the description slot reads with
 *   a paragraph's spacing, which is a paragraph's promise. Both can appear: the
 *   facts sit tight, the prose gets its own room below.
 * - `p[description]` → the intro under the title. A **slot**, not a string
 *   input: a description that needs a `<code>`, a link or a second sentence is
 *   the common case, not the exception. It must be a `<p description>` — the
 *   selector is tag-qualified on purpose, so a body child that carries its own
 *   `description` input (e.g. `<fold-page-section description="…">`) is not
 *   swallowed into the header. The layout styles what you project (muted, small,
 *   full column width) so the markup stays yours. Project nothing and the header
 *   is just the title. Cap the line with `--fold-page-desc-measure` on a fluid page.
 * - `[pageActions]` → the top-right header slot (e.g. an export button).
 *
 * ```html
 * <fold-page-layout icon="grid" title="Facturation">
 *   <p description>Abonnement de l'entreprise et gestion des paiements.</p>
 *   <button pageActions>Exporter</button>
 *   <fold-page-section title="Moyens de paiement">…</fold-page-section>
 * </fold-page-layout>
 * ```
 *
 * ## Who owns the scroll
 * The `scroll` input decides whether the page is its own scroll box:
 * - **`flow` (default)** — the page owns **no** scroll; it flows inside its
 *   host's scroll region (typically the `fold-app-shell` content, which owns the
 *   scroll). This is the "never manage scroll again" default — the page just
 *   grows and the shell scrolls, so a shell footer at the end of the content is
 *   always reachable and there is never a page-inside-shell double scrollbar.
 * - **`own`** — the page is its own scroll box (the legacy behaviour):
 *   `overflow-y: auto` + `overscroll-behavior: contain`, filling the height its
 *   frame gives it. Reach for it only when the page must scroll as a self-
 *   contained unit — dropped into a `stage` shell (whose content region does not
 *   scroll) or a bare fixed-height container. See the shell's `scroll` knob and
 *   `docs/scroll.md`.
 *
 * @selector `fold-page-layout`
 */
@Component({
  selector: "fold-page-layout",
  standalone: true,
  imports: [FoldIconComponent],
  // `title` is a heading input — strip the native attribute a static
  // `title="…"` leaves behind, so it never doubles as a browser tooltip.
  host: {
    "[attr.title]": "null",
    "[attr.data-scroll]": "scroll()",
    "[attr.data-separator]": "separator() ? '' : null",
    "[attr.data-header-band]": "headerBand() ? '' : null",
    "[attr.data-header-bleed]": "headerBleed() ? '' : null",
    "[attr.data-title-display]": "resolvedTitleDisplay()",
  },
  templateUrl: "./page-layout.component.html",
  styleUrl: "./page-layout.component.scss",
})
export class FoldPageLayoutComponent {
  /** The page heading (`<h1>`). Omit for a header-less page — or when the page
   *  already carries its `<h1>` elsewhere (e.g. a leading `fold-hero-section`),
   *  so a page never ends up with two top-level headings. */
  readonly title = input<string>();
  /** An optional leading icon shown beside the title. */
  readonly icon = input<FoldIconName>();

  /**
   * Draw a hairline rule under the header, closing it off from the body.
   *
   * Off by default: on a page whose body is a stack of cards, the header is
   * already separated by the page rhythm and a rule would just add ink. Turn it
   * on when the body runs flush against the header — a form, a table, sections
   * with no surface of their own — and the header would otherwise read as the
   * first row of the content.
   */
  readonly separator = input(false, { transform: booleanAttribute });

  /**
   * Break the header out of the page gutter so it spans the layout
   * edge-to-edge. It cancels `--fold-page-gutter-effective` — the gutter the
   * page actually pays — and pays it back as inner padding, so the text column
   * does not move.
   *
   * **Orthogonal to `headerBand`**, and that is the point: the reach and the
   * ground are two decisions. A full-width rule under the header (with
   * `separator`) is a common, quiet treatment that has nothing to do with
   * painting a band; requiring the band to get the reach forced ink on a page
   * that only wanted a line.
   */
  readonly headerBleed = input(false, { transform: booleanAttribute });

  /**
   * Paint the header on the **band** ground — `--fold-color-surface-band`, one
   * step away from the page in whichever direction the theme's polarity
   * dictates (darker on a light theme, lighter on a dark one).
   *
   * This is an **elevation**, not a surface. `foldSurface` re-points *ink* and
   * never paints a ground (see `docs/surfaces.md`), and `chrome` / `accent` are
   * identities — "the header is furniture, not content" is neither. It is the
   * same gesture `fold-card` makes with `raisedBands`, and it names the same
   * role, so a header band and a card's header band always agree.
   *
   * It flushes to the page's **top** edge on its own — a ground that starts
   * below the page padding reads as a floating strip rather than as the page's
   * head. For its horizontal reach, add `headerBleed`; for a closing hairline,
   * `separator`. Three attributes, three decisions.
   */
  readonly headerBand = input(false, { transform: booleanAttribute });

  /**
   * Who owns the page's scroll:
   * - `"flow"` (default) — the page flows inside its host's scroll (the shell
   *   owns the scroll); the page has no scroll box of its own.
   * - `"own"` — the page is its own scroll box (`overflow-y: auto`), for a page
   *   dropped into a non-scrolling `stage` shell or a bare fixed-height frame.
   */
  readonly scroll = input<"flow" | "own">("flow");

  /**
   * Show the title, or keep it for assistive technology only — see
   * {@link FoldPageTitleDisplay}. Unset, it follows
   * `provideFoldPageLayoutDefaults`, then `"visible"`. A hidden header with no
   * eyebrow and no actions takes no room and no gap.
   */
  readonly titleDisplay = input<FoldPageTitleDisplay | undefined>(undefined);

  private readonly defaults = inject(FOLD_PAGE_LAYOUT_DEFAULTS, {
    optional: true,
  });

  protected readonly resolvedTitleDisplay = computed<FoldPageTitleDisplay>(
    () => this.titleDisplay() ?? this.defaults?.titleDisplay ?? "visible",
  );

  /** A projected `[pageTitle]`, if any — switches the header on for a custom
   *  title even without the `title` input. */
  protected readonly customTitle = contentChild(FoldPageTitleDirective);
}
