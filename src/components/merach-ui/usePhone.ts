import { createContext, useContext, useSyncExternalStore } from 'react';

// Only the catalog supplies an override. Storefronts and the full-page iframe
// have no provider and continue to follow their own window.
export const PhoneViewport = createContext<boolean | undefined>(undefined);
const query = '(max-width: 767px)';
const noop = () => () => {};
function subscribe(notify: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}
export function usePhone() {
  const phone = useContext(PhoneViewport);
  return useSyncExternalStore(
    phone === undefined ? subscribe : noop,
    () => phone ?? window.matchMedia(query).matches,
    () => phone ?? false,
  );
}
