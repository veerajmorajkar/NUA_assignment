import { useState, useEffect, useCallback } from 'react';
import type { SelectedVariant } from '@/types';

function readFromURL(): Partial<SelectedVariant> {
  const p = new URLSearchParams(window.location.search);
  return { colour: p.get('colour') ?? undefined, size: p.get('size') ?? undefined };
}

function writeToURL(v: SelectedVariant) {
  const p = new URLSearchParams(window.location.search);
  p.set('colour', v.colour); p.set('size', v.size);
  window.history.replaceState({}, '', `${window.location.pathname}?${p.toString()}`);
}

export function useVariant(defaultColour: string, defaultSize: string) {
  const fromURL = readFromURL();
  const [selected, setSelected] = useState<SelectedVariant>({
    colour: fromURL.colour ?? defaultColour,
    size:   fromURL.size   ?? defaultSize,
  });

  useEffect(() => { writeToURL(selected); }, [selected]);

  const selectColour = useCallback((colour: string) => setSelected(p => ({ ...p, colour })), []);
  const selectSize   = useCallback((size: string)   => setSelected(p => ({ ...p, size })),   []);

  return { selected, selectColour, selectSize };
}
