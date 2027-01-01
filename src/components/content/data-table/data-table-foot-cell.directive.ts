import { Directive, TemplateRef, inject, input } from "@angular/core";

/**
 * Marks an `<ng-template>` as the **footer cell** under a column of
 * `<fold-data-table>` — the closing line of a table of amounts:
 *
 * ```html
 * <ng-template foldFootCell="reference">14 pièces</ng-template>
 * <ng-template foldFootCell="amount">4 202,85 €</ng-template>
 * ```
 *
 * The first template projected is the feature switch: without one, the table
 * builds no `<tfoot>` at all. A column without a footer template gets an empty
 * cell, so the others stay under their own column.
 *
 * It says what the parent computed, never a sum of its own: the table holds a
 * page of rows, and a total over a page is rarely the total that is meant.
 *
 * In the card layout there are no columns to sit under: each footer cell reads
 * as a label/value pair after the last card.
 */
@Directive({ selector: "ng-template[foldFootCell]", standalone: true })
export class FoldDataTableFootCellDirective {
  /** The column `key` this footer cell sits under. */
  readonly foldFootCell = input.required<string>();
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
