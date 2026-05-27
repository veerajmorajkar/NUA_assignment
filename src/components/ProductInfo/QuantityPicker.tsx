import styles from './QuantityPicker.module.scss';

interface Props { value: number; max: number; onChange: (val: number) => void; }

export function QuantityPicker({ value, max, onChange }: Props) {
  return (
    <div className={styles.wrapper} role="group" aria-label="Quantity">
      <button className={styles.btn} onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} aria-label="Decrease quantity">
        −
      </button>
      <span className={styles.value} aria-live="polite" aria-atomic="true">{value}</span>
      <button className={styles.btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Increase quantity">
        +
      </button>
      {max <= 3 && <span className={styles.cap}>max {max}</span>}
    </div>
  );
}
