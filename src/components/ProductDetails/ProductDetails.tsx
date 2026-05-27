import type { FakeStoreProduct } from '@/types';
import { STATIC_REVIEWS } from '@/data/reviews';
import { Accordion } from './Accordion';
import styles from './ProductDetails.module.scss';

interface Props { product: FakeStoreProduct; }

function SpecsTable() {
  const specs = [
    ['Material','Recycled 3-layer Gore-Tex'],
    ['Weight','680g (size M)'],
    ['Packable','Yes — includes stuff sack'],
    ['Waterproofing','20,000mm hydrostatic head'],
    ['Breathability','20,000 g/m²/24h'],
    ['Seams','Fully taped'],
    ['Pockets','2 hand, 1 chest, 1 internal'],
    ['Fit','Regular — relaxed over layers'],
    ['Country of origin','Vietnam'],
  ];

  return (
    <table className={styles.specsTable}>
      <tbody>
        {specs.map(([k, v]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ReviewCards() {
  return (
    <div className={styles.reviews}>
      {STATIC_REVIEWS.map(r => (
        <div key={r.id} className={styles.reviewCard}>
          <div className={styles.reviewHeader}>
            <div>
              <p className={styles.reviewAuthor}>{r.author}</p>
              <p className={styles.reviewDate}>{r.date}</p>
            </div>
            <div className={styles.reviewStars} aria-label={`${r.rating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map(n => (
                <svg key={n} width="12" height="12" viewBox="0 0 24 24" fill={n <= r.rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
          </div>
          <p className={styles.reviewTitle}>{r.title}</p>
          <p className={styles.reviewBody}>{r.body}</p>
          {r.verified && <span className={styles.verifiedBadge}>✓ Verified purchase</span>}
        </div>
      ))}
    </div>
  );
}

export function ProductDetails({ product }: Props) {
  const items = [
    { id: 'description',    label: 'Description',                     content: <p>{product.description}</p> },
    { id: 'specifications', label: 'Specifications',                  content: <SpecsTable /> },
    { id: 'reviews',        label: `Reviews (${STATIC_REVIEWS.length})`, content: <ReviewCards /> },
  ];

  return (
    <section className={styles.section} aria-label="Product details">
      <Accordion items={items} />
    </section>
  );
}
