import { notFound } from "next/navigation";

/** Any address that is not a page of the site: the 404 of its language (app/[lang]/not-found.tsx), inside the site layout. */
export default function CatchAll() {
  notFound();
}
