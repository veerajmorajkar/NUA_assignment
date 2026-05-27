import { useCart } from '@/context/CartContext';
import styles from './CartBadge.module.scss';

export function CartBadge() {
  const { totalItems } = useCart();

  return (
    <button className={styles.btn} aria-label={`Cart — ${totalItems} item${totalItems !== 1 ? 's' : ''}`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
      {totalItems > 0 && <span className={styles.count} aria-hidden="true">{totalItems}</span>}
    </button>
  );
}
