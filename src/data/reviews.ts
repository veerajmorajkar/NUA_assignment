export interface Review {
  id: number; author: string; rating: number;
  date: string; title: string; body: string; verified: boolean;
}

export const STATIC_REVIEWS: Review[] = [
  {
    id: 1, author: 'Marcus T.', rating: 5, date: 'March 12, 2026',
    title: 'Held up through everything the mountain threw at it',
    body: 'Three days on the Annapurna circuit in mixed conditions — rain, snow, scree. This thing did not complain once. The fit is generous without being baggy, and the zips feel like they will still work five years from now.',
    verified: true,
  },
  {
    id: 2, author: 'Priya W.', rating: 4, date: 'January 28, 2026',
    title: 'Great build quality, sizing runs slightly large',
    body: 'Absolutely solid construction and the colour is exactly as shown. I went down a size based on other reviews and that was the right call. The delivery was quick too, well packaged.',
    verified: true,
  },
  {
    id: 3, author: 'Osei A.', rating: 5, date: 'December 4, 2025',
    title: 'Worth every rupee',
    body: 'I was on the fence about the price but after using it weekly for two months I have zero regrets. It packs down surprisingly small for what it offers. My go-to for any trip that might turn unpredictable.',
    verified: false,
  },
];
