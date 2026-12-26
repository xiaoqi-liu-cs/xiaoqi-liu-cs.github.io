'use client';

import ReactMarkdown from 'react-markdown';
import { useMessages } from '@/lib/i18n/useMessages';

export interface NewsItem {
    date: string;
    content: string;
}

interface NewsProps {
    items: NewsItem[];
    title?: string;
}

export default function News({ items, title }: NewsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.news;

    return (
        <section
            className="animate-fade-up"
            style={{ animationDelay: '0.5s' }}
        >
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">{resolvedTitle}</h2>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                        <span className="text-xs text-neutral-500 mt-1 w-22 flex-shrink-0">{item.date}</span>
                        <div className="text-sm text-neutral-700 dark:text-neutral-600">
                            <ReactMarkdown
                                components={{
                                    a: ({ ...props }) => (
                                        <a {...props} target="_blank" rel="noopener noreferrer" className="text-accent font-medium hover:underline" />
                                    ),
                                    strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
                                }}
                            >
                                {item.content}
                            </ReactMarkdown>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
