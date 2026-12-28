import { useParams } from 'react-router-dom';
import { useProductsStore } from '../store/useProductsStore';

export function ProductDetailsPage() {
  const { id } = useParams();
  const product = useProductsStore((s) => s.products.find((p) => p.id === Number(id)));
  if (!product) return <p>Not found</p>;
  return (
    <div>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
    </div>
  );
}
