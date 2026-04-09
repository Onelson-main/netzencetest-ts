import { memo, useCallback } from 'react';
import type { Product } from '../../types';
import { useAppDispatch } from '../../store/hooks';
import { updateQuantity, removeItem } from '../../store/cartSlice';
import { IconMinus, IconPlus, IconTrash } from '../../utils/icons';
import { formatCurrency } from '../../utils/formatting';

interface CartItemProps {
  product: Product;
  qty: number;
}

const CartItem = memo(({ product, qty }: CartItemProps) => {
  const dispatch = useAppDispatch();

  const handleInc = useCallback(
    () => dispatch(updateQuantity({ id: product.id, qty: qty + 1 })),
    [dispatch, product.id, qty]
  );
  const handleDec = useCallback(
    () => dispatch(updateQuantity({ id: product.id, qty: qty - 1 })),
    [dispatch, product.id, qty]
  );
  const handleRemove = useCallback(
    () => dispatch(removeItem({ id: product.id })),
    [dispatch, product.id]
  );

  return (
    <div className="relative mb-2 flex animate-[slideIn_200ms_ease] gap-3 rounded-xl bg-surface-alt p-3 transition-colors last:mb-0">
      <div className="flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/8 text-faint">
        <img
          className="h-full w-full object-cover"
          src={`https://loremflickr.com/400/400/${product.name}`}
          alt={product.name}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="mb-1 truncate text-[13px] font-medium text-app-text">{product.name}</p>
        <p className="text-xs text-muted">
          {formatCurrency(product.price)} × {qty}
        </p>
        <div className="mt-1.5 flex items-center justify-between">
          <div className="flex items-center">
            <button
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-black/8 bg-surface text-app-text transition-[background,border-color] hover:border-black/16 hover:bg-surface-alt"
              onClick={handleDec}
              aria-label="Decrease"
            >
              <IconMinus />
            </button>
            <span className="min-w-7 text-center text-[13px] font-medium">{qty}</span>
            <button
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-black/8 bg-surface text-app-text transition-[background,border-color] hover:border-black/16 hover:bg-surface-alt"
              onClick={handleInc}
              aria-label="Increase"
            >
              <IconPlus />
            </button>
          </div>
          <span className="text-[13px] font-semibold text-accent">
            {formatCurrency(product.price * qty)}
          </span>
        </div>
      </div>

      <button
        className="absolute top-2 right-2 flex cursor-pointer items-center rounded-sm border-none bg-transparent p-1 text-faint transition-[color,background] hover:bg-danger-subtle hover:text-danger"
        onClick={handleRemove}
        aria-label="Remove item"
      >
        <IconTrash />
      </button>
    </div>
  );
});

CartItem.displayName = 'CartItem';
export default CartItem;
