import { Directive } from "@angular/core";

/**
 * `[foldTicketArt]` — marks the picture of a `<fold-ticket>` cover: it fills the
 * room the ticket gives it, anchored to the bottom edge (a poster's subject
 * stands on the perforation).
 *
 * A directive because the picture is the consumer's element — an `<img>` with
 * its own `srcset`, a `<picture>`'s image, `NgOptimizedImage` — and a component
 * cannot style what is projected into it.
 *
 * @selector `img[foldTicketArt]`
 */
@Directive({
  selector: "img[foldTicketArt]",
  standalone: true,
  host: {
    "[style.position]": "'absolute'",
    "[style.inset]": "'0'",
    "[style.width]": "'100%'",
    "[style.height]": "'100%'",
    "[style.object-fit]": "'cover'",
    "[style.object-position]": "'bottom'",
  },
})
export class FoldTicketArtDirective {}
