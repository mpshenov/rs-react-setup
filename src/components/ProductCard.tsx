import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types/types';

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  return (
    <div>
      <Link to={`/products/${product.id}`}>{product.title}</Link>
      <p>{product.price} $</p>
      <button onClick={() => add(product)}>Add to cart</button>
    </div>
  );
}
