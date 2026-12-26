'use client';

import Profile from '@/components/home/Profile';
import About from '@/components/home/About';
import SelectedPublications from '@/components/home/SelectedPublications';
import News, { NewsItem } from '@/components/home/News';
import VisitorMap from '@/components/home/VisitorMap';
import type { SiteConfig } from '@/lib/config';
import { Publication } from '@/types/publication';
import { useLocale } from '@/lib/i18n/useLocale';

interface SectionConfig {
  id: string;
  type: 'markdown' | 'publications' | 'list';
  title?: string;
  source?: string;
  filter?: string;
  limit?: number;
  content?: string;
  publications?: Publication[];
  items?: NewsItem[];
}

export interface HomePageLocaleData {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  researchInterests?: string[];
  sections: SectionConfig[];
}

interface HomePageClientProps {
  dataByLocale: Record<string, HomePageLocaleData>;
  defaultLocale: string;
  site: SiteConfig['site'];
}

export default function HomePageClient({ dataByLocale, defaultLocale, site }: HomePageClientProps) {
  const locale = useLocale();
  const fallback = dataByLocale[defaultLocale] || Object.values(dataByLocale)[0];
  const data = dataByLocale[locale] || fallback;

  if (!data) {
    return null;
  }

  return (
    // The top padding includes the height of the navigation bar
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-8 bg-background min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-1">
          <Profile
            author={data.author}
            social={data.social}
            researchInterests={data.researchInterests}
          />
        </div>

        <div className="lg:col-span-3 space-y-8">
          {data.sections.map((section) => {
            switch (section.type) {
              case 'markdown':
                return (
                  <About
                    key={section.id}
                    content={section.content || ''}
                    title={section.title}
                  />
                );
              case 'publications':
                return (
                  <SelectedPublications
                    key={section.id}
                    publications={section.publications || []}
                    title={section.title}
                  />
                );
              case 'list':
                return (
                  <News
                    key={section.id}
                    items={section.items || []}
                    title={section.title}
                  />
                );
              default:
                return null;
            }
          })}
          <VisitorMap code={site.goatcounter} token={site.goatcounter_token} />
        </div>
      </div>
    </div>
  );
}
