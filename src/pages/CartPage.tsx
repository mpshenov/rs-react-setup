import { useCartStore, selectTotal, selectCount } from '../store/useCartStore';

export function CartPage() {
  const { items, remove, changeQuantity, clearCart } = useCartStore();
  const total = useCartStore(selectTotal);
  const count = useCartStore(selectCount);
  if (items.length === 0) return <p>Your cart is empty.</p>;
  return (
    <div>
      <h2>Cart ({count})</h2>
      {items.map((i) => (
        <div key={i.id}>
          {i.title} — {i.quantity} × {i.price}
          <button onClick={() => changeQuantity(i.id, i.quantity - 1)}>-</button>
          <button onClick={() => changeQuantity(i.id, i.quantity + 1)}>+</button>
          <button onClick={() => remove(i.id)}>remove</button>
        </div>
      ))}
      <p>Total: {total.toFixed(2)}</p>
      <button onClick={clearCart}>Clear</button>
    </div>
  );
}
