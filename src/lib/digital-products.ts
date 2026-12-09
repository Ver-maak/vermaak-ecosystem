/** Digital products are selected explicitly, independently of ecosystem visibility. */
export function digitalProducts<T extends { slug: string }>(offerings: T[] | undefined): T[] {
  return (offerings ?? []).filter((offering) => offering.slug === "eventsuite");
}