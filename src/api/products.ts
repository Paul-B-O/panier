import { API_URL, type ProductsList } from "./types";

export async function fetchProducts(path: string): Promise<ProductsList> {
    const res = await fetch(`${API_URL}${path}`);
    if (!res.ok) throw new Error(`Fetch API error ${res.status}`);
    return await res.json() as ProductsList;
}