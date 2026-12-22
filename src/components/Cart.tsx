import type { CartLine } from "../api/types";
import CartItem from "./CartItem";

export default function Cart({ lines }: { lines: CartLine[] }) {
    const total = lines.reduce((sum, line) => sum + Number(line.product.price) * line.quantity, 0);

    return (
        <aside className="cart">
            <h3>Panier</h3>
            {lines.length === 0 ? (
                <p>Le panier est vide.</p>
            ) : (
                <ul>
                    {lines.map(line => <CartItem key={line.product.id} line={line} />)}
                </ul>
            )}
            <p className="price">Total : {total.toFixed(2)} €</p>
        </aside>
    )
}
