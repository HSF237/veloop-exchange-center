import { useEffect, useState } from "react";

/**
 * Subscribes to a CSS media query and returns whether it currently matches.
 * SSR-safe (defaults to false when `window` isn't available) and cleans up
 * its listener on unmount.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    setMatches(mql.matches);

    if (mql.addEventListener) {
      mql.addEventListener("change", handler);
      return () => mql.removeEventListener("change", handler);
    }
    // Safari < 14 fallback
    mql.addListener(handler);
    return () => mql.removeListener(handler);
  }, [query]);

  return matches;
}

/**
 * Matches the breakpoint where the persistent sidebar already hides itself
 * (see Sidebar.module.css). Anything at or below this width gets the
 * purpose-built mobile shell: MobileHeader, BottomNav, the reordered single
 * -column page flow, and the bottom-sheet exchange modal. Above it, nothing
 * about the existing desktop experience changes.
 */
export function useIsMobile() {
  return useMediaQuery("(max-width: 991px)");
}
