import { useProduct }       from '@/hooks/useProduct';
import { ImageGallery }     from '@/components/Gallery/ImageGallery';
import { ProductInfo }      from '@/components/ProductInfo/ProductInfo';
import { ProductDetails }   from '@/components/ProductDetails/ProductDetails';
import { CartBadge }        from '@/components/Cart/CartBadge';
import styles from './App.module.scss';

const PRODUCT_ID = 1;

function SkeletonPDP() {
  return (
    <div className={styles.skeleton}>
      <div className={`${styles.skeletonBox} ${styles.skeletonGallery}`} />
      <div className={styles.skeletonInfo}>
        <div className={`${styles.skeletonBox} ${styles.skeletonTitle}`} />
        <div className={`${styles.skeletonBox} ${styles.skeletonMeta}`}  />
        <div className={`${styles.skeletonBox} ${styles.skeletonMeta}`}  />
        <div className={`${styles.skeletonBox} ${styles.skeletonBtn}`}   />
      </div>
    </div>
  );
}

export default function App() {
  const { product, loading, error, retry } = useProduct(PRODUCT_ID);

  return (
    <div className={styles.app}>
      <a href="#main-content" className={styles.skipLink}>Skip to content</a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="/" className={styles.logo} aria-label="Summit Store home">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <polygon points="16,4 28,26 4,26" fill="#2C4A2E" />
              <polygon points="16,10 24,24 8,24" fill="#F5F2EE" />
            </svg>
            Summit Store
          </a>
          <CartBadge />
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        <div className={styles.container}>
          {loading && <SkeletonPDP />}

          {error && !loading && (
            <div className={styles.errorState} role="alert">
              <p>Couldn't load product. {error}</p>
              <button onClick={retry} className={styles.retryBtn}>Try again</button>
            </div>
          )}

          {product && !loading && (
            <>
              <div className={styles.pdp}>
                <section className={styles.galleryCol} aria-label="Product images">
                  <ImageGallery image={product.image} productName={product.title} />
                </section>
                <section className={styles.infoCol} aria-label="Product information">
                  <ProductInfo product={product} />
                </section>
              </div>
              <ProductDetails product={product} />
            </>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>© 2026 Summit Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
