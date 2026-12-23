import { useEffect, useState } from 'react';
import { API_URL, type CartLine, type CategoriesList, type Category, type Product, type SortOrder } from './api/types';
import './App.css';
import Cart from './components/Cart';
import ProductList from './components/ProductList';
import ProductFilters from './components/ProductFilters';
import { fetchProducts } from './api/products';
import LoadMore from './components/LoadMore';
import { loadCart, saveCart } from './Utils/cartStorage';

function App() {

  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartLine[]>(loadCart);

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default")

  const [nextUrl, setNextUrl] = useState<string | null>(null);
  const [totalItems, setTotalitems] = useState(0);
  const [isLoading, setIsloading] = useState(false);

  useEffect(() => {
    (async () => {
      const data = await fetchProducts("/products?page=1")
      setProducts(data.member);
      setTotalitems(data.totalItems);
      setNextUrl(data.view?.next ?? null);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const res = await fetch(`${API_URL}/categories`);
      const categories = await res.json() as CategoriesList;
      setCategories(categories.member);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      saveCart(cart);
    })();
  }, [cart]);

  async function loadMore() {
    if (nextUrl === null) return;
    setIsloading(true);
    try {
      const data = await fetchProducts(nextUrl);
      setNextUrl(data.view?.next ?? null);
      setProducts(prev => [...prev, ...data.member]);
    } finally {
      setIsloading(false);
    }
  }

  function addToCart(product: Product) {
    setCart(cart => {
      const line = cart.find(l => l.product.id === product.id);
      if (line) {
        if (line.quantity >= product.quantity) return cart;
        return cart.map(l => l === line ? { ...l, quantity: l.quantity + 1 } : l);
      }
      return [...cart, { product, quantity: 1 }];
    });
  }

  function clearCart() {
    setCart([])
  }

  const filteredProducts = products.filter(p =>
    selectedCategory === "" || p.category["@id"] === selectedCategory
  );

  const visibleProducts = sortOrder === "default" ? filteredProducts :
    filteredProducts.toSorted((a, b) => Number(sortOrder === "price-asc" ? a.price : b.price) - Number(sortOrder === "price-asc" ? b.price : a.price));

  return (

    <div className="app">
      <main className="products">
        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          count={visibleProducts.length}
        />
        <ProductList products={visibleProducts} onAdd={addToCart} cart={cart} />
        <LoadMore 
          loaded={products.length}
          hasMore={nextUrl !== null}
          total={totalItems}
          isLoading={isLoading}
          onLoadMore={loadMore}
        ></LoadMore>
      </main>
      <Cart lines={cart} clearCart={clearCart} />
    </div>
  )
}

export default App;
