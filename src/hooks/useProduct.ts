import { useState, useEffect } from 'react';
import type { FakeStoreProduct } from '@/types';

interface UseProductResult {
  product: FakeStoreProduct | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useProduct(productId: number): UseProductResult {
  const [product, setProduct] = useState<FakeStoreProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json() as Promise<FakeStoreProduct>;
      })
      .then(data => { if (!cancelled) { setProduct(data); setLoading(false); } })
      .catch((err: Error) => { if (!cancelled) { setError(err.message ?? 'Something went wrong.'); setLoading(false); } });

    return () => { cancelled = true; };
  }, [productId, attempt]);

  return { product, loading, error, retry: () => setAttempt(n => n + 1) };
}
