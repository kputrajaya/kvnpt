import { useSyncExternalStore } from 'react';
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

export const buildImageSrc = (src, width, height, dynamicRatio = false) => {
  let newSrc = typeof src === 'string' ? src.trim() : '';
  if (!newSrc) {
    return '';
  }
  if (!newSrc.startsWith(IMAGEKIT_ENDPOINT)) {
    newSrc = IMAGEKIT_ENDPOINT + newSrc;
  }
  newSrc += `?tr=w-${width * 1.5},h-${height * 1.5}`;
  if (dynamicRatio) {
    newSrc += ',c-at_max';
  }
  return newSrc;
};
