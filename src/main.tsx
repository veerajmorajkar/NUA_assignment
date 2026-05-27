import React from 'react';
import ReactDOM from 'react-dom/client';
import { CartProvider } from '@/context/CartContext';
import App from './App';
import './styles/main.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
