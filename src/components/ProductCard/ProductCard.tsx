import { memo, useCallback } from 'react';
import type { Product } from '../../types';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addItem, updateQuantity } from '../../store/cartSlice';
import { IconCart } from '../../utils/icons';
import { formatCurrency } from '../../utils/formatting';
import QuantityStepper from '../QuantityStepper/QuantityStepper';

interface ProductCardProps {
  product: Product;
}

const ProductCard = memo(({ product }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const qty = useAppSelector((state) => state.cart.items[String(product.id)]?.qty ?? 0);

  const handleAdd = useCallback(
    () => dispatch(addItem({ id: product.id, qty: 1 })),
    [dispatch, product.id]
  );
  const handleInc = useCallback(
    () => dispatch(updateQuantity({ id: product.id, qty: qty + 1 })),
    [dispatch, product.id, qty]
  );
  const handleDec = useCallback(
    () => dispatch(updateQuantity({ id: product.id, qty: qty - 1 })),
    [dispatch, product.id, qty]
  );

  return (
    <article className="overflow-hidden rounded-2xl border border-black/8 bg-surface transition-[box-shadow,transform,border-color] duration-200 ease-in-out hover:-translate-y-0.5 hover:border-black/16 hover:shadow-(--shadow-panel)">
      <div className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden bg-surface-alt">
        <img
          className="h-full w-full object-cover"
          src={`https://loremflickr.com/400/400/${product.name}`}
          alt={product.name}
        />
      </div>
      <div className="px-4 pt-3.5 pb-4">
        <h3 className="mb-1.5 text-[15px] font-medium leading-[1.35] text-app-text">
          {product.name}
        </h3>
        <div className="flex items-center justify-between gap-2">
          <span className="text-base font-semibold text-app-text">
            {formatCurrency(product.price)}
          </span>
          {qty === 0 ? (
            <button
              className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border-none bg-accent px-3.5 py-2 font-body text-[13px] font-medium text-white transition-[background,transform] duration-200 hover:bg-accent-deep active:scale-[0.96]"
              onClick={handleAdd}
            >
              <IconCart /> Add
            </button>
          ) : (
            <QuantityStepper value={qty} onDecrement={handleDec} onIncrement={handleInc} small />
          )}
        </div>
      </div>
    </article>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
