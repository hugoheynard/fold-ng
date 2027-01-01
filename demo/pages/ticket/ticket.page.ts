import { Component, computed, signal, ViewEncapsulation } from "@angular/core";
import {
  FoldButtonComponent,
  FoldPageLayoutComponent,
  FoldTicketArtDirective,
  FoldTicketComponent,
  type FoldTicketArtPlacement,
  type FoldTicketOrientation,
} from "../../../src/public-api";
import { KindBadgeComponent } from "../../components/kind-badge.component";
import { DevPlaygroundComponent } from "../../components/playground.component";

interface CoverColor {
  readonly label: string;
  /** `undefined` — the theme's own `brand`. */
  readonly value: string | undefined;
}

/** `/ticket` — the `fold-ticket` gallery page. */
@Component({
  selector: "gal-ticket-page",
  standalone: true,
  imports: [
    KindBadgeComponent,
    DevPlaygroundComponent,
    FoldPageLayoutComponent,
    FoldTicketComponent,
    FoldTicketArtDirective,
    FoldButtonComponent,
  ],
  templateUrl: "./ticket.page.html",
  styleUrl: "./ticket.page.scss",
  encapsulation: ViewEncapsulation.None,
})
export default class TicketPage {
  /** Covers are data: each event brings its own, and the ink follows. */
  protected readonly colors: readonly CoverColor[] = [
    { label: "theme", value: undefined },
    { label: "orange", value: "#ff5a2b" },
    { label: "mustard", value: "#ffc72e" },
    { label: "blue", value: "#2350ff" },
    { label: "pink", value: "#ffb7d5" },
  ];
  protected readonly orientations: readonly FoldTicketOrientation[] = [
    "vertical",
    "horizontal",
  ];

  protected readonly color = signal<CoverColor>({
    label: "orange",
    value: "#ff5a2b",
  });
  protected readonly orientation = signal<FoldTicketOrientation>("vertical");
  protected readonly placements: readonly FoldTicketArtPlacement[] = [
    "below",
    "behind",
  ];
  protected readonly placement = signal<FoldTicketArtPlacement>("below");

  protected readonly code = computed(() => {
    const color = this.color().value;
    const attributes = [
      'heading="Night Session"',
      ...(color === undefined ? [] : [`color="${color}"`]),
      ...(this.orientation() === "vertical"
        ? []
        : ['orientation="horizontal"']),
      ...(this.placement() === "below" ? [] : ['artPlacement="behind"']),
    ];
    return [
      "<fold-ticket",
      ...attributes.map((attribute) => `  ${attribute}`),
      ">",
      '  <img foldTicketArt src="/night.svg" alt="" />',
      '  <span slot="eyebrow">Friday 5 February, 10 pm</span>',
      "  <p>Main hall — from €20</p>",
      '  <a foldButton size="xl" block href="/night">Get a ticket</a>',
      "</fold-ticket>",
    ].join("\n");
  });
}
