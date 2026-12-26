'use client';

import { motion } from 'framer-motion';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useThemeStore } from '@/lib/stores/themeStore';
import { useMessages } from '@/lib/i18n/useMessages';
import { cn } from '@/lib/utils';

// Switches between light and dark. Until the first click, the site follows the setting of the system.
export function ThemeToggle() {
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const messages = useMessages();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={toggleTheme}
      className={cn(
        'flex items-center justify-center w-10 h-10 rounded-lg',
        'border border-neutral-200 bg-background hover:bg-neutral-50',
        'dark:border-[rgba(148,163,184,0.24)] dark:bg-neutral-800 dark:hover:bg-neutral-200',
        'transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50',
        'text-neutral-600 hover:text-primary'
      )}
      title={messages.theme.toggle}
    >
      <SunIcon className="h-4 w-4 dark:hidden" />
      <MoonIcon className="hidden h-4 w-4 dark:block" />
    </motion.button>
  );
}
