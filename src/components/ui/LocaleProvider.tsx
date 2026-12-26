'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { DefaultLocaleContext } from '@/lib/i18n/useLocale';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { I18nRuntimeConfig } from '@/types/i18n';

interface LocaleProviderProps {
  config: I18nRuntimeConfig;
  children: ReactNode;
}

export function LocaleProvider({ config, children }: LocaleProviderProps) {
  const initialize = useLocaleStore((state) => state.initialize);

  useEffect(() => {
    initialize(config);

    // Set by the bootstrap script in layout.tsx while a non-default locale is pending
    const root = document.documentElement;
    if (!root.hasAttribute('data-locale-pending')) return;
    root.removeAttribute('data-locale-pending');

    // The text has another length in this locale. Jump to the section of the address again, as in /research/#rya.
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
  }, [initialize, config]);

  return (
    <DefaultLocaleContext.Provider value={config.defaultLocale}>
      {children}
    </DefaultLocaleContext.Provider>
  );
}
