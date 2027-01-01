import { Component, computed, input } from "@angular/core";
import { foldReadableInk } from "../../../color/contrast";

/** How the two halves of a ticket sit: cover above its stub, or beside it. */
export type FoldTicketOrientation = "vertical" | "horizontal";

/** Where the picture sits on the cover: under the heading, or behind it. */
export type FoldTicketArtPlacement = "below" | "behind";

/** Inks for a categorical cover colour (rule 5.3). Same pair as `fold-avatar`. */
const DARK_INK = "#12141c";
const LIGHT_INK = "#ffffff";

/**
 * `<fold-ticket>` — a cover and its tear-off stub: a flat coloured poster, a
 * perforation with two notches, then a card-coloured half for the facts and the
 * action. For anything that is both an announcement and a thing you hold — an
 * event card, an order recap, the ticket itself.
 *
 * The notches are **cut out** of the two halves, not painted in the page colour,
 * so a ticket sits on any ground (a tinted page, a photo, another card).
 *
 * - `color` — the cover colour, as **data** (`#rgb` / `#rrggbb`): each item
 *   brings its own. The ink on it is derived, so no colour can produce an
 *   unreadable heading. Without it, the cover wears the theme's `brand`.
 * - `orientation` — `vertical` (default) · `horizontal`, which fills its
 *   container (bound it with `max-width`) and stands back up when that is
 *   under 420px wide.
 *
 * - `artPlacement` — `below` (default): the picture takes the room under the
 *   heading, so no picture can make it unreadable · `behind`: it fills the whole
 *   cover. Only for art DRAWN to leave the heading's place empty.
 *
 * Content projection:
 * - default slot → the stub.
 * - `img[foldTicketArt]` → the picture, anchored to the cover's bottom edge. Give it an `alt`, or `alt=""` when the heading says it all.
 * - `[slot=eyebrow]` → one line above the heading (a date).
 * - `[slot=cover]` → free content under the heading, on the cover.
 *
 * Theming hooks: `--fold-font-display` names the heading's face;
 * `--fold-ticket-heading-{size,weight,stretch,leading}`,
 * `--fold-ticket-{cover,art}-min-height`, `--fold-ticket-padding`,
 * `--fold-ticket-radius` and `--fold-ticket-notch` (the notch's diameter) tune
 * the rest.
 *
 * @selector `fold-ticket`
 *
 * @example
 * ```html
 * <fold-ticket heading="Night Session" color="#2350ff">
 *   <img foldTicketArt src="/night.svg" alt="" />
 *   <span slot="eyebrow">Friday 5 February, 10 pm</span>
 *   <p>Main hall — from €20</p>
 *   <a foldButton size="xl" block href="/night">Get a ticket</a>
 * </fold-ticket>
 * ```
 */
@Component({
  selector: "fold-ticket",
  standalone: true,
  host: {
    "[class.is-horizontal]": "orientation() === 'horizontal'",
    "[class.art-behind]": "artPlacement() === 'behind'",
    "[style.--_cover]": "color() ?? null",
    "[style.--_ink]": "ink()",
  },
  templateUrl: "./ticket.component.html",
  styleUrl: "./ticket.component.scss",
})
export class FoldTicketComponent {
  /** The cover's heading. A line break in the string is kept. */
  readonly heading = input.required<string>();
  /** Heading depth exposed to assistive tech (`aria-level`). @default 2 */
  readonly headingLevel = input(2);
  /** Cover colour as `#rgb` / `#rrggbb`; omitted, the theme's `brand`. */
  readonly color = input<string>();
  /** Cover above the stub, or beside it. @default 'vertical' */
  readonly orientation = input<FoldTicketOrientation>("vertical");

  /** Picture under the heading, or behind it. @default 'below' */
  readonly artPlacement = input<FoldTicketArtPlacement>("below");

  /** The more legible ink on {@link color}; `null` leaves the theme's own. */
  protected readonly ink = computed(() => {
    const color = this.color();
    return color === undefined
      ? null
      : foldReadableInk(color, DARK_INK, LIGHT_INK);
  });
}
