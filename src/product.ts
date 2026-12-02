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

export const sample: Product = { id: 1, name: 'Keyboard', price: '150000', stock: 1 };
