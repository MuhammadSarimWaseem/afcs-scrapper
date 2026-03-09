export type MockItem = {
  id: number
  date: string // YYYY-MM-DD
  title: string
  sourcePdf: string
  excerpt: string
}

export const sampleData: MockItem[] = [
  {
    id: 1,
    date: '2026-03-01',
    title: 'Report A',
    sourcePdf: 'https://example.com/afcs/report-a.pdf',
    excerpt: 'Summary line from PDF A.'
  },
  {
    id: 2,
    date: '2026-03-05',
    title: 'Report B',
    sourcePdf: 'https://example.com/afcs/report-b.pdf',
    excerpt: 'Relevant extract from PDF B.'
  },
  {
    id: 3,
    date: '2026-03-09',
    title: 'Report C',
    sourcePdf: 'https://example.com/afcs/report-c.pdf',
    excerpt: 'Important note found in PDF C.'
  },
  {
    id: 4,
    date: '2026-03-12',
    title: 'Report D',
    sourcePdf: 'https://example.com/afcs/report-d.pdf',
    excerpt: 'Another snippet from D.'
  },
  {
    id: 5,
    date: '2026-03-20',
    title: 'Report E',
    sourcePdf: 'https://example.com/afcs/report-e.pdf',
    excerpt: 'Closing remarks from PDF E.'
  },
]
