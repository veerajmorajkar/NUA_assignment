import { useState } from 'react';
import styles from './Accordion.module.scss';

interface AccordionItem { id: string; label: string; content: React.ReactNode; }

interface Props { items: AccordionItem[]; }

export function Accordion({ items }: Props) {
  const [open, setOpen] = useState<string>(items[0]?.id ?? '');
  const toggle = (id: string) => setOpen(prev => prev === id ? '' : id);

  return (
    <div className={styles.accordion}>
      {items.map(item => {
        const isOpen = open === item.id;
        return (
          <div key={item.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
            <button className={styles.trigger} onClick={() => toggle(item.id)}
              aria-expanded={isOpen} aria-controls={`panel-${item.id}`} id={`btn-${item.id}`}
            >
              <span>{item.label}</span>
              <svg className={styles.chevron} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div className={styles.panel} id={`panel-${item.id}`} role="region" aria-labelledby={`btn-${item.id}`} hidden={!isOpen}>
              <div className={styles.panelInner}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
