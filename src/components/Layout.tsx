import { NavLink, Outlet } from 'react-router-dom';
import { ThemeToggle } from '../components/ThemeToggle';

export function Layout() {
  return (
    <div>
      <header>
        <h1>Mini Shop</h1>
        <nav>
          <NavLink to="/products">ProductsList</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
        <ThemeToggle />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
