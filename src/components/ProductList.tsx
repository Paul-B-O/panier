import type { Product } from "../api/types"
import ProductCard from "./ProductCard";

interface ProductsProps {
    products: Product[];
    onAdd: (product: Product) => void;
}

export default function ProductList({ products, onAdd }: ProductsProps) {
    const productCards = products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />);

    return <div className="product-list">{productCards}</div>;
}
