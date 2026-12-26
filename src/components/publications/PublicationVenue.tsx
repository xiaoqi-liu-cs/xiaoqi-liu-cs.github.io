import { ReactNode } from 'react';
import { Publication } from '@/types/publication';

// Colors of the ranking tags, from the highest level to the lowest: red, blue, green, and gray for all others.
function rankColor(rank: string): string {
    if (['CCF-A', 'CORE A*'].includes(rank)) return 'bg-[#cf3f34]';
    if (['CCF-B', 'CORE A', 'JCR Q1'].includes(rank)) return 'bg-[#2f6db5]';
    if (['CCF-C', 'CORE B', 'JCR Q2'].includes(rank)) return 'bg-[#14825c]';
    return 'bg-[#64748b]';
}

// Venue of a paper, followed by its ranking tags such as CCF-A and by other tags (children).
// short: "Very Large Data Bases (VLDB), 2027" becomes "VLDB 2027".
export default function PublicationVenue({ pub, short, children }: { pub: Publication; short?: boolean; children?: ReactNode }) {
    const venue = pub.venue || `${pub.journal || pub.conference}, ${pub.year}`;

    return (
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-700 dark:text-neutral-600 mb-3">
            <span>{short ? venue.replace(/^.*\((.+?)\),/, '$1') : venue}</span>
            <span className="flex gap-2">
                {pub.ranks?.map((rank) => (
                    <span key={rank} className={`px-2 py-0.5 rounded text-xs font-semibold text-white whitespace-nowrap ${rankColor(rank)}`}>
                        {rank}
                    </span>
                ))}
                {children}
            </span>
        </p>
    );
}
