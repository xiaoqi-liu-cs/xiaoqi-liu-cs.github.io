'use client';

import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useDropdown } from '@/lib/useDropdown';

interface PdfMenuProps {
  title: string;
  versions: Array<{ label: string; href: string }>;
}

export default function PdfMenu({ title, versions }: PdfMenuProps) {
  const { containerRef, isOpen, setIsOpen } = useDropdown();

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-3 py-2 rounded-lg cursor-pointer"
        aria-expanded={isOpen}
      >
        {title}
        <ChevronDownIcon className="h-3.5 w-3.5" />
      </button>

      {isOpen && (
        <div className="absolute right-0 pt-2">
          <div className="w-36 py-1 font-normal rounded-lg shadow-lg border bg-background border-neutral-200 dark:border-[rgba(148,163,184,0.24)] dark:bg-neutral-800">
            {versions.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-200 transition-colors duration-200"
              >
                <span>{label}</span>
                <span className="text-xs opacity-70">PDF</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
