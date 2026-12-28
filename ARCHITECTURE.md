src/
├── api/
│ └── products.ts # запрос к FakeStore API, возвращает Product[], бросает ошибку при сбое
├── types/
│ └── product.ts # типы Product, CartItem (без any)
├── context/
│ └── ThemeContext.tsx # createContext + ThemeProvider + useTheme (хук)
├── store/
│ ├── useProductsStore.ts # products, status, error, fetchProducts
│ └── useCartStore.ts # items, addItem, removeItem, changeQuantity, clearCart + селекторы total/count + persist в localStorage
├── components/
│ ├── Layout.tsx # Header (название, ThemeToggle, CartIcon) + Outlet
│ ├── ThemeToggle.tsx # кнопка переключения темы (читает ThemeContext)
│ ├── CartIcon.tsx # иконка/счётчик корзины (селектор count)
│ ├── CartFlyout.tsx # выпадающая корзина: список, +/- , total (селекторы)
│ └── ProductCard.tsx # карточка товара + кнопка «В корзину» (addItem)
├── pages/
│ ├── ProductList.tsx # список товаров (useProductsStore, fetch on mount)
│ ├── ProductDetails.tsx # /products/:id — товар из productsStore, если нет — fetch
│ └── CartPage.tsx # страница корзины: items, +/- , total
├── hooks/
│ └── useTheme.ts # (опционально) обёртка над useContext(ThemeContext) — если хочешь чистый импорт
└── App.tsx # ThemeProvider + Router + Layout + routes
