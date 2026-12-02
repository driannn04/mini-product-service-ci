export type Product = {
	id: string;
	name: string;
	price: number;
	category: string;
	description: string;
	imageUrl: string;
};

export function total(price: number, qty: number): number {
	return price * qty;
}

export function formatRupiah(amount: number): string {
	return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function findProduct(list: Product[], id: string): Product | undefined {
	return list.find((p) => p.id === id);
}
