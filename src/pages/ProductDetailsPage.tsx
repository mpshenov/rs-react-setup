import { useParams } from 'react-router-dom';
import { useProductsStore } from '../store/useProductsStore';
import { useCartStore } from '../store/useCartStore';
import { useEffect } from 'react';

export function ProductDetailsPage() {
  const { id } = useParams();
  const product = useProductsStore((s) => s.products.find((p) => p.id === Number(id)));
  const add = useCartStore((s) => s.add);
  const status = useProductsStore((s) => s.status);
  const fetchProducts = useProductsStore((s) => s.fetchProducts);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  if (status === 'loading') return <p>Loading...</p>;
  if (!product) return <p>Not found</p>;

  return (
    <div>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <img src={product.image} alt={product.description} />
      <p>{product.price}</p>
      <button
        onClick={() => {
          add(product);
        }}
      >
        Add to cart
      </button>
    </div>
  );
}
