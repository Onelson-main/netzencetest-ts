import { memo } from 'react';
import { IconCart } from '../../utils/icons';

interface HeaderProps {
  totalItems: number;
  onCartOpen: () => void;
}

const Header = memo(({ totalItems, onCartOpen }: HeaderProps) => (
  <header className="sticky top-0 z-100 flex h-16 items-center justify-between border-b border-black/8 bg-(--header-bg) px-8 backdrop-blur-md max-[500px]:px-4">
    <span className="font-display text-2xl tracking-[-0.3px] text-app-text max-[500px]:text-lg">
      Netzence<span className="text-accent">.</span>shop
    </span>

    <div className="flex items-center gap-3">
      <button
        className="hidden cursor-pointer items-center gap-2 rounded-3xl border-none bg-app-text px-4 py-2 font-body text-sm font-medium text-white transition-colors duration-200 hover:bg-[#333] max-cart:flex"
        onClick={onCartOpen}
        aria-label="Open cart"
      >
        <IconCart />
        Cart
        {totalItems > 0 && (
          <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-white">
            {totalItems}
          </span>
        )}
      </button>
    </div>
  </header>
));

Header.displayName = 'Header';
export default Header;
