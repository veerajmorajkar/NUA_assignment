import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { CartItem } from '@/types';

const STORAGE_KEY = 'outdoor_pdp_cart';

interface CartState { items: CartItem[]; }

type CartAction =
  | { type: 'ADD_ITEM';    payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { productId: number; colour: string; size: string } }
  | { type: 'UPDATE_QTY';  payload: { productId: number; colour: string; size: string; quantity: number } }
  | { type: 'CLEAR_CART' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const idx = state.items.findIndex(i => 
        i.productId === action.payload.productId &&
        i.colour === action.payload.colour &&
        i.size === action.payload.size
      );
      if (idx !== -1) {
        const updated = [...state.items];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + action.payload.quantity };
        return { items: updated };
      }
      return { items: [...state.items, action.payload] };
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter(i =>
        !(i.productId === action.payload.productId &&
          i.colour === action.payload.colour &&
          i.size === action.payload.size)
      )};
    case 'UPDATE_QTY':
      return { items: state.items.map(i =>
        i.productId === action.payload.productId &&
        i.colour === action.payload.colour &&
        i.size === action.payload.size
          ? { ...i, quantity: action.payload.quantity } : i
      )};
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

function loadFromStorage(): CartState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartState) : { items: [] };
  } catch { return { items: [] }; }
}

interface CartContextValue {
  items: CartItem[]; totalItems: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, colour: string, size: string) => void;
  updateQty: (productId: number, colour: string, size: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadFromStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addItem    = useCallback((item: CartItem) => dispatch({ type: 'ADD_ITEM', payload: item }), []);
  const removeItem = useCallback((productId: number, colour: string, size: string) =>
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, colour, size } }), []);
  const updateQty  = useCallback((productId: number, colour: string, size: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QTY', payload: { productId, colour, size, quantity } }), []);
  const clearCart  = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items: state.items, totalItems, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
