'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
    CheckIcon,
    BookOpenIcon,
    ClipboardDocumentIcon,
    DocumentTextIcon
} from '@heroicons/react/24/outline';
import { Publication } from '@/types/publication';
import { PublicationPageConfig } from '@/types/page';
import { cn, withBasePath } from '@/lib/utils';
import { useMessages } from '@/lib/i18n/useMessages';
import FormattedBibTeXText from './FormattedBibTeXText';
import PublicationAuthors from './PublicationAuthors';
import PublicationLinks from './PublicationLinks';
import PublicationVenue from './PublicationVenue';

const isFirstAuthor = (pub: Publication) => !!pub.authors[0]?.isHighlighted;

// What each filter compares
const filterValues: Record<'type' | 'ccf' | 'core' | 'firstAuthor' | 'year', (pub: Publication) => string[]> = {
    type: pub => [pub.type],
    ccf: pub => pub.ranks ?? [],
    core: pub => pub.ranks ?? [],
    firstAuthor: pub => [String(isFirstAuthor(pub))],
    year: pub => [String(pub.year)],
};
type Filter = keyof typeof filterValues;

const filterStyle = (active: boolean, background = true) => cn(
    "px-2.5 py-1.5 rounded-md font-medium transition-colors",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
    active ? "bg-accent text-background" : "text-neutral-700 enabled:hover:text-accent disabled:opacity-40",
    !active && background && "bg-background dark:bg-neutral-200 shadow-sm"
);

interface PublicationsListProps {
    config: PublicationPageConfig;
    publications: Publication[];
    embedded?: boolean;
}

export default function PublicationsList({ config, publications, embedded = false }: PublicationsListProps) {
    const messages = useMessages();
    const [filters, setFilters] = useState<Partial<Record<Filter, string>>>({});
    const [expandedBibtexId, setExpandedBibtexId] = useState<string | null>(null);
    const [expandedAbstractId, setExpandedAbstractId] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const copyBibtex = async (pub: Publication) => {
        try {
            await navigator.clipboard.writeText(pub.bibtex || '');
            setCopiedId(pub.id);
            setTimeout(() => setCopiedId(null), 2000);
        } catch {
            // Some browsers do not allow access to the clipboard
        }
    };

    // Papers that match all filters, or all filters except the given one
    const matchingPublications = (except?: Filter) => publications.filter(pub =>
        (Object.keys(filterValues) as Filter[]).every(filter =>
            filter === except || !filters[filter] || filterValues[filter](pub).includes(filters[filter])
        )
    );
    const filteredPublications = matchingPublications();

    const years = Array.from(new Set(publications.flatMap(filterValues.year)));
    const noFilter = !Object.values(filters).some(Boolean);

    // A second click on a button takes the filter back. The number tells how many papers the button would show.
    const filterButton = (filter: Filter, value: string, label: string, className?: string) => {
        const active = filters[filter] === value;
        const count = matchingPublications(filter).filter(pub => filterValues[filter](pub).includes(value)).length;

        return (
            <button
                key={value}
                aria-pressed={active}
                disabled={!count}
                onClick={() => setFilters({ ...filters, [filter]: active ? '' : value })}
                className={cn(filterStyle(active, filter !== 'year'), className)}
            >
                {label}{filter !== 'year' && ` (${count})`}
            </button>
        );
    };

    return (
        <div
            className="animate-fade-up"
            style={{ animationDelay: '0.4s' }}
        >
            <div className="mb-8">
                <h1 className={`${embedded ? "text-2xl" : "text-4xl"} font-serif font-bold text-primary mb-4`}>{config.title}</h1>
                {config.description && (
                    <p className="text-sm text-neutral-500">
                        {config.description}
                    </p>
                )}
            </div>

            {/* Filters */}
            <div className="mb-6 p-4 pb-2.5 rounded-xl bg-neutral-100 text-[13px] print:hidden">
                <div className="flex flex-wrap gap-1.5">
                    <button aria-pressed={noFilter} onClick={() => setFilters({})} className={filterStyle(noFilter)}>
                        {messages.publications.all} ({publications.length})
                    </button>
                    {(['conference', 'journal'] as const).map(type => filterButton('type', type, messages.publications.types[type]))}
                    {/* Two filters in one box. Both can be on: a CCF-A conference is not always CORE A*. */}
                    <div className="flex">
                        {filterButton('ccf', 'CCF-A', 'CCF-A', "rounded-r-none")}
                        {filterButton('core', 'CORE A*', 'CORE A*', "rounded-l-none border-l border-neutral-200 dark:border-neutral-300")}
                    </div>
                    {filterButton('firstAuthor', 'true', messages.publications.firstAuthor)}
                </div>
                <div className="mt-2 flex flex-wrap items-center">
                    <span className="mr-1 text-neutral-600">{messages.publications.year}</span>
                    {years.map(year => filterButton('year', year, year))}
                </div>
            </div>

            {/* Publications Grid */}
            <div className="space-y-6">
                {filteredPublications.map((pub, index) => (
                    <div
                        key={pub.id}
                        style={{ animationDuration: '0.4s', animationDelay: `${0.1 * index}s` }}
                        className="animate-fade-up bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-800 hover:shadow-md transition-all duration-200"
                    >
                        <div className="flex flex-col md:flex-row gap-6">
                            {pub.preview && (
                                <div className="w-full md:w-52 flex-shrink-0">
                                    <div className="aspect-video md:aspect-[4/3] relative rounded-lg overflow-hidden bg-white">
                                        <Image
                                            src={withBasePath(`/papers/${pub.preview}`)}
                                            alt={pub.title}
                                            fill
                                            className="object-contain dark:p-1.5"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>
                                </div>
                            )}
                            <div className="flex-grow">
                                <h2 className={`${embedded ? "text-lg" : "text-xl"} font-semibold text-primary mb-2 leading-tight`}>
                                    <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />
                                </h2>
                                <PublicationAuthors authors={pub.authors} className={embedded ? "text-sm" : "text-base"} />
                                <PublicationVenue pub={pub}>
                                    {isFirstAuthor(pub) && (
                                        <span className="px-2 py-0.5 rounded border border-neutral-300 text-xs text-neutral-600 whitespace-nowrap">
                                            {messages.publications.firstAuthor}
                                        </span>
                                    )}
                                </PublicationVenue>

                                {pub.description && (
                                    <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-4 line-clamp-3">
                                        {pub.description}
                                    </p>
                                )}

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    <PublicationLinks pub={pub} />
                                    {pub.abstract && (
                                        <button
                                            onClick={() => setExpandedAbstractId(expandedAbstractId === pub.id ? null : pub.id)}
                                            className={cn(
                                                "inline-flex items-center px-3 py-1 rounded-md text-xs font-medium transition-colors",
                                                expandedAbstractId === pub.id
                                                    ? "bg-accent text-background"
                                                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 hover:bg-accent hover:text-background"
                                            )}
                                        >
                                            <DocumentTextIcon className="h-3 w-3 mr-1.5" />
                                            {messages.publications.abstract}
                                        </button>
                                    )}
                                    {pub.bibtex && (
                                        <button
                                            onClick={() => setExpandedBibtexId(expandedBibtexId === pub.id ? null : pub.id)}
                                            className={cn(
                                                "inline-flex items-center px-3 py-1 rounded-md text-xs font-medium transition-colors",
                                                expandedBibtexId === pub.id
                                                    ? "bg-accent text-background"
                                                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 hover:bg-accent hover:text-background"
                                            )}
                                        >
                                            <BookOpenIcon className="h-3 w-3 mr-1.5" />
                                            {messages.publications.bibtex}
                                        </button>
                                    )}
                                </div>

                                <AnimatePresence>
                                    {expandedAbstractId === pub.id && pub.abstract ? (
                                        <motion.div
                                            key="abstract"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden mt-4"
                                        >
                                            <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 border border-neutral-200">
                                                <p className="text-sm text-neutral-600 dark:text-neutral-500 leading-relaxed">
                                                    {pub.abstract}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ) : null}
                                    {expandedBibtexId === pub.id && pub.bibtex ? (
                                        <motion.div
                                            key="bibtex"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden mt-4"
                                        >
                                            <div className="relative bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4 border border-neutral-200">
                                                <pre className="pr-8 text-xs text-neutral-600 dark:text-neutral-500 overflow-x-auto whitespace-pre-wrap font-mono">
                                                    {pub.bibtex}
                                                </pre>
                                                <button
                                                    onClick={() => copyBibtex(pub)}
                                                    className="absolute top-2 right-2 p-1.5 rounded-md bg-white dark:bg-neutral-200 text-neutral-500 hover:text-accent shadow-sm border border-neutral-200 transition-colors"
                                                    title={copiedId === pub.id ? messages.common.copied : messages.common.copyToClipboard}
                                                >
                                                    {copiedId === pub.id ? <CheckIcon className="h-4 w-4" /> : <ClipboardDocumentIcon className="h-4 w-4" />}
                                                </button>
                                            </div>
                                        </motion.div>
                                    ) : null}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
