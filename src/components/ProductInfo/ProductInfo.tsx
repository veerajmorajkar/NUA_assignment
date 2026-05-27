import { useState } from 'react';
import type { FakeStoreProduct } from '@/types';
import { DEFAULT_VARIANT_DATA, SALE_PRODUCT_IDS, SALE_DISCOUNT } from '@/data/variants';
import { useVariant }       from '@/hooks/useVariant';
import { useMockAddToCart } from '@/hooks/useMockAddToCart';
import { useCart }          from '@/context/CartContext';
import { ColourSwatches }   from './ColourSwatches';
import { SizePicker }       from './SizePicker';
import { QuantityPicker }   from './QuantityPicker';
import { Button }           from '@/components/ui/Button/Button';
import styles from './ProductInfo.module.scss';

interface Props { product: FakeStoreProduct; }

function StarRating({ value }: { value: number }) {
  return (
    <span className={styles.stars} aria-hidden="true">
      {[1, 2, 3, 4, 5].map(n => (
        <svg key={n} width="14" height="14" viewBox="0 0 24 24"
          fill={n <= Math.round(value) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}

export function ProductInfo({ product }: Props) {
  const variantData   = DEFAULT_VARIANT_DATA;
  const isSale        = SALE_PRODUCT_IDS.has(product.id);
  const salePrice     = isSale ? +(product.price * (1 - SALE_DISCOUNT)).toFixed(2) : product.price;
  const originalPrice = isSale ? product.price : undefined;

  const defaultColour = variantData.colours[0].slug;
  const defaultSize   = variantData.sizes.find(s => s.stock > 0)?.label ?? variantData.sizes[0].label;

  const { selected, selectColour, selectSize } = useVariant(defaultColour, defaultSize);
  const [quantity, setQuantity] = useState(1);
  const { addItem }  = useCart();
  const { status, submit } = useMockAddToCart();

  const selectedSizeData = variantData.sizes.find(s => s.label === selected.size);
  const isSoldOut = (selectedSizeData?.stock ?? 0) === 0;
  const maxQty    = selectedSizeData?.stock ?? 1;

  const handleSizeChange = (size: string) => { selectSize(size); setQuantity(1); };

  const handleAddToCart = () => {
    submit(() => {
      addItem({ productId: product.id, title: product.title, image: product.image, price: salePrice, colour: selected.colour, size: selected.size, quantity });
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.brand}>{product.category}</span>
        <h1 className={styles.title}>{product.title}</h1>
        <div className={styles.rating} aria-label={`Rated ${product.rating.rate} out of 5`}>
          <StarRating value={product.rating.rate} />
          <span className={styles.ratingCount}>({product.rating.count})</span>
        </div>
      </div>

      <div className={styles.priceRow}>
        <span className={styles.price}>${salePrice.toFixed(2)}</span>
        {originalPrice !== undefined && (
          <>
            <span className={styles.originalPrice} aria-label={`Original price $${originalPrice.toFixed(2)}`}>
              ${originalPrice.toFixed(2)}
            </span>
            <span className={styles.saleBadge}>SALE</span>
          </>
        )}
      </div>

      <div className={styles.divider} />

      <ColourSwatches colours={variantData.colours} selected={selected.colour} onChange={selectColour} />

      <SizePicker sizes={variantData.sizes} selected={selected.size} onChange={handleSizeChange} />

      {!isSoldOut && (
        <div className={styles.qtyRow}>
          <span className={styles.qtyLabel}>Qty</span>
          <QuantityPicker value={quantity} max={maxQty} onChange={setQuantity} />
        </div>
      )}

      <Button variant="primary" size="lg" fullWidth
        disabled={isSoldOut || status === 'loading'} loading={status === 'loading'}
        onClick={handleAddToCart}
        className={isSoldOut ? styles.soldOutBtn : ''}
        aria-label={isSoldOut ? 'This size is sold out' : 'Add to cart'}
      >
        {isSoldOut ? 'Sold Out' : status === 'success' ? '✓ Added to cart' : 'Add to Cart'}
      </Button>

      {status === 'error' && <p className={styles.addError} role="alert">Something went wrong — please try again.</p>}

      {!isSoldOut && variantData.deliveryDays && (
        <p className={styles.delivery}>
          <span aria-hidden="true">🚚</span>{' '}
          Estimated delivery: <strong>{variantData.deliveryDays}</strong>
        </p>
      )}
    </div>
  );
}
