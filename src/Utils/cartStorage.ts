import type { CartLine } from "../api/types";

export function loadCart(): CartLine[] {
    try {
        const saved = localStorage.getItem("cart");
        return saved === null ? [] : JSON.parse(saved) as CartLine[];
    } catch {
        return [];
    }
}

export function saveCart(cart: CartLine[]) {
    localStorage.setItem("cart", JSON.stringify(cart));
}