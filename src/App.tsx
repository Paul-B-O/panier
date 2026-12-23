import { useEffect, useState } from 'react';
import { API_URL, type CartLine, type Product, type ProductsList } from './api/types';
import './App.css';
import Cart from './components/Cart';
import ProductList from './components/ProductList';

function App() {

  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);

  useEffect(() => {
    (async () => {
      const res = await fetch(`${API_URL}/products?page=1`);
      const products = await res.json() as ProductsList;
      setProducts(products.member);
    })();
  }, []);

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

  return (
    <div className="app">
      <ProductList products={products} onAdd={addToCart} cart={cart} />
      <Cart lines={cart} clearCart={clearCart} />
    </div>
  )
}

export default App;
