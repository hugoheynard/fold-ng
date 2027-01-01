import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, it, expect } from "vitest";
import { FoldTicketArtDirective } from "./ticket-art.directive";
import {
  FoldTicketComponent,
  type FoldTicketArtPlacement,
  type FoldTicketOrientation,
} from "./ticket.component";

@Component({
  standalone: true,
  imports: [FoldTicketComponent, FoldTicketArtDirective],
  template: `<fold-ticket
    [heading]="heading()"
    [headingLevel]="level()"
    [color]="color()"
    [orientation]="orientation()"
    [artPlacement]="artPlacement()"
  >
    <img foldTicketArt alt="" />
    <span slot="eyebrow">Friday</span>
    <em slot="cover">Doors at 9</em>
    <p class="fact">Main hall</p>
  </fold-ticket>`,
})
class HostComponent {
  readonly heading = signal("Night Session");
  readonly level = signal(2);
  readonly color = signal<string | undefined>(undefined);
  readonly orientation = signal<FoldTicketOrientation>("vertical");
  readonly artPlacement = signal<FoldTicketArtPlacement>("below");
}

function render(set: (host: HostComponent) => void = () => undefined) {
  const fixture = TestBed.createComponent(HostComponent);
  set(fixture.componentInstance);
  fixture.detectChanges();
  const root: HTMLElement = fixture.nativeElement;
  const find = (selector: string): HTMLElement => {
    const found = root.querySelector<HTMLElement>(selector);
    if (found === null) {
      throw new Error(`missing ${selector}`);
    }
    return found;
  };
  return { fixture, ticket: find("fold-ticket"), find };
}

describe("FoldTicketComponent", () => {
  it("puts each slot in its half", () => {
    const { find } = render();
    expect(find(".art img").style.objectFit).toBe("cover");
    expect(find(".eyebrow").textContent).toBe("Friday");
    expect(find(".front em").textContent).toBe("Doors at 9");
    expect(find(".stub .fact").textContent).toBe("Main hall");
    expect(find(".stub").textContent).not.toContain("Friday");
  });

  it("names the cover with a real heading, at the depth asked", () => {
    const { fixture, find } = render();
    const heading = find("h2.heading");
    expect(heading.textContent?.trim()).toBe("Night Session");
    expect(heading.hasAttribute("aria-level")).toBe(false);
    fixture.componentInstance.level.set(3);
    fixture.detectChanges();
    expect(heading.getAttribute("aria-level")).toBe("3");
  });

  it("wears the theme's brand when no colour is given", () => {
    const { ticket } = render();
    expect(ticket.style.getPropertyValue("--_cover")).toBe("");
    expect(ticket.style.getPropertyValue("--_ink")).toBe("");
  });

  it.each([
    ["#2350ff", "#ffffff"],
    ["#ffc72e", "#12141c"],
    ["#ff5a2b", "#12141c"],
  ])("derives a readable ink on %s", (color, ink) => {
    const { ticket } = render((host) => host.color.set(color));
    expect(ticket.style.getPropertyValue("--_cover")).toBe(color);
    expect(ticket.style.getPropertyValue("--_ink")).toBe(ink);
  });

  it("gives the theme back when the colour is removed", () => {
    const { fixture, ticket } = render((host) => host.color.set("#2350ff"));
    fixture.componentInstance.color.set(undefined);
    fixture.detectChanges();
    expect(ticket.style.getPropertyValue("--_cover")).toBe("");
    expect(ticket.style.getPropertyValue("--_ink")).toBe("");
  });

  it("keeps the picture off the heading unless asked", () => {
    const { fixture, ticket } = render();
    expect(ticket.classList.contains("art-behind")).toBe(false);
    fixture.componentInstance.artPlacement.set("behind");
    fixture.detectChanges();
    expect(ticket.classList.contains("art-behind")).toBe(true);
  });

  it("lies down when horizontal", () => {
    const { ticket } = render((host) => host.orientation.set("horizontal"));
    expect(ticket.classList.contains("is-horizontal")).toBe(true);
  });
});
