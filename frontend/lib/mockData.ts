export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image_url: string;
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
}

export interface Order {
    id: number;
    date: string;
    total_amount: number;
    status: string;
}
