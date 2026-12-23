export const API_URL = "https://ecommerce.api.pierre-jehan.com";

export interface ProductImage {
    id: number;
    contentUrl: string;
}

export interface Product {
    id: number;
    description: string;
    image: ProductImage | null;
    name: string;
    price: string;
    quantity: number;
    category: Category;
}

export interface ProductsList {
    member: Product[];
    totalItems: number;
    view?: { next?: string }
}

export interface CartLine {
    product: Product;
    quantity: number;
}

export interface Category {
    "@id": string;
    name: string;
}

export interface CategoriesList {
    member: Category[];
}

export type SortOrder = "default" | "price-asc" | "price-desc";
