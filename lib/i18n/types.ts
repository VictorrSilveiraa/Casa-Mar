import type { content } from "../content";
import type { ImageKey } from "../images";

/**
 * Keys whose values are structure, not text: they must be identical in every language (photos, layouts, icons,
 * anchors and internal links, which components translate with localizeHref).
 */
type Structural = "image" | "images" | "cover" | "layout" | "icon" | "id" | "key" | "href" | "home";

/**
 * The shape of lib/content.ts with every text widened to `string`. Lists keep their length, so a translation
 * cannot drop or add a paragraph, a question or a photo; structural keys keep their exact values.
 */
export type Localized<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [I in keyof T]: Localized<T[I]> }
    : T extends object
      ? { readonly [K in keyof T]: K extends Structural ? T[K] : Localized<T[K]> }
      : T;

export type Content = Localized<typeof content>;

/** Alternative text of every photo in lib/images.ts, per language. */
export type ImageAlts = Record<ImageKey, string>;
