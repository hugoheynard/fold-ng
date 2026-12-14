import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  effect,
  forwardRef,
  input,
  model,
  numberAttribute,
  signal,
  untracked,
} from "@angular/core";
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import {
  FOLD_CHOICE_GROUP,
  type FoldChoiceGroupHost,
} from "./choice-group.token";
import { FoldChoiceCardComponent } from "./choice-card.component";

let nextId = 0;

/**
 * `<fold-choice-group>` — un choix unique fait de **cartes** : chaque option
 * porte un titre et sa conséquence (« Oui, le client les garde » / « les deux
 * articles sont facturés »). Là où `fold-view-toggle` suffit pour un mode
 * d'affichage, une carte de choix sert quand l'option ne se comprend qu'avec
 * ce qu'elle implique.
 *
 * C'est un vrai `role="radiogroup"` : tabindex itinérant (seule la carte
 * choisie est dans l'ordre de tabulation), flèches qui déplacent la sélection
 * ET le focus, Espace qui sélectionne. Le groupe a **toujours** une carte
 * choisie : sans valeur reconnue, il prend la première carte active — un
 * groupe de radios sans choix ne se rattrape pas au clavier.
 *
 * Deux colonnes par défaut, une seule quand le groupe a moins de 620 px de
 * large (requête de conteneur : c'est sa largeur qui compte, pas la fenêtre).
 * `[(value)]`, ou `formControl` / `ngModel` (`ControlValueAccessor`).
 *
 * @example
 * ```html
 * <fold-choice-group [(value)]="kept" label="Les pains commandés sont-ils chez le client ?">
 *   <fold-choice-card value="gone" title="Non, il en manquait"
 *                     description="ils ne sont plus facturés" />
 *   <fold-choice-card value="kept" title="Oui, le client les garde"
 *                     description="les deux articles sont facturés" />
 * </fold-choice-group>
 * ```
 *
 * @selector `fold-choice-group`
 */
@Component({
  selector: "fold-choice-group",
  standalone: true,
  templateUrl: "./choice-group.component.html",
  styleUrl: "./choice-group.component.scss",
  providers: [
    {
      provide: FOLD_CHOICE_GROUP,
      useExisting: forwardRef(() => FoldChoiceGroupComponent),
    },
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FoldChoiceGroupComponent),
      multi: true,
    },
  ],
  host: {
    "[style.--fold-choice-columns]": "columns()",
    "[class.is-disabled]": "isDisabled()",
  },
})
export class FoldChoiceGroupComponent
  implements ControlValueAccessor, FoldChoiceGroupHost
{
  /** La valeur choisie. `[(value)]`. */
  readonly value = model<string | null>(null);
  /** Question posée, rendue au-dessus des cartes ; nomme le groupe. */
  readonly label = input<string>();
  /** Id d'un élément externe qui nomme le groupe (à la place de `label`). */
  readonly labelledBy = input<string>();
  /** Nombre de colonnes au-dessus de 620 px. @default 2 */
  readonly columns = input(2, { transform: numberAttribute });
  /** Désactive tout le groupe. */
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly cards = contentChildren(FoldChoiceCardComponent);
  protected readonly labelId = `fold-choice-group-label-${nextId++}`;
  private readonly formDisabled = signal(false);
  private onChange: (value: string | null) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  protected readonly ariaLabelledBy = computed(
    () => this.labelledBy() ?? (this.label() ? this.labelId : null),
  );

  private readonly enabledCards = computed(() =>
    this.cards().filter((c) => !c.disabled()),
  );

  /** La carte qui porte le seul arrêt de tabulation du groupe. */
  readonly rovingValue = computed<string | null>(() => {
    const enabled = this.enabledCards();
    const selected = enabled.find((c) => c.value() === this.value());
    return (selected ?? enabled[0])?.value() ?? null;
  });

  constructor() {
    // Toujours une carte choisie : une valeur absente ou inconnue prend la
    // première carte active.
    effect(() => {
      const known = this.cards().some((c) => c.value() === this.value());
      const first = this.enabledCards()[0]?.value();
      if (!known && first !== undefined) {
        untracked(() => this.commit(first));
      }
    });
  }

  isSelected(value: string): boolean {
    return this.value() === value;
  }

  select(card: FoldChoiceCardComponent): void {
    if (this.isDisabled() || card.disabled()) {
      return;
    }
    this.commit(card.value());
    this.onTouched();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const enabled = this.enabledCards();
    if (this.isDisabled() || enabled.length === 0) {
      return;
    }
    const current = Math.max(
      enabled.findIndex((c) => c.value() === this.value()),
      0,
    );
    const step = STEPS[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const target = enabled[(current + step + enabled.length) % enabled.length];
    if (target) {
      this.select(target);
      target.focus();
    }
  }

  /** @internal ControlValueAccessor */
  writeValue(value: string | null): void {
    this.value.set(value);
  }
  /** @internal ControlValueAccessor */
  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }
  /** @internal ControlValueAccessor */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  /** @internal ControlValueAccessor */
  setDisabledState(disabled: boolean): void {
    this.formDisabled.set(disabled);
  }

  private commit(value: string): void {
    if (this.value() !== value) {
      this.value.set(value);
      this.onChange(value);
    }
  }
}

const STEPS: Readonly<Record<string, number>> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};
