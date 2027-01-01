import { createContext, useContext } from "react";

export const SmoothScrollContext = createContext({
  lenis: null,
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
