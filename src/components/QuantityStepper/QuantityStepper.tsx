import { memo } from 'react';
import { IconMinus, IconPlus } from '../../utils/icons';

interface QuantityStepperProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  small?: boolean;
}

const QuantityStepper = memo(({ value, onDecrement, onIncrement, small }: QuantityStepperProps) => (
  <div
    className="flex items-center overflow-hidden rounded-lg border border-black/8"
    style={small ? { transform: 'scale(0.88)', transformOrigin: 'left' } : {}}
  >
    <button
      className="flex h-7 w-7 cursor-pointer items-center justify-center border-none bg-surface-alt text-app-text transition-colors hover:bg-black/8"
      onClick={onDecrement}
      aria-label="Decrease quantity"
    >
      <IconMinus />
    </button>
    <span className="min-w-8 px-1.5 text-center text-sm font-medium text-app-text">
      {value}
    </span>
    <button
      className="flex h-7 w-7 cursor-pointer items-center justify-center border-none bg-surface-alt text-app-text transition-colors hover:bg-black/8"
      onClick={onIncrement}
      aria-label="Increase quantity"
    >
      <IconPlus />
    </button>
  </div>
));

QuantityStepper.displayName = 'QuantityStepper';
export default QuantityStepper;
