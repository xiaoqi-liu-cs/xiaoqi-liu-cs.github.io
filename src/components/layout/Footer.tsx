'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { useLocale } from '@/lib/i18n/useLocale';
import { useMessages } from '@/lib/i18n/useMessages';

interface FooterProps {
  lastUpdated?: string;
  lastUpdatedByLocale?: Record<string, string | undefined>;
  defaultLocale?: string;
}

export default function Footer({ lastUpdated, lastUpdatedByLocale, defaultLocale = 'en' }: FooterProps) {
  const locale = useLocale();
  const messages = useMessages();

  // The script in layout.tsx applies this setting before the page is drawn
  const [desktopVersion, setDesktopVersion] = useState(false);
  useEffect(() => setDesktopVersion(document.documentElement.hasAttribute('data-desktop-version')), []);

  const switchVersion = () => {
    if (desktopVersion) localStorage.removeItem('desktop-version');
    else localStorage.setItem('desktop-version', 'true');
    window.location.replace(window.location.pathname);
  };

  const resolvedLastUpdated =
    lastUpdatedByLocale?.[locale] ||
    (defaultLocale ? lastUpdatedByLocale?.[defaultLocale] : undefined) ||
    lastUpdated ||
    new Date().toLocaleDateString(locale || 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <footer className="print:hidden border-t border-neutral-200/50 bg-neutral-50/50 dark:bg-neutral-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-neutral-500">
            {messages.footer.lastUpdated}: {resolvedLastUpdated}
          </p>
          {/* Only on phones and tablets. The desktop version is scaled down there, so its link is larger. */}
          <button
            onClick={switchVersion}
            className={cn(
              'text-accent hover:underline [@media(min-device-width:960px)]:hidden',
              desktopVersion ? 'p-3 text-3xl' : 'p-1 text-xs lg:hidden'
            )}
          >
            {desktopVersion ? messages.footer.mobileVersion : messages.footer.desktopVersion}
          </button>
          <p className="text-xs text-neutral-500 flex items-center">
            <a href="https://github.com/xyjoey/PRISM" target="_blank" rel="noopener noreferrer">
              {messages.footer.builtWithPrism}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
