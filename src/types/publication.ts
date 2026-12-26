export interface Author {
  name: string;
  url?: string;
  isHighlighted?: boolean;
  isCorresponding?: boolean;
  isCoAuthor?: boolean;
}

export type BibTeXInlineNode =
  | { type: 'text'; text: string }
  | {
    type: 'em' | 'strong' | 'smallCaps' | 'sup' | 'sub';
    children: BibTeXInlineNode[];
  };

export interface Publication {
  id: string;
  title: string;
  titleNodes?: BibTeXInlineNode[];
  authors: Author[];
  abstract?: string;
  journal?: string;
  conference?: string;
  year: number;
  month?: string;
  doi?: string;
  arxivId?: string;
  code?: string;
  artifact?: string;
  ranks?: string[];
  type: PublicationType;
  bibtex?: string;
  venue?: string;
  selected?: boolean;
  preview?: string;
  summary?: string;
  description?: string;
}

export type PublicationType =
  | 'journal'
  | 'conference'
  | 'workshop'
  | 'book-chapter'
  | 'book'
  | 'thesis'
  | 'preprint'
  | 'patent'
  | 'technical-report';
