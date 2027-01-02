# Changelog

All notable changes to **fold-ng** are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/); the project follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

_Nothing yet._

## [0.43.1] - 2027-01-02

### Fixed

- **`fold-callout` d'avertissement, thème `navi`.** Le texte ambre tombait à
  4,4:1 sur son propre fond teinté. `--fold-ref-amber-700` fonce légèrement
  (`#8f6508` → `#855d07`) : 5,0:1 sur la page.
- **`fold-panel-host`.** Le panneau était un `<aside role="dialog">`, que la
  norme ARIA in HTML n'admet pas ; c'est un `<div>`. La classe `.panel` et les
  attributs ne bougent pas ; un sélecteur `aside.panel` ne trouve plus rien.

## [0.43.0] - 2027-01-01

### Added

- **Thème `poster`.** Une affiche sérigraphiée : fond glacier, cartes blanches,
  une encre noire pour le texte, les boutons pleins et le contour des champs.
  Coins généreux, aplats sans ombre ; seuls menus et dialogues en gardent une.
- **`fold-ticket` + `foldTicketArt` — l'affiche et son talon.** Une couverture
  de la couleur de l'objet (`color`, une donnée ; l'encre lisible s'en déduit),
  une perforation, deux encoches **découpées** et non peintes, puis le talon.
  `orientation` verticale ou horizontale ; l'image passe sous le titre, ou
  derrière (`artPlacement`) ; `headingLevel`, slots `eyebrow` et
  `cover`. Le titre se règle sur la largeur du billet, pas de l'écran.
- **`foldButton` — `size="xl"`.** L'action unique d'un écran de téléphone :
  texte de 20 px, cible de 56 px.
- **Jetons `--fold-text-display-{sm,md,lg}`** (fluides, au-dessus de 24 px) et
  **`--fold-font-display`** (`inherit` par défaut).

## [0.42.0] - 2027-01-01

### Added

- **`fold-data-table` — la ligne de total (`foldFootCell`).** Un
  `<ng-template foldFootCell="<clé>">` par colonne à conclure : la table
  construit un vrai `<tfoot>`, chaque cellule sous sa colonne. Sans gabarit,
  pas de pied. En cartes, les cellules se lisent en paires libellé / valeur
  après la dernière carte. La table ne somme rien : le parent dit le total.

### Fixed

- **`fold-data-table` — l'en-tête d'une colonne `numeric` n'est plus coupé.** Sa
  largeur pleine ne comptait pas son retrait : sans `box-sizing` global, le nom
  sortait du bord droit.

## [0.41.0] - 2026-12-14

### Added

- **`fold-choice-group` + `fold-choice-card` — la carte de choix.** Un choix
  unique fait de cartes : chaque option porte un titre et sa conséquence en
  seconde ligne. `role="radiogroup"` nommé par `label` ou `labelledBy`, cartes
  `role="radio"`, tabindex itinérant, flèches et Espace, toujours une carte
  choisie. `[(value)]` ou `ControlValueAccessor` ; `columns` (2 par défaut, une
  seule sous 620 px de large du groupe) ; `disabled` sur le groupe ou la carte ;
  slot `[slot=title]` pour un titre riche.
- **`fold-number-input` — `ariaLabel`.** Un nom accessible sans libellé
  visible, pour un champ dans une cellule de tableau, où `label` se
  répéterait sur chaque ligne. Ignoré quand `label` est fourni.
- **`.fold-visually-hidden` / `.fold-visually-hidden-focusable`.** Masqué à
  l'écran, lu par les lecteurs d'écran. Nouveau fichier `tokens/utilities.css`,
  importé par `tokens.css` (exposé aussi seul : `fold-ng/tokens/utilities.css`).

- **`fold-icon` — icône `swap`** (deux flèches opposées : échange,
  remplacement), au trait 2 du jeu `ui`.
- **`fold-icon` — tons de statut `success`, `warning`, `alert`.** Ils peignent
  l'encre lisible du rôle (`--fold-color-*-text`) ; plus besoin de poser la
  couleur sur l'hôte.
- **`fold-panel-header` — `size="lg"`.** Sous-titre en `text-sm`
  `text-secondary` pour un dialogue dont le sous-titre se lit ; `md` (défaut)
  ne change pas.

### Fixed

- **fix(panel): un dialogue central prend la largeur demandée.** Son dock est
  une grille centrée sur son contenu : `100%` s'y résolvait à la largeur du
  dialogue lui-même, et `width` était ignorée. La borne est désormais la
  fenêtre, moins la marge du dock.

## [0.40.0] - 2026-12-10

### Added

- **`fold-page-layout` — `titleDisplay="hidden"`.** Le `<h1>` reste dans la
  page pour les lecteurs d'écran, mais ne prend plus de place à l'écran ; le
  fil d'Ariane et les actions restent visibles. Un en-tête qui n'a plus rien de
  visible sort du flux, sans laisser d'écart. Par défaut pour toute l'app avec
  `provideFoldPageLayoutDefaults({ titleDisplay: "hidden" })` ; une page de
  détail remet `titleDisplay="visible"`.

## [0.39.1] - 2026-12-01

### Fixed

- **`fold-popover` — un repli sans l'API Popover (Safari < 17).** Le panneau
  restait dans le flux, transparent mais large, et ne s'ouvrait jamais. Il est
  désormais masqué, et posé en couche fixe à l'ouverture. Rien ne change là où
  l'API existe.

## [0.39.0] - 2026-11-28

### Added

- **`fold-input` / `fold-search` — `variant="underline"`.** Le chrome le plus
  léger : ni cadre ni fond, un seul trait sous le texte, qui prend la couleur
  principale au focus. Pour un champ posé sur la page elle-même (une
  recherche au-dessus d'une liste), où un champ encadré se lirait comme une
  carte de plus. Taille, marges et icônes ne changent pas.

## [0.38.4] - 2026-11-28

### Fixed

- **`fold-tabs[collapsed]` — un onglet replié garde son compte.** Sur une
  barre horizontale repliée, la pastille d'un onglet inactif était masquée :
  l'icône seule ne disait plus pourquoi la toucher. Elle reste, en bulle au
  coin de l'icône, à la couleur d'accent, à l'intérieur de l'onglet (une
  barre repliée défile et couperait ce qui dépasse). Le nom accessible d'un
  onglet replié porte aussi son compte (« À vérifier 47 »).
- **`fold-data-table[narrowLayout="cards"]` — plus de cadre derrière les
  cartes.** En mode cartes, le cadre du tableau gardait son fond, sa bordure
  et son ombre sur toute la hauteur, derrière des cartes qui ont déjà les
  leurs. Il s'efface (`.folddt--cards`), et l'ombre des cartes n'est plus
  coupée sur les bords.

## [0.38.3] - 2026-11-21

### Added

- **`fold-data-table` — `--fold-table-sticky-top`.** L'en-tête collant se
  collait toujours tout en haut : sous une bande elle-même collante (un
  masthead), il glissait derrière elle. La variable décale l'endroit où il se
  colle (défaut `0`, rien ne change sans elle).

## [0.38.2] - 2026-11-21

### Fixed

- **`fold-aside-layout[keepSideRail]` — le rail droit reste collant.** En
  tablette paysage, les rails passaient non collants comme dans le repli en
  une colonne : le résumé tenu à côté du contenu défilait avec lui. Le rail
  droit garde maintenant sa position collante et son plafond
  (`--fold-aside-layout-rail-max`) ; le rail gauche, empilé dessous, défile
  avec la page.

## [0.38.1] - 2026-11-21

### Fixed

- **`fold-aside-layout` — le repli en une colonne tient de nouveau.** Depuis
  0.38.0, la règle du repli ne visait que `:host .al-grid`, moins spécifique
  que celles des colonnes (`:host:has([asideleft]):has([asideright]) .al-grid`)
  — une requête de conteneur n'ajoute aucune spécificité. Sur un téléphone ou
  une tablette en portrait, la page gardait donc ses trois colonnes. Le repli
  reprend chaque combinaison de rails et de `[asideEnd]`.

## [0.38.0] - 2026-11-21

### Added

- **`fold-aside-layout` — `keepSideRail`.** Entre 700px et 1040px de
  conteneur (une tablette en paysage), le rail droit reste à côté du centre au
  lieu de replier en une colonne, et le rail gauche s'empile sous lui. Sous
  700px, la colonne unique reste la règle.
- **`fold-aside-layout` — le créneau `[asideEnd]`.** Les blocs de fin (une
  zone de danger, une note) : sous le centre avec les colonnes, en dernier après
  les rails une fois replié — une action destructrice ne tombe jamais entre le
  contenu et son résumé.

## [0.37.0] - 2026-11-21

### Added

- **`fold-back-link` — `queryParams`, `queryParamsHandling`, `state`.** En mode
  `routerLink`, transmis tels quels à `RouterLink`. Un parcours ouvert avec
  `?from=…` le garde en revenant sur ses pas (`queryParamsHandling="preserve"`),
  sans store pour s'en souvenir.
- **`FoldViewNavItem.queryParams` / `queryParamsHandling` / `state`** — les
  mêmes, sur un item `link`. Un item reste actif sur son **chemin** seul : sa
  chaîne de requête ne décide jamais de l'onglet ouvert (ce qui était déjà le
  cas d'un item sans paramètres).

## [0.36.0] - 2026-10-28

### Added

- **`fold-tabs` — `activeStyle="folder"`, l'onglet de classeur.** L'onglet
  actif prend le fond du panneau qu'il ouvre et s'y raccorde (coins hauts
  arrondis, aucun trait) ; les autres restent en retrait sur le fond de la
  barre. Fait pour une barre posée sur une bande sombre, juste au-dessus de son
  contenu. Fond et encre de l'onglet actif : `--fold-tabs-folder-surface`
  (défaut `--fold-color-surface-card`) et `--fold-tabs-folder-ink` (défaut
  `--fold-color-text`) — sur une bande `[data-surface="chrome"]`, les rôles de
  texte sont redéclarés clairs : capturer les valeurs de la page hors de la
  bande et les passer. Dans ce style, le `badge` s'écrit en texte (« 1/4 »),
  pas en pastille.
- **`FoldTabItem.dot` / `dotLabel`** — le point d'état de `fold-view-toggle`
  sur un onglet (« regarde ici », jamais _quoi_) ; `dotLabel` s'ajoute au nom
  accessible de l'onglet.

## [0.35.0] - 2026-10-28

### Added

- **`fold-meter` — mode segmenté.** Nouvelle entrée
  `segments: readonly FoldMeterSegment[] | null` (défaut `null` : la barre
  unique, inchangée). Un segment par étape, **large en proportion de son
  `max`**, rempli à son propre `value / max`, séparés de `--fold-space-xs`.
  Chaque segment porte un ton (`FoldMeterSegmentTone` : les tons du mètre plus
  `muted`, l'étape à venir ; `alert` teinte aussi le fond du segment), peut être
  `current` (plus épais) et porter un `label` affiché sous lui. Le mètre
  annonce la somme des étapes (`aria-valuenow` / `aria-valuemax`) et décrit
  chacune dans `aria-valuetext`. Largeur minimale d'un segment :
  `--fold-meter-segment-min` (96px par défaut). Page `meter` ajoutée à la
  galerie.

## [0.34.0] - 2026-10-26

Lot d'accessibilité issu d'un pré-audit RGAA d'une application consommatrice :
cinq défauts qui venaient de fold et touchaient tous ses écrans.

### Added

- **`provideFoldAppShellLabels` / `FOLD_APP_SHELL_LABELS`** — les deux libellés
  de `fold-app-shell` (`skipLink`, le lien d'évitement ; `drawer`, le nom du
  tiroir mobile) se règlent une fois pour toute l'application, comme
  `provideFoldInlineConfirmLabels`. Partiel : une clé omise garde son défaut
  anglais. Les entrées `skipLinkLabel` / `drawerLabel` gagnent toujours par
  instance ; leur type ne change pas.
- **`fold-checkbox` — un libellé projeté riche.** Sans `label`, le contenu
  projeté (« J'accepte les `<a>`CGV`</a>` ») devient le libellé : il est rendu
  dans le même `<label>` (un clic sur le texte coche, un clic sur le lien le
  suit) et nomme la case par `aria-labelledby`. `label` gagne si les deux sont
  donnés ; l'astérisque de `required` suit le texte projeté.
- **`--fold-color-border-field`** — le contour d'un contrôle de formulaire au
  repos, à **3:1 au moins** contre la page, la carte et la bande dans tous les
  thèmes (WCAG 1.4.11, RGAA 3.3). Les filets `border` / `border-subtle`
  (~1,2:1) restent de la décoration.

### Changed

- **Champs au repos** (`fold-input` et tout ce qui partage son gabarit,
  `fold-listbox`, le champ de `fold-multiselect`, les boutons de
  `fold-number-input`, la case de `fold-checkbox`, le sélecteur de taille de
  `fold-paginator`) : contour en `border-field` au lieu de `border-subtle`
  ou `border`. Le survol passe à `text-secondary`, le contour de repos étant
  désormais plus marqué que l'ancien survol. 🔴 Un thème applicatif qui
  redéfinit les couleurs fold doit définir aussi `--fold-color-border-field`
  — sinon il hérite de la valeur du thème fold sous-jacent.
- **Anneaux de focus** : partout où l'anneau était `--fold-color-primary-border`
  (1,3 à 1,9:1) — `fold-input` (bouton de révélation), le bouton de masse de
  `fold-multiselect`, `fold-panel-host`, `fold-page-section` (bascule),
  `fold-back-link`, `fold-breadcrumb`, `fold-data-table` (ligne et carte) —
  il est en `--fold-color-primary`, à 3:1 au moins. Les halos de focus des
  champs et des déclencheurs de liste passent de 2 px de teinte à 1 px plein.
  Le pouce de `fold-slider` / `fold-range-slider`, la case de `fold-checkbox`
  et le sélecteur de taille de `fold-paginator` avaient un substitut trop pâle
  (halo à 30–35 %, ou une bordure teintée à la place de l'`outline`) : ils ont
  un anneau plein.
- **L'échelle des gris de texte est assombrie** (RGAA 3.2, WCAG 1.4.3) dans
  umbra, lumen, bubbly et titan ; navi passait déjà. `text-muted` atteint
  **4,5:1 au moins** sur la page et la carte dans tous les thèmes (umbra 3,35
  → 5,74 sur la page, titan 2,57 → 4,75, bubbly 4,26 → 4,78) ;
  `text-secondary` monte avec lui pour garder l'écart (≈ 7:1 au pire fond).
  Valeurs retouchées : `--fold-ref-slate-400/500/700` (umbra),
  `--fold-ref-steel-400/500/600` (titan) ; lumen et bubbly pointent sur trois
  primitives nouvelles, `--fold-ref-slate-675/575/425`, et `--fold-ref-slate-550` /
  `--fold-ref-slate-350`, que plus rien ne lisait, sont **retirées** (le
  contrat des jetons refuse une primitive morte). 🔴 Un thème applicatif qui
  lit ces primitives directement change de teinte, ou perd sa valeur.
- **`--fold-color-text-faded` atteint 3:1 et reste hors de l'information.**
  Le monter à 4,5:1 l'aurait collé à `text-muted` ; il atteint 3:1 au moins
  partout (texte de grande taille, éléments graphiques) et reste réservé au
  non-informatif. Passent en `text-muted` les usages de fold qui portaient une
  information : placeholders de `fold-input`, `fold-listbox` et
  `fold-multiselect`, la mention « optionnel » de `fold-label` et
  `fold-fieldset`, le pas de `fold-number-input`, le sous-titre de l'en-tête
  de `fold-panel`, le séparateur de `fold-breadcrumb`, l'ellipse de
  `fold-paginator`, le compte de `fold-choice-row`, la ligne secondaire de
  `fold-avatar-detail`. Restent en `text-faded` : chevrons, flèche de tri de
  `fold-data-table`, glyphes décoratifs du calendrier et de `fold-checklist`,
  l'icône de `fold-empty-state` (son texte était déjà en `text-muted`).

### Fixed

- **`fold-panel-host` rend le focus à son déclencheur.** L'élément qui avait le
  focus à l'ouverture d'un panneau (ou d'un dialogue `side: "center"`) le
  retrouve à la fermeture, une fois la barrière `inert` levée — s'il est
  encore dans le document et si le focus est tombé sur `<body>`. Un panneau
  non modal ne le rendait pas du tout ; un panneau empilé le rend au panneau
  du dessous.

## [0.33.0] - 2026-10-20

### Added

- **`fold-nav-section` — des sections dans le lanceur mobile**, comme les
  catégories d'une bibliothèque d'apps. Projetée dans `fold-nav-launcher`, elle
  prend `label` (requis), `color` (même convention que `fold-menu-section` :
  publiée en `--fold-nav-section-color` sur l'hôte) et `icon` (facultatif,
  `FoldIconName`). Elle rend un en-tête — l'icône dans une pastille teintée de
  la couleur, puis le libellé — et ses tuiles sur toute une rangée de la grille,
  colonnes reprises par `subgrid`, teintées discrètement de la couleur. Une
  section n'est pas un niveau : un `fold-nav-group` y reste un dossier qui
  ouvre sa feuille, et la vague, le focus, `Escape`, le glissé à droite et la
  densité (`few`/`many`, qui ne compte que le niveau 1) traversent les sections
  sans changement. Des tuiles hors section restent possibles, avant comme
  après. Chaque section est un `role="group"` nommé par son en-tête
  (`aria-labelledby`) ; l'icône est décorative.
- **`fold-menu-section` (et `fold-menu-separator`) — `icon`, facultatif.**
  Dans le menu déplié, le glyphe s'affiche avant le libellé, à la couleur de la
  section, et prend la place du point ; le rail replié garde sa marque. Sans
  `icon`, le rendu ne change pas. Rail et lanceur disent ainsi la même chose.
- **`fold-nav-tile.onSheet`** — vrai pour une entrée de la feuille d'un dossier
  (niveau 2) ; le lanceur s'en sert pour reconnaître son niveau 1 maintenant
  qu'il interroge ses descendants.

## [0.32.0] - 2026-10-20

### Changed

- **`fold-combobox` — un clic dans le champ ouvre la liste.** Tant que rien
  n'est tapé, c'est la liste ENTIÈRE : on voit les choix avant la première
  lettre (avant, seule la flèche ↓ l'ouvrait, et rien ne le disait). Un
  combobox cherché côté serveur sans options encore ne montre toujours rien —
  le panneau attend d'avoir quelque chose à dire. Un champ `readOnly` ou
  `disabled` ne s'ouvre pas.

## [0.31.0] - 2026-10-19

### Added

- **`fold-multiselect` — `searchable`, une recherche dans le panneau.** Un
  champ en tête de la liste filtre `[options]` à la frappe, avec le même
  appariement que `fold-combobox` (`filter` : `"contains"` par défaut,
  `"startsWith"`, une fonction — désormais nommé `FoldOptionFilter<T>`,
  exporté ; `FoldComboboxFilter<T>` en devient `FoldOptionFilter<T> | "none"`,
  sans changement pour qui l'utilise). Les groupes sont conservés, un groupe
  vidé disparaît ; le nombre de résultats est annoncé (`role="status"`,
  `aria-live="polite"`) et `emptyText` s'affiche quand rien ne correspond.
  Filtrer ne désélectionne rien : le déclencheur nomme toujours un choix que la
  recherche masque. Clavier : le focus va au champ à l'ouverture, ↓ entre dans
  la liste, `Escape` ferme ; la recherche se vide à la fermeture. « Tout
  sélectionner » agit sur ce que la liste montre. Libellés surchargeables :
  `searchLabel` (`"Search options"`), `searchPlaceholder`, `emptyText`
  (`"No results"`), `resultLabel` (`"results"`). Il faut `[options]` : des
  `<fold-option>` projetées ne se filtrent pas (avertissement en dev).
  `fold-listbox` ne le reçoit pas : une sélection unique qu'on cherche en
  tapant, c'est `fold-combobox`.
- **`--fold-text-touch-min` (16px)** — le plancher du texte des champs sur
  écran tactile (voir plus bas).

### Changed

- **Plus de zoom sur mobile au focus d'un champ.** Les navigateurs mobiles
  (Safari iOS, et les navigateurs Android qui le suivent) agrandissent la page
  sur un champ dont le texte fait moins de 16 px, et la laissent agrandie.
  Sur écran tactile (`@media (pointer: coarse)`, sans détection de navigateur
  ni de plateforme), le texte de tout champ qui prend le clavier est désormais
  porté à `max(--fold-text-touch-min, sa taille)` : `fold-input`,
  `fold-search`, `fold-password-field`, `fold-textarea`, `fold-number-input`,
  `fold-date`, `fold-time`, `fold-select`, `fold-combobox` et le champ de
  recherche de `fold-multiselect`. Un seul mécanisme (le mixin de taille des
  champs), sans `!important` ni réglage côté application ; la souris garde
  l'échelle, et le viewport n'est pas touché (le zoom au pincement reste
  possible). Les déclencheurs de `fold-listbox` / `fold-multiselect` sont des
  boutons, qui ne font pas zoomer : ils gardent leur taille. Une application
  qui portait sa propre règle (`font-size: 16px !important` sous
  `pointer: coarse`) peut la retirer.

## [0.30.0] - 2026-10-19

### Added

- **`fold-data-table` — `columnRules`, des filets entre les colonnes.** Un
  booléen, comme `zebra` et `hover` : il dessine un filet vertical entre les
  cellules de DONNÉES du corps, pour que l'œil qui suit une ligne sur beaucoup
  de colonnes voie où chacune finit. Jamais dans la rangée d'en-têtes (les noms
  se séparent déjà par leur registre), jamais après la dernière colonne, ni à
  côté de la colonne de sélection ou de la bascule du tiroir, ni dans la note,
  le tiroir ou la disposition en cartes. Le filet est une bordure : la colonne
  collée par `stickyFirst` le garde au défilement. Sa teinte a son token,
  `--fold-data-table-column-rule`, par défaut plus clair que le séparateur de
  ligne (`--fold-color-border-subtle` à 55 %) — les deux se croisent, et à
  teinte égale la table devient un tableur.

## [0.29.0] - 2026-10-19

### Added

- **`fold-combobox` — un seul champ où l'on tape, les propositions s'ouvrent
  dessous.** Il remplace le couple « un `fold-search` pour filtrer + un
  `fold-listbox` à côté pour choisir ». Deux modes de données : `[options]`
  (`FoldSelectOption<T>[]`) filtrées localement (`filter` : `"contains"` par
  défaut, `"startsWith"`, une fonction), ou recherche distante — `filter="none"`,
  `(searchChange)` débouncée (`delayMs`, terme taillé et dédoublonné, comme
  `fold-search`), `[loading]` (un `fold-loading` dans le panneau) et
  `emptyText`. Lignes riches par `<ng-template #option let-o>`, comme
  `fold-listbox`. `[(value)]` générique `T` (`compareWith`), `[(query)]`,
  `[(open)]`, `(selectionChange)` ; `clearOnSelect` en fait un ajouteur
  (émet, vide le champ, ne retient pas de valeur). Motif WAI-ARIA combobox sur
  `fold-popover` : le focus reste dans le champ, ↑/↓, `Entrée`, `Échap`, `Tab` ;
  le nombre de résultats est annoncé (`resultLabel`). Signal Forms
  (`FormValueControl<T | null>`), `label`, `placeholder`, `disabled`,
  `readOnly`, `size`, `variant`.

## [0.28.2] - 2026-10-13

### Fixed

- **`fold-menu` replié défile.** Replié, le corps du menu gardait
  `overflow: visible` pour laisser sortir les infobulles : un menu plus haut
  que l'écran débordait et ses entrées se tassaient. Le corps défile désormais
  dans les deux états (barre masquée replié), les entrées ne rétrécissent plus
  (`flex-shrink: 0`), et l'infobulle passe en `position: fixed`, placée au
  survol (`--mi-tip-x/y`), pour échapper au défilement.

### Changed

- **`fold-menu-section` déplié : un retrait et une barre de couleur.** Menu
  déplié, les entrées d'une section ont un léger retrait derrière une barre
  verticale à la couleur de la section, pour les distinguer du premier niveau.
  Le rail replié ne change pas.

## [0.28.1] - 2026-10-06

### Fixed

- **`fold-nav-launcher` défile au niveau 1.** La grille portait les tuiles dans
  un corps `overflow: hidden` : au-delà d'un écran, les dernières tuiles étaient
  coupées et inatteignables (iPad). C'est la grille qui défile désormais
  (`overflow-y: auto; overscroll-behavior: contain`) — pas le corps, sans quoi
  la feuille du niveau 2 s'ouvrirait décalée — et le pied reste en place.
- **`fold-nav-launcher` : des tuiles de taille bornée sur tablette.** En
  `columns="auto"` (défaut) la largeur décide : `auto-fill` avec un minimum de
  96 px (144 px pour ≤4 éléments). Téléphone inchangé (3 colonnes, ou 2), iPad
  7 colonnes de ~96 px au lieu de 2 de ~370 px. La grille est plafonnée à
  `--fold-nav-launcher-max-width` (720 px), centrée — y compris avec un
  `columns` numérique, qui reste prioritaire.

## [0.28.0] - 2026-10-05

### Added

- **`fold-app-shell` : `mobileQuery` — l'application choisit quand le shell
  passe en mise en page mobile** (une colonne, rail primaire en tiroir). Une clé
  de `FOLD_MOBILE_QUERIES` — `"phone"` (défaut, ≤768px : comportement
  inchangé), `"phoneOrTablet"` (aussi tout écran tactile jusqu'à 1366px, un iPad en
  paysage), `"touchLandscape"` — ou une query brute passée par
  `foldMediaQuery(...)`, balisée pour qu'une clé mal orthographiée ne compile
  pas comme une query qui ne matche jamais. Les presets tactiles testent
  `any-pointer: coarse` : un iPad avec trackpad annonce un pointeur principal
  fin.
- L'état est lisible : signal public `isMobile()` (via
  `#shell="foldAppShell"`, pour n'afficher le burger que quand le tiroir peut
  s'ouvrir), classe `.is-mobile` et attribut `data-mobile` sur l'hôte.

### Changed

- La bascule viewport du shell n'est plus un `@media (max-width: 768px)` mais
  `:host(.is-mobile)`, posée depuis `matchMedia(mobileQuery)` suivi en direct.
  Le `@container` de l'aperçu de galerie reste tel quel, et un shell dont la
  largeur propre est ≤768px est mobile quelle que soit la query.

## [0.27.2] - 2026-09-11

### Changed

- **Le scrim d'un dialogue FLOUTE, sur écran étroit seulement.** Affaire de
  proportion, pas de goût : sur une grande fenêtre le dialogue couvre un quart
  de la surface, et l'assombrissement suffit à dire lequel des deux plans
  compte. Sur un téléphone il en couvre la quasi-totalité, et les deux
  centimètres de contenu qui dépassent se lisent comme une page encore
  atteignable. Le flou tranche : ce qui est derrière est **suspendu**, pas
  seulement plus sombre.

  `@media` et non `@container` — le dock d'un dialogue est `fixed`, donc il a la
  taille de la fenêtre, et un élément ne peut jamais répondre à sa propre
  requête de conteneur.

## [0.27.1] - 2026-09-11

### Fixed

- 🔴 **Le dialogue centré ne l'était pas.** `side="center"` posait
  `place-items: center` sur un dock passé en `grid` — mais la règle de base du
  dock porte `justify-content: flex-end`, pour coller une feuille latérale à son
  bord, et `place-items` ne la remet pas : elle règle la place de l'élément DANS
  sa piste, pas celle de la piste dans la grille. Le dialogue restait donc
  plaqué au bord droit d'un dock pourtant large comme la fenêtre.

  `place-content: center` par-dessus. Et le cas qui le tient lit la **feuille
  compilée** : jsdom n'applique aucun style de composant, donc mesurer un
  rectangle serait passé sur un dialogue décentré.

## [0.27.0] - 2026-09-11

### Added

- **`side="center"` — le dialogue modal, enfin, et sans second composant.**
  `fold-panel-host` ne savait accoster qu'un BORD. Un « êtes-vous sûr ? », un
  lecteur de code, un aperçu : ces surfaces-là n'appartiennent pas au bord de
  l'écran, elles interrompent la page. `llms.txt` disait « pas encore de
  dialogue modal — prenez un panneau modal » ; c'est désormais le même panneau,
  avec un côté de plus.

  Un composant à part aurait fait auditer deux fois la même mécanique : le
  piège à focus, la barrière `inert`, le verrou de défilement, le nom
  accessible, `Échap`, la poignée typée `open<TData, TResult>()`. Tout cela vit
  déjà ici. Compléter l'axe coûte une valeur d'énumération ; ouvrir un second
  composant coûte une seconde surface publique à tenir jusqu'à la 1.0.

  🔴 **C'est le seul côté qui QUITTE la région de contenu.** Les autres
  s'ancrent en `absolute` dedans, et c'est juste : une feuille travaille à
  CÔTÉ de la page, donc elle reste sous la barre de l'app et ses rails. Un
  dialogue, lui, suspend la page — il est `fixed`, il couvre le chrome, et il
  couvre aussi ce qu'un consommateur a lui-même épinglé par-dessus la page.
  Un dock `absolute` à `z-index: 50` ne le pouvait pas : une application qui
  fait monter sa propre feuille sur un téléphone passait DEVANT le panneau
  censé l'interrompre.

  Deux conséquences de la même idée : il porte un **scrim** — c'est la seule
  forme d'ici qui obscurcit ce qu'elle suspend, là où une feuille latérale
  laisse lire la page à côté — et il n'a **pas de poignée**, puisqu'il ne vient
  d'aucun bord. Il arrive sur place, à peine agrandi : « ceci est maintenant
  devant vous », et non « ceci a voyagé ».

  ```ts
  panels.open(ScanPanel, { side: "center", width: "sm" });
  ```

## [0.26.1] - 2026-09-11

### Fixed

- 🔴 **`clickable` n'atteignait que la vue large — une carte ignorait le clic.**
  `fold-data-table` branche `rowClick` sur son `<tr>` ; le `<li class="folddt-card">`
  de `narrowLayout="cards"` ne portait ni gestionnaire, ni `tabindex`, ni
  clavier. Une table qui ouvre un détail depuis `rowClick` devenait donc
  **inerte dès que son conteneur se resserrait** : sur un téléphone, aucune
  ligne ne s'ouvrait plus.

  Et la panne était muette. Une carte qui ignore un appui ne lève rien, le
  typecheck ne voit pas un gabarit, et la vue large — celle qu'on développe —
  n'a jamais eu le problème. On ne s'en aperçoit qu'en posant le doigt sur un
  écran étroit.

  La carte reçoit exactement ce que la rangée avait : le clic, `Enter` et
  `Espace`, le `tabindex` glissant et les flèches, le curseur et le même anneau
  de focus à 2 px. **Une bascule de mise en page ne doit pas changer ce que la
  table FAIT.**

  Deux corollaires de la même règle, dans la carte :

  - le **chevron** de `foldRowDetail` arrête le clic — il le faisait déjà en vue
    large, et sans cela déplier aurait aussi ouvert la ligne ;
  - la **note** (`foldRowNote`) et le **tiroir** ouvert l'arrêtent aussi. En vue
    large ce sont des `<tr>` séparés, donc les activer n'a jamais activé la
    rangée ; dans une carte ils vivent à l'intérieur de la coque cliquable, et
    un bouton posé là aurait ouvert le détail par-dessus son propre geste.

  Aucun changement d'API : `clickable` veut simplement dire ce qu'il disait.

## [0.26.0] - 2026-09-11

### Added

- **`foldRowNote` — une ligne sous une ligne, et qui ne se replie pas.**
  `fold-data-table` n'avait qu'une surface sous une rangée : le tiroir
  `foldRowDetail`. Or projeter ce gabarit fait pousser une colonne de chevrons,
  parce qu'un tiroir cache quelque chose et qu'il faut de quoi le demander. Un
  avertissement qui doit se lire EN MÊME TEMPS que sa ligne ne cache rien : le
  chevron n'y ouvre pas, il obstrue.

  La note est donc un concept à part, pas une option du tiroir. Aucun état,
  aucune bascule, aucun `aria-expanded` — il n'y a rien à révéler. Elle se rend
  en pleine largeur sous sa rangée en vue large, et sous les champs de la carte
  en vue étroite : même promesse des deux côtés.

  Elle demande **deux moitiés**, et la seconde n'est pas de la cérémonie : le
  gabarit dit à quoi une note ressemble, le prédicat `rowNote` dit **quelles**
  lignes en portent une. Sans lui, chaque rangée émettrait un `<tr>` vide — et
  une rangée vide n'est pas invisible : un lecteur d'écran y entre et annonce
  une ligne blanche par enregistrement. Les deux moitiés doivent être là ; l'une
  sans l'autre ne rend rien, ce qui est le silence qu'on attend d'un câblage à
  moitié fait.

  ```html
  <fold-data-table [rowNote]="isLate" …>
    <ng-template foldRowNote let-row>
      <fold-callout variant="warning">…</fold-callout>
    </ng-template>
  </fold-data-table>
  ```

  Nouveau : `FoldDataTableRowNoteDirective`, le type `FoldTableRowNote<T>`,
  l'entrée `rowNote`, et le jeton `--fold-data-table-note-padding`.

### Fixed

- **La zébrure se recomptait à chaque rangée intercalée.** `:nth-child(even)`
  compte TOUS les frères : un tiroir ouvert décalait la parité et retournait les
  stries sous lui. Le sélecteur compte désormais les seules lignes de données
  (`:nth-child(even of .folddt-row)`), ce qui est ce que la strie a toujours
  voulu dire — et sans quoi une note, qui ne se referme jamais, aurait fait
  tomber toutes les lignes en rang impair : plus une seule strie.

## [0.25.0] - 2026-09-05

### Added

- **`fold-search` devient un contrôle, et non plus un capteur.** Sa `value` est
  un `model()` : la boîte se pilote donc de l'extérieur. C'est ce qui manquait
  pour qu'elle remplace une recherche écrite à la main — choisir un filtre
  ailleurs doit pouvoir VIDER le champ, et une recherche en écriture seule
  continuait d'afficher un terme que les résultats n'honoraient plus.

  Deux façons de s'en servir, et elles répondent à deux questions : `[(value)]`
  donne le terme comme **état**, à chaque frappe — c'est ce que veut un filtrage
  d'un tableau déjà en mémoire, où l'anti-rebond n'ajoute que de la latence ;
  `(searchChange)` le donne comme **événement**, une fois posé — c'est ce que
  veut une requête au serveur. Les deux se composent. Écrire `value` de
  l'extérieur n'émet jamais : celui qui écrit sait déjà.

- **`fold-search` porte enfin sa loupe, sa croix et son compte.** Les trois
  étaient recopiés dans chaque écran, avec le même oubli à chaque fois : le
  compte de résultats change sous une recherche, donc il doit être **annoncé**.
  Il porte `role="status"` et `aria-live="polite"`, et un utilisateur qui ne
  voit pas la grille apprend enfin que quatre cents lignes sont devenues trois.

  `resultCount` (rien tant qu'il vaut `null`), `resultLabel` (le mot après le
  nombre — « pièces », "rows") et `placement` : `top`, `end` ou `bottom`.
  `end` et non `right` — la bibliothèque se pose en propriétés **logiques**, et
  le compte doit suivre le sens de lecture plutôt qu'un côté de l'écran.

- **`fold-input` gagne deux affixes**, et c'est de là que `fold-search` tire les
  siens : `leadingIcon` dessine un glyphe DANS la boîte, avant le texte (le
  champ réserve la place lui-même, et le glyphe ne prend pas le clic) ;
  `clearable` + `clearLabel` posent un `×` de fin tant qu'il y a quelque chose à
  effacer, qui vide la valeur **et rend le focus** — sans quoi il faut un second
  clic pour reprendre la saisie.

  Les deux sont à `false` par défaut : un champ de formulaire qui s'efface tout
  seul invite l'accident qu'il ne sait pas défaire. Le `×` ne paraît ni en
  lecture seule ni désactivé — il promettrait un geste que le contrôle refuse —
  et un mot de passe `revealable` garde la place de fin : perdre son œil casse
  la saisie, perdre la croix la rend seulement moins commode.

## [0.24.0] - 2026-08-29

### Added

- **`FoldTableColumn.numeric`** — la colonne tient des NOMBRES, et deux choses
  suivent : chiffres tabulaires et alignement à droite. C'est la même chose dite
  deux fois, d'où un drapeau et non deux propriétés — des chiffres
  proportionnels alignés à droite ne s'alignent toujours pas sous eux-mêmes, et
  des chiffres tabulaires en drapeau à gauche perdent leur raison d'être.

  Une colonne de montants en chiffres proportionnels oblige l'œil à lire chaque
  ligne au lieu de balayer la colonne — ce qui est la seule raison de mettre des
  nombres dans un tableau. L'en-tête suit sans qu'on le lui dise ; un `align`
  écrit à la main gagne toujours.

### Docs

- **`FoldTableColumn.cellClass` dit enfin où sa classe atterrit** : sur le
  `<td>` de la table, qui porte l'encapsulation de la TABLE. Les styles de
  composant du consommateur ne l'atteignent donc jamais — seule une classe
  globale y fait quelque chose. Pour habiller une cellule depuis sa propre
  feuille de style, il faut projeter un `<ng-template foldCell>` : ce qu'il rend
  appartient au consommateur, attribut compris.

## [0.23.0] - 2026-08-29

### Added

- **`[foldButton]` : six crochets de thème pour sa VOIX** —
  `--fold-button-font`, `--fold-button-weight`, `--fold-button-tracking`,
  `--fold-button-transform`, `--fold-button-radius`,
  `--fold-button-min-height`.

  Les boutons d'une marque parlent dans un registre — une famille d'affichage,
  une graisse, des capitales, un angle, une hauteur plancher — et ce registre
  est le même sur tous les boutons de l'app. Une app le déclare désormais UNE
  fois sur une racine.

  Ils existent parce que l'extérieur PERD toujours : `:host(.md)` porte un
  attribut et une classe, donc une classe d'app ne peut pas le surclasser.
  Sans crochet, l'écran qui veut son registre réécrit le bouton à la main — et
  le système cesse d'être l'endroit où les boutons se décident.

  `font-size` et `padding` ne sont volontairement PAS des crochets : ils
  appartiennent aux préréglages de taille. Une voix est un registre, pas une
  échelle, et une app qui écraserait la taille d'ici aplatirait `sm`/`md`/`lg`
  en un seul bouton portant trois noms.

- **`FoldTableColumn.value`** — une colonne qui ne fait qu'afficher un champ le
  DIT, au lieu de réclamer un `<ng-template foldCell>` pour une interpolation.

  ```ts
  { key: "date", label: "Date", value: (row) => row.date }
  ```

  Quatre colonnes sur sept sont de celles-là dans une table réelle, et leur
  demander un gabarit chacune enterre les deux qui en méritent vraiment un. Le
  gabarit reste la voie du BALISAGE — une pastille, deux lignes empilées, un
  lien — et il **gagne** quand les deux sont donnés : une colonne qui porte
  l'accesseur et le gabarit est une colonne en cours de migration, pas un
  conflit à arbitrer.

  `FoldTableColumn` devient générique sur le type de ligne pour que l'accesseur
  soit typé ; le défaut `unknown` garde un `FoldTableColumn[]` nu valide.

  Un garde de développement signale la colonne qui ne définit ni l'un ni
  l'autre : ses cellules se rendent vides, à l'identique sur chaque ligne, ce
  qui se lit comme une donnée manquante et non comme une définition manquante.

## [0.22.1] - 2026-08-29

### Fixed

- **`--fold-data-table-detail-padding` n'avait aucun effet en vue tableau.** La
  règle qui peint la rangée du tiroir portait aussi `padding: 0`, et comme elle
  est plus spécifique que `.folddt-detail`, elle gagnait : le tiroir restait
  plat quoi que l'appelant demande. Le jeton ne fonctionnait qu'en vue carte,
  là où cette règle ne s'applique pas.

  Le zéro s'y était mis pour neutraliser le rembourrage de cellule — qui
  n'existe pas ici : la cellule du tiroir porte `folddt-detail`, jamais
  `folddt-cell`.

## [0.22.0] - 2026-08-29

### Added

- **Les trois surfaces du corps de `fold-data-table` se thèment** —
  `--fold-data-table-row-bg`, `--fold-data-table-row-hover-bg`,
  `--fold-data-table-detail-bg`.

  Elles vont ensemble : une table dessinée sur du papier veut que
  l'interaction CREUSE une rangée, une table posée sur la page veut qu'elle la
  LÈVE. Le sens dépend de la façon dont le papier de l'app est étagé, et
  l'app est seule à le savoir — mieux vaut qu'elle le dise que de la voir
  batailler contre la cascade depuis l'extérieur.

  Le défaut de `row-bg` est l'absence de fond : la table prend la couleur de ce
  sur quoi on l'a posée, ce qui est exactement ce qu'une table dans une carte
  doit faire.

## [0.21.0] - 2026-08-29

### Added

- **`--fold-data-table-detail-padding`** — le rembourrage du tiroir se thème.
  L'air d'un tiroir appartient à ce qu'on y projette : une fiche clé/valeur en
  veut, une rangée d'actions n'en veut pas, et seul l'appelant sait ce qu'il a
  mis dedans.

## [0.20.0] - 2026-08-29

### Added

- **`fold-data-table` : le tiroir de détail**, ouvert EN PLACE sous sa propre
  ligne. On projette un `<ng-template foldRowDetail let-row>` et la table fait
  le reste : une colonne de bascule en fin de rangée, un tiroir pleine largeur
  sous la ligne, et — en vue étroite — le même tiroir DANS la carte.

  Sa présence est l'interrupteur : une table sans gabarit de détail se comporte
  exactement comme avant. `[(expanded)]` est un modèle à double sens, comme
  `selected` ; `expandMode` décide si ouvrir une ligne ferme les autres —
  `single` par défaut, parce qu'un tiroir se lit et ne se compare pas, et que
  deux tiroirs ouverts chassent le reste de la liste hors de l'écran.

  Pourquoi en place plutôt qu'un panneau : on ouvre une ligne pour regarder une
  chose, pas pour quitter l'endroit qu'on a mis du temps à trouver. C'est aussi
  pourquoi la vue en cartes garde le tiroir dans la carte au lieu de basculer
  vers une autre surface — même promesse, même geste, quelle que soit la
  largeur.

  Le bouton porte `aria-expanded` et **pointe** son tiroir par `aria-controls` :
  sans lui, un lecteur d'écran annonce « développé » sans dire ce qui s'est
  ouvert. La colonne de bascule a un en-tête vide à l'œil seulement — le
  libellé reste dans l'arbre, sinon la dernière colonne s'annonce « colonne 8 ».

### Fixed

- **Navigation clavier : les flèches enjambent un tiroir ouvert.** Les aides
  de focus prenaient le frère IMMÉDIAT ; avec un tiroir intercalé, la flèche
  visait une rangée sans `tabindex` et le focus ne bougeait plus — la
  navigation semblait se bloquer exactement sur les lignes qu'on venait
  d'ouvrir. `Fin` avait le même défaut quand la dernière ligne était ouverte.

## [0.19.0] - 2026-08-28

### Added

- **`fold-element-title` : la variante `caps`** — les capitales à la taille et à
  l'encre du titre, pour une RÉGION qui s'annonce : un puits, un rail, une
  bande.

  `eyebrow` chuchote au-dessus d'une chose, `caps` NOMME la chose — d'où
  l'encre pleine et non la teinte atténuée. Elle comblait un trou réel : entre
  un sur-titre de 10 px et un titre en bas de casse, il n'existait aucun
  registre pour la tête d'une section qui doit se lire d'un bout de l'écran à
  l'autre.

  ⚠️ Son interlettrage reste **positif** (`--fold-tracking-caps`). Des capitales
  ont besoin d'air entre les fûts : le resserrement qui flatte une grande ligne
  d'affichage les soude à cette taille-là. C'est un défaut qui ne se voit que
  sur fond clair — sur un fond sombre, la halation du texte le rattrape — et
  qui fait donc rendre deux titres différemment pour des règles identiques.

  Le glyphe de tête y reste **plein**, sans la tuile de 40 px du variant
  `title` : une tuile à côté d'une ligne de capitales de 14 px pèserait plus
  lourd que les mots qu'elle introduit.

## [0.18.0] - 2026-08-28

### Added

- **`fold-app-shell` : la bande `subheader`**, sous la barre d'en-tête — une
  sous-barre de navigation, un ruban de contexte, une rangée de filtres.

  Elle suit **exactement la règle de placement de l'en-tête** :
  `subheaderLayout="inset"` (par défaut) la pose au-dessus de la colonne de
  contenu, les rails montant à son flanc ; `"full"` l'étire sur toutes les
  colonnes, au-dessus des rails. Deux réglages de hauteur l'accompagnent,
  `subheaderHeight` (52) et `subheaderHeightMobile` (48), avec leurs variables
  `--fold-shell-subheader-height*` — la même paire entrée typée / variable CSS
  que le reste de la coque.

  Comme le pied, elle est **auto-effaçante** : sans rien de projeté, elle ne
  réclame aucune rangée. Elle est rendue en `<div>` nu — `<header>` est déjà
  pris, et la sémantique de la bande (un `<nav>`, une barre d'outils) appartient
  à ce que l'application y projette.

  Le tiroir mobile et son voile descendent maintenant de
  `--fold-shell-chrome-offset` : l'en-tête, plus la bande quand il y en a une.
  Sans ça, la navigation mobile se serait glissée **par-dessus** la sous-barre.

### Changed

- **`fold-app-shell` : les rangées de la grille sont générées, plus écrites à la
  main.** Trois bandes optionnellement pleine largeur font dix-huit états ;
  l'en-tête et le pied à eux seuls occupaient déjà quatre blocs
  `grid-template-areas`, et ajouter la sous-barre les aurait portés à dix-huit
  blocs copiés-collés.

  Une boucle les émet depuis les deux mêmes faits que portent déjà les classes
  de l'hôte. Chaque sélecteur généré est **exact** — une bande encastrée nomme
  son `:not(.*-full)`, une bande absente son `:not(:has([…]))` — si bien que
  deux règles ne peuvent plus viser la même coque : la cascade ne départage plus
  rien, l'ordre des sources non plus. C'est aussi ce qui permet à la version
  étroite de ré-émettre le même jeu et de gagner simplement en venant après.

  Aucun changement de rendu : les quatre combinaisons existantes produisent les
  mêmes rangées qu'avant.

## [0.17.1] - 2026-08-26

### Fixed

- **`fold-data-table` : le mode cartes ne rendait RIEN avec l'API documentée.**
  `narrowLayout="cards"` plus un `foldRowCard` projeté — la forme que la 0.13.0
  a introduite et que le JSDoc recommande — laissait un espace blanc à la place
  du tableau.

  Le gabarit basculait bien : `@if (!cardMode())` retirait le `<table>` et
  construisait la liste, cartes remplies du contenu du consommateur. La feuille
  de style, elle, gardait une **seconde porte** — `.folddt--custom.folddt--narrow`
  — dont les classes venaient de l'entrée **dépréciée** `mobileLayout`. Sur la
  nouvelle API cette paire ne se posait jamais, et la liste restait
  `display: none`. Le tableau était parti, les cartes étaient cachées.

  `auto-cards` était atteint pour la même raison : `.folddt--cards` n'avait
  aucune règle en face. Seul `mobileLayout="custom"`, le chemin déprécié,
  fonctionnait.

  La correction retire la porte plutôt que de la réparer : la liste n'est dans
  l'arbre QUE en mode cartes, donc sa présence suffit. Ce fichier disait déjà
  « two gates that had to agree were one gate too many » — et en gardait deux.
  Les classes `folddt--cards` et `folddt--custom`, qui ne stylaient plus rien,
  disparaissent avec.

  Aucun cas ne l'avait vu : les huit cas « mobile layout » pilotaient tous
  `mobileLayout`. Un cas pilote désormais `narrowLayout`, et un autre lit la
  **feuille de style** — le DOM n'a jamais été le problème, et jsdom n'applique
  pas les styles d'un composant, si bien qu'un `getComputedStyle` y passe au
  vert sur une liste cachée.

## [0.17.0] - 2026-08-26

### Added

- **`fold-fieldset`** — le groupe NOMMÉ de contrôles : la paire
  `<fieldset>`/`<legend>`, son habillage navigateur neutralisé et son rythme sur
  l'échelle des tokens.

  Il existe parce que la paire native est inutilisable telle quelle : chaque
  appelant réécrit les six mêmes lignes pour la défaire (`margin: 0; padding: 0;
border: 0`, puis flex + gap, puis `legend { padding: 0 }`). Ce reset avait été
  écrit **cinq fois, au caractère près**, dans deux applications. Une répétition
  aussi exacte n'est pas une coïncidence, c'est un composant manquant.

  Ce n'est ni une carte ni une section : `fold-card` est une surface,
  `fold-page-section` un chapitre de page ; ceci est le **groupement
  accessible** des contrôles qui répondent à une seule question. C'est le
  `<legend>` qui nomme le groupe à un lecteur d'écran — et c'est toute la raison
  de prendre un `fieldset` plutôt qu'un `div` : un titre au-dessus d'un `div`
  aurait exactement la même allure et n'annoncerait rien.

  **Ce que l'élément natif achète, et que le composant garde** :

  - `disabled` — le **super-pouvoir** du `fieldset`, que rien d'autre en HTML
    n'a : il désactive TOUS les contrôles qu'il contient, en un attribut, sans
    câblage par contrôle. (La première `<legend>` en est exemptée par la spec.)
  - `hint` — l'instruction du groupe (« au moins un jour »), pointée par
    `aria-describedby`. Un indice seulement peint est un indice que la moitié
    des lecteurs n'aura jamais. `hintPosition` la place `under` (défaut, sa
    propre ligne : de la place pour une phrase) ou `inline` (sur la ligne de la
    légende, pour l'incise courte qui qualifie le nom au lieu d'instruire).
    L'annonce ne dépend pas de la position — seul l'œil change de chemin. Sans
    légende, `inline` retombe sur `under` : il n'y a pas de ligne où se poser.
  - `ariaLabel` — nomme un groupe qui ne doit pas afficher de légende visible.
    Ignoré si `legend` est renseigné : deux noms pour un groupe, c'est ainsi
    qu'ils divergent.
  - `legend` vide **et** `ariaLabel` vide = groupe volontairement sans nom, et
    sans `aria-label` vide non plus — un groupe qui réclame un nom et n'en donne
    aucun est pire qu'un groupe muet. C'est le cas imbriqué, déjà nommé par son
    parent.

  `legendVariant` porte les **deux registres** que les formulaires réels
  emploient — les mêmes mots que le `titleVariant` d'un `fold-page-section`, et
  délibérément : on rencontre UN vocabulaire pour « petit et au-dessus » contre
  « se lit comme de la prose », pas un par composant.

  - `eyebrow` (défaut) — petit, capitales, tracé, atténué : le groupe est une
    **partie d'un formulaire**, son nom se pose au-dessus sans disputer
    l'attention aux contrôles.
  - `heading` — au poids du libellé d'un champ : le groupe **est** une seule
    chose aux yeux du formulaire (« Heures de retrait »), son nom se lit donc
    comme les libellés qui l'entourent.

  Ce n'est pas un réglage cosmétique : un eyebrow au-dessus d'un groupe qui est
  en réalité UN champ fait paraître au formulaire plus de sections qu'il n'a de
  questions.

  `optional` marque le groupe ENTIER — même parenthèse, même mot et même
  fournisseur (`FOLD_COMMON_LABELS`) que le marqueur d'un libellé de champ. Il
  existe parce qu'un groupe peut être facultatif quand aucun de ses membres ne
  l'est : un point GPS, ce sont deux champs qu'on donne ensemble ou pas du
  tout, et écrire « optionnel » sur chacun dirait autre chose — que l'un
  pourrait manquer sans l'autre.

  Plus `direction` (`vertical` par défaut, `horizontal`) et `appearance`
  (`plain` par défaut, `border` pour le groupe encadré qui doit se distinguer de
  ses pairs d'un coup d'œil). `--fold-fieldset-gap` thème l'écart entre membres. Il vaut par défaut le
  **rythme d'un formulaire** (`--fold-space-md`) : un champ, c'est un libellé,
  une boîte et parfois un indice — il lui faut l'air que trois cases à cocher
  n'exigent pas. Un groupe qu'on n'a pas réglé empile des champs ; les groupes
  compacts (cases, lignes horaires, boutons radio) resserrent.

  ⚠️ Une finesse que les cinq versions manuscrites avaient toutes redécouverte à
  leurs dépens : **la légende n'est pas un élément flex**. La boîte flex d'un
  `fieldset` est sa boîte de contenu anonyme, et la légende rendue vit en
  dehors — le `gap` ne l'atteint donc jamais, et son espace en dessous doit être
  sa propre marge.

  ⚠️ Deuxième finesse, trouvée en écrivant le test : **`input.disabled` ne dit
  pas la vérité** dans un `fieldset` désactivé. La propriété IDL ne reflète que
  l'attribut PROPRE du contrôle et reste `false` ; seule la pseudo-classe
  `:disabled` connaît l'ancêtre. Un test écrit sur la propriété serait passé au
  vert sur un composant qui ne désactivait plus rien.

- **`--fold-font-label`** — la face du registre **micro-libellé** : les libellés
  2xs / gras / capitales / tracés qui titrent une section, coiffent une colonne
  de tableau ou servent d'eyebrow. Elle vaut `inherit` par défaut, donc rien ne
  change tant qu'un hôte ne la nomme pas — la règle « un composant porte la face
  de son hôte » tient toujours. Elle existe parce que c'est précisément le rôle
  où un hôte veut souvent une AUTRE face que son texte courant (un libellé
  monospace se lit comme une parole du système, pas comme de la prose), et que
  le dire sans elle obligeait à entrer dans les entrailles de trois composants —
  avec la dérive garantie le jour où un quatrième rejoint le registre.

- **`fold-page-section` gagne `collapsible` + `[(open)]`** — replier le CORPS
  d'une section, et rien d'autre. Le titre, son sous-titre, sa description et
  ses `[sectionActions]` restent en place, et c'est toute la différence entre
  replier et **cacher** : un onglet cachait l'ÉTAT avec les champs, donc on ne
  pouvait pas savoir ce qui manquait sans tout ouvrir. Replié, la section dit
  encore ce qu'elle est et ce qu'elle fait — et ses actions restent cliquables,
  donc elle s'enregistre sans se déplier.

  Deux conséquences de cette règle, toutes deux voulues : le bouton est le
  TITRE et non l'en-tête (un bouton autour de l'en-tête aurait imbriqué
  « Enregistrer » dans un `<button>` — inerte, et invalide), et l'état par
  défaut est **ouvert**, parce qu'une section qui démarre repliée est une
  section qu'il faut découvrir.

- **`fold-page-section` gagne `[sectionSubtitle]`, `titleVariant` et
  `separator`** — les pendants exacts de ce que `fold-page-layout` a reçu, pour
  la même raison : une section d'écran dense est une petite page.

- **`fold-page-layout` sépare la PORTÉE de l'en-tête de son SOL** :
  `headerBleed` (aller bord à bord) et `headerBand` (peindre la bande) sont deux
  entrées, plus une seule. `headerBand` faisait les deux, donc un simple filet
  pleine largeur sous l'en-tête — traitement courant et discret — obligeait à
  peindre une bande. On ne pouvait pas demander la portée sans l'encre.

- **Les bandes montent d'un cran : `fold-page-layout[headerBand]` et
  `fold-aside-layout[band]`.** Une en-tête de page et un rail collant peuvent
  enfin se poser sur `--fold-color-surface-band` — le rôle qui existait déjà et
  que `fold-card` consomme par `raisedBands` : « un pas À L'ÉCART de son
  conteneur, dans le sens que la polarité du thème impose ». Clair il fonce,
  sombre il éclaircit ; le composant nomme le rôle et n'a jamais à savoir dans
  quel sens.

  **Ce n'est pas une `surface`, et c'est le point.** L'axe `surface` est une
  IDENTITÉ (`chrome`, `accent`) et il repointe l'encre sans jamais peindre de
  fond (`docs/surfaces.md`) ; « l'en-tête est du mobilier, pas du contenu » n'est
  ni l'un ni l'autre — c'est une élévation. Un `surface="raised"` aurait mélangé
  les deux axes et aurait menti sur ce qu'il fait.

  Deux détails qui ne sont pas de la décoration : la bande d'en-tête **annule
  exactement** ce que la page marge (les deux mêmes tokens, moitié à l'étroit),
  puis rembourse ce padding à l'intérieur — la colonne de texte ne bouge pas
  quand on l'allume. Et un rail bandé **ferme la gouttière de colonne** au profit
  d'un filet : un fond tenu à 28px du contenu qu'il accompagne ne se lit pas
  comme une bande mais comme une carte flottante. L'espace passe à l'intérieur,
  donc le contenu se lit à la même largeur dans les deux cas.

- **`fold-aside-layout[bleed]`** — sortir de la gouttière de page et atteindre
  le bord, même mécanisme et même variable que `fold-page-section[bleed]`. C'est
  le compagnon de `band` : un rail bandé tenu à distance du bord par une
  gouttière est exactement la carte flottante que la bande sert à remplacer.

- **`fold-view-toggle` : un segment peut porter un point d'état** (`dot` +
  `dotLabel` sur une option). Un point dit « regarde ici », jamais _quoi_ — il
  est donc `aria-hidden`, et son sens rejoint le **nom accessible** du segment
  au lieu de disparaître. Sans ça, un lecteur d'écran entendait « EN » là où un
  œil voyait « EN, il manque quelque chose ».

### Changed

- **BREAKING (visuel) — le segment choisi d'un `fold-view-toggle` est PLEIN**
  (`activeStyle` passe de `raised` à `solid`, et gagne au passage la valeur
  `accent`). Même raison que le bouton solide : un contrôle segmenté existe pour
  montrer **lequel est choisi**, et le choisi doit être la chose la plus forte
  du contrôle.

  Trois registres, parce qu'aucun ne convient partout : `solid` (rempli),
  `accent` (teinté — présent, plus discret, et il garde l'encre du segment
  lisible au milieu de beaucoup de couleur), `raised` (puce neutre). La puce
  confiait la distinction à une élévation qui disparaît entièrement sous
  `forced-colors`. Rien ne verrouillait ce défaut non plus.

  Un détail que le plein impose : sur un fond d'accent, un point d'état peint
  dans sa propre teinte peut tomber à un cheveu du fond — un point ambre sur un
  accent chaud s'efface. Sur `solid`, le point prend donc l'encre du segment,
  la seule garantie d'y être lisible.

- **BREAKING (visuel) — un `foldButton` est SOLIDE par défaut** (`emphasis`
  passe de `soft` à `solid` ; `intent` reste `primary`). Le défaut, c'est ce
  qu'une app écrit quand elle n'écrit rien — et ce qu'elle écrit le plus, c'est
  **l'action principale** de l'écran, celle qu'elle veut qu'on presse. Avec un
  défaut teinté, le bouton le plus fort d'une page était celui que quelqu'un
  avait pensé à baliser : l'emphase suivait l'effort de rédaction plutôt que
  l'importance. `soft` et `outline` se demandent maintenant exprès, pour les
  actions qui accompagnent celle-là.

  Rien ne verrouillait ce défaut : les vingt tests du bouton passaient à
  l'identique avant et après le basculement. Un test le tient désormais.

- **BREAKING (visuel) — un titre de `fold-page-section` porte le registre
  MICRO-LIBELLÉ par défaut** : 2xs, gras, capitales, tracé, dans
  `--fold-font-label`. Un titre de section est un **libellé du bloc qui le
  suit** ; à l'échelle d'une page, une pile de titres en taille de corps entre en
  concurrence avec le contenu même qu'elle est censée étiqueter. C'est le
  registre que portent déjà une en-tête de colonne de tableau et un eyebrow de
  `fold-element-title`, donc les trois s'accordent.

  C'est une **peau**, jamais une sémantique : le titre reste le même `h2`, avec
  le même `aria-level` et le même nom de région dans les deux registres — un
  test le vérifie explicitement, parce qu'un titre qui cesserait d'être un titre
  pour ressembler à un libellé coûterait son plan à la page sans que rien ne le
  dise.

  Pour retrouver l'ancien rendu : `titleVariant="heading"`.

### Fixed

- **Un `bleed` annule désormais la gouttière que la page PAYE, pas celle qu'on
  lui a demandée.** Sous 640px, `fold-page-layout` réduit son inset de moitié —
  et `fold-page-section[bleed]`, épinglé au token écrit, continuait d'annuler la
  valeur entière : la section débordait d'une demi-gouttière de chaque côté,
  précisément là où il y avait le moins de place. La page publie maintenant
  `--fold-page-gutter-effective` et tout ce qui annule lit celle-là. Le bug était
  invisible partout : aucune requête média ne s'évalue en test unitaire, et le
  symptôme est un débordement horizontal. Un test de contrat sur les sources
  tient l'invariant.

- **`fold-page-layout` : les actions s'alignent sur la rangée du TITRE.** Elles
  se calaient en haut de la colonne de texte ; depuis que `[pageEyebrow]`
  existe, cette colonne commence par le fil d'Ariane — et les actions
  remontaient se coller à lui. L'eyebrow sort donc de la colonne et coiffe
  l'en-tête entier : c'est sa place logique (il désigne la page, pas le titre) et
  la rangée titre + actions redevient une vraie rangée.

## [0.16.0] - 2026-08-24

### Added

- **`fold-page-layout` a un créneau `[pageSubtitle]`** — la ligne posée SERRÉE
  sous le titre : les faits qui identifient la page (une référence, une famille,
  un compte), pas de la prose. C'est un autre registre que `[description]`, et
  c'est toute la raison d'être du créneau : une ligne de faits poussée dans la
  description se lit avec l'espacement d'un paragraphe — et l'espacement d'un
  paragraphe est une promesse de paragraphe. Les deux cohabitent : les faits
  serrés, la prose avec sa propre respiration en dessous.

- **`fold-page-layout` gagne `separator`** — l'en-tête se ferme sur un filet.
  Éteint par défaut : sur une page dont le corps est une pile de cartes, le
  rythme de page sépare déjà, et le filet n'ajouterait que de l'encre. On
  l'allume quand le corps arrive au ras de l'en-tête — un formulaire, un
  tableau, des sections sans surface propre — là où l'en-tête se lirait sinon
  comme la première ligne du contenu.

## [0.15.0] - 2026-08-24

### Added

- **`fold-page-layout` a un créneau `[pageEyebrow]`** — la rangée AU-DESSUS du
  titre, pour un fil d'Ariane, un lien de retour, une étiquette de rubrique.
  C'est le seul créneau d'en-tête dont la mise en page ne restyle pas le
  contenu : un fil et une étiquette n'ont rien de typographique en commun, donc
  ce qu'on y projette garde son visage. Un eyebrow seul **n'allume pas**
  l'en-tête — une étiquette sans titre n'étiquette rien.

  Ce que ça remplace : un lien « ← Retour » projeté dans `[pageActions]`, donc
  peint en haut à DROITE alors qu'il désigne le haut de la hiérarchie. Il y
  était faute de place pour l'écrire ailleurs.

- **`fold-breadcrumb` gagne `[currentPage]`** (défaut `true`, aucun changement).
  À `false`, le fil ne nomme que les **ancêtres** : le dernier maillon se
  comporte comme les autres — lien s'il porte une cible, texte sinon — et plus
  rien ne porte `aria-current`. C'est la forme qu'un fil prend au-dessus d'un
  `<h1>` : le titre de la page EST la page courante. Sans ça, un fil posé dans
  `[pageEyebrow]` devait soit répéter le titre en dernier maillon (du bruit que
  l'œil saute), soit désigner la famille comme page courante — ce qui raconte au
  lecteur d'écran quelque chose de faux.

## [0.14.0] - 2026-08-23

### Changed

- **BREAKING — `fold-nav-launcher` a DEUX niveaux.** Une tuile qui contient des
  tuiles est un **groupe** (`fold-nav-group`) : aucun `level` à piloter, aucun
  mode à basculer — le lanceur trouve la profondeur par requête de contenu,
  exactement comme `fold-multiselect` trouve ses `fold-optgroup`. Deux niveaux
  et pas plus : au troisième ce n'est plus un lanceur, c'est une arborescence.

  Ce qui casse : `icon` devient **facultatif** sur `fold-nav-tile` (une entrée
  de second niveau n'en a pas toujours ; sans icône, la ligne retombe sur un
  point de statut plutôt que de décaler son libellé). La cascade d'entrée n'est
  plus indexée sur `:nth-child` mais sur la **distance à la tuile touchée** —
  c'est le lanceur qui la calcule, parce qu'aucune tuile ne peut connaître
  seule sa distance à un doigt posé sur une autre. `variant` gagne `accent`.

  Le lanceur se déclare enfin **surface de chrome** : il peignait le sol du
  rail tout en lisant l'encre de la PAGE, ce qui donnait du texte sombre sur
  sombre et des tuiles claires au milieu d'un panneau noir sous tout thème
  mixte. Peindre le sol d'une famille sans en rejoindre la polarité, c'est en
  revendiquer la moitié.

  Nouveaux réglages : `eyebrow`, `heading`, `glass`, `closeLabel`, `backLabel`,
  et un emplacement `footer` pour ce que l'application possède (le compte, la
  déconnexion) et que la bibliothèque n'a pas à deviner.

  Ce que la transition doit aux technologies d'assistance, parce que le
  mouvement ne leur dit rien : le **focus suit le niveau** (et ne bouge qu'une
  fois le niveau peint — pris une frame trop tôt il échouait en silence et le
  piège retombait sur le bouton de fermeture, donc le curseur atterrissait sur
  « renvoyer » à chaque descente) ; **Échap devient contextuel** (niveau 2 il
  remonte, niveau 1 il ferme) ; le **niveau est annoncé** par une région vive.
  Le balayage double la flèche, il ne la remplace pas.

### Added

- **`fold-menu` — `navLabel`**, le nom du repère `<nav>` du rail. Facultatif
  pour un rail seul : la seule navigation d'une page n'a rien à distinguer.
  Il cesse de l'être dès que la coquille en porte **deux** — un rail
  d'application et un rail d'espace de travail s'annoncent alors tous les deux
  « navigation », et plus rien ne les sépare. La galerie, qui a exactement ces
  deux rails, les nomme désormais.

- **`fold-meter`** — une mesure en LECTURE SEULE dans une plage connue (une
  complétude, un quota, un score). Ce n'est ni une barre de progression ni un
  `fold-slider` : ce dernier est un `input type="range"`, focalisable,
  déplaçable, et il s'annonce comme quelque chose qu'on peut changer. Un
  `role="meter"` annonce une valeur déjà décidée. Le raccourci habituel — un
  `div` de 4px — ne donne rien du tout à un lecteur d'écran, et c'est la raison
  d'être du composant. La valeur est **bornée** plutôt que crue : au-delà du max
  elle peindrait hors de la piste, et une plage inversée diviserait par un
  négatif.

- **`fold-checklist`** — une liste de conditions et leur état. Troisième
  apparition du motif (les règles d'un champ mot de passe, les préconditions
  d'une zone dangereuse, puis une liste de publication), ce qui est le moment où
  une forme cesse d'être une coïncidence. Chaque état est porté par un **glyphe
  autant que par une couleur** : un point vert et un point ambre sont le même
  point en niveaux de gris, en `forced-colors`, et pour une large part des
  lecteurs. L'état est aussi dit **en toutes lettres** pour un lecteur d'écran,
  qui ne voit aucun glyphe.

## [0.13.0] - 2026-08-23

### Changed

- **BREAKING — `brand` / `on-brand` entrent au catalogue (48 rôles).** La
  marque IDENTIFIE, donc contrairement à `primary` elle ne doit pas basculer de
  polarité : une marque teal sur la page et bleu pâle sur le rail a cessé
  d'être la marque. `primary` faisait deux métiers contradictoires — porter la
  marque ET les affordances de premier plan, dont la seconde doit s'éclaircir
  sur un chrome sombre. Un sous-bloc scopé ne peut **jamais** les redéclarer, et
  un test le vérifie.

- **BREAKING — `fold-data-table` : `narrowLayout` / `cardsAt` /
  `rowCardChrome`, et `mobileLayout` déprécié** (retiré avant la 1.0). La
  bascule se décide sur la largeur du **conteneur** (600px par défaut), pas sur
  la fenêtre : une table dans un panneau de 480px sur un écran de 1920 restait
  une table illisible. `custom` était une redondance — projeter un
  `foldRowCard` disait déjà tout.

- **BREAKING — `surface-band` entre au catalogue (46 rôles).** Une bande ne
  monte pas, elle **s'écarte**, et la direction dépend de la polarité du thème.
  `fold-card` la codait en dur (`surface-hover`, et `surface-card` en sunken) —
  une hypothèse de polarité posée dans un composant. Sur navi la bande valait
  la couleur de la page sur une carte blanche (1,09:1) ; sur le chrome navi
  elle valait **exactement** le corps de la carte (1,00:1). Les quatre thèmes
  non modifiés reprennent la valeur qu'ils avaient déjà : le rendu ne bouge
  pas, seul le rôle devient explicite. Un thème maison doit le déclarer.

- **Les bordures de navi descendent d'un cran** (`paper-300` / `paper-200`).
  Sur un fond clair la profondeur vient du **contour**, pas du remplissage : il
  reste moins de 10% de luminance entre le blanc et une page claire, et trois
  niveaux n'y tiennent pas. `surface-sunken` ne bouge pas.

- **BREAKING — `justify` sépare la répartition de la densité.** `size` se
  documentait « pure padding/typography » et décidait en douce du modèle de
  répartition : `compact` justifiait les onglets, `comfortable` les calait à
  gauche. Une barre `compact` épouse maintenant son contenu ;
  `justify="stretch"` restaure l'ancien comportement.

- **BREAKING — `FoldNavLayoutContext` gagne `barCollapsed`.** Le contexte ne
  parlait que dans un sens : la barre savait tout du layout, le layout rien de
  la barre. `collapsed` appartient à la barre et la largeur de piste au layout,
  et le JSDoc disait d'aller poser `--fold-nav-layout-rail-width` à la main, à
  chaque usage. Une implémentation maison du token doit exposer `barCollapsed`.

- **BREAKING — quatre rôles s'ajoutent au catalogue de couleurs** :
  `on-info` · `on-warning` · `on-alert` · `on-success` (41 → 45). Un thème
  maison doit les déclarer, sinon le test de parité échoue.

  Ils ferment un **P0** indépendant de navi : `emphasis="solid"` +
  `intent="warning"` peignait `on-primary` — du blanc — sur de l'ambre, à
  **2,4:1 sur umbra et 3,3:1 sur les quatre autres**. Même défaut sur la bulle
  compteur de `fold-nav-tile`. La combinaison est exprimable depuis que
  emphasis et intent sont deux axes indépendants ; rien ne la testait, parce
  que le catalogue n'avait pas d'encre pour un remplissage de statut.

- **BREAKING — les primitives `--fold-ref-navy-*` (9) et `--fold-ref-ivory-50`
  sont supprimées**, remplacées par les familles `graphite` / `paper` /
  `signal` / `navyink`. Une app qui référençait une primitive navi directement
  doit migrer.

- **BREAKING — `--fold-shadow-*` peut être redéclarée par un thème.**
  L'invariant disait « seul le rayon varie » et rangeait l'ombre avec les
  mesures. La vraie ligne : un thème peut changer ce à quoi une surface
  **ressemble**, jamais où elle **se trouve**. Une ombre ne déplace pas une
  boîte. Un thème maison qui héritait des ombres de base les garde.

- **navi 2 — « Graphite & Signal ».** navi avait deux polarités et un seul jeu
  de rôles : son sous-bloc chrome en déclarait **17 sur 45** et héritait les 28
  autres de la page. Le givre blanc de la page posé sur le rail sombre rendait
  une infobulle à **1,9:1**. Huit échecs WCAG mesurés sont fermés ; `card`,
  `sunken` et `page` valaient blanc, blanc et ivoire — une table imbriquée dans
  une carte n'avait aucun bord — et font maintenant trois marches distinctes.
  Le rayon passe de 1/2/3/4px à 2/4/6/8px : à 1px un coin est un artefact de
  rendu, pas une intention.

- **BREAKING — `--fold-text-md` vaut 13px ; le corps de texte s'appelle
  `--fold-text-base`.** Un consommateur non migré rétrécit d'un cran **en
  silence** : c'est un rechercher/remplacer, `--fold-text-md` →
  `--fold-text-base`, à faire avant de monter de version.

- **Le bouton `lg` cesse d'être un `md` déguisé.** Les deux préréglages
  nommaient littéralement la même taille — l'échelle n'avait aucune marche
  entre le corps et 20px à saisir. `lg` rend maintenant en `--fold-text-lg`.

### Added

- **Un système typographique, au contrat.** La typo était la moitié manquante
  du design system : cinq tailles, et graisse, interligne, interlettrage et
  famille écrits en dur composant par composant — 74, 25, 22 déclarations,
  pour 4, 9 et 11 valeurs distinctes. Personne n'avait décidé qu'il y aurait
  onze interlettrages ; ils se sont accumulés.

  Quatre échelles nouvelles, toutes dans le test de contrat au même titre que
  la couleur, donc une marche ne peut plus naître ou disparaître sans que le
  catalogue le dise :

  - `--fold-font-sans` · `--fold-font-mono` — deux fontes, pas de `display` :
    rien n'en rend une. Elles restent **hors de l'axe de thème** : changer de
    fonte re-flow une page, et seul le radius peut varier par thème.
  - `--fold-text-2xs … 2xl` — l'échelle s'étend vers le bas et vers
    l'intérieur (10 · 11 · 12 · 13 · 14 · 16 · 20 · 24), là où le code avait
    des littéraux. Elle s'arrête à 24px parce que rien, ni dans la librairie
    ni dans la galerie, ne rend plus gros.
  - `--fold-weight-regular|medium|semibold|bold|extrabold`
  - `--fold-leading-none|tight|snug|normal|relaxed`
  - `--fold-tracking-tightest|tighter|tight|normal|wide|caps`

  `extrabold` et `tightest` viennent de la galerie : c'est elle, pas la
  librairie, qui rend des titres hero — 800 sur treize sites, -0.04em sur
  cinq, toujours ensemble avec une taille fluide. Un registre d'affichage
  cohérent que personne n'avait nommé.

- **Un rôle sémantique que rien ne peint est un rôle mort.** Le contrat
  vérifiait l'orphelinat dans un seul sens — une primitive que rien ne pointe
  échoue depuis longtemps, mais un rôle que les cinq thèmes déclarent et
  qu'aucun composant ne peint ne regardait personne. Sur 45 rôles, il y en
  avait exactement un.

- **`depth-contrast.spec.ts`** — 4,5:1 entre deux **surfaces** ne veut rien
  dire : personne ne lit un contour. Deux planchers, par le travail que fait la
  séparation — **structure** (contour de carte, cadre de panneau) ≥ 1,25:1 et
  **subdivision** (bande, séparateur) ≥ 1,15:1. `lumen` est exempté avec sa
  raison, et sa valeur épinglée plutôt que passée sous silence.

- **`chrome-contrast.spec.ts`** — douze paires de contraste, chacune un échec
  mesuré avant la refonte, plus deux invariants structurels. Les alphas sont
  compositées sur le fond qu'elles rencontrent vraiment : mesurer un
  `color-mix(…, transparent)` contre rien, c'est comment une surface
  translucide passe un test qu'elle devrait échouer. Rejoué sur l'ancien
  navi : 10 échecs sur 14.

- **`status-ink-contrast.spec.ts`** — chaque encre de statut sur son propre
  fond, à 4,5:1, sur les cinq thèmes. Mesurer plutôt que décréter a payé :
  `bubbly` type `info` en azure et non en violet, donc le blanc y tombe à
  2,8:1 et il prend l'encre sombre là où les quatre autres prennent le blanc.

- **Un sous-bloc de thème scopé doit être CLOS.** Le test de parité
  dédupliquait les sélecteurs `[data-theme]` et ne gardait que le bloc de
  tête — le sous-bloc chrome de navi n'était vérifié par rien, et son
  commentaire l'assumait. Une famille se redéclare désormais entière : prendre
  `primary` sans `on-primary`, c'est poser sur le nouveau remplissage l'encre
  prévue pour l'autre polarité.

- **`pnpm run lint:typography`** — jumeau de `lint:spacing`, branché en
  pre-push et dans les deux workflows. Aucun `font-size`, `font-weight`,
  `line-height` ou `letter-spacing` littéral sous `src/components`. Porte dure
  d'emblée : le solde est à zéro, **galerie comprise** — elle en portait 276
  à elle seule, plus que la librairie entière — et le garde-fou lit aussi les
  styles inline des templates.

  Trois exceptions, chacune pour une raison : les huit tailles qui restent des
  littéraux sont de la **géométrie de composant**, pas du texte (les initiales
  d'un avatar suivent son diamètre) ; `clamp()` est du **texte fluide**, une
  expression qui balaie l'échelle plutôt qu'une marche dessus ; et un
  commentaire n'est pas du code.

  Les indirections Sass sont **suivies, pas crues** : `_field-box.scss` route
  ses tailles par une map, donc `font-size: map.get($s, font)` ne porte aucun
  littéral — il vit à l'entrée de map, qu'aucun motif `font-size:` n'aurait
  jamais vue. Chaque `map.get(…, clé)` et chaque `$variable` est résolu contre
  les liaisons du fichier et vérifié là-bas, et une indirection qui ne résout
  nulle part est elle-même un signalement : une valeur qu'on ne peut pas
  suivre, c'est exactement le trou.

### Fixed

- **Un clic hors tuile ferme le `fold-nav-launcher`.** Le scrim portait bien
  `(click)="close()"` et ne pouvait jamais se déclencher : `.nl-dialog` est
  `position: fixed; inset: 0` par-dessus lui. Le test qui le couvrait cliquait
  le scrim directement et passait au vert depuis toujours — jsdom n'a pas de
  mise en page, il n'a jamais vu le recouvrement.

- **Le mode cartes de `fold-data-table` rend une vraie liste.** `auto-cards`
  était une réécriture CSS du tableau (`display: block` sur le `<tr>`, `flex`
  sur les cellules) — ce qui **retire le rôle implicite** des éléments de
  tableau : la table cessait d'être une table sans devenir une liste, et le
  `<thead>` restait en en-têtes orphelins. Une `<ul>/<li>` maintenant, avec une
  coquille commune (contour, ton, sélection) et un gabarit par défaut en `<dl>`.

- **Le zébrage se voit sur navi** — 1,07 → 1,15:1. Et les diviseurs de ligne
  disparaissent dès que le zébrage est actif : la rayure porte déjà la
  séparation.

- **Une barre d'onglets repliée défile, et son libellé actif n'est plus rogné.**
  Le repli et le défilement s'excluaient : passé une douzaine d'items, le
  premier écrasé était l'item actif, le seul qui garde son libellé. L'infobulle
  d'un item icône passe dans le **top layer** (`popover`), donc elle échappe au
  débordement du scroller sans qu'il faille lui réserver de la place.

- **La typographie de la barre répond à `size` seul.** L'orientation pilotait
  taille ET graisse, donc franchir `foldAt` avec `direction="auto"` recomposait
  les libellés au lieu de déplacer la barre.

- **`background="surface"` + `activeStyle="fill"` : la pilule active n'est plus
  rognée** contre l'arête basse du bandeau.

- **Le gap d'un `fold-nav-layout` suit sa propre largeur, pas la fenêtre.** Il
  tenait sur `@media (max-width: 640px)` pendant que le pli tenait sur la
  largeur du conteneur : un layout étroit sur grand écran gardait 16px alors
  qu'il était replié.

- **Le header et les rails du `fold-app-shell` peignent enfin leur fond.**
  `--fold-color-bg-header` était déclaré par les cinq thèmes et consommé par
  **zéro composant** : le header rendait transparent sur le `:host` du shell,
  qui peint `bg-page` — résolu **hors** de la région chrome. Sous navi, du
  texte clair de chrome sur un fond paper ; idem pour toute bande de rail que
  le `fold-menu` ne recouvre pas. Antérieur à navi 2 — invisible tant que la
  page et le chrome partageaient la même polarité.

- **`--fold-font-mono` existe.** Neuf déclarations de la galerie le lisaient,
  aucune ne le déclarait : il ne rendait que par son fallback. Quatorze autres
  recopiaient la pile à la main.

## [0.12.1] - 2026-08-22

### Fixed

- **A panel body no longer crushes a child that clips its own overflow.**
  `fold-panel-body` laid its children out as a flex column, where every child
  may shrink and a child whose `overflow` is not `visible` has an automatic
  minimum size of **zero**. `fold-danger-zone` clips its overflow to keep its
  dividers flush with its rounded corners, so in a full panel it was measured
  at **2px** — its two borders — with the destructive action, its heading and
  its explanation all erased. The box reported barely any overflow, so there
  was nothing to scroll to either: the panel looked finished and was not.

  The body is now a single-column grid with `grid-auto-rows: max-content`:
  rows are sized by their content and the box overflows, which is what a
  scrolling column is for. Every child is protected, not only the ones we
  thought of. `fold-danger-zone` also asks for its content-based minimum back
  explicitly, so it survives a hand-rolled flex column too.

## [0.12.0] - 2026-08-22

### Added

- **`fold-panel-body` — the scrolling middle of an imperative panel.** The
  chrome renders a `.panel-body` for a **template** panel, but a **component**
  panel is mounted bare and owns its own header/body/footer. Every consumer
  therefore had to rediscover the same three rules; in one consuming app,
  eleven panels out of twenty had copied the block, and the nine that had not
  were quietly broken.

  `flex: 1 1 auto` takes what the header and footer leave, `overflow-y: auto`
  scrolls the rest, and — the one hand-rolled copies miss — **`min-height: 0`**.
  A flex item's default minimum height is `min-content`, so without it a tall
  child _grows the box_ instead of scrolling, pushing the footer past the
  panel's bottom edge where `overflow: hidden` clips it away. It also lays its
  children out in a column with the standard gap.

### Fixed

- **A component panel's footer is now actually pinned.** `fold-panel-footer`
  documented that it "stays pinned while the body scrolls" thanks to `flex:
none` — true for a template panel, false for a component one. The mounted
  component's host element was a **single** flex child of the panel column, so
  the footer was a grandchild and its `flex: none` applied to nothing: it
  scrolled away with the body, then `overflow: hidden` clipped it. The panel
  outlet now mounts the component with `display: contents`, so its header, body
  and footer become the column's real children and the chrome's layout reaches
  them as documented.

  ⚠️ **A box that isn't there paints nothing.** A panel component that draws on
  its own `:host` — background, border, padding — must move that onto an element
  inside its template. Layout-only `:host` rules (the common case: `display:
flex; flex-direction: column; height: 100%`) simply become redundant and can
  be deleted in favour of `fold-panel-body`.

- **A tab bar no longer inherits the consumer's leading.** `.tab-bar-item` set
  its font size (10px `compact`, `--fold-text-sm` `comfortable`) but never its
  `line-height`, so the label's line box was sized by whatever the host app had
  on an ancestor. An app with a comfortable body leading gave that 10px label a
  16–26px box: a `compact` bar that should stand ~32px tall stood ~42px, and
  read as a slab rather than a row of tabs.

  The consumer cannot fix this from outside — tuning padding fights an inflation
  that is not theirs, and `.tab-bar-item` lives inside our template. The item now
  sets `line-height: 1`, as `fold-menu-item` already did for the same reason;
  the tab bar had simply been left out.

  Affects `fold-tabs` and `fold-view-nav` (they share `_tab-bar.scss`). Bars in
  apps that already had a tight leading are unchanged.

## [0.11.1] - 2026-08-14

### Fixed

- **`FoldCustomIcons` is now exported, so a consumer can actually augment it.**
  0.11.0 shipped the interface **declared but not exported**: in the flattened
  `.d.ts` it was module-local, so a consumer's `declare module "fold-ng" {
interface FoldCustomIcons { … } }` created a second, unrelated interface. It
  compiled, it merged with nothing, and `icon="my-logo"` still failed — the
  headline extensibility of 0.11.0 did not work from outside the repo. Caught by
  the first real consumer, within the hour.

  In-repo the gallery augments the **source file** path, which is why its own
  `demo-sparkle` worked and the gap stayed invisible. `API-SURFACE.md` could not
  catch it either: it snapshots _exported_ symbols, and this one wasn't.

## [0.11.0] - 2026-08-14

### Added

- **Five icons the package and its consumers were already asking for**:
  `alert`, `login`, `hash`, `phone`, `inbox`. `alert` is the one that mattered —
  fold's own semantic vocabulary has both `warning` and `alert` tones (callout,
  empty-state, badge), while the icon set only had `warning`, so anyone following
  the package's own words got nothing. `inbox` was being asked for **by
  `fold-calendar-agenda` itself**, and had never existed. `login` mirrors
  `logout` exactly (same path, flipped), which is why they now read as a pair.
- **`fold-empty-state` takes an `icon` name.** The glyph was reachable only
  through the `[empty-icon]` slot, while `fold-element-title`, `fold-callout` and
  `fold-back-link` all accept an `icon` input — so `icon="check"` on an empty
  state landed as a mute HTML attribute and rendered nothing, with no error at
  build or runtime. The slot stays, for art the registry can't hold (rule 4.7),
  and **wins** when both are supplied. `iconSize` tunes the named glyph.
- **`fold-nav-tile` takes a `badge`.** A launcher tile and a `fold-menu-item` are
  the same destination, but only the rail could carry a count — so an app that
  showed "3 waiting" in the rail went silent the moment the window narrowed to
  the tiles. Same reading as the menu item's, including **a count of `0`
  rendering nothing**, and the count folds into the tile's accessible name.
- **`provideFoldCommonLabels()` — one place for the four words the package says
  on its own.** `optional`, `info` (the help-bubble trigger), `clear` and
  `loading` sat on no single component, so they had no owning label token and
  stayed per-instance inputs. A non-English app therefore repeated the same
  translation at every call site — 25 `optionalLabel="facultatif"` across 9 files
  in the app that prompted this — and a forgotten one shipped a lone English word
  into a translated screen. Precedence is the package's usual: English default ←
  app-wide provider ← the component's own input.
- **`sticky` on `fold-tabs` / `fold-view-nav`.** A bar heading a long view was
  pinned by hand at every call site — `position: sticky; top: 0; z-index: 2` on
  the host, twice in the same app. Pair it with the default
  `background="surface"`; `transparent` would let the content scroll through.
  Bleeding the bar to the page's edges stays the page's business (it owns the
  gutter).
- **`ariaLabel` on `fold-listbox`, `fold-select` and `fold-input`.** Twelve other
  components have one; these three had no way to be **named without a visible
  label**, so a toolbar filter reached assistive tech announced only by its own
  value ("Week") — which says nothing about what it sets. A visible `label` is
  still the better answer, and setting both is a mistake (`aria-label` wins and
  the two drift).

### Migrating

Four breaking changes, and the compiler points at every one of them.

1. **Icon names.** Build fails on a name that isn't registered — which is the
   point: those were rendering nothing. Either the name exists under fold's own
   spelling (`bin` not `trash`, `reload` not `refresh`, `tag` not `label`,
   `shopping-cart` not `cart`, `more-vertical` not `kebab`), or it is yours and
   wants the `FoldCustomIcons` declaration below. **Overriding a built-in needs
   nothing** — same name, your art.
2. **Field labels.** Nothing to do unless you translated them. If you did, the
   per-instance attributes still win, and `provideFoldCommonLabels()` now lets
   you delete them.
3. **Tab keys.** Nothing to do for an untyped caller (`K` defaults to `string`).
   If your sections are a union, drop the narrowing you were doing by hand.
4. **`readonly` arrays.** Strictly more permissive — nothing to do.

### Changed

- **`BREAKING` `FoldIconName` no longer admits any string.** It was
  `FoldBuiltinIconName | (string & {})` — autocomplete for the built-ins, but a
  typo or a name that simply doesn't exist compiled, and surfaced only as a
  `console.warn` plus a hole where the glyph should be. Six such holes were live
  across three apps, and one inside this package.

  It is now `FoldBuiltinIconName | keyof FoldCustomIcons`, where
  **`FoldCustomIcons` is an empty interface you augment**:

  ```ts
  export const APP_ICONS = { "my-logo": "<svg …>" } as const;

  declare module "fold-ng" {
    interface FoldCustomIcons extends Record<keyof typeof APP_ICONS, true> {}
  }

  providers: [provideFoldIcons(APP_ICONS)];
  ```

  Deriving the declaration from the registered object (`keyof typeof`) is the
  recommended shape: one list, so the names you declare and the art you register
  cannot drift. **Overriding a built-in needs no declaration** — `bin` is already
  a known name; re-register it with your own art and it type-checks as it stands.

- **`FoldIconRegistry.names()` and `FOLD_BUILTIN_ICON_CATEGORIES[].names` now
  return `FoldIconName`s**, so tooling that browses the live catalogue can hand a
  name straight back to `fold-icon`. Narrowed through a checked predicate, not an
  assertion.
- **`BREAKING` `fold-tabs` is generic over its key.** `FoldTabsComponent<K>`,
  `FoldTabItem<K>`, `FoldTabsContext<K>` and `FoldTabPanelComponent<K>` all carry
  the caller's key type (defaulting to `string`, so untyped callers are
  unaffected). A bar whose sections are a closed union now writes the key back
  **already narrowed** — no `isTabKey`-style predicate at every call site — and a
  `<fold-tab-panel key="typo">` outside the union fails to compile instead of
  rendering a panel no tab can reach.
- **`BREAKING` `optionalLabel`, `infoLabel`, `clearLabel`, `fold-info`'s `label`
  and `fold-loading`'s `message` widen to `string | undefined`.** They each held
  a hard-coded English default, which is what made a provider impossible: an
  unset input was indistinguishable from one deliberately set to the English
  word. Unset now means "ask the token". Every call site passing a string is
  unaffected.
- **`BREAKING` `tabs` / `items` accept `readonly` arrays.** They were the only
  two array inputs in the package still demanding a mutable array, so a caller
  holding a `readonly` list (the idiomatic shape for static data) had to widen it.
  `fold-view-nav`'s `activeKey` stays `string` on purpose — it has a zero value
  (`""`, "no item selected") that no caller's union contains, so a generic there
  would hand the narrowing straight back.

### Fixed

- **`fold-tabs`' JSDoc example projected into the wrong slot.** It wrote
  `<fold-tabs nav …>`; `fold-nav-layout`'s bar slot is `[tabNav]`. Copying the
  example silently dropped the bar into the default slot.

## [0.10.3] - 2026-08-12

### Changed

- **A `fold-nav-layout` hands its content a zero gutter, at every width.** The
  bar is that column's header: it spans the layout's full width, so a gutter
  under it insets the cards _relative to the menu that names them_ and the two
  stop reading as one column — a desktop misalignment as much as a mobile one,
  where it also costs room there isn't. The gutter belongs to the PAGE; a nav
  layout's body is the inside of a column the page has already inset. Handed
  down as `--fold-page-gutter: 0` on the body rather than selected as a child: a
  custom property crosses view encapsulation, so it reaches a nested
  `fold-page-layout` (or a `bleed` section, which stays in lockstep) without the
  layout having to know what its content is. Vertical rhythm untouched, and a
  body that wants its inset back sets the token on its own content.

  _(Widens the 0.10.2 change, which stopped at 640px.)_

## [0.10.2] - 2026-08-12

### Changed

- **A `fold-nav-layout` hands its content a zero gutter below 640px.** The bar
  spans the layout's full width, so a gutter under it insets the cards _relative
  to the menu that names them_ — they stop reading as one column. It is also
  pure loss on a phone: 2 × 16px off a ~360px reading width. Handed down as
  `--fold-page-gutter: 0` on the body rather than selected as a child: a custom
  property crosses view encapsulation, so it reaches a nested `fold-page-layout`
  (or a `bleed` section, which stays in lockstep) without the layout having to
  know what its content is. Vertical rhythm untouched.

- **`fold-page-layout` halves its gutter below 640px** —
  `calc(var(--fold-page-gutter) / 2)`, so a page or theme that retuned the token
  gets _its_ value halved, and a `fold-page-section[bleed]` still cancels it
  exactly.

- **The nav↔content gap drops to the smallest step below 640px** (8 → 4px). The
  bar and its first card are one block; the seam only has to be visible, not
  roomy. `--fold-nav-layout-gap` still wins at every width.

## [0.10.1] - 2026-08-12

### Fixed

- **A `side="auto"` panel now docks to the bottom on a narrow host.** It got the
  bottom-sheet _shape_ (content height, rounded top, slide-up, grabber) but not
  its _alignment_: the rule that pinned it, `align-items: flex-end`, selected
  `.panel-dock` from **inside** the dock's own `@container` query — and an
  element can never match its own container query (`container-type` makes it a
  container for its _descendants_). The sheet kept the dock's default `stretch`
  and filled the whole region, which reads as a sheet stuck to the top of the
  screen. The alignment now rides on the panel (`align-self`), a real
  descendant. Regression test in `e2e/panel.spec.ts` — a **wide viewport with a
  narrow stage**, because shrinking the viewport instead lets some ancestor
  container match ≤640 and answer the query in the dock's place, hiding the bug.

- **A `background="surface"` tab bar is opaque.** `fold-view-nav` / `fold-tabs`
  painted the rail-3 role, which is a 3% white **overlay** — so a bar a consumer
  pinned with `position: sticky` had page content scrolling visibly through it.
  The overlay is now layered over the page fill. On the page background — where
  a filled bar belongs — the paint is unchanged; anywhere else it is opaque,
  which is what "carries its own surface" always claimed.

### Changed

- **Tighter insets below 640px.** Three defaults step one notch down the spacing
  scale on a phone, where a horizontal inset is charged twice against a reading
  width that has none to spare: the nav↔content gap (`fold-nav-layout` and a
  standalone `fold-view-nav`, 16 → 8px), the `fold-card` body and chrome padding
  (16 → 12px, 12/16 → 8/12px), and the panel host's template-panel body
  (16 → 12px, keyed to the dock's width, not the viewport). Every one keeps its
  override: `--fold-nav-layout-gap`, `--fold-card-padding` and the card's
  `padding` input (`p-sm` / `p-lg` / `p-none`) still win at every width — an
  author who asked for a generous card meant it.

## [0.10.0] - 2026-08-11

### Changed

- **BREAKING — `fold-file-dropzone` defaults to English copy.** `label` was
  `"Glissez un fichier ou parcourez"` and `busyLabel` `"Téléversement en
cours…"`; they are now `"Drag a file or browse"` and `"Uploading…"`. Both were
  always inputs, so the fix for a French app is to pass the old strings — but a
  library that defaults to one natural language makes every other consumer
  override it just to be readable, which is the portability promise leaking. It
  was the last of the seven release blockers in `docs/RELEASE-READINESS.md`.

- **BREAKING — identical toasts collapse instead of stacking.** A `show()` whose
  message _and_ variant match a toast already on screen now folds into it as a
  `×N` tally and restarts its countdown, rather than queueing a copy: a retry
  loop used to bury the screen under the same sentence. Opt out with
  `provideFoldToasts({ dedupe: false })`. `FoldToast` gained a required
  `repeats` field, so anything constructing that type by hand must supply it.

- **`FoldToastService.show()` returns the toast's id** (it returned `void`). The
  id was generated and thrown away, which made a sticky "Uploading…" impossible
  to close from the code that opened it. A deduped call returns the id of the
  toast it folded into. Ids now come from `FoldIdService`'s counter rather than
  `crypto.randomUUID()`, which **throws outright** in a non-secure context
  (plain http off localhost) and whose randomness bought nothing for an id that
  only has to be unique within one queue.

### Added

- **`fold-info` — the `i` that answers "what is this?", now a primitive.** The
  affordance shipped inlined in the field label row; it is extracted so the same
  bubble works where there is no field at all — a dashboard card's corner, a
  table header — which is exactly where the second consumer had hand-rolled it
  (LaFolieDouce's admin: ~30 sites across the growth dashboard and the booking
  rules). `text` · `label` (accessible name, English default) · `placement`.
  `fold-input-base` now composes it instead of carrying its own copy, so the
  `info` input on every labelled field renders the same component. A click, not
  a hover: hover-only help is unreachable on a touch screen.

- **`maxVisible` bounds the toast stack.** Beyond the cap the oldest toast is
  evicted — it has been on screen longest, so it is the one already read. Unset
  (the default) stays unbounded. Deliberately eviction and not a waiting queue:
  a queue only drains when a visible toast leaves, and a sticky one — an
  `error`, by default — never does, so the backlog would sit behind it forever.

- **`fold-toast` pauses its countdown while it is being read.** Hovering the
  toast, or moving the keyboard focus into it, freezes the auto-dismiss timer;
  leaving resumes it with **the time that was left**, not a fresh `duration` —
  a toast that renewed itself on every mouse pass would never leave. Focus
  moving between the message and the close button counts as staying inside.
  This is WCAG 2.2.1 (Timing Adjustable): the previous timer ran regardless, so
  a message could expire mid-sentence, or while the pointer was travelling to
  its ✕. The paused state is exposed as `data-paused` for styling.

- **`info` on every labelled input — the explanation a `hint` can't carry.** An
  `i` button at the end of the label line reveals a sentence or two in a
  `fold-popover`. Lives in `fold-input-base`, so it lands on the whole family at
  once: `fold-input`, `fold-number-input`, `fold-select`, `fold-textarea`,
  `fold-date`, `fold-time`, `fold-listbox`, `fold-multiselect` (`[info]`, plus
  `[infoLabel]` for the button's accessible name, default `More information`).
  Composes with `hint` rather than replacing it — short line under the control,
  the _why_ behind the `i`. The panel rides the popover's native top layer, so a
  long explanation never pushes the next control down, and it escapes any
  `overflow: hidden`. Consumers were hand-rolling this: LaFolieDouce B2B had a
  bespoke absolutely-positioned bubble anchored to each field wrapper.

### Fixed

- **Opening a panel no longer shoves the page sideways.** The main content
  jumped left by the panel's width and eased back — a long-standing glitch whose
  cause turned out to be neither of the two suspects (an inner scrollbar, a
  `backdrop-filter` repaint). Measured frame by frame: a panel begins its enter
  animation parked off-edge at `translateX(100%)`, the dock did not clip, so the
  parked panel joined the positioned host's **scrollable overflow**
  (`scrollWidth` 960 → 1221 on the gallery); the focus trap then moved focus into
  it and the browser scrolled the host sideways to reveal it
  (`scrollLeft` 0 → 261); the slide-in shrank the overflow again and the scroll
  was clamped back frame by frame, hence the eased return. Fixed with
  `overflow: clip` on the dock — a parked panel has no business in anyone's
  scrollable overflow — plus `focus({ preventScroll: true })` when a focus trap
  activates, since entering an overlay must never scroll the page behind it.
  `e2e/panel.spec.ts` samples the whole animation and fails on any sideways
  scroll; jsdom cannot see this class of bug at all.

- **A horizontal tab bar that doesn't fit now scrolls instead of clipping its
  tail.** `fold-view-nav` and `fold-tabs` share a bar whose host clipped its
  overflow while its items never wrap — so on a phone, the last entries of a
  four-item `size="comfortable"` bar simply vanished, and with them any way of
  reaching those pages. The host now scrolls on the inline axis (thin house
  scrollbar, `overscroll-behavior-x: contain`) and the bar keeps its natural
  width. Vertical rails are untouched — the page scroll already covers them, and
  an inner scroll box there would trap the wheel — and so is `collapsed`, the
  icon accordion, which is designed to fit any width and needs its overflow
  visible for its tooltips.

## [0.9.0] - 2026-08-04

### Changed

- **BREAKING — the shell owns the content scroll by default; pages flow.** The
  all-in-one scroll model (`docs/scroll.md`), slice A. `fold-app-shell`'s
  `contentScroll="clip" | "auto"` input is **renamed and reshaped** to
  `scroll="scroll" | "stage"`, and the **default flips**: the shell's content
  region now owns the scroll (`scroll`, was `clip`/page-owns), so a
  `fold-page-layout` inside it no longer double-scrolls. `fold-page-layout` gains
  `scroll="flow" | "own"` and **defaults to `flow`** — it owns no scroll box and
  flows inside the shell. Net effect for a normal page: identical, minus the P0
  bug where a `footerBehavior="scroll"` footer sat below an unreachable
  `overscroll-behavior: contain` boundary (this **deletes the LaFolieDouce B2B
  `!important` workaround**). The scroll lives on an **inner** box, never the
  content region itself, so a docked panel anchored to the region stays fixed
  over the frame. Migration: a page that must scroll as a self-contained unit
  (a split view whose shell must not move) sets `fold-app-shell scroll="stage"`
  and/or `fold-page-layout scroll="own"`. A short page still pins a trailing
  `scroll` footer to the bottom (the content grows to fill), replacing the old
  `margin-top: auto` glue.

- **`@angular/router` is now a declared (optional) peer dependency.** `fold-view-nav`
  imports `RouterLink`/`RouterLinkActive`, but the package only listed router as a
  devDependency — an undeclared peer that happened to resolve because every Angular
  app ships Router. It's now in `peerDependencies` with `peerDependenciesMeta:
{ "@angular/router": { optional: true } }`, so apps that use the router-coupled
  nav components (view-nav, and the new breadcrumb / back-link) get a correct
  install signal, while apps that don't aren't forced to add it (those components
  tree-shake out). No API change.

- **`FoldPanelHostService.open()` accepts an optional-data panel without a manual
  type widen.** A panel whose `data` input is optional (`data = input<T>()` →
  `InputSignal<T | undefined>`) used to force `open<T | undefined, R>()` to dodge
  a `TS2345` (hit by the LaFolieDouce B2B PickupPanel). `FoldPanelContent<T>.data`
  is now typed as the covariant **read** side (`Signal<T | undefined>`) instead of
  the invariant `InputSignal<T>`, so both a required (`input.required<T>()`) and an
  optional data input satisfy the contract — `open(Cmp, { data })` infers `T` from
  the value with no widen, and the data value stays type-checked. Non-breaking for
  existing panels (an `InputSignal<T>` still assigns to the contract).

### Added

- **House scrollbar tokens + `overflow-anchor` — scroll-system Slice C.** The
  shell content scroll box and every `[foldScrollRegion]` now paint one tokenised
  scrollbar: `--fold-scrollbar-size` / `-radius` / `-thumb` / `-track`, with the
  thumb derived from the surface's own text so it adapts per theme **and** per
  surface (a chrome rail vs the page). Standard `scrollbar-width`/`scrollbar-color`
  everywhere, plus a `@supports selector(::-webkit-scrollbar)` layer (shipped in
  `tokens.css`) for the thumb radius on Blink/WebKit. Both regions also set
  `overflow-anchor: auto` so the reading position survives content reflowing above
  them. (The `--fold-scrollbar-*` knobs are component vars, out of the colour
  catalogue — retune them on any ancestor. The viewport-**resize** anchoring
  correction, which native `overflow-anchor` doesn't cover, is a deferred
  follow-up — see `docs/scroll.md`.)

- **`[foldScrollRegion]` + the shell scroll registry — scroll-system Slice B.**
  The one opt-in of the scroll model (`docs/scroll.md`): with `fold-app-shell`
  owning the page scroll, a layout that needs an independently-scrolling area (a
  split list/detail, a data-table body, a sticky sidebar, a panel body) marks it
  with `[foldScrollRegion]` instead of hand-rolling `overflow`. The directive sets
  the three foot-guns (`overflow`, `min-*: 0`, `overscroll-behavior: contain`) and
  the thin house scrollbar, and takes an axis (`block` default · `inline` · `both`).
  It **registers with the new `ScrollRegionRegistry`**, which the shell also feeds
  with its own content scroll box; the panel host freezes the registry when a
  modal opens, so the page stops scrolling behind the overlay even though the
  scroll owner is an inner box, not `document.body`. Freezing toggles a
  `.fold-scroll-frozen` class (`overflow: hidden !important`, shipped in
  `tokens.css`), never an inline write, so a region's own overflow is never
  clobbered. Registry injection is optional, so the directive is a useful bounded
  scroll box even without a shell. Gallery `/scroll-region`; 19 specs. (Migrating
  the data-table / panel bodies onto it is deferred — they already scroll
  correctly; the win there is registry coordination, not the overflow.)

- **`fold-back-link` — the “← Back” affordance for a detail page.** Three modes,
  picked by which input is set: an in-app `routerLink`, a plain `href`, or — with
  neither — a `<button>` that goes **back in history** (`Location.back()`).
  Router-coupled but degradable (the history mode needs no router; `RouterLink`
  only instantiates on a `routerLink`). Gallery `/back-link`; 4 specs.

- **`fold-breadcrumb` — a hierarchical link trail.** Data-driven: pass `[items]`
  where each crumb links by an Angular `routerLink` **or** a plain `href`, so it
  works in a router app and degrades to anchors without one (importing it never
  forces `@angular/router` — `RouterLink` only instantiates on a crumb that sets
  `routerLink`). The last item renders as the current page (`aria-current="page"`),
  never a link; it's a `navigation` landmark with decorative chevron separators.
  Gallery `/breadcrumb`; 5 specs.

- **Panel bottom sheet (`side: 'bottom'`) + responsive `side: 'auto'`.** The panel
  host gained two docking edges beyond `left`/`right`: `bottom` is a full-width
  sheet whose height is content-driven up to a max (`85dvh`) with the body
  scrolling, slides up, rounded top, and a top **grabber** that taps to dismiss
  (honours `disableClose`). `auto` docks **right on a wide host, bottom on a
  narrow one** — the switch is container-driven via `@container` on the panel
  host's own inline-size (fold's "responsive on its own width", not the viewport),
  so it reacts to the content region, not the screen. All the modal machinery
  (focus-trap, `inert` barrier, scroll-lock, `disableClose`) is edge-agnostic and
  reused as-is. Motivated by the LaFolieDouce storefront cart on mobile. Gallery
  `/panel` gained “Bottom sheet” + “Auto (by width)” triggers; +6 host specs.
  (Pointer-drag-to-dismiss on the grabber is a deferred nice-to-have.)

- **`fold-panel-footer` — the action bar for panels/dialogs.** Pairs with
  `fold-panel-header`: the tokenised bar at a panel's bottom edge (glass top
  border + padding + button alignment), so a panel no longer hand-rolls a
  `<footer class="foot">`. `align="end"` (default — the Annuler/Confirmer pair)
  · `between` (a leading total + trailing actions) · `start`. Sits with
  `flex: none`, so it stays pinned while the body scrolls — no `position: sticky`.
  Probed against the 2nd consumer (LaFolieDouce): **17** hand-rolled panel footers
  across its 3 apps, so it earns a primitive. Gallery `/panel` “Panel footer”; 3 specs.

- **`fold-danger-zone` — the destructive-action block.** A framed region for
  “delete X” settings: a title, a projected explanation, and a guarded action.
  **Two appearances** — `filled` (alert-tinted block) and `section`, a danger
  _section_ with a **normal-background body** so it can host ordinary content, only
  the frame + heading signalling danger (the GitHub “Danger Zone” look). The
  destructive control's confirm **reveals on click**: an `actionLabel` button
  opens an in-place `fold-inline-confirm` — a plain “are you sure?”, or a
  type-to-confirm field when `confirmPhrase` is set (the input is never shown until
  the button is clicked). `(confirmed)` emits the typed text (or `""`); omit
  `actionLabel` for a framed section with no action. `role="group"` +
  `aria-labelledby`. Gallery `/danger-zone`; 5 specs.

- **`fold-multiselect` bulk actions — `allowSelectAll` / `allowClear`.** A sticky
  bar at the top of the panel offers **Select all** (adds every enabled option,
  skipping disabled rows and preserving an already-picked disabled one) and
  **Clear** (empties the set). Each button is gated — select-all disables once
  everything enabled is picked, clear disables while empty. Labels are overridable
  (`selectAllLabel` / `clearLabel`). The panel is now a wrapper around the
  `role="listbox"` (the bar sits outside it, so it stays valid ARIA). Gallery
  `/listbox` multiselect tab enables both; 5 specs.

- **`fold-optgroup` — labelled option groups for the styleable selects.** The
  counterpart to the native `<optgroup>`: wrap `<fold-option>`s in
  `<fold-optgroup label="…">` to sort a long list into sections. Purely
  presentational — the owning `fold-listbox` / `fold-multiselect` now discovers
  options with a `descendants: true` query, so grouped options join the same
  flat, document-ordered list the roving keyboard core walks; the header carries
  `role="group"` + `aria-labelledby` (no `role="option"`), so nav skips straight
  over it. Also supported in the data-driven **`[options]` array API**: an entry
  is a `FoldSelectOption<T>` or a labelled `FoldSelectOptionGroup<T>` (mix both),
  narrowed by the exported `isFoldSelectOptionGroup` guard. Gallery `/listbox`
  “grouped” tab shows both forms; specs cover projected + array discovery,
  cross-group roving and selection.

- **The icon devtool browses by category.** `FoldIconDevtoolComponent` now
  groups the live registry into **collapsible sections** — UI · Navigation ·
  Commerce · Music · Status · People · Brands (+ a **Custom** bucket for
  host-registered icons) — each with its icon count; a search only surfaces the
  categories it hits. New public `FOLD_BUILTIN_ICON_CATEGORIES` (+ `FoldIconCategoryId`)
  is the single source of truth for the grouping (each icon file owns its slice).

- **`fold-ng/devtools` now builds as a real ng-packagr secondary entry**, so
  `import("fold-ng/devtools")` resolves for **published (npm) consumers**, not
  only source-consumed ones. It compiles to its own FESM + `d.ts` and imports the
  primary `fold-ng` by name; `finalize-dist` normalises ng-packagr's flattened
  `./src/devtools` export to the public `./devtools` subpath (+ a node10 directory
  manifest). `attw` all-🟢, `publint` clean. The api-surface guard was generalised
  to snapshot every published entry point (`.` + `./devtools`).

- **`fold-ng/devtools` — an opt-in dev-tools entry, starting with
  `FoldIconDevtoolComponent`.** A **dev-only** floating panel that browses the live
  `FoldIconRegistry` (built-ins + whatever the host app registered), with a search,
  a preview grid, and a mini playground that builds a `<fold-icon>` snippet and
  copies it. The panel is **draggable** (grab the header) and **minimisable**
  (collapses to a pill). Published from a **separate entry** so it never lands in a
  bundle that doesn't ask for it — import it behind a dev guard
  (`if (isDevMode())` + a dynamic `import("fold-ng/devtools")`) so production
  tree-shakes it away. Dogfooded in the gallery (primary-rail "Dev tools" + the
  `/icons` hero CTA).
- **`FoldIconRegistry.names()`** — the sorted list of every registered icon name
  (built-ins + runtime additions), reactive. Powers catalogue tooling (the icon
  devtool).

- **A `commerce` icon category — 21 e-commerce glyphs.** The built-in set had no
  cart, catalogue, payment or fulfilment icons, so a consumer reused `package` as a
  placeholder for both a cart and a delivery tab (`docs/consumer-friction.md` Round
  4 #3). New `COMMERCE_ICONS` (the 7th category, wired into `FOLD_BUILTIN_ICONS` and
  the `/icons` gallery): `shopping-cart` · `shopping-bag` · `basket` · `package` ·
  `package-check` · `tag` · `tags` · `barcode` · `qr-code` · `gift` · `credit-card`
  · `wallet` · `receipt` · `coins` · `banknote` · `percent` · `truck` · `store` ·
  `warehouse` · `map-pin` · `package-return`. Same self-contained inlined-SVG /
  `currentColor` contract; names autocomplete on `FoldIconName`.

- **`fold-textarea` — the multiline sibling of `fold-input`.** Same box chrome
  (tokens, sizes, `panel` variant, focus/disabled) via `input-shell.scss` and the
  same label / required / hint / error chrome via `fold-input-base` — so a note
  field is no longer a hand-rolled native `<textarea>` + copied box CSS. **No
  resize handle by design**: the box keeps its `rows` height and **wraps +
  scrolls** overflow (`resize: none; overflow-y: auto`), so a user-dragged corner
  can't break a panel layout. `FormValueControl<string>` (`[formField]` or
  `[(value)]`).
- **`fold-date` + `fold-time` — the temporal-field wrappers.** Two sibling
  controls (distinct selectors for call-site clarity, the same "one control, one
  job" split as `fold-input` vs `fold-number-input`): `fold-date` wraps the native
  `<input type="date">` family (`type`: `date` · `datetime-local` · `month` ·
  `week`), `fold-time` wraps `<input type="time">`. Both wrap the native control
  the way `fold-select` wraps `<select>` — keeping the OS calendar/clock + mobile
  keyboard — and hand back a **typed `[(value)]`** (the native string, `YYYY-MM-DD`
  / `HH:mm`), so consumers stop hand-writing an `inputValue($event)` reader.
  `min` / `max` / `step` pass through; both share the `fold-input` box + field
  chrome. **Not** a calendar popover (that's the `fold-calendar` family) — the plain
  fields. `FormValueControl<string>`.
- Surfaced by the 2nd consumer (LaFolieDouce B2B); see `docs/consumer-friction.md`
  Round 4 #2. The shared `_field-box.scss` `size()` mixin gained a `$height: false`
  opt-out (a `<textarea>`'s height is content-driven), and `readInputValue` now
  reads `<textarea>` targets.

## [0.8.1] - 2026-08-02

### Changed

- **The visual-snapshot tier is no longer a release gate.** Pixel screenshots
  against a live dev server drift for reasons that are not a regression — a
  scrollbar toggling or a font hint moves the frame ~20px — and the baselines
  are per-platform, so gating on them turned the release red on Linux CI _and_
  intermittently on the Mac it was cut from. The shots are now tagged `@visual`
  and run only via `pnpm test:e2e:visual` (a local eyeball aid); the gate
  (`test:e2e`, used by CI and `pnpm release`) excludes them. The geometry that
  matters stays gated, and stably, by measurement in `calendar.spec.ts`. `0.8.0`
  was tagged but never published because of this — `0.8.1` is the first published
  cut of the 0.8 line, and carries the whole calendar family.

## [0.8.0] - 2026-08-02

### Added

- **A calendar family, starting with `fold-calendar-month` and the plain-date
  model it stands on.** The grid is a date axis: seven columns of whole days,
  and over them a layer of **bands**, each stretching from the column its event
  starts on to the column it ends on. A span crossing a week is drawn once per
  week with an open edge on the side that continues, so a three-week holiday
  reads as one thing rather than twenty-one chips. Bands pack into lanes
  (earliest start, then longest) under a `maxLanes` budget, and whatever will
  not fit becomes an overflow chip **in the column of each day that lost
  something** — a hidden span counts against every day it would have covered,
  so the chip says _which_ day to open rather than only that the week is
  crowded, and `overflowClick` emits that day. Events sharing a `groupId`
  collapse into one chip spanning the union of their ranges and carrying the
  count; a half-day edge is kept only on the segment holding the event's real
  edge. Inputs cover `weekStartsOn` (any anchor, not just Monday), `fixedWeeks`,
  `locale` and `labels`; `month` is a two-way `model`, so keyboard paging writes
  back. Project an `<ng-template foldCalendarEvent>` to replace the built-in
  chip. Generic over `T`, so an event's `data` survives the round trip to
  `eventClick` without a cast.
- **`fold-calendar-agenda` — a rail of what is still ahead, grouped by day.**
  The counterpart to the grids: they answer "what does this month look like",
  it answers "what do I do next". Its `todo` slice keeps only the events asking
  for attention — the `warning` and `alert` tones, the **same scale the chips
  paint with**, so the rail needs no second notion of urgency — and carries the
  count as a badge. An event already running is filed under the boundary rather
  than its real start, so a three-week absence that began last week sits at the
  top of what's next instead of in a past day the rail never shows. Days inside
  the next week are named relatively ("Today", "Tomorrow", then the weekday),
  which reads faster than a date at that distance. `mode` and `collapsed` are
  two-way `model`s — persist the collapse if you want it to stick; the package
  stores nothing. Pure `foldBuildAgenda` / `foldCountActionable` behind it.
- **`fold-calendar-source-filter` — chips that switch each feed of a merged
  calendar on and off.** A calendar usually merges several feeds (a programme,
  staff leave, contracts); an event names its own with `sourceKey`, a
  `FoldCalendarSource` declares the label and dot, and the chips count what each
  contributes. They own the **selection only** — the caller runs the pure
  `foldFilterBySource()` over its own events, so the chips never learn how
  anything is fetched. An event with no `sourceKey` belongs to no feed and no
  chip can hide it. Each chip is a real toggle (`aria-pressed` in both states)
  whose accessible name says which feed and whether it is showing, because the
  tick and the dot are colour and colour cannot be the only carrier.
- **`fold-calendar-toolbar` — the chrome that makes the views one calendar.**
  Jump to today, page back and forward, the period's name, and the view switch.
  It owns no data: both pieces of state are two-way `model`s, so a page binds
  the same `date` and `view` it hands the view on screen and paging works with
  no output handler. The step matches the reading — a month under the month
  view, a week under the week view, a day under the day view. The title carries
  `aria-live="polite"`, so paging announces where a keyboard user landed instead
  of changing silently. Backed by pure `foldShiftDate`, `foldRangeForView` (the
  window a caller fetches — the whole painted grid for a month, not just its
  days) and `foldViewTitle`.
- **The three column views that complete the drill-down: `fold-calendar-week`,
  `fold-calendar-day` and `fold-calendar-list`.** Where the month grid packs
  spans into lanes, these simply list what covers each day — so nothing is
  clipped and no lane budget can hide anything. `week` is seven day columns;
  `day` is one day in full, with a tag-qualified `button[empty]` slot for a "new request" action
  when nothing sits on it; `list` is the flat chronological reading, each row
  led by its span (formatted with `Intl`'s own range formatter, which collapses
  a single day to one date and factors out a shared month). All three take the
  same `foldCalendarEvent` template, labels and `locale` as the month view.
  Their a11y is **simpler than the month's on purpose**: because a chip nests
  inside the day it belongs to rather than spanning columns, every control is a
  real child in the natural tab order — no roving tabindex, no `aria-hidden`,
  every event reachable by keyboard. New pure builders `foldBuildWeek` and
  `foldBuildDay` back them.
- **`FoldCalendarDate` — the package's date primitive is a plain
  `YYYY-MM-DD` string, not a `Date`.** A calendar of all-day spans deals in
  dates, not instants: `new Date("2026-05-18")` is UTC midnight, i.e. the 17th
  anywhere west of Greenwich, and that off-by-one is the most common calendar
  bug there is. Strings remove the class by construction, compare
  lexicographically (`a <= b` _is_ "on or before"), are `===`-equal when they
  mean the same day, and are already the wire format. Arithmetic runs through
  `Date.UTC`, so no DST boundary can repeat or skip a day. Ships with
  `foldToday`, `foldAddDays`, `foldAddMonths`, `foldStartOfWeek`,
  `foldStartOfMonth`, `foldEndOfMonth`, `foldDaysBetween`, `foldWeekdayIndex`,
  `foldWeekdayOf`, `foldIsWeekend`, `foldIsCalendarDate`, `foldToNativeDate` and
  `foldFromNativeDate` (the inbound bridge — the conversion every consumer would
  otherwise write as `toISOString().slice(0, 10)`, which is the very timezone bug
  this design exists to remove), plus the layout entry points
  `foldBuildMonthGrid`, `foldBuildWeek`, `foldBuildDay`, `foldEventsOnDay`,
  `foldEventsInRange` and `foldFilterBySource`. Supported range is
  `0001-01-01`–`9999-12-31`: the four-digit year is what makes the lexicographic
  guarantee hold, so it is enforced rather than assumed.
  `fold-timeline` keeps a native `Date` on purpose — it plots dated _instants_,
  which is the other domain.
- **Month and weekday names come from `Intl`, not from a label token.** The
  `locale` input drives `Intl.DateTimeFormat`, so every locale works without
  hand-translating twelve month names; `FoldCalendarLabels` (with
  `provideFoldCalendarLabels`) covers only what `Intl` cannot supply — the today
  marker, the overflow chip and the event count.

- **Everything the calendar draws _around_ an event is a projectable template.**
  The chip was replaceable from day one; the containers were not, which had it
  backwards — an app could restyle the smallest unit and not the cell behind it.
  Four more `<ng-template>` seams, each with a typed context and an
  `ngTemplateContextGuard` (so `let-` variables are real types under
  `strictTemplates`, not `any`): **`foldCalendarDay`** replaces the inside of a
  month cell — the hook for a public holiday, a closure, "3/8 staffed";
  **`foldCalendarHeading`** replaces the agenda's day heading;
  **`foldCalendarTitle`** replaces the toolbar's `<h2>`, which also lets a page
  give the title the heading level its outline needs; **`foldCalendarOverflow`**
  replaces the `+N` chip. Alongside them, `dayModifiers: (day) => string[]`
  emits an app's own names as one `data-fold-day-modifiers` attribute, matchable
  with `[data-fold-day-modifiers~="holiday"]` — so nobody has to write CSS
  against an internal class name. `foldCalendarEvent` is now generic too, so
  `event.data` comes back as the app's own record.
- **`fold-calendar-timegrid` — the reading the other four cannot give: when
  _inside_ a day.** Hour columns for a week or a single day (`dayCount`), with
  the all-day strip on top. A meeting is a block whose height is its duration
  and whose width is shared with whatever it collides with; an absence is a band
  across the strip, spanning days through **the same packer the month grid
  uses** — extracted rather than copied, so a three-day leave request reads
  identically in both.

  Time is modelled as wall-clock `HH:mm` (`FoldCalendarTime`), **not an
  instant** — the same decision as the date, for the same reason: 09:00 is the
  hour on the wall, and an instant re-derives that from a zone every render,
  which is one wrong default away from drawing the wrong hour. The app converts
  once at its own boundary.

  Two details that are the difference between a real time grid and a demo: the
  overlap test is **exclusive** at the boundary, so back-to-back meetings keep
  the full width instead of each taking half; and events are grouped into
  **clusters**, so one triple-booked morning does not narrow an unrelated
  afternoon. A span crossing midnight becomes one block per day, each with the
  right open edge, rather than one impossible block running off the bottom.

  `now` is an input, never a clock the package reads — `today` already works
  that way, and a server render that invented one would hydrate to a different
  position. Positions are **fractions of the visible window**, so `dayStart` /
  `dayEnd` and the CSS height stay independent. Backed by pure
  `foldBuildTimeGrid` and `foldLayOutOverlaps`.

- **`foldFromTemporal` — the family is Temporal-native without depending on
  it.** `Temporal.PlainDate.toString()` **is** `YYYY-MM-DD`: the primitive
  chosen for correctness turns out to be exactly Temporal-shaped, which no
  `Date`-based calendar can say. The bridge accepts a `PlainDate`,
  `PlainDateTime` or `ZonedDateTime` — typed structurally, so it compiles and
  runs on an engine that has none of them — and drops the time, which is what a
  whole-day calendar wants **and** keeps the day the value itself means rather
  than the one UTC would have picked. The other direction needs no helper:
  `Temporal.PlainDate.from(foldDate)` already accepts one of ours.
- **The week now comes from the locale, not from a guess.** `Intl.Locale`
  knows which day a locale's week opens on and which days it rests — most
  calendars stop at the month names and hard-code Monday, which is right in
  Paris and wrong in Chicago, Cairo and Malé. `weekStartsOn` and `weekendDays`
  default to `foldLocaleWeekInfo(locale)` and stay overridable, so the common
  case needs no input at all. Both `getWeekInfo()` and the older `weekInfo`
  getter are probed, and a runtime with neither falls back to Monday + Sat/Sun.
- **ISO week numbers, as an optional leading column.** `showWeekNumbers` on
  `fold-calendar-month`, backed by `foldIsoWeek` / `foldIsoWeekYear`. ISO weeks
  start on Monday and belong to the year holding their **Thursday**, so they are
  deliberately _not_ derived from the calendar's own anchor — 1 January is
  sometimes week 53 of the year before, which is the whole point of the rule and
  the reason European B2B reporting asks for it. The column is a real grid
  track, so every placed element — cells, bands, overflow chips — shifts with it.
- **A `formats` input beside `labels`.** Labels let a locale translate; this
  lets it **reformat**. Every `Intl` option bag the family uses lives in one
  table (`FOLD_CALENDAR_FORMATS`, now exported); `formats` merges over it per
  instance — a narrow weekday header, a numeric month, a four-digit year.
- **A print stylesheet for the month.** Browsers drop backgrounds but keep text
  colour, so a dark theme printed as-is is light-on-white — unreadable. The
  print block re-expresses everything in system colours (`Canvas`/`CanvasText`/
  `GrayText`), which are neither theme tokens nor hard-coded values, and asks
  for ink on exactly one thing: the tone bar, the last cue telling two bands
  apart on paper.
- **The month layout is ~5× faster, and the benchmark ships with it.** The cost
  was never the algorithm — it was the representation: every comparison in the
  candidate sort called `foldDaysBetween`, which re-parsed two strings and built
  two `Date`s, and the whole feed was re-filtered once per week row. Spans now
  carry epoch-day bounds computed once, rows are bucketed in a single pass
  (`O(rows × N)` → `O(N)`), and clipping is integer arithmetic. The public model
  is unchanged — this is internal only. Measured on a month layout, mean of 20:
  1 000 events 4.8 ms → **0.99 ms**, 5 000 28.9 → **5.0**, 20 000 124 → **22**.
  `pnpm bench:calendar` re-runs it against a committed budget and exits non-zero
  when a size blows it.
- **`foldCalendarNextFocus` is public — the geometry tier is now complete.**
  The pure builders (`foldBuildMonthGrid`, `foldBuildWeek`, `foldBuildDay`,
  `foldBuildAgenda`) and the period functions (`foldShiftDate`,
  `foldRangeForView`, `foldViewTitle`) let an app lay a calendar out and draw it
  its own way; the arrow-key map was the one piece missing, and a hand-rolled
  date grid owes its users the same keyboard as the built-in one. Documented as
  a **tier** in the README rather than left as an accident of what happened to
  be exported. `foldFocusDayCell` deliberately stays internal: it reads a
  `data-fold-day` attribute this package writes, and exporting it would freeze
  that attribute into the public contract.
- **The view switch is open.** `FoldCalendarView` keeps the four built-ins as
  autocompleting literals but accepts any string, and `views` takes
  `{ value, label }` — so an app's own reading (a resource grid, a timeline) can
  sit in the same toolbar without the library knowing about it. Paging and
  titling an unrecognised view fall back to month semantics, which always lands
  on a real date.
- **A `FoldCalendarDay` now carries its own `eventCount` and `hiddenCount`.**
  Both were previously recomputed per cell per change-detection cycle (an O(N)
  filter, with an allocation, 35 times a tick) or exposed as a positional
  `hiddenByDay` array only readable when crossed with the row's dates. Counting
  once while the grid is built is both cheaper and self-describing, and it is
  what lets a day cell announce "5 events, 2 not shown".

### Changed

- **A standalone `fold-view-nav` now separates itself from the content it heads
  by the same gap a `fold-nav-layout` applies.** A horizontal bar used on its own
  (outside a layout) gained a `margin-block-end` equal to `--fold-nav-layout-gap`
  (default `--fold-space-lg`, 16px) — the value is now shared through a
  `nav-content-gap` mixin (`layout/_nav-gap.scss`) that both the layout and the
  bar `@use`, so the two can't drift and consumers stop hand-rolling a margin.
  Applied only to a **standalone horizontal** bar: inside a `fold-nav-layout` the
  layout still owns the gap (no double space), and a vertical bar is a side rail,
  not a header. `fold-tabs` is unaffected (an in-place widget, not a bar that
  introduces following content). Purely additive spacing — the layout's own
  rendering is unchanged.

- **The weekend is its own input, because it is its own fact.**
  `foldIsWeekEnd(date, weekStartsOn)` defined the weekend as "the last two
  columns", which shades **Friday and Saturday** on a Sunday-first calendar and
  calls Sunday a working day. Replaced by `foldIsWeekend(date, weekendDays)`
  with a `weekendDays` input (default `['sat', 'sun']`) on the month and week
  views — the anchor moves the columns, it does not move the days people rest
  on, and a Saturday-first calendar resting Fri+Sat is now expressible.
- **`foldRangeForView('list')` returns the month, not the painted grid.** It
  shared the month branch, so a May list showed late-April events: a month view
  paints padding days and needs their events, a list has none.
- **A projected template replaces a list row's whole inside**, as it already did
  in the other four views. The bar and the date used to render outside the
  branch, so the same template rendered differently depending on which view
  hosted it, and a one-element template landed in a four-column grid.
- **The month day cell is a `gridcell`, not a `<button>` wearing the role.**
  `role="gridcell"` on a button replaces its native role, so activation is now
  wired explicitly (`Enter`/`Space`) and the cell is the focusable widget the
  ARIA grid pattern asks for. `role="grid"` and its accessible name moved onto
  the host, which also removes the second root the keyboard helper had to find.
- **`fold-calendar-week`'s `date` is a plain input.** It was a
  `model.required` that the component never wrote to — a two-way binding
  promising something it does not do. Pair it with the toolbar, which does own
  the paging.
- **The five views share one host directive for their chrome.** Labels, locale
  and the projected chip template were eight identical lines copied five times,
  and the `Intl.DateTimeFormat` option bags were duplicated with small
  divergences — which is how the day view came to ask for
  `{ weekday: 'long', month: 'long' }` and print "Saturday May", a phrase in no
  locale. There is now one table of formats (`FOLD_CALENDAR_FORMATS`) and one
  cache keyed by locale.
- **Tones are written once.** The four roles were reimplemented in three places
  (the month's bands, the shared chip, the list's rows, which had drifted into
  its own copy); they are now one mixin parameterised by selector.
- **RTL decorations follow the reading direction.** Continuation edges, the
  chevrons, the cell separators and the chip padding were physical properties,
  so a right-to-left calendar squared off the wrong side. All logical now.
- **The label token drops `dateRange`** (declared, translated by consumers,
  used nowhere — `Intl.formatRange` already orders a span per locale) and gains
  `hiddenCount`, `agendaModes` and `agendaMore`.

### Fixed

- **Two events sharing an `id` no longer merge into one.** The layout keyed its
  identity map on the id alone, so a duplicate was indistinguishable from an
  explicit `groupId`: the second event was **never rendered**, both bands showed
  the first one's label, a bogus group counter appeared, and the four column
  views threw `NG0955` on their `track event.id`. Duplicates now stay separate,
  with a dev-mode warning naming the id.
- **`maxLanes` is clamped in one place, and coerced from an attribute.** The
  invariant lived in two and only one enforced it: `maxLanes="2"` as a string
  built an overflow row of `"22"`, a negative value made `repeat(-5, …)` and the
  CSS parser dropped the whole `grid-template-rows` rule, and `NaN` **disabled
  the lane budget entirely** (`lane >= NaN` is never true) so nothing was ever
  counted as hidden.
- **A reversed range (`end < start`) is put back in order.** Left alone it
  rendered _twice, wrongly_: `grid-column: 5 / 2`, which CSS Grid silently
  swaps, so a band covered four days that every other view — asking
  `start <= day && end >= day` — reported as empty. Same input, two
  contradictory renders, no error.
- **A month that is not a date yields no grid, and says so.** `foldIsCalendarDate`
  existed, was tested, and was called by nothing: `month="not-a-date"` produced
  a `role="grid"` with headers and zero rows, and `month="2026-13-45"` produced
  a December calendar displayed with total confidence.
- **A collapsed group shows its most severe member.** It kept the first event in
  document order and merged only the dates, so a cancelled first member greyed
  out a whole group containing an alert, and an open-ended member inside a
  closed group had its open edge dropped — a contract with no end drawn as
  finished. Open edges are now the OR of the members, and the representative is
  the most severe by tone (ties to document order), so tone, icon, label and
  source all come from one event that really exists.
- **The agenda's `limit` can no longer empty the rail.** `limit: 0` printed
  "Nothing to handle — all up to date." directly under a badge saying otherwise,
  and `NaN` did the same (`slice(0, NaN)` returns nothing). It now clamps to at
  least one day and reports what it cut off, so "there is more" stops rendering
  as "there is nothing".
- **Paging with the keyboard twice in a row keeps the focus.** The deferred
  focus target was a signal that was never reset, so repeating the _same_
  transition wrote the same value, the effect did not re-run, and focus fell
  onto `<body>`. The request is now consumed, and applied in an
  `afterNextRender` rather than an `effect` — the ordering of an effect against
  the DOM it wants to touch is not contracted, and has already changed between
  Angular versions.
- **The day view's `[empty]` slot no longer swallows a child.** `empty` is also
  an input on `fold-data-table` and `fold-field`; an unqualified selector
  captured either of them, and with no default slot the child simply vanished
  (rule 4.8). Tag-qualified, with a default slot behind it and a projection test.
- **Years below 100 no longer jump 1900 years.** `Date.UTC(99, …)` means 1999,
  so `foldAddDays("0099-12-31", 1)` returned `"2000-01-01"`. Years are also
  zero-padded to four digits, without which they sort before every other date.
- **`foldFilterBySource` accepts `null`** — the initial value of the very model
  it exists to consume. Every caller was writing the same ternary; the gallery
  did too.
- **The band icon takes the tone's colour**, and the collapsed agenda spine
  names the slice it will open into rather than always saying "To handle". The
  agenda's slice switch has its own accessible name instead of repeating the
  rail's, and its badge honours a caller's `isActionable`, so it can no longer
  disagree with the list under it.
- **The calendar is now honestly Gregorian in every locale.** Names were
  formatted in the locale's _own_ calendar system, so `locale="ar-SA"` printed
  Hijri month names over the Gregorian day numbers the grid counts, on rows that
  break on Gregorian months — a calendar contradicting itself. The `Intl`
  formatters are pinned to `calendar: 'gregory'`, so a locale now localises the
  _language_ of the names, not the calendar behind them. A true non-Gregorian
  layout is a separate widget this family does not pretend to be.
- **`foldIsCalendarTime` rejects an impossible minute field.** `"10:75"` and
  `"23:60"` are `HH:mm`-shaped and under 1440 minutes, so a range check on the
  total waved them through; the hour and minute fields are now validated
  separately (`00:00`–`23:59`, plus `24:00`), the same rigour the date guard
  applies to `2026-02-30`.

## [0.7.0] - 2026-07-29

### Added

- **`fold-panel-host` gains two per-panel options: `modal` and `surface`.**
  Passed through `FoldPanelHostService.open(component, { modal, surface })` (and
  available on template-panel descriptors).
  - **`modal`** (default `true`) — the existing modal barrier: page scroll frozen,
    background `inert`, focus trapped, backdrop click dismisses. **`modal: false`**
    makes a **non-modal** panel: the page keeps scrolling and stays interactive
    behind it, focus is not trapped, and clicking outside no longer closes it
    (only the header / `Escape` / `close()` do). The barrier is now gated on
    _whether any open panel is modal_, so a lone non-modal panel never freezes the
    page; `aria-modal` reflects the real modality.
  - **`surface`** (`"glass"` default · `"solid"`) — `solid` renders an **opaque**
    sheet (`--fold-color-surface-card`, no `backdrop-filter`) for content that must
    stay legible over any background or a plain white-sheet design; `glass` keeps
    the frosted translucent look. Both default to today's behaviour, so existing
    panels are unchanged. Specs cover barrier-gating, scroll-lock, pass-through
    dock, surface + `aria-modal` reflection, and focus-trap gating.

- **Panel config now cascades through three layers instead of only the call
  site.** A panel's shape (`side`, `width`, `modal`, `surface`) is resolved
  highest-priority-first: the per-call `open()` option → the component's own
  `static readonly foldPanel: FoldPanelDefaults` → an app-wide
  `FOLD_PANEL_DEFAULTS` token. So a panel declares its **intrinsic** nature once
  on the class (a cart _is_ non-modal + solid → `open(CartPanel)` with no
  options), an app sets its **identity** once at bootstrap
  (`provideFoldPanelDefaults({ surface: "solid" })`), and the call site is left
  for genuine one-offs. `data` / `providers` / `stack` / `ariaLabel` stay
  per-call. Fully backward-compatible: with no token and no static, every panel
  keeps today's literal defaults (`right` / `490` / modal / `glass`). New
  exports: `FOLD_PANEL_DEFAULTS`, `provideFoldPanelDefaults`, and the
  `FoldPanelDefaults` / `FoldPanelDefaultsProvider` / `FoldPanelSurface` types.
  Specs cover each layer and their precedence.

- **Named panel widths — `width: 'sm' | 'md' | 'lg' | 'xl'`.** A token scale
  (`360 · 490 · 640 · 820px`) replaces the magic pixel number at the call site;
  `md` is the historical default, and a raw `number` still works for a bespoke
  case. Cascades like the rest (`FoldPanelDefaults.width`). New `FoldPanelSize`
  type.

- **`disableClose` — guard the casual close.** Set it (per-call, on the
  component static, or app-wide) to suppress the host's _implicit_ dismiss
  gestures — `Escape` and a backdrop click — for a panel with unsaved edits. The
  header close button and `FoldPanelRef.close()` are unaffected, so the panel
  stays closeable on purpose. Default `false`; orthogonal to `modal`. Specs cover
  Escape + backdrop suppression and that an ordinary panel still dismisses.

### Fixed

- **A vertical `fold-view-nav` / `fold-tabs` rail no longer flips to a crammed
  horizontal bar on a narrow _window_ while its layout keeps it on the side.**
  The shared tab-bar carried a leftover `@media (max-width: 768px)` block that
  rotated `.dir-vertical` items to a row on the **viewport** width. Since the nav
  redesign, orientation is owned entirely by `resolvedDirection` — an explicit
  `direction`, or, inside a `fold-nav-layout`, the layout folding the rail on top
  on its **own** width. The viewport query fought that: when the window dropped
  below `768px` but the nav-layout's own width stayed above `foldAt` (so it kept
  the rail on the side, `is-row`), the items turned horizontal _inside_ the
  vertical rail instead of moving above the content. The block is removed;
  orientation is now purely container-driven, honouring fold's "responsive on its
  own width, never the viewport" contract. A standalone vertical nav that must
  collapse belongs in a `fold-nav-layout` (the container-driven tool).

## [0.6.1] - 2026-07-28

### Changed

- **`fold-tab-panel` now owns the vertical rhythm between its children.** It was
  a neutral `display: block` with no spacing, so stacked `fold-page-section`s (or
  cards) inside a panel sat flush against each other — the page gap only reaches
  the _direct_ children of `.page-body`, and a tab panel isn't one. A panel is a
  content region, like `.page-body`, so it now lays its children out as a flex
  column with a `gap`. The gap is the new **`--fold-panel-gap`** token — fluid
  `16 → 24px`, deliberately one notch tighter than `--fold-page-gap` (`20 → 32px`)
  so panel content reads as one screen rather than distinct page bands. Escape
  hatch unchanged from `.page-body`: wrap two elements in a container to tighten
  them (a single child gets no gap at all). Consumers that re-established this
  spacing by hand on the panel can drop it.

### Fixed

- **`fold-page-layout` header no longer starves the title/description on narrow
  screens.** The head was a permanent `space-between` row: the actions slot held
  its intrinsic width (`flex: none`) while the text column carried `min-width: 0`,
  so wide `[pageActions]` (e.g. two full-label buttons) squeezed the description
  down to its longest word — one word per line, stacked vertically. Below `640px`
  the head now stacks: title/description take the full width and the actions drop
  onto their own row beneath. Keyed to **both** the viewport (`@media`) and an
  ancestor container (`@container`, for the gallery's responsive preview), mirroring
  `app-shell`. The actions slot also gained `flex-wrap` so several wide buttons
  wrap among themselves instead of overflowing the gutter.

## [0.6.0] - 2026-07-28

### Added

- **Larger spacing tokens: `--fold-space-{2xl,3xl,4xl,5xl}`** (24 · 32 · 40 ·
  48px) — the 4px-grid scale extended upward for section padding, page gaps and
  hero bands (it capped at `xl` 20px). Catalogued (`FoldSpaceToken`) + contract-
  tested. A new `pnpm run lint:spacing` gate **fails** on any bare raw-px
  `padding`/`margin`/`gap` under `src/components` (var() theming defaults and
  ≤2px hairlines excepted); wired into pre-push + CI, alongside the now-enforced
  `api:check`.
- **`fold-icon` gains a `tone` input** (`primary` · `secondary` · `muted` ·
  `faded`) — a semantic tint for the icon. Unset (default) keeps the current
  behaviour: the icon inherits `currentColor`, matching its context. Set it to
  override, so a consumer tints an icon through the primitive's own input instead
  of reaching in with a colour class. Exposes the `FoldIconTone` type.
- **Two new UI icons: `archive` and `filter`** — stroke glyphs (`currentColor`),
  the primitives a back-office table toolbar reaches for. Note the existing
  `more-vertical` already covers the "kebab" ⋮ menu trigger.
- **Public-API surface guard** (`scripts/gen-api-surface.ts` +
  `API-SURFACE.md` + `api-surface.spec.ts`, scripts `api:surface` / `api:check`).
  Snapshots every exported symbol and every `input`/`model`/`output` of every
  exported class; the spec fails when the live surface drifts. This catches the
  binding breaks a consumer's plain `tsc` cannot see — Angular templates aren't
  type-checked by `tsc` — forcing an intentional CHANGELOG entry + bump.

### Fixed

- **`fold-tab-panel` now defaults to `display: block`** (was the custom-element
  default `inline`). An inline panel wrapping block content broke height
  propagation inside a bounded, scrolling `fold-page-layout` — a tall tabbed page
  (e.g. a form split across tabs) stopped scrolling. The `[hidden]` state is
  re-asserted so inactive panels still collapse.

### Changed

- **BREAKING — `fold-menu`: `expanded` defaults to `undefined` (unset) and now
  follows `collapsible`.** `<fold-menu collapsible>` boots **expanded** (you
  added a way to collapse, so open is the natural start) and a bare `<fold-menu>`
  boots the icon rail — no `[(expanded)]` needed for the common case. A bound
  value still wins. The model type widened to `boolean | undefined`, so a
  two-way `[(expanded)]="sig"` needs `sig: WritableSignal<boolean | undefined>`
  (or drop the binding and lean on the default). Fixes the DX trap where
  `collapsible` booted collapsed (dev-rule 5.2.4).
- **BREAKING — `fold-tabs`: `activeKey` is now a two-way `model`; the `tabChange`
  output is removed.** Migrate `[activeKey]="k()" (tabChange)="k.set($event)"` →
  `[(activeKey)]="k"` (or keep one-way `[activeKey]` and listen to the model's
  built-in `(activeKeyChange)`). One source of selection, no twin output (dev-rule
  4.12).
- **BREAKING — `fold-view-nav`: `activeKey` is now a two-way `model`; the
  `activeChange` output is removed.** Same migration as `fold-tabs`
  (`[(activeKey)]`, or `(activeKeyChange)`). Link items are unaffected (their
  active state comes from the router).
- **BREAKING — `fold-data-table`: `selected` is now a two-way `model`; the
  `selectionChange` output is removed.** Migrate `[selected]="s()"
(selectionChange)="onSel($event)"` → `[(selected)]="s"` (or one-way `[selected]`
  - `(selectedChange)`). The change payload is now `ReadonlySet<string | number>`
    (was `Set`) — widen your handler's parameter type.
- **Spacing rhythm fully tokenised** — every bare raw-px `padding`/`margin`/`gap`
  in `src/components` (136 declarations) now resolves through a `--fold-space-*`
  token. Exact-grid values are renamed 1:1 (no visual change); off-grid drift
  (6/10/14/18/26…) is snapped to the nearest step (max ±2px). Computed pixels are
  unchanged except for the snapped off-grid handful. Themeable component defaults
  keep their px inside `var(--fold-<component>-*, …)` fallbacks.
- **`fold-paginator`: `pageSize` is now optional** — when omitted it defaults to
  the first of `pageSizeOptions`, so the common case needs only `currentPage` +
  `totalItems`. Non-breaking (a passed `pageSize` behaves as before).
- **`fold-page-section`: `title` now renders a real `<h2>`** — a genuine section
  heading under the page's `<h1>`, replacing the decorative `fold-element-title`
  eyebrow. `headingLevel` still drives `aria-level` (a native `<h2>` at the
  default 2). New `[sectionHeader]` slot projects a bespoke header (e.g. a
  `fold-element-title` with an icon tile) _instead of_ `title`, and a new
  `iconTone` input (forwarded to `fold-icon`'s `tone`; defaults to `secondary`)
  tints the leading icon. The section's vertical rhythm (head↔body gap + the
  `stack` body's item gap) is now a single token, `--fold-page-section-gap`
  (default the `lg` space). Visual change to every section header.
- **`fold-page-layout` gutter & gap defaults are now fluid.** They gain a real
  home in `:root` (they were fixed inline fallbacks of `32px`):
  `--fold-page-gutter: clamp(1rem, 4vw, 2rem)` (16→32px) and
  `--fold-page-gap: clamp(1.25rem, 3vw, 2rem)` (20→32px) — the gutter scales more
  than the gap (horizontal room is tighter on small screens). Override on any
  ancestor (or the element) to retune; set `--fold-page-gutter: 32px` to restore
  the old fixed value. Requires `fold-ng/tokens.css` (components fall back to
  `32px` without it).
- **`pnpm release` now regenerates the demo's generated changelog** after
  stamping `CHANGELOG.md`, so the gallery no longer shows a just-cut version
  under "Unreleased" in local dev (Pages already regenerated on deploy).

## [0.5.2] - 2026-07-27

### Added

- **`fold-listbox` gains a `selectionChange: T` output** — fires when the user
  picks an option, carrying the chosen value and **never `null`**. Use it for
  the common "do X on selection" case to skip the `T | null` narrowing that
  `[(value)]` / `valueChange` force on every handler. Clearing the value (the ×
  affordance) does not fire it — observe `value` / `valueChange` for that.
- **`fold-range-slider` gains a `rangeChange: FoldRangeValue` output** — the same
  ergonomics for ranges: fires on a thumb drag with the resolved `{ min, max }`,
  never `undefined`.

### Changed

- **`fold-card` `separators` / `raisedBands` accept a boolean shorthand.** On top
  of the `FoldCardBandChrome` enum (`none`/`header`/`footer`/`both`), a bare
  attribute (`<fold-card separators>`) or `[separators]="true"` now means `both`,
  and `false` means `none` — the idiomatic Angular boolean-attribute ergonomics,
  while the enum stays for per-band control. Exposes `foldCardBandChrome` (the
  coercion fn) and `FoldCardBandChromeInput`.
- **`pnpm release` gates the full suite (incl. `test:e2e`) locally before
  tagging.** Release tags are protected/immutable, so a tag pushed for a build
  that then fails CI burns that version number (how `0.5.0` was lost). The
  release script now runs `lint · tsc · strictTemplates · vitest · test:e2e`
  (installing Chromium first) up front — a red build aborts with nothing bumped
  or tagged.

## [0.5.1] - 2026-07-27

First published 0.5.x — same tree as the (unpublished, e2e-gated) v0.5.0 tag with the release e2e locator scoped to the first control.

## [0.5.0] - 2026-07-27

### Added

- **`fold-view-toggle` — a segmented single-select.** A compact Cards / Table
  (or density, chart-mode…) switch, generic and zero-domain: pass `options`
  (`{ value, icon?, label?, ariaLabel?, disabled? }`) and bind `[(value)]`. It's a
  real `role="radiogroup"` of `role="radio"` segments — roving tabindex, arrow-key
  selection, `Home`/`End`, disabled-skip — not two independent toggles. `size`
  (`sm`/`md`), `iconOnly`, `activeStyle` (`raised` chip or `accent` brand tint),
  `forced-colors`-aware. New gallery `/view-toggle` page.

- **`fold-password-field` + `revealable` on `fold-input`.** A password input with
  a **live requirements checklist** — a dot per rule that turns on as the value
  satisfies it — built in two layers. `fold-input` gains a reusable `revealable`
  (a show/hide eye toggle on a `type="password"` input); `fold-password-field`
  composes it with the checklist. Rules are **injected**, not hard-coded: a
  `FoldPasswordRule` is `{ label, test }`, so a `RegExp` (`foldRegexRule`), a
  `zod` `safeParse`, a length check or anything drops in — `rules` defaults to a
  sensible policy (`foldDefaultPasswordRules`). `validChange` emits when every
  rule passes; Signal-Forms-native; the checklist is an `aria-live` list that
  labels each row met / not met. The checklist is **redesignable**: project into
  the `[rules]` slot and drive your own markup off the exported live state
  (`#pw="foldPasswordField"` → `pw.checklist()`), with the default list as the
  fallback. The built-in row marker is a `dot` (filling in) or a `check` tick
  (`marker="check"`). New gallery `/password` page.

- **`fold-popover` + `fold-dropdown` — anchored floating layer & actions menu.**
  fold's first floating primitive. `fold-popover` renders projected content in
  the native **top layer** (the `popover` attribute — escapes `overflow: hidden`
  and every `z-index`), anchored to a projected `[foldPopoverTrigger]` by a
  **dependency-free flip/shift engine** (`computePlacement`, exported and
  unit-tested in isolation — no Floating UI). Controlled via `[(open)]`;
  dismissal (outside-click + `Escape`) and focus-return are built in, and the
  trigger gets `aria-haspopup`/`aria-expanded`/`aria-controls` wired
  automatically. `fold-dropdown` (+ `fold-dropdown-item`) is the actions menu on
  top: `role="menu"`, ↑/↓ roving tabindex, `Home`/`End`, type-ahead, opens onto
  its first enabled item, closes returning focus to the trigger. New gallery
  `/popover` page.

  Hardened to a competitor benchmark (Floating UI / Radix): the placement engine
  now does **flip → size → shift** — it picks the best-fitting side (preferred →
  opposite → roomiest) and reports the available space so a tall panel gets a
  `max-height` and **scrolls inside the viewport** instead of overflowing;
  **autoUpdate** tracks the trigger + panel via `ResizeObserver` (not just
  scroll/resize) so the anchor never drifts; an optional **`arrow`** points at
  the trigger; **enter + exit transitions** are native CSS (`@starting-style` +
  `transition-behavior: allow-discrete`, no JS timers); and the dropdown's
  type-ahead is **multi-letter** (buffered); `fallbackPlacements` makes the flip
  chain configurable; the `autoUpdate` helper is exported. Nested/sub-menus and
  cursor-anchored context menus are tracked for a later pass.

  Added a **Playwright interaction suite** (`pnpm test:e2e`, real Chromium) for
  what jsdom can't reach — native top-layer open, box sizing, keyboard/focus.
  It caught two focus bugs now fixed: the dropdown focused its first item
  _before_ the popover had shown the panel (so keydowns missed the menu), and
  focus-return targeted a non-focusable wrapper trigger (e.g. `fold-button-icon`)
  instead of its inner control — the popover now resolves the focusable element
  for both focus and the aria wiring.

- **`fold-listbox` (+ `fold-option`) — a styleable single-select.** The richer
  sibling of `fold-select` (which wraps a native `<select>`): reach for it when
  options need custom rendering the OS popup can't give — an icon, a second line,
  a status dot. Built on `fold-popover`, so it inherits the native top layer,
  flip/shift positioning, outside-click + `Escape` dismissal and focus return.
  On top it implements the ARIA select pattern — a `role="listbox"` that holds
  focus and drives `aria-activedescendant` — with full keyboard (↑/↓, `Home`/
  `End`, multi-letter type-ahead, `Enter`), a disabled-row skip, and a pure-CSS
  selected check. Signal-Forms-native (`FormValueControl<string>`, so `[formField]`
  and `[(value)]` both work) and shares `fold-input`'s box chrome (sizes, `panel`
  variant). Options are dumb + presentational — each derives its own selected /
  active state from the parent by `computed`, so nothing is pushed in during
  change detection. New gallery `/listbox` page and a Playwright suite. Option
  groups and a filter/combobox variant are tracked for later.

- **`fold-multiselect` — the multi-select sibling.** Same styleable popover +
  `fold-option` rows, but the value is a set (`readonly string[]`): activating a
  row **toggles** its membership and the panel **stays open**. It's a separate
  component, not a `multiple` flag, because the Signal-Forms value type genuinely
  differs from single-select's `string` — keeping `[formField]` / `[(value)]`
  honestly typed (no `any`). `role="listbox"` + `aria-multiselectable`, the same
  keyboard core (`Enter`/`Space` toggle), each selected row keeps its check, and
  the trigger summarises the picks. The keyboard/roving/type-ahead core and the
  option↔owner contract are now **shared** between the two components (a
  `FOLD_LISTBOX_OWNER` token instead of a concrete injection, which also removed
  a circular import). New `/listbox` demo section + a Playwright suite.

- **`fold-inline-confirm` — in-place destructive-action guard.** Extracted from
  SH3PHERD's shared inline-confirm (which replaced four ad-hoc patterns) and
  rebuilt to fold conventions. The host projects a real focusable trigger
  (`foldButton` / `fold-button-icon`); on activation it is swapped, in the same
  slot, for a confirm/cancel row — no modal, no layout jump. Three families:
  **simple** (`confirmed` emits `""`), **type-to-confirm** (`[match]` — the
  button unlocks once the text matches, case-insensitive + trimmed), and
  **secret** (`password` — a masked field that confirms when non-empty and emits
  the typed value, since a password can only be verified server-side). `Escape`
  cancels; `Enter` confirms. Fully i18n via `provideFoldInlineConfirmLabels()`
  (English default) or a per-instance `labels` input. Composed of `fold-button`,
  `fold-button-icon` and `fold-input`. New gallery `/inline-confirm` page.

  Hardened against a competitor benchmark (Radix `AlertDialog` / React-Aria):
  the warning `message` is wired to the confirm button via `aria-describedby`
  (so it is announced on focus, not stranded on the group); focus reliably
  returns to the trigger on close (the previous attempt read the trigger before
  it re-rendered and no-op'd); the trigger no longer double-fires on `Enter`.
  New API: `confirmIcon` (leading icon on the confirm button) and `cancelIcon`
  now takes an **icon name of your choice** (was a fixed `×`); a two-way
  `[(open)]` model plus `keepOpenOnConfirm` give a controlled async story —
  keep the affordance open, show `loading`, close it when the request settles.
  16 spec blocks.

- **Slider hardcore pass — `fold-slider` + `fold-range-slider`.** `fold-slider`
  now implements `FormValueControl<number>` (bind `[formField]`, or `[(value)]`);
  the visible label is a real `<label for>` (else `ariaLabel`); a `valueText`
  override is announced via `aria-valuetext`; `hint` + touched-gated `errors`.
  `fold-range-slider` gets a `model()` value (`[(value)]` parity), `disabled`,
  and i18n thumb labels (`minLabel` / `maxLabel`, English default) resolving the
  hardcoded aria suffixes; it's a labelled `role="group"` with formatted
  `aria-valuetext` per thumb (duration reads `mm:ss`). Both share a hardened
  thumb — a focus-visible ring (was invisible on keyboard focus),
  `prefers-reduced-motion`, `forced-colors`, and tokenised motion. New gallery
  `/slider` page; README rows; specs 12 → 20.

- **`fold-paginator` hardcore pass.** Fully i18n — every string
  (`Pagination`/prev/next/page/size/range/empty) is now overridable via
  `provideFoldPaginatorLabels()` (English default) or a per-instance `labels`
  input, resolving the last hardcoded-French portability blocker. Plus:
  keyboard focus is preserved after a page change (moves to the active page, or
  the prev/next arrow while it stays enabled — never dropped to `<body>`); the
  visible range + active button clamp an out-of-range `currentPage` (a lagging
  parent can't render a garbage range); the current `pageSize` is always in the
  selector's options (the `<select>` can't show a phantom value); `disabled` is a
  `booleanAttribute`; `siblingCount` is floored + zero-bounded. `@selector` + a
  gallery `/paginator` page; specs cover DOM clicks, i18n, focus and the edges.

- **`fold-checkbox` — the boolean form control.** A native
  `<input type="checkbox">` (keyboard, focus, the `checkbox` role, form
  submission and `indeterminate` all native) visually replaced by a tokenised
  box + check/dash mark. Signal-forms native via `FormCheckboxControl` (bind
  `[formField]`), or standalone `[(checked)]`; plus `indeterminate`, `label` /
  `ariaLabel`, `hint` + touched-gated `errors`, `required`, `size` (`sm`/`md`),
  `disabled`. Accessible by construction (visible label wraps the control, or a
  required `ariaLabel` — dev-warns when neither is set), with a focus-visible
  ring, `prefers-reduced-motion` and `forced-colors` handled. `fold-data-table`'s
  selection column now uses it.

- **`fold-data-table` — controlled row selection.** `selectable` renders a
  checkbox column plus a header select-all with an indeterminate state over the
  current rows; the parent owns the set via `selected` (a `Set` of row keys) and
  `selectionChange` (emits the next set — the table never mutates). Selected rows
  carry an accent tint + `aria-selected`, and a `selectionLabel` names each
  checkbox. Toggling a checkbox never triggers `rowClick`.
- **`fold-data-table` — `mobileLayout` (parent owns the small-screen shape).**
  `scroll` (default — stay tabular, scroll horizontally; the table imposes no
  card), `auto-cards` (each row stacks into a label/value card), or `custom` —
  the parent supplies `<ng-template foldRowCard let-row>` (new
  `FoldDataTableRowCardDirective`) and the table renders _that_ per row on mobile
  instead of an imposed card. The table owns the chrome, not the content.
- **`fold-data-table` — a `loading` state.** A fetching table now shows a
  centred `fold-spinner` instead of the empty state, so an in-flight roster
  reads as "loading", never as "no data".
- **`fold-data-table` — an optional toolbar/title bar.** Project content with
  `[foldToolbar]` (a title, a live count, a bulk-action bar that appears once
  rows are selected) and it renders as a visible band above the column header —
  the same content-projection idiom as `fold-card`'s `[cardHeader]`, collapsing
  to nothing when the parent projects nothing. It stays put while the body
  scrolls (the table now has an inner scroll region). `toolbarSurface` lends the
  table a level —
  `default` / `sunken` / `raised` / `accent` — mapped only to fold surface
  tokens (no hard-coded colour); `accent` reuses the shared
  `[data-surface="accent"]` machinery, so the bar's content auto-inverts to the
  on-accent palette per theme.
- **`fold-data-table` — an accessible `caption`.** A new `caption` input renders
  a visually-hidden `<caption>` that names the table for assistive tech
  (distinct from the visible `foldToolbar` title).
- **`fold-data-table` — `stickyFirst` + `density`.** `stickyFirst` pins the
  checkbox + identity columns while the body scrolls horizontally (opaque-backed
  so tints don't bleed); `density="compact"` tightens the row padding.
- **`fold-data-table` — column `align: "center"` and `truncate`.** `center`
  joins `right`; `truncate` clips a column to one ellipsised line (pair with
  `width`).
- **`data-table` gallery page.** Added `/data-table` to the demo (live sort, row
  select, keyboard nav, the loading + empty states, a custom mobile card, and a
  playground for every flag).
- **Select family — generic value + a data-driven `[options]` API.**
  `fold-listbox` / `fold-multiselect` / `fold-option` are now generic over the
  option value `T` (was `string`-only): `value` is `T | null` (single) /
  `readonly T[]` (multi), and a `compareWith` input (default `Object.is`) matches
  **object** values by identity — string/number/enum need nothing. On top of
  projected `<fold-option>`, a `[options]="FoldSelectOption<T>[]"` array API links
  the value type to the options at compile time (rich rows via a projected
  `<ng-template #option let-o>`). The type stays honest end-to-end (`T` public,
  the owner token erased to `unknown`, no `any`/`as`).
- **`fold-data-table` — i18n label token.** `provideFoldDataTableLabels` +
  `FoldDataTableLabels` + a `labels` input (same shape as the paginator), so the
  select-all/select-row/sort/loading accessible strings are overridable per
  locale instead of hardcoded English.
- **`/changelog` — the CHANGELOG as a designed timeline.** A new gallery page
  renders `CHANGELOG.md` as a vertical `fold-timeline` (one card per release,
  category-count badges, breaking flagged) — parsed at build into a typed,
  SSR-safe data file (runs pre-tokenised, no runtime markdown, no `innerHTML`).
- **`/lab` — an "in dev" index.** A dedicated menu of exactly the components not
  yet on npm, each linking to its page with the version it ships in. Both the
  list and the `dev` rail badges are derived from each nav item's `since` vs the
  published version, so they clear themselves the moment a release is cut.
- **`pnpm eta` — a read-only release preview.** Prints the next version, the
  derived bump level, and the reasons, straight from the CHANGELOG's
  `[Unreleased]` section — no side effects.

### Fixed

- **0.5 review-hardening pass** (multi-agent review of the release). `fold-data-table`
  accessible strings are now i18n-overridable (were hardcoded); `fold-password-field`'s
  requirements checklist actually **announces** rule flips (the `aria-live` region
  now carries the met/not-met word as text, not just an attribute) and forwards
  the reveal labels; a `forced-colors` + `prefers-reduced-motion` sweep across
  `fold-data-table`, `fold-paginator`, the `fold-input` reveal button, `fold-view-toggle`
  and the select-family trigger; `fold-view-toggle`'s roving tab stop never lands
  on a disabled segment (+ a dev warning for a missing `ariaLabel`);
  `fold-inline-confirm`'s Escape is guarded while `loading`; `fold-dropdown`
  excludes Space from type-ahead; slider spacing tokenised.

- **Select family — a review-driven hardening pass** (`fold-listbox` /
  `fold-multiselect` / `fold-popover`). Closing focus no longer traps: the
  popover only pulls focus back to the trigger when it's still inside the closing
  panel (Escape / pick) or nowhere — a `Tab` out now **advances** to the next
  field like a native `<select>`. Dismissing the popup (Escape, outside-click,
  Tab, or a pick) now marks the field **touched**, so a `required` select that's
  opened and abandoned surfaces its error (blur parity). The trigger's
  `aria-controls` points at the real `role="listbox"` (new `ariaControls` on
  `fold-popover`), the active-row highlight and selected check get a
  `forced-colors` treatment, and `fold-multiselect` membership is a `Set`
  (O(1), not O(n²) across a long list) with the trigger summary collapsing to
  "…, +N". Dev-mode now warns when a control holds a value with no matching
  `<fold-option>`. New: `allowClear` on `fold-listbox` (a clear × once a value is
  picked) and closed-trigger type-ahead (type to pick without opening).

- **`fold-popover` panels are now opaque.** The panel used `surface-raised` — a
  ~5% tint meant to _sit on_ an opaque surface — so on the top layer the page
  bled through (visible while scrolling a long `fold-listbox`). It now composites
  that tint over an opaque `surface-card` base. The popover also publishes its
  trigger width as `--fold-popover-anchor-width`, and `fold-listbox` reads it for
  a `min-width` — so the panel is never narrower than the trigger (a coherent
  select look).

- **Heading inputs no longer leak a native `title` tooltip.** A static
  `title="…"` on a component that has a `title` input both seeds the input _and_
  stays on the host as a real HTML attribute — so `fold-page-layout`,
  `fold-page-section`, `fold-element-title`, `fold-context-card`,
  `fold-empty-state` and `fold-panel-header` rendered their heading a second time
  as a browser tooltip on hover. The reflected attribute is now stripped
  (`host: { '[attr.title]': 'null' }`); `fold-icon` keeps its `title` on purpose
  (it maps to `aria-label`).

### Changed

- **Form-control box metrics are single-sourced** (`_field-box.scss`). The size
  and `panel` dimensions shared by the native inputs (`input-shell`) and the
  select-family triggers (`_listbox-shell`) now live in one Sass mixin, so a
  metric redesign lands in both instead of drifting.

- **CI + release gates now run the Playwright browser tier.** The `test:e2e`
  suite (native popover top layer, focus, positioning — behaviour jsdom can't
  reach) is wired into both `ci.yml` (inside the single required `ci` job) and
  `release.yml`, so a PR or a tag can't go green on a broken overlay.

- **The release bump is derived from the CHANGELOG.** `pnpm release` with no
  argument now reads `[Unreleased]` and derives patch/minor/major (0.x-aware:
  breaking → minor, features → minor, else patch) — the changelog you curate
  defines the version. An explicit level still overrides. Parser + derivation
  live in a shared `scripts/lib/changelog.mjs`, reused by the release flow, the
  `pnpm eta` preview, and the `/changelog` page.

- **`fold-data-table` — clickable rows are a roving-tabindex group.** They now
  answer Space as well as Enter (page-scroll suppressed) and Arrow Up/Down +
  Home/End move focus between rows with a single tab stop — the ARIA grid
  keyboard pattern, not a wall of tab stops.
- **`fold-data-table` — sort indicators are now `fold-icon`s** (`expand-all` when
  idle, `chevron-up` / `chevron-down` when active) rather than text glyphs, so
  the direction cue is theme-aware, pixel-aligned, and consistent with the rest
  of the system. The icon is decorative — `aria-sort` on the `<th>` stays the
  accessible carrier.
- Transitions now respect `prefers-reduced-motion`.
- **`fold-data-table` hardening (hardcore-review follow-ups).** Row keydown now
  fires only when the row itself is focused — keys bubbling from an inner control
  (a link, a button, the selection checkbox) are no longer stolen or
  double-handled; the roving tab stop survives the focused row being removed
  (never strands the group with zero tab stops); the `custom` mobile layout no
  longer instantiates its card list on desktop; `truncate` warns in dev when its
  column lacks a `width` to clip against; `aria-colcount` + a "Sort by …" label
  on the sort control; the checkbox-column width is a single source of truth.

- **BREAKING (`fold-data-table`): the primary column renders as
  `<th scope="row">`** (was a `<td>`) so screen readers announce each row by its
  identity cell. Consumers that target the first cell with a `td`-specific
  selector should switch to the `.folddt-cell` class (present on both the row
  header and the data cells).
- **BREAKING (`fold-data-table`): `mobileCards` (boolean) is replaced by
  `mobileLayout`, and the default flips from cards to scroll.** A narrow-screen
  table now stays tabular (scrolls) unless asked to stack. `[mobileCards]="true"`
  (or unset) → `mobileLayout="auto-cards"` to keep the stacked cards;
  `[mobileCards]="false"` → drop it (`scroll` is the default).

## [0.4.0] - 2026-07-25

### Added

- **Auto-inverting accent surface.** A new `[data-surface="accent"]` region
  (stamped by `fold-card surface="accent"`, `fold-hero-card surface="accent"`,
  or the `foldSurface` directive) fills with the brand accent and re-points its
  **whole content sub-tree** to an on-accent palette — text, borders, band
  gradation, and even nested buttons / links / icon-tiles read on the accent
  with no per-component code. It is theme-agnostic and derived (every value a
  `color-mix` of the captured accent pair), and swaps the brand pair
  (`primary` ↔ `on-primary`) without a CSS custom-property cycle by capturing on
  the surface and inverting on descendants. A theme can override any role by
  nesting a rule for its own `[data-theme=…]` under `[data-surface="accent"]`.
  `FoldSurfaceName` gains `'accent'`. See `docs/surfaces.md`.
- **On-accent contrast contract.** A contract test derives the on-accent text
  ramp per theme and asserts it clears a documented WCAG floor (the accent is an
  emphasis surface — AA-large 3:1 — or the theme must override the ramp). No
  eyeballing.
- **`fold-card` — an accessible interactive contract.** `interactive` cards are
  now real controls: `role="button"`, `tabindex`, `Enter`/`Space` activation, an
  `(activated)` output, an `ariaLabel` input, a visible focus ring, and
  `prefers-reduced-motion` respected. The projected bands are neutral `<div>`s
  (not `<header>`/`<footer>`), so a card is a single control with no nested
  landmarks.
- **`fold-link` — `target` + `rel` for external links.** A linked `fold-link`
  takes `target` (e.g. `_blank`) and `rel`; `rel` defaults to a safe
  `noopener noreferrer` whenever `target="_blank"`, and `(clicked)` now emits the
  `MouseEvent` (so cmd/middle-click and modifier state are observable).
- **`titan` theme — brushed titanium.** A fifth `[data-theme]`: a light, warm
  brushed-steel read. A cool `steel` ground with the header + rails at the page's
  own tint (a frameless top), bright polished cards floating off it on the shared
  elevation shadow, and a heat-anodized `titanium` **copper-orange** brand.
  Borders re-point to a **solid** steel primitive (a palpable machined seam, not
  the alpha hairline the light themes share); corners soften a step in
  `scales.css`. In the gallery both rails float as steel plates while the header
  stays flat. Uniform-polarity, so no chrome override. The token contract (theme
  parity, no-hex, no dead primitives) stays green.

### Changed

- **BREAKING — `fold-card` band chrome is per-band.** `separators` and
  `raisedBands` change from booleans to a `FoldCardBandChrome`
  (`'none' | 'header' | 'footer' | 'both'`), so a header and a footer are dressed
  independently. Migration: `<fold-card separators>` → `separators="both"`;
  drop the attribute for `'none'`.

### Fixed

- **`fold-avatar` — a broken image falls back to the initials** instead of the
  browser's broken-image glyph, and retries when `imageUrl` changes. `ghost`
  combined with `imageUrl` is no longer a silent no-op — a guest keeps the
  dashed edge even with a photo.
- **`fold-avatar` — initials stay legible on every palette fill.** The initials
  ink is now the higher-contrast of the dark/light pair (was a magic-threshold
  guess), and a contrast contract asserts every built-in palette fill clears AA
  (≥ 4.5:1). A status-ring perceivability contract locks the `ring` colours
  against a WCAG 1.4.11 regression.

### Docs

- **`docs/surfaces.md`** documents the auto-inversion principle and the
  per-theme override seam; a `/surfaces` gallery page shows the live plain-vs-
  accent proof. `docs/STRENGTHS.md` captures the top-tier design arguments.

## [0.3.0] - 2026-07-25

### Added

- **`fold-page-layout` — a custom title slot.** Project `[pageTitle]`
  (`FoldPageTitleDirective`) for a rich header — an avatar, a two-tone name — in
  place of the plain `icon` + `title` inputs; it renders inside the page `<h1>`
  and its presence alone switches the header on. Non-breaking.
- **`fold-tabs` + `fold-tab-panel` — the in-page ARIA Tabs widget.** A
  `role="tablist"` of `role="tab"` buttons that switch layered panels without
  navigating: full roving-tabindex keyboard (arrows on both axes, `Home`/`End`,
  wrap), `aria-selected` + `aria-orientation`, and each tab wired to its panel
  (`aria-controls` ↔ `aria-labelledby`). The panels take the bar by template ref
  (`[tabs]="t"`, `#t="foldTabs"`), so bar and panels coordinate even in separate
  `fold-nav-layout` slots. Same look as `fold-view-nav`, different semantics.
- **Rail-width token scale** — `--fold-rail-primary` / `--fold-rail-secondary` /
  `--fold-rail-tertiary`, named to pair 1:1 with the `--fold-color-bg-rail-*`
  colours. `fold-app-shell`, `fold-aside-layout`, and `fold-nav-layout` default
  their rail widths from this one scale (values unchanged).

### Changed

- **BREAKING — the tabs family is renamed** so the roles read at a glance (only
  the in-page widget keeps "tab"):
  - `fold-tab-layout` → **`fold-nav-layout`** (`FoldNavLayoutComponent`,
    `exportAs="foldNavLayout"`, tokens `--fold-nav-layout-gap` /
    `--fold-nav-layout-rail-width`). It lays out a bar — a nav _or_ a tabs
    widget — plus content, so "tab" was misleading.
  - `fold-tab-nav` → **`fold-view-nav`** (`FoldViewNavComponent`,
    `FoldViewNavItem`). It is a navigation bar styled as tabs — now honest about
    it, with `aria-current="page"` on the active item.
  - Migration: rename the selectors/classes/tokens; for **in-page** (non-routing)
    tabs, move to the new `fold-tabs` + `fold-tab-panel`.
- **BREAKING — `fold-view-nav` is now a real navigation component.** Items carry
  a `link` (routerLink), `href`, or nothing (a button), plus optional `disabled`.
  A linked item renders an actual `<a>`: cmd/middle-click opens a new tab, the
  URL is a deep link, and the active state comes from `routerLinkActive` +
  `aria-current="page"` — no `activeKey`. The inputs read as navigation too:
  `[tabs]` → `[items]`, `(tabChange)` → `(activeChange)`.
- **BREAKING — `collapsed` split from `size`.** `size` is now pure density
  (`compact` / `comfortable`); the icon mode is the boolean `collapsed`
  (`size="reduce"` → `collapsed`). Applies to `fold-tabs` too. Collapsed +
  vertical is an icon rail like a folded `fold-menu` — icon only, label as a
  hover/focus tooltip, count as a corner bubble; narrow
  `--fold-nav-layout-rail-width` to match.
- **BREAKING — `direction` defaults to `auto`** on `fold-view-nav` and
  `fold-tabs`: inside a `fold-nav-layout` the bar follows the layout with no
  wiring (the `[direction]="tl.stacked() ? …"` binding is no longer needed);
  standalone it is `vertical` for `fold-view-nav`, `horizontal` for `fold-tabs`.
  `fold-view-nav`'s `background` also defaults to `transparent` (was `surface`).

### Docs

- **`fold-nav-layout`** documents its two roles — page scaffold vs. a tabbed
  section composed inside a `fold-page-section` — and that its bar is a
  `fold-view-nav` (routes) or a `fold-tabs` (panels).

## [0.2.1] - 2026-07-24

### Fixed

- **`fold-app-shell`** now sets the drawer's background `inert` via an attribute
  binding (`[attr.inert]`) rather than a property binding. No behaviour change —
  AOT was always clean — but it silences an `NG0303` "unknown property" warning
  raised by the JIT element-schema in dev/test runtimes.
- **Published tarball** no longer ships `tsconfig.lib.tsbuildinfo` — a ~100 kB
  TypeScript incremental-build cache that `finalize-dist` now prunes. Smaller
  install (14 → 13 files).

## [0.2.0] - 2026-07-24

### Added

- **`fold-app-shell` — the mobile drawer is now a real modal.** While open, the
  off-canvas primary rail is a named `role="dialog"` + `aria-modal="true"` (new
  `drawerLabel` input, default `"Menu"`), and every other region is `inert` so a
  screen reader can't wander behind it. New `drawerId` — exposed via
  `exportAs="foldAppShell"` — lets the app point its hamburger's `aria-controls`
  at the drawer (see the trigger contract in the component docs).

### Fixed

- **`fold-app-shell` skip-link** moves focus to `<main>` directly and prevents
  the fragment navigation, so it works under hash routing (`withHashLocation`),
  where a `#id` jump would otherwise be treated as a route change.

### Changed

- **`FoldComponentPanelDescriptor.ariaLabel`** is now typed `string | undefined`
  (was `string`) — a non-breaking widening; the descriptor always carries the key.
- **Internals hardened**, no API change: the library now compiles under
  `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `strictStandalone`,
  `typeCheckHostBindings`, and the full `strictTypeChecked` ESLint preset.

## [0.1.0] - 2026-07-24

First public release line — **production-quality, pre-1.0 (`0.x`)**: fully
tested and dogfooded in a real application, but the component API may still be
refined before `1.0.0`. Consumed as standalone Angular 22 components plus a
design-token stylesheet.

> **1.0.0 is held** until every component in
> [`docs/RELEASE-READINESS.md`](./docs/RELEASE-READINESS.md) is 🟢🟢🟢. Until
> then `latest` tracks the newest `0.x` (pin your version — treat `0.x` minor
> bumps as potentially breaking); throwaway pre-release cuts ship on the `beta`
> dist-tag.

### Added

- **Design tokens** — two-tier model (primitives → semantic), four themes
  (`umbra` dark default, `lumen`, `bubbly`, `navi`) switched via `data-theme`, a
  typed catalogue + `foldColorVar()` helper, and a contract test locking theme
  parity.
- **Actions** — `[foldButton]` (applied to a real `<button>`/`<a>`; orthogonal
  `emphasis` × `intent`; `loading`; forced-colors), `fold-button-icon`,
  `fold-toggle-icon`, `fold-link`, `fold-spinner`.
- **Overlays** — `fold-panel-host` / `fold-panel-header`: modal side panels with
  an accessible name, an `inert` background barrier, a top-most focus trap,
  scroll-lock, and a typed imperative `open<TData, TResult>()` → `FoldPanelRef`.
- **Layout / Navigation / Content / Feedback / Forms / Foundations** — see the
  component table in the README.
- **Accessibility** — overlays honour the full modal contract; icons inherit
  `currentColor`; `prefers-reduced-motion` + `forced-colors` are respected;
  strings localise via inputs / providers (`provideFoldPanelLabels`).

[unreleased]: https://github.com/hugoheynard/fold-ng/compare/v0.43.1...HEAD
[0.43.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.43.1
[0.43.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.43.0
[0.42.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.42.0
[0.41.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.41.0
[0.40.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.40.0
[0.39.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.39.1
[0.39.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.39.0
[0.38.4]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.38.4
[0.38.3]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.38.3
[0.38.2]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.38.2
[0.38.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.38.1
[0.38.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.38.0
[0.37.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.37.0
[0.36.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.36.0
[0.35.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.35.0
[0.34.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.34.0
[0.33.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.33.0
[0.32.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.32.0
[0.31.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.31.0
[0.30.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.30.0
[0.29.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.29.0
[0.28.2]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.28.2
[0.28.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.28.1
[0.28.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.28.0
[0.27.2]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.27.2
[0.27.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.27.1
[0.27.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.27.0
[0.26.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.26.1
[0.26.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.26.0
[0.25.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.25.0
[0.24.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.24.0
[0.23.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.23.0
[0.22.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.22.1
[0.22.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.22.0
[0.21.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.21.0
[0.20.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.20.0
[0.19.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.19.0
[0.18.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.18.0
[0.17.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.17.1
[0.17.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.17.0
[0.16.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.16.0
[0.15.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.15.0
[0.14.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.14.0
[0.13.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.13.0
[0.12.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.12.1
[0.12.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.12.0
[0.11.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.11.1
[0.11.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.11.0
[0.10.3]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.10.3
[0.10.2]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.10.2
[0.10.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.10.1
[0.10.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.10.0
[0.9.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.9.0
[0.8.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.8.1
[0.8.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.8.0
[0.7.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.7.0
[0.6.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.6.1
[0.6.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.6.0
[0.5.2]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.5.2
[0.5.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.5.1
[0.5.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.5.0
[0.4.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.4.0
[0.3.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.3.0
[0.2.1]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.2.1
[0.2.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.2.0
[0.1.0]: https://github.com/hugoheynard/fold-ng/releases/tag/v0.1.0
