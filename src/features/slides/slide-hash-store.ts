const CHANGE_EVENT = "deck:slidechange";

const trimSlash = (path: string) => path.replace(/\/+$/, "");

/**
 * Reads the slide index from a "<pathname>#slide-N" location snapshot, but only when the
 * pathname is the deck's own. Next.js renders a destination page before the URL changes,
 * so a hash left over from the previous lesson must not leak into the next one.
 */
export function readSlideIndex(location: string, deckPath: string): number | null {
  const hashStart = location.indexOf("#");
  if (hashStart === -1) return null;
  if (trimSlash(location.slice(0, hashStart)) !== trimSlash(deckPath)) return null;

  const match = /^#slide-(\d+)$/.exec(location.slice(hashStart));
  if (!match) return null;
  const slide = Number(match[1]);
  return slide >= 1 ? slide - 1 : null;
}

export function formatSlideHash(index: number): string {
  return `#slide-${index + 1}`;
}

/**
 * The URL (path + hash) as an external store, so the current slide is shareable and
 * survives refresh. history.replaceState does not fire `hashchange`, hence the event.
 */
export const slideHashStore = {
  subscribe(listener: () => void): () => void {
    window.addEventListener("hashchange", listener);
    window.addEventListener(CHANGE_EVENT, listener);
    return () => {
      window.removeEventListener("hashchange", listener);
      window.removeEventListener(CHANGE_EVENT, listener);
    };
  },
  getSnapshot: (): string => window.location.pathname + window.location.hash,
  getServerSnapshot: (): string => "",
  set(hash: string): void {
    window.history.replaceState(null, "", hash);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  },
};
