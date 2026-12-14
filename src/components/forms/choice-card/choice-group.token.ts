import { InjectionToken, type Signal } from "@angular/core";
import type { FoldChoiceCardComponent } from "./choice-card.component";

/** Ce qu'une carte demande à son groupe — interne au paquet. */
export interface FoldChoiceGroupHost {
  readonly isDisabled: Signal<boolean>;
  readonly rovingValue: Signal<string | null>;
  isSelected(value: string): boolean;
  select(card: FoldChoiceCardComponent): void;
}

/** Jeton par lequel une `fold-choice-card` trouve son groupe. */
export const FOLD_CHOICE_GROUP = new InjectionToken<FoldChoiceGroupHost>(
  "FOLD_CHOICE_GROUP",
);
