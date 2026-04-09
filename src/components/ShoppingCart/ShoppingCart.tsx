import { memo, useMemo, useCallback } from 'react';
import type { Product } from '../../types';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearCart } from '../../store/cartSlice';
import { PRODUCTS } from '../../data/products';
import { IconArrow, IconCart } from '../../utils/icons';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CartEntry {
  product: Product;
  qty: number;
}

interface CartEntryRaw {
  product: Product | undefined;
  qty: number;
}

const Cart = memo(({ isOpen, onClose }: ShoppingCartProps) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const handleClearCart = useCallback(() => dispatch(clearCart()), [dispatch]);

  const cartEntries = useMemo<CartEntry[]>(
    () =>
      Object.entries(cartItems)
        .map(([id, { qty }]): CartEntryRaw => ({
          product: PRODUCTS.find((p) => p.id.toString() === id),
          qty,
        }))
        .filter((e): e is CartEntry => e.product !== undefined),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartEntries.reduce((sum, { product, qty }) => sum + product.price * qty, 0),
    [cartEntries]
  );

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, { qty }) => sum + qty, 0),
    [cartEntries]
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-199 hidden animate-[fadeIn_200ms_ease] bg-black/40 max-cart:block"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`ml-8 flex w-90 shrink-0 flex-col overflow-hidden rounded-3xl border border-black/8 bg-surface shadow-(--shadow-card) sticky top-[calc(var(--header-h)+2.5rem)] max-h-[calc(100vh-var(--header-h)-5rem)] max-cart:fixed max-cart:top-0 max-cart:right-0 max-cart:bottom-0 max-cart:ml-0 max-cart:w-[min(360px,92vw)] max-cart:max-h-screen max-cart:rounded-[24px_0_0_24px] max-cart:z-200 max-cart:shadow-(--shadow-overlay) max-cart:transition-transform max-cart:duration-300 max-cart:ease-in-out ${isOpen ? 'max-cart:translate-x-0' : 'max-cart:translate-x-[110%]'}`}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-black/8 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold text-app-text">Your Cart</h2>
            {totalItems > 0 && (
              <span className="rounded-full bg-accent-subtle px-2 py-2 text-xs font-semibold text-accent">
                {totalItems}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {cartEntries.length > 0 && (
              <button
                className="cursor-pointer rounded-lg border-none bg-transparent px-2 py-1 font-body text-[13px] text-muted transition-[background,color] hover:bg-danger-subtle hover:text-danger"
                onClick={handleClearCart}
              >
                Clear all
              </button>
            )}
            <button
              className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-black/8 bg-transparent text-base leading-none text-muted transition-colors hover:bg-surface-alt max-cart:flex"
              onClick={onClose}
              aria-label="Close cart"
            >
              ×
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-3 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-black/16 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1">
          {cartEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2.5 px-6 py-12 text-faint">
              <span className="text-4xl">
                <IconCart />
              </span>
              <p className="text-center text-sm">
                Your cart is empty.
                <br />
                Add something to get started.
              </p>
            </div>
          ) : (
            cartEntries.map(({ product, qty }) => (
              <CartItem key={product.id} product={product} qty={qty} />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-black/8 bg-surface px-5 py-4">
          <CartSummary subtotal={subtotal} />
          <button
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none bg-app-text py-4 font-body text-sm font-semibold tracking-[0.2px] text-white transition-[background,transform] duration-200 hover:bg-[#333] active:scale-[0.98] disabled:scale-100 disabled:cursor-not-allowed disabled:bg-faint"
            disabled={cartEntries.length === 0}
          >
            Proceed to Checkout <IconArrow />
          </button>
        </div>
      </aside>
    </>
  );
});

Cart.displayName = 'Cart';
export default Cart;
