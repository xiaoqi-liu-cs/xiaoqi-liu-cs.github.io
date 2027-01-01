import { useEffect, useState } from 'react';
import { useLocale } from '@/lib/i18n/useLocale';
import { useMessages } from '@/lib/i18n/useMessages';
import { withBasePath } from '@/lib/utils';
import positions from '@/lib/mapPositions.json'; // country code -> [x, y] on public/world.svg

interface VisitorMapProps {
    code?: string; // of the GoatCounter site
    token?: string; // that can read the statistics
}

type Visits = { id: string; count: number }[]; // per country or region, most visits first

// World map with one dot per country or region. The area of a dot is proportional to the number of visits.
// The browser reads the current numbers from GoatCounter each time the home page is opened.
export default function VisitorMap({ code, token }: VisitorMapProps) {
    const locale = useLocale();
    const messages = useMessages();
    const [visits, setVisits] = useState<Visits>([]);

    useEffect(() => {
        if (!code || !token) return;
        const load = async (): Promise<{ stats: Visits | null }> => {
            const response = await fetch(`https://${code}.goatcounter.com/api/v0/stats/locations?start=2026-12-01T00:00:00Z&limit=100`, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            });
            if (!response.ok) throw new Error(`status ${response.status}`);
            return response.json();
        };
        load()
            .catch(load) // GoatCounter answers the first request of a day with 404, so try once more
            // Visits from an unknown place have no position on the map
            .then(({ stats }) => setVisits((stats ?? []).filter(({ id }) => id in positions)))
            .catch((error) => console.warn('No visitor map, GoatCounter did not answer:', error));
    }, [code, token]);

    // Without numbers, only "npm run dev" shows the map
    if (visits.length === 0 && process.env.NODE_ENV !== 'development') return null;

    const names = new Intl.DisplayNames([locale], { type: 'region' });
    const total = visits.reduce((sum, { count }) => sum + count, 0);

    return (
        <section>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">{messages.visitors.title}</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-3 text-neutral-600 dark:text-neutral-500">
                <svg viewBox="0 0 1000 433" role="img" aria-label={messages.visitors.mapLabel} className="w-72 flex-shrink-0">
                    <image href={withBasePath('/world.svg')} width="1000" height="433" className="dark:opacity-25" />
                    {visits.map(({ id, count }) => {
                        const [x, y] = positions[id as keyof typeof positions];
                        return (
                            <circle
                                key={id}
                                cx={x}
                                cy={y}
                                r={Math.max(10, 45 * Math.sqrt(count / visits[0].count))}
                                className="fill-accent stroke-background"
                                fillOpacity={0.8}
                            >
                                <title>{`${names.of(id)}: ${count}`}</title>
                            </circle>
                        );
                    })}
                </svg>
                <div className="text-sm">
                    <p>{messages.visitors.total.replace('{visits}', String(total)).replace('{places}', String(visits.length))}</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-2">
                        {visits.slice(0, 8).map(({ id, count }) => (
                            <li key={id}>{names.of(id)} <span className="font-semibold">{count}</span></li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
