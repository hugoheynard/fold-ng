import { Component, computed, signal } from "@angular/core";
import { KindBadgeComponent } from "../../components/kind-badge.component";
import { DevPlaygroundComponent } from "../../components/playground.component";
import {
  FoldChoiceCardComponent,
  FoldChoiceGroupComponent,
  FoldPageLayoutComponent,
} from "../../../src/public-api";

/** `/choice-card` — la page de galerie de `fold-choice-group` + `fold-choice-card`. */
@Component({
  selector: "gal-choice-card-page",
  standalone: true,
  host: { style: "display: contents" },
  imports: [
    KindBadgeComponent,
    DevPlaygroundComponent,
    FoldPageLayoutComponent,
    FoldChoiceGroupComponent,
    FoldChoiceCardComponent,
  ],
  templateUrl: "./choice-card.page.html",
})
export default class ChoiceCardPage {
  protected readonly kept = signal<string | null>("kept");
  protected readonly refund = signal<string | null>("credit");
  protected readonly columns = signal(2);
  protected readonly disabled = signal(false);
  protected readonly columnChoices = [1, 2, 3];

  protected readonly code = computed(() => {
    const attrs = ['label="Les pains commandés sont-ils chez le client ?"'];
    if (this.columns() !== 2) {
      attrs.push(`[columns]="${this.columns()}"`);
    }
    if (this.disabled()) {
      attrs.push("disabled");
    }
    attrs.push('[(value)]="kept"');
    return [
      "<fold-choice-group",
      ...attrs.map((a) => `  ${a}`),
      ">",
      '  <fold-choice-card value="gone" title="Non, il en manquait"',
      '                    description="ils ne sont plus facturés" />',
      '  <fold-choice-card value="kept" title="Oui, le client les garde"',
      '                    description="les deux articles sont facturés" />',
      "</fold-choice-group>",
    ].join("\n");
  });
}
