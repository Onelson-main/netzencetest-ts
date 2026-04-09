import { memo } from 'react';
import { PRODUCTS } from '../../data/products';
import ProductCard from '../ProductCard/ProductCard';

const ProductGrid = memo(() => (
  <section className="min-w-0 flex-1">
    <h1 className="mb-1 font-display text-3xl tracking-[-0.5px] text-app-text">
      Featured Products
    </h1>
    <p className="mb-8 text-sm text-muted">{PRODUCTS.length} items available</p>
    <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5 max-cart:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] max-cart:gap-3">
      {PRODUCTS.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </section>
));

ProductGrid.displayName = 'ProductGrid';
export default ProductGrid;
