import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it } from "vitest";

import { FoldDataTableCellDirective } from "./data-table-cell.directive";
import { FoldDataTableFootCellDirective } from "./data-table-foot-cell.directive";
import { FoldDataTableComponent } from "./data-table.component";
import type { FoldTableColumn } from "./data-table.types";

@Component({
  imports: [
    FoldDataTableComponent,
    FoldDataTableCellDirective,
    FoldDataTableFootCellDirective,
  ],
  template: `
    <fold-data-table
      [columns]="columns"
      [rows]="rows"
      [selectable]="selectable()"
      narrowLayout="cards"
    >
      <ng-template foldCell="name" let-row>{{ row.name }}</ng-template>
      <ng-template foldCell="city" let-row>{{ row.city }}</ng-template>
      <ng-template foldCell="amount" let-row>{{ row.amount }}</ng-template>
      @if (withFoot()) {
        <ng-template foldFootCell="name">2 rows</ng-template>
        <ng-template foldFootCell="amount">{{ total() }}</ng-template>
      }
    </fold-data-table>
  `,
})
class FootHostComponent {
  readonly columns: FoldTableColumn[] = [
    { key: "name", label: "Name" },
    { key: "city", label: "City" },
    { key: "amount", label: "Amount", numeric: true },
  ];
  readonly rows = [
    { name: "Alice", city: "Lyon", amount: 1 },
    { name: "Bob", city: "Nantes", amount: 2 },
  ];
  readonly selectable = signal(false);
  readonly withFoot = signal(true);
  readonly total = signal("3");
}

const realRO = globalThis.ResizeObserver;

function setup(width: number) {
  globalThis.ResizeObserver = class implements ResizeObserver {
    constructor(private readonly cb: ResizeObserverCallback) {}
    observe(): void {
      this.cb(
        [{ contentRect: { width } } as unknown as ResizeObserverEntry],
        this,
      );
    }
    unobserve(): void {}
    disconnect(): void {}
  };
  const fixture = TestBed.createComponent(FootHostComponent);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const foot = (): string[] =>
    [...el.querySelectorAll("tfoot td")].map((td) => td.textContent.trim());
  return { fixture, host: fixture.componentInstance, el, foot };
}

describe("FoldDataTableComponent — footer", () => {
  afterEach(() => {
    globalThis.ResizeObserver = realRO;
  });

  it("puts each footer cell under its column, and an empty one elsewhere", () => {
    const { foot } = setup(1200);
    expect(foot()).toEqual(["2 rows", "", "3"]);
  });

  it("keeps the columns aligned when the checkbox column appears", () => {
    const { fixture, host, foot } = setup(1200);
    host.selectable.set(true);
    fixture.detectChanges();
    expect(foot()).toEqual(["", "2 rows", "", "3"]);
  });

  it("follows the parent's value, and builds no footer without a template", () => {
    const { fixture, host, el, foot } = setup(1200);
    host.total.set("42");
    fixture.detectChanges();
    expect(foot().at(-1)).toBe("42");

    host.withFoot.set(false);
    fixture.detectChanges();
    expect(el.querySelector("tfoot")).toBeNull();
  });

  it("reads as label/value pairs after the cards when narrow", () => {
    const { el } = setup(480);
    const foot = el.querySelector(".folddt-cardfoot");
    expect(
      [...(foot?.querySelectorAll("dt") ?? [])].map((dt) => dt.textContent),
    ).toEqual(["Name", "Amount"]);
    expect(el.querySelector("tfoot")).toBeNull();
  });
});
