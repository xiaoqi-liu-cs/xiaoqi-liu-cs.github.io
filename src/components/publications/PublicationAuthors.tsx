import { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';

// Authors of a paper. The name of a co-author is a link if [coauthors] in content/config.toml has a page for it.
export default function PublicationAuthors({ authors, className }: { authors: Publication['authors']; className: string }) {
    const messages = useMessages();

    return (
        <p className={`${className} text-neutral-600 dark:text-neutral-500 mb-2`}>
            {authors.map((author, idx) => (
                <span key={idx}>
                    <span className={`${author.isHighlighted ? 'font-bold text-primary' : ''} ${author.isCoAuthor ? `underline underline-offset-4 ${author.isHighlighted ? 'decoration-accent' : 'decoration-neutral-400'}` : ''}`}>
                        {author.url ? (
                            <a
                                href={author.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-b border-dashed border-accent/60 hover:border-solid hover:text-accent transition-colors"
                            >
                                {author.name}
                            </a>
                        ) : author.name}
                    </span>
                    {author.isCorresponding && <span title={messages.publications.correspondingAuthor}>*</span>}
                    {idx < authors.length - 1 && ', '}
                </span>
            ))}
        </p>
    );
}
