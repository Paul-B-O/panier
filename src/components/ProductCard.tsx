import { API_URL, type Product } from "../api/types";

interface ProductCardProps {
    product: Product;
    onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
    return (
        <article className="product-card">
            {product.image && (
                <img src={API_URL + product.image.contentUrl} alt={product.name} />
            )}
            <h4>{product.name}</h4>
            <p>{product.description}</p>
            <p className="price">{product.price} €</p>
            <button disabled={product.quantity <= 0} onClick={() => onAdd(product)}>Ajouter au panier</button>
        </article>
    )
}
