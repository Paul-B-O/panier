import type { CartLine } from "../api/types";
import Utils from "../Utils/Utils";
import CartItem from "./CartItem";

export default function Cart({ lines, clearCart }: { lines: CartLine[], clearCart: () => void }) {
    const total = lines.reduce((sum, line) => sum + Number(line.product.price) * line.quantity, 0);
    const totalqt = lines.reduce((sum, line) => sum + line.quantity, 0);

    return (
        <aside className="cart">
            <h3>Cart ({totalqt})</h3>
            {lines.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <>
                <ul>
                    {lines.map(line => <CartItem key={line.product.id} line={line} />)}
                </ul>
                <p className="price">Total {Utils.formatPrice(total)}</p>
                <button onClick={clearCart}>Clear cart</button>
                </>
            )}
        </aside>
    )
}
