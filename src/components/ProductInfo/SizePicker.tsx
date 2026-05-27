import type { SizeOption } from '@/types';
import styles from './SizePicker.module.scss';

interface Props { sizes: SizeOption[]; selected: string; onChange: (label: string) => void; }

function getStockState(stock: number): 'available' | 'low' | 'soldout' {
  if (stock === 0) return 'soldout';
  if (stock <= 2)  return 'low';
  return 'available';
}

export function SizePicker({ sizes, selected, onChange }: Props) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>Size</p>
      <div className={styles.grid} role="radiogroup" aria-label="Select size">
        {sizes.map(size => {
          const state = getStockState(size.stock);
          const isSoldOut = state === 'soldout';
          return (
            <button key={size.label} role="radio" aria-checked={selected === size.label}
              aria-disabled={isSoldOut} disabled={isSoldOut}
              className={[styles.sizeBtn, selected === size.label ? styles.active : '', styles[state]].join(' ').trim()}
              onClick={() => !isSoldOut && onChange(size.label)}
              title={state === 'soldout' ? 'Sold out' : state === 'low' ? `Only ${size.stock} left` : size.label}
            >
              {size.label}
              {state === 'low' && <span className={styles.stockDot} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      {(() => {
        const s = sizes.find(sz => sz.label === selected);
        if (s && getStockState(s.stock) === 'low') {
          return <p className={styles.lowStockHint} role="alert" aria-live="polite">Only {s.stock} left in {selected}</p>;
        }
        return null;
      })()}
    </div>
  );
}
