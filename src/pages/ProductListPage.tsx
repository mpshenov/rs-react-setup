import { useEffect } from 'react';
import { useProductsStore } from '../store/useProductsStore';
import { ProductCard } from '../components/ProductCard';

export function ProductListPage() {
  const { products, status, fetchProducts } = useProductsStore();
  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);
  if (status === 'loading') return <p>Loading...</p>;
  if (status === 'error') return <p>Error</p>;
  return (
    <div>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
