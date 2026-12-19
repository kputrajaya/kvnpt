import { useSyncExternalStore } from 'react';
import useDarkMode from '@fisch0920/use-dark-mode';

import { IMAGEKIT_ENDPOINT } from './constants';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export const useDark = () => {
  const darkMode = useDarkMode(true, {
    classNameDark: 'dark',
    classNameLight: 'light',
    element: typeof window !== 'undefined' ? document.documentElement : null,
  });
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return { ...darkMode, mounted };
};

export const buildImageSrc = (src, width, height, dynamicRatio = false) => {
  if (typeof src !== 'string' || !src) {
    return '';
  }
  let newSrc = src;
  if (!newSrc.startsWith(IMAGEKIT_ENDPOINT)) {
    newSrc = IMAGEKIT_ENDPOINT + newSrc;
  }
  newSrc += `?tr=w-${width * 1.5},h-${height * 1.5}`;
  if (dynamicRatio) {
    newSrc += ',c-at_max';
  }
  return newSrc;
};
