import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';

// Link buttons of a paper. A button only appears if its field is set in publications.bib.
export default function PublicationLinks({ pub }: { pub: Publication }) {
    const messages = useMessages();
    const links = [
        { label: 'arXiv', href: pub.arxivId && `https://arxiv.org/abs/${pub.arxivId}` },
        { label: 'PDF', href: pub.arxivId && `https://arxiv.org/pdf/${pub.arxivId}` },
        { label: 'DOI', href: pub.doi && `https://doi.org/${pub.doi}` },
        { label: messages.publications.code, href: pub.code },
        { label: messages.publications.artifact, href: pub.artifact },
    ];

    return links.map(({ label, href }) => href && (
        <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 hover:bg-accent hover:text-background transition-colors"
        >
            {label}
        </a>
    ));
}
