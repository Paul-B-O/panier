import type { CartLine } from "../api/types";

export default function CartItem({ line }: { line: CartLine }) {
    const total = Number(line.product.price) * line.quantity;

    return (
        <li className="cart-item">
            <span>{line.product.name} × {line.quantity}</span>
            <span>{total.toFixed(2)} €</span>
        </li>
    )
}
