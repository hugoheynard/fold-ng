import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  inject,
  input,
} from "@angular/core";
import { FOLD_CHOICE_GROUP } from "./choice-group.token";

/**
 * `<fold-choice-card>` — une option d'un `fold-choice-group` : une pastille,
 * un titre, et sa conséquence en dessous. L'hôte EST le `role="radio"`.
 *
 * Slot `[slot=title]` : un titre riche (un montant en chiffres tabulaires…),
 * rendu à la place de `title`.
 *
 * @example
 * ```html
 * <fold-choice-card value="kept" title="Oui, le client les garde"
 *                   description="les deux articles sont facturés" />
 * ```
 *
 * @selector `fold-choice-card`
 */
@Component({
  selector: "fold-choice-card",
  standalone: true,
  templateUrl: "./choice-card.component.html",
  styleUrl: "./choice-card.component.scss",
  host: {
    role: "radio",
    "[attr.aria-checked]": "checked()",
    "[attr.aria-disabled]": "inactive() || null",
    "[attr.tabindex]": "tabIndex()",
    "[class.is-checked]": "checked()",
    "[class.is-disabled]": "inactive()",
    "(click)": "pick()",
    "(keydown.space)": "onSpace($event)",
  },
})
export class FoldChoiceCardComponent {
  private readonly group = inject(FOLD_CHOICE_GROUP);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** La valeur que le groupe prend quand cette carte est choisie. */
  readonly value = input.required<string>();
  /** Le titre de l'option. Remplacé par le slot `[slot=title]` s'il est fourni. */
  readonly title = input<string>();
  /** La conséquence du choix, en seconde ligne. */
  readonly description = input<string>();
  /** Désactive cette carte seulement. */
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly checked = computed(() =>
    this.group.isSelected(this.value()),
  );
  protected readonly inactive = computed(
    () => this.disabled() || this.group.isDisabled(),
  );
  protected readonly tabIndex = computed(() =>
    !this.group.isDisabled() && this.group.rovingValue() === this.value()
      ? 0
      : -1,
  );

  /** Donne le focus à la carte (flèches du groupe). */
  focus(): void {
    this.host.nativeElement.focus();
  }

  protected pick(): void {
    this.group.select(this);
  }

  protected onSpace(event: Event): void {
    event.preventDefault();
    this.pick();
  }
}
