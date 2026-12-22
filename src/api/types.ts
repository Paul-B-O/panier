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
}

export interface ProductsList {
    member: Product[];
}

export interface CartLine {
    product: Product;
    quantity: number;
}
