import { memo } from 'react';
import { formatCurrency } from '../../utils/formatting';

interface CartSummaryProps {
  subtotal: number;
}

const CartSummary = memo(({ subtotal }: CartSummaryProps) => (
  <div>
    <div className="mb-1.5 flex items-center justify-between text-[13px] text-muted">
      <span>Subtotal</span>
      <span>{formatCurrency(subtotal)}</span>
    </div>
    <div className="mb-1.5 flex items-center justify-between text-[13px] text-muted">
      <span>Shipping</span>
      <span className="text-xs text-faint">Calculated at checkout</span>
    </div>
    <div className="mb-3.5 mt-2.5 flex items-center justify-between border-t border-black/8 pt-2.5 text-base font-semibold text-app-text">
      <span>Total</span>
      <span className="text-accent">{formatCurrency(subtotal)}</span>
    </div>
  </div>
));

CartSummary.displayName = 'CartSummary';
export default CartSummary;
