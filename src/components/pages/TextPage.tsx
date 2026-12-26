'use client';

import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { TextPageConfig } from '@/types/page';
import { withBasePath } from '@/lib/utils';

interface TextPageProps {
    config: TextPageConfig;
    content: string;
    embedded?: boolean;
}

// Splits the path of a picture and its size, which getMarkdownContent has added
function pictureProps(path: string) {
    const [src, width, height] = path.split(/#(\d+)x(\d+)$/);
    return { src: withBasePath(src), width, height };
}

export default function TextPage({ config, content, embedded = false }: TextPageProps) {
    return (
        <div
            className={`animate-fade-up ${embedded ? "" : "max-w-3xl mx-auto"}`}
            style={{ animationDelay: '0.4s' }}
        >
            <h1 className={`${embedded ? "text-2xl" : "text-4xl"} font-serif font-bold text-primary mb-4`}>{config.title}</h1>
            {config.description && (
                <p className={`${embedded ? "text-base" : "text-lg"} text-neutral-600 dark:text-neutral-500 mb-8 max-w-2xl`}>
                    {config.description}
                </p>
            )}
            <div className="text-page text-neutral-700 dark:text-neutral-600 leading-relaxed">
                <ReactMarkdown
                    components={{
                        h1: ({ children }) => <h1 className="text-3xl font-serif font-bold text-primary mt-8 mb-4">{children}</h1>,
                        // "## Title {#name}" lets other pages link to the section, as in /research/#name
                        h2: ({ children }) => {
                            const [title, id] = typeof children === 'string' ? children.split(/\s*\{#(.+)\}$/) : [children];
                            return <h2 id={id as string} className="scroll-mt-28 break-after-avoid text-2xl font-serif lining-nums font-bold text-primary mt-8 mb-4 border-b border-neutral-200 dark:border-neutral-800 pb-2">{title}</h2>;
                        },
                        h3: ({ children }) => <h3 className="text-xl font-semibold text-primary mt-6 mb-3">{children}</h3>,
                        p: ({ children }) => <p className="mb-4 last:mb-0 has-[+ul]:mb-1 has-[+ol]:mb-1">{children}</p>,
                        ul: ({ children }) => <ul className="list-disc mb-4 space-y-1 ml-8">{children}</ul>,
                        ol: ({ children }) => <ol className="list-decimal mb-4 space-y-1 ml-8">{children}</ol>,
                        li: ({ children }) => <li className="mb-1">{children}</li>,
                        a: ({ href = '', children }) => {
                            const className = "text-accent font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm";
                            // Pages of this site open in the same tab
                            return href.startsWith('/') && href.endsWith('/')
                                ? <Link href={href} className={className}>{children}</Link>
                                : <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
                        },
                        blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-accent/50 pl-4 italic my-4 text-neutral-600 dark:text-neutral-500">
                                {children}
                            </blockquote>
                        ),
                        strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
                        em: ({ children }) => <em className="italic text-neutral-600 dark:text-neutral-500">{children}</em>,
                        // Figure with its alternative text as the caption. The title of a wide figure names the picture to show on a phone.
                        img: ({ src, alt, title }) => {
                            const phone = title ? pictureProps(title) : null;
                            return (
                                <span className="block my-6 text-center">
                                    <picture>
                                        {phone && <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
                                        <img {...pictureProps(String(src))} alt="" className="inline-block rounded-md bg-white p-2" />
                                    </picture>
                                    <span className="block text-sm text-neutral-500 text-balance mt-2">{alt}</span>
                                </span>
                            );
                        },
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </div>
    );
}
