# CHANGELOG — Task 3: State Management + Context

## Session 1 — Theory & setup

### Decision: State library — Zustand

- Decision: use Zustand for global state.
- Justification: less boilerplate (function + set vs action + reducer), faster to write; no need for action log/time-travel (solo developer). Pairs with TanStack Query in Task 4.

### Decision: Store shape — derived values as selectors

- Decision: store keeps only `items`; `total` and `count` are computed in selectors.
- Justification: single source of truth (`items`). No manual sync, no risk of drift. Recomputing via reduce is cheap for a small cart.

### Decision: Store organization — two separate stores

- Decision: separate `useProductsStore` and `useCartStore`.
- Justification: products and cart are independent domains; cart holds copies of products. Separate stores keep responsibility clean.

### Decision: Theme in Context, cart in store

- Decision: theme via React Context (`ThemeProvider`), cart via Zustand store.
- Justification: Context has no selective subscription — changing `value` re-renders all consumers. Theme changes rarely → Context fits. Cart changes often, many consumers → store with selectors fits.

### Decision: Cart persistence — `persist` middleware

- Decision: use Zustand `persist` middleware with `name: 'mini-shop-cart'`.
- Justification: built-in, declarative, no manual subscribe/localStorage wiring; cart survives reloads.

### Decision: Products fetch idempotency

- Decision: `fetchProducts` returns early if status is `loading` or `success`.
- Justification: avoids duplicate API calls on remount/navigation.

### Decision: changeQuantity with quantity <= 0

- Decision: quantity <= 0 removes the item from the cart.
- Justification: no zero-quantity rows in UI; matches typical cart behavior.

## Session 2 — Implementation

### Done

- `types.ts` — Product, Theme, ThemeContextValue, CartItem, CartState, ProductsState.
- `api/products.ts` — fetchProducts, fetchProductById.
- `context/ThemeContext.tsx` — createContext + ThemeProvider + useTheme, theme applied via `dataset.theme`.
- `components/ThemeToggle.tsx` — select light/dark.
- `components/Layout.tsx` — header + nav + cart count (selectCount) + Outlet.
- `components/ProductCard.tsx` — product card + add to cart.
- `store/useCartStore.ts` — items, add (increments quantity), remove, changeQuantity, clearCart, persist, selectTotal, selectCount.
- `store/useProductsStore.ts` — products, status, error, fetchProducts (idempotent).
- `pages/ProductListPage.tsx` — list + fetch on mount.
- `pages/ProductDetailsPage.tsx` — details by id from store + fetch fallback + add.
- `pages/CartPage.tsx` — items, quantity +/-, remove, total, clear.
- `App.tsx` — ThemeProvider + BrowserRouter + routes.
- `src/App.test.tsx` — smoke test fixed (regex `/mini shop/iu`).
- Deploy — Netlify: https://state-management-mpshenov.netlify.app
- PR — into `state-management`.
- `src/api/products.test.ts` — fetchProducts/fetchProductById (успех, HTTP-ошибка, network-ошибка).
- `src/store/useCartStore.test.ts` — add (increment quantity), remove, changeQuantity (<=0 удаляет), clearCart, selectTotal, selectCount.
- `src/store/useProductsStore.test.ts` — fetch success/error, идемпотентность.
- `src/context/ThemeContext.test.tsx` — default light, toggle, dataset.theme, throw без провайдера.
- `src/components/ThemeToggle.test.tsx`, `ProductCard.test.tsx` — рендер, клики, add to cart.
- `src/pages/CartPage.test.tsx`, `ProductDetailsPage.test.tsx`, `ProductListPage.test.tsx` — рендер, +/-/remove/clear, not found, loading.
- Unit tests: 23 tests, 8 files, coverage ≥80% (statements 83.48%).
