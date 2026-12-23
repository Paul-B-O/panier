import { API_URL, type Product } from "../api/types";
import Utils from "../Utils/Utils";

interface ProductCardProps {
    product: Product;
    onAdd: (product: Product) => void;
    available: number;
}

export default function ProductCard({ product, onAdd, available }: ProductCardProps) {
    return (
        <article className="product-card">
            {product.image && (
                <img src={API_URL + product.image.contentUrl} alt={product.name} />
            )}
            <h4>{product.name}</h4>
            <p>{product.description}</p>
            <p>Available: {available}</p>
            <p className="price">{Utils.formatPrice(product.price)}</p>
            <button disabled={available <= 0} onClick={() => onAdd(product)}>Add to cart</button>
        </article>
    )
}
