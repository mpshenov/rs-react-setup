import { NavLink, Outlet } from 'react-router-dom';
import { ThemeToggle } from '../components/ThemeToggle';
import { selectCount, useCartStore } from '../store/useCartStore';

export function Layout() {
  const count = useCartStore(selectCount);

  return (
    <div>
      <header>
        <h1>Mini Shop</h1>
        <nav>
          <NavLink to="/products">ProductsList</NavLink>
          <NavLink to="/cart">Cart ({count})</NavLink>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
