import type { FoldIconTone } from "../../../src/public-api";
import { Component, inject, signal, ViewEncapsulation } from "@angular/core";
import { KindBadgeComponent } from "../../components/kind-badge.component";
import {
  FoldBadgeComponent,
  FoldButtonComponent,
  FoldCalloutComponent,
  FoldCardComponent,
  FoldHeroSectionComponent,
  FoldIconComponent,
  FoldIconRegistry,
  FoldNavLayoutComponent,
  FoldPageLayoutComponent,
  FoldPageSectionComponent,
  FoldViewNavComponent,
  type FoldViewNavItem,
} from "../../../src/public-api";
import type { FoldIconCategoryId, FoldIconName } from "../../../src/public-api";
import { FOLD_BUILTIN_ICON_CATEGORIES } from "../../../src/public-api";
import { GalleryDevtools } from "../../shell/gallery-devtools";

interface IconCategory {
  readonly key: string;
  readonly label: string;
  readonly desc: string;
  readonly names: readonly FoldIconName[];
}

interface IconFeature {
  readonly icon: FoldIconName;
  readonly title: string;
  readonly body: string;
}

/**
 * The gallery is itself a consumer, so it declares its custom icon exactly the
 * way an app does — this block IS the documented pattern, kept honest by being
 * the one this page relies on.
 */
// Augmentation targets the module that DECLARES the interface. In-repo that is
// the source file; a package consumer writes `declare module "fold-ng"`, since
// the published bundle declares it at the entry point.
declare module "../../../src/components/foundations/icon/builtin-icons" {
  interface FoldCustomIcons {
    "demo-sparkle": true;
  }
}

const DEMO_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor">' +
  '<path d="M12 2l2.5 6.9L21.5 11l-6.9 2.5L12 20l-2.5-6.5L2.5 11l7-2.1z"/></svg>';

/** `/icons` — the `fold-icon` system: why it holds up, how to extend it, and the
 *  full catalogue grouped by category. */
@Component({
  selector: "gal-icons-page",
  standalone: true,
  imports: [
    KindBadgeComponent,
    FoldPageLayoutComponent,
    FoldPageSectionComponent,
    FoldHeroSectionComponent,
    FoldNavLayoutComponent,
    FoldViewNavComponent,
    FoldCardComponent,
    FoldCalloutComponent,
    FoldBadgeComponent,
    FoldButtonComponent,
    FoldIconComponent,
  ],
  templateUrl: "./icons.page.html",
  styleUrl: "./icons.page.scss",
  encapsulation: ViewEncapsulation.None,
})
export default class IconsPage {
  protected readonly iconTones: readonly FoldIconTone[] = [
    "primary",
    "secondary",
    "muted",
    "faded",
    "success",
    "warning",
    "alert",
  ];

  private readonly registry = inject(FoldIconRegistry);
  /** Opens the shell-level icon devtool overlay (shared with the primary rail). */
  protected readonly devtools = inject(GalleryDevtools);

  /** Vertical tab-nav (fill, transparent) — one page-section per tab. */
  protected readonly tabs: FoldViewNavItem[] = [
    { key: "catalog", label: "Catalogue", icon: "grid" },
    { key: "usage", label: "Usage", icon: "code" },
    { key: "extend", label: "Registry", icon: "plus" },
    { key: "why", label: "Why it holds up", icon: "lightning" },
  ];
  protected readonly tab = signal("catalog");

  protected readonly iconSizeSteps = ["xs", "sm", "md", "lg", "xl"] as const;
  protected readonly iconColorTokens = [
    "text",
    "text-secondary",
    "primary",
    "info",
    "warning",
    "alert",
    "success",
  ] as const;

  protected readonly features: readonly IconFeature[] = [
    {
      icon: "code",
      title: "Typed names",
      body: "name autocompletes every built-in and compile-errors on a typo — a missing icon is caught before runtime, not after.",
    },
    {
      icon: "copy",
      title: "Shared sprite",
      body: "Each icon is one <symbol> in a hidden sprite; every instance is a tiny <use>. 1500 renders cost 3 symbols, not 1500 copies.",
    },
    {
      icon: "palette",
      title: "currentColor",
      body: "Colour is inherited — set color on any ancestor and the icon follows. No colour prop, no theme fork.",
    },
    {
      icon: "sliders",
      title: "Token sizes",
      body: "xs…xl map to the --fold-icon-size-* scale (or pass a pixel number). A dense theme can rescale every icon at once.",
    },
    {
      icon: "shield",
      title: "Trust-guarded",
      body: "The registry rejects <script> and inline on*= handlers at registration — the unsanitised inject can't become an XSS sink.",
    },
    {
      icon: "lightning",
      title: "Self-contained",
      body: "SVGs are inlined into the package — no HTTP fetch, no .svg loader config, no network on first paint.",
    },
  ];

  /** What each built-in category is FOR — the one thing the package's own
   *  `FOLD_BUILTIN_ICON_CATEGORIES` doesn't carry. The names come from there, so
   *  this page can no longer drift from the catalogue it documents. */
  private readonly descriptions: Readonly<Record<FoldIconCategoryId, string>> =
    {
      ui: "Actions, editing, files, view chrome — the everyday verbs.",
      nav: "The app's destinations — roughly one per rail entry.",
      commerce: "Cart, catalogue, payment, fulfilment — the e-commerce domain.",
      music: "Playback, waveforms, the audio domain.",
      status: "State, severity, achievement.",
      people: "Members, leads, rights, roles.",
      brands: "Third-party marks — kept apart from the single-glyph sets.",
    };

  protected readonly categories: readonly IconCategory[] =
    FOLD_BUILTIN_ICON_CATEGORIES.map((category) => ({
      key: category.id,
      label: category.label,
      desc: this.descriptions[category.id],
      names: category.names,
    }));

  protected readonly totalCount = this.categories.reduce(
    (n, c) => n + c.names.length,
    0,
  );

  protected readonly usageCode = `<fold-icon name="search" />
<fold-icon name="bin" size="lg" />
<fold-icon name="heart" [size]="18" />
<fold-icon name="edit" title="Edit track" />`;

  protected readonly provideCode = `// app.config.ts — register once at bootstrap
providers: [
  provideFoldIcons({
    "my-logo": "<svg viewBox='0 0 24 24'>…</svg>",
  }),
];`;

  protected readonly runtimeCode = `// …or at runtime — resolves reactively
const icons = inject(FoldIconRegistry);
icons.register("my-logo", svgMarkup);
icons.registerMany({ … });`;

  protected readonly copiedIcon = signal("");
  protected readonly demoRegistered = signal(false);

  protected copyIconName(name: string): void {
    void navigator.clipboard.writeText(name).then(() => {
      this.copiedIcon.set(name);
      setTimeout(() => this.copiedIcon.set(""), 1200);
    });
  }

  protected registerDemoIcon(): void {
    this.registry.register("demo-sparkle", DEMO_ICON);
    this.demoRegistered.set(true);
  }
}
