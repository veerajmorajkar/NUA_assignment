import type { ColourOption } from '@/types';
import styles from './ColourSwatches.module.scss';

interface Props { colours: ColourOption[]; selected: string; onChange: (slug: string) => void; }

export function ColourSwatches({ colours, selected, onChange }: Props) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>
        Colour: <span className={styles.selected}>{colours.find(c => c.slug === selected)?.name ?? '—'}</span>
      </p>
      <div className={styles.swatches} role="radiogroup" aria-label="Select colour">
        {colours.map(colour => (
          <button key={colour.slug} role="radio" aria-checked={selected === colour.slug}
            aria-label={colour.name} title={colour.name}
            className={`${styles.swatch} ${selected === colour.slug ? styles.swatchActive : ''}`}
            style={{ '--swatch-color': colour.hex } as React.CSSProperties}
            onClick={() => onChange(colour.slug)} />
        ))}
      </div>
    </div>
  );
}
