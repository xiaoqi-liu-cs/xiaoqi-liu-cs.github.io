'use client';

import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';
import { withBasePath } from '@/lib/utils';
import FormattedBibTeXText from '@/components/publications/FormattedBibTeXText';
import PublicationAuthors from '@/components/publications/PublicationAuthors';
import PublicationLinks from '@/components/publications/PublicationLinks';
import PublicationVenue from '@/components/publications/PublicationVenue';

interface SelectedPublicationsProps {
    publications: Publication[];
    title?: string;
    enableOnePageMode?: boolean;
}

export default function SelectedPublications({ publications, title, enableOnePageMode = false }: SelectedPublicationsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.selectedPublications;

    return (
        <section
            className="animate-fade-up"
            style={{ animationDelay: '0.4s' }}
        >
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-serif font-bold text-primary">{resolvedTitle}</h2>
                <Link
                    href={enableOnePageMode ? "/#publications" : "/publications"}
                    prefetch={true}
                    className="text-accent hover:text-accent-dark text-sm font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"
                >
                    {messages.home.viewAll} →
                </Link>
            </div>
            <div className="space-y-4">
                {publications.map((pub, index) => (
                    <div
                        key={pub.id}
                        style={{ animationDuration: '0.4s', animationDelay: `${0.1 * index}s` }}
                        className="animate-fade-up flex flex-col sm:flex-row sm:items-center gap-6 bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800"
                    >
                        {pub.preview && (
                            <Image
                                src={withBasePath(`/papers/${pub.preview}`)}
                                alt=""
                                width={416}
                                height={312}
                                className="w-52 h-auto flex-shrink-0 mx-auto rounded-md bg-white dark:p-1.5"
                            />
                        )}
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-primary mb-2 leading-tight">
                                <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                            </h3>
                            <PublicationAuthors authors={pub.authors} className="text-sm" />
                            <PublicationVenue pub={pub} short />
                            {pub.summary && (
                                <div className="text-sm leading-relaxed text-neutral-500 mb-4">
                                    <ReactMarkdown
                                        components={{
                                            a: ({ href = '', children }) => <Link href={href} className="text-accent font-medium hover:underline">{children}</Link>,
                                        }}
                                    >
                                        {pub.summary}
                                    </ReactMarkdown>
                                </div>
                            )}
                            {pub.description && (
                                <p className="text-sm text-neutral-500 dark:text-neutral-500 line-clamp-2">
                                    {pub.description}
                                </p>
                            )}
                            <div className="flex flex-wrap gap-2">
                                <PublicationLinks pub={pub} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
