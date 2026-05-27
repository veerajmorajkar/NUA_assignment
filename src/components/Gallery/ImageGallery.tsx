import { useState, useRef, useCallback } from 'react';
import styles from './ImageGallery.module.scss';

function buildGalleryImages(base: string): string[] {
  return [base, base, base, base];
}

interface Props { image: string; productName: string; }

export function ImageGallery({ image, productName }: Props) {
  const images = buildGalleryImages(image);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomStyle, setZoomStyle]     = useState<React.CSSProperties>({});
  const [isZooming, setIsZooming]     = useState(false);
  const primaryRef = useRef<HTMLDivElement>(null);
  const dotsRef    = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = primaryRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = ((e.clientX - left) / width)  * 100;
    const y = ((e.clientY - top)  / height) * 100;
    setZoomStyle({ backgroundPosition: `${x}% ${y}%` });
  }, []);

  const onThumbClick = (i: number) => {
    setActiveIndex(i);
    const container = dotsRef.current;
    if (container) (container.children[i] as HTMLElement)?.scrollIntoView({ behavior: 'smooth', inline: 'center' });
  };

  return (
    <div className={styles.gallery}>
      <div
        ref={primaryRef}
        className={`${styles.primary} ${isZooming ? styles.zooming : ''}`}
        style={isZooming ? { ...zoomStyle, backgroundImage: `url(${images[activeIndex]})` } : {}}
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => { setIsZooming(false); setZoomStyle({}); }}
        onMouseMove={handleMouseMove}
        aria-label={`${productName} — image ${activeIndex + 1} of ${images.length}`}
      >
        {!isZooming && (
          <img src={images[activeIndex]} alt={`${productName} view ${activeIndex + 1}`}
            className={styles.primaryImg} width={600} height={600} loading="eager" />
        )}
        <span className={styles.zoomHint} aria-hidden="true">Hover to zoom</span>
      </div>

      <div className={styles.thumbsWrapper}>
        <div className={styles.thumbs} role="list" aria-label="Product image thumbnails">
          {images.map((src, i) => (
            <button key={i} role="listitem"
              className={`${styles.thumb} ${i === activeIndex ? styles.thumbActive : ''}`}
              onClick={() => onThumbClick(i)} aria-label={`View image ${i + 1}`} aria-pressed={i === activeIndex}
            >
              <img src={src} alt="" width={80} height={80} loading="lazy" />
            </button>
          ))}
        </div>
        <div ref={dotsRef} className={styles.dots} aria-hidden="true">
          {images.map((_, i) => (
            <span key={i} className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
