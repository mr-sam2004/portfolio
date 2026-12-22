import { createContext, useCallback, useContext } from 'react';
import type Lenis from 'lenis';

export const LenisContext = createContext<React.MutableRefObject<Lenis | null>>({
  current: null,
});

export function useLenisScroll() {
  const ref = useContext(LenisContext);

  const scrollToTop = useCallback(
    (immediate = false) => {
      if (ref.current) {
        ref.current.scrollTo(0, { immediate });
      } else {
        window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
      }
    },
    [ref],
  );

  const stopScroll = useCallback(() => {
    ref.current?.stop();
  }, [ref]);

  const startScroll = useCallback(() => {
    ref.current?.start();
  }, [ref]);

  return { scrollToTop, stopScroll, startScroll };
}
