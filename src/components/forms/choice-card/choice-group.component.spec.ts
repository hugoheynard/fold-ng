import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { describe, it, expect } from "vitest";
import { FoldChoiceGroupComponent } from "./choice-group.component";
import { FoldChoiceCardComponent } from "./choice-card.component";

@Component({
  standalone: true,
  imports: [FoldChoiceGroupComponent, FoldChoiceCardComponent],
  template: `<fold-choice-group
    [(value)]="value"
    label="Les pains sont-ils chez le client ?"
  >
    <fold-choice-card
      value="gone"
      title="Non, il en manquait"
      description="ils ne sont plus facturés"
    />
    <fold-choice-card
      value="kept"
      title="Oui, le client les garde"
      description="les deux articles sont facturés"
    />
    <fold-choice-card value="off" title="Inconnu" [disabled]="true" />
    <fold-choice-card value="rich"
      ><span slot="title">12,40 €</span></fold-choice-card
    >
  </fold-choice-group>`,
})
class HostComponent {
  readonly value = signal<string | null>("kept");
}

@Component({
  standalone: true,
  imports: [
    FoldChoiceGroupComponent,
    FoldChoiceCardComponent,
    ReactiveFormsModule,
  ],
  template: `<span id="q">Question externe</span>
    <fold-choice-group labelledBy="q" [formControl]="control">
      <fold-choice-card value="a" title="A" />
      <fold-choice-card value="b" title="B" />
    </fold-choice-group>`,
})
class FormHostComponent {
  readonly control = new FormControl<string | null>("b");
}

function render() {
  const fixture = TestBed.createComponent(HostComponent);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const radios = () =>
    Array.from(el.querySelectorAll<HTMLElement>("[role='radio']"));
  const group = () => el.querySelector<HTMLElement>("[role='radiogroup']")!;
  const key = (target: HTMLElement, k: string) => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key: k, bubbles: true }),
    );
    fixture.detectChanges();
  };
  return {
    fixture,
    el,
    radios,
    group,
    key,
    value: fixture.componentInstance.value,
  };
}

describe("FoldChoiceGroupComponent", () => {
  it("est un radiogroup nommé par son label, de radios qui reflètent la valeur", () => {
    const r = render();
    const labelId = r.group().getAttribute("aria-labelledby")!;
    expect(r.el.querySelector(`#${labelId}`)?.textContent).toContain(
      "chez le client",
    );
    expect(r.radios().map((x) => x.getAttribute("aria-checked"))).toEqual([
      "false",
      "true",
      "false",
      "false",
    ]);
    expect(r.radios()[0]?.textContent).toContain("ne sont plus facturés");
  });

  it("tabindex itinérant : seule la carte choisie est tabulable", () => {
    const r = render();
    expect(r.radios().map((x) => x.getAttribute("tabindex"))).toEqual([
      "-1",
      "0",
      "-1",
      "-1",
    ]);
  });

  it("un clic choisit ; une carte désactivée refuse", () => {
    const r = render();
    r.radios()[0]!.click();
    r.fixture.detectChanges();
    expect(r.value()).toBe("gone");
    r.radios()[2]!.click();
    r.fixture.detectChanges();
    expect(r.value()).toBe("gone");
    expect(r.radios()[2]!.getAttribute("aria-disabled")).toBe("true");
  });

  it("les flèches déplacent sélection et focus, en sautant la carte désactivée", () => {
    const r = render();
    r.key(r.radios()[1]!, "ArrowDown");
    expect(r.value()).toBe("rich");
    expect(document.activeElement).toBe(r.radios()[3]);
    r.key(r.radios()[3]!, "ArrowRight");
    expect(r.value()).toBe("gone");
    r.key(r.radios()[0]!, "ArrowLeft");
    expect(r.value()).toBe("rich");
    r.key(r.radios()[3]!, "ArrowUp");
    expect(r.value()).toBe("kept");
  });

  it("Espace sélectionne la carte qui a le focus", () => {
    const r = render();
    r.key(r.radios()[0]!, " ");
    expect(r.value()).toBe("gone");
  });

  it("toujours une sélection : sans valeur, la première carte active est prise", () => {
    const r = render();
    r.value.set(null);
    r.fixture.detectChanges();
    r.fixture.detectChanges();
    expect(r.value()).toBe("gone");
  });

  it("le slot [slot=title] rend un titre riche", () => {
    const r = render();
    expect(r.radios()[3]!.querySelector(".title")?.textContent).toContain(
      "12,40 €",
    );
  });

  it("une colonne par défaut à 2, une variable CSS sur l'hôte", () => {
    const r = render();
    const host = r.el.querySelector<HTMLElement>("fold-choice-group")!;
    expect(host.style.getPropertyValue("--fold-choice-columns")).toBe("2");
  });
});

describe("FoldChoiceGroupComponent — ControlValueAccessor", () => {
  it("lit, écrit et se désactive par un FormControl ; labelledBy nomme le groupe", () => {
    const fixture = TestBed.createComponent(FormHostComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const radios = Array.from(
      el.querySelectorAll<HTMLElement>("[role='radio']"),
    );
    expect(
      el.querySelector("[role='radiogroup']")?.getAttribute("aria-labelledby"),
    ).toBe("q");
    expect(radios[1]?.getAttribute("aria-checked")).toBe("true");

    radios[0]!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.control.value).toBe("a");
    expect(fixture.componentInstance.control.touched).toBe(true);

    fixture.componentInstance.control.setValue("b");
    fixture.detectChanges();
    expect(radios[1]?.getAttribute("aria-checked")).toBe("true");

    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    radios[0]!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.control.value).toBe("b");
    expect(radios.every((r) => r.getAttribute("tabindex") === "-1")).toBe(true);
  });
});
