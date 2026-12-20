import { createContext, useContext, useSyncExternalStore } from 'react';
import useDarkMode from '@fisch0920/use-dark-mode';

import { IMAGEKIT_ENDPOINT } from './constants';

export const useDark = () => {
  const darkMode = useDarkMode(true, {
    classNameDark: 'dark',
    classNameLight: 'light',
    element: typeof window !== 'undefined' ? document.documentElement : null,
  });
  // mounted is false during SSR/hydration and true on the client
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  return { ...darkMode, mounted };
};

// One theme instance lives in _app; descendants read it instead of mounting
// their own media-query listeners.
export const DarkModeContext = createContext({ mounted: false, value: false });

export const useDarkValue = () => useContext(DarkModeContext);

export const buildImageSrc = (src, width, height, dynamicRatio = false) => {
  let newSrc = typeof src === 'string' ? src.trim() : '';
  if (!newSrc) {
    return '';
  }
  if (!newSrc.startsWith(IMAGEKIT_ENDPOINT)) {
    newSrc = IMAGEKIT_ENDPOINT + newSrc;
  }
  newSrc += `${newSrc.includes('?') ? '&' : '?'}tr=w-${width * 1.5},h-${height * 1.5}`;
  if (dynamicRatio) {
    newSrc += ',c-at_max';
  }
  return newSrc;
};
