import type { CartLine, Product } from "../api/types"
import ProductCard from "./ProductCard";

interface ProductsProps {
    products: Product[];
    onAdd: (product: Product) => void;
    cart: CartLine[];
}

export default function ProductList({ products, onAdd, cart }: ProductsProps) {
    const productCards = products.map(product => {
        const line = cart.find(l => l.product.id === product.id)
        const available = product.quantity - (line?.quantity ?? 0);
        return <ProductCard key={product.id} product={product} available={available} onAdd={onAdd} />
    });

    return <div className="product-list">{productCards}</div>;
}
