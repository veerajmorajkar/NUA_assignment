import { useState, useCallback } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useMockAddToCart() {
  const [status, setStatus] = useState<Status>('idle');

  const submit = useCallback(async (onSuccess: () => void) => {
    setStatus('loading');
    await new Promise(res => setTimeout(res, 900 + Math.random() * 400));

    if (Math.random() < 0.2) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('success');
    onSuccess();
    setTimeout(() => setStatus('idle'), 2500);
  }, []);

  return { status, submit };
}
