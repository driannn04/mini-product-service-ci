export type Product = {
	id: number;
	name: string;
	price: number;
	stock: number;
};

export function total(price: number, qty: number): number {
	return price * qty;
}

export function formatRupiah(amount: number): string {
	return `Rp${amount.toLocaleString("id-ID")}`;
}

export function isInStock(product: Product): boolean {
	return product.stock > 0;
}

const   productName="Keyboard"
