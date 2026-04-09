import { useState, useCallback, useMemo, useEffect } from 'react';
import { useAppSelector } from '../../store/hooks';
import Header from '../Header/Header';
import ProductGrid from '../ProductGrid/ProductGrid';
import Cart from '../ShoppingCart/ShoppingCart';

function ShoppingApp() {
  const [cartOpen, setCartOpen] = useState(false);
  const cartItems = useAppSelector((state) => state.cart.items);

  const totalItems = useMemo(
    () => Object.values(cartItems).reduce((sum, { qty }) => sum + qty, 0),
    [cartItems]
  );

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  return (
    <div className="min-h-screen bg-[#f7f5f0]">
      <Header totalItems={totalItems} onCartOpen={openCart} />
      <div className="mx-auto flex max-w-330 items-start px-8 py-10 max-cart:px-4 max-cart:py-6">
        <ProductGrid />
        <Cart isOpen={cartOpen} onClose={closeCart} />
      </div>
    </div>
  );
}

export default ShoppingApp;
