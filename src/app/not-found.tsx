'use client';

import Link from 'next/link';
import { useMessages } from '@/lib/i18n/useMessages';

// GitHub Pages shows this page for addresses that do not exist
export default function NotFound() {
  const messages = useMessages();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-32 pb-12">
      <h1 className="text-4xl font-serif font-bold text-primary mb-4">{messages.notFound.title}</h1>
      <Link href="/" className="text-accent font-medium hover:underline">{messages.notFound.backHome}</Link>
    </div>
  );
}
