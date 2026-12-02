import { expect, test } from "bun:test";
import { findProduct, formatRupiah, total } from "../src/product";
import { products } from "../src/products";

test("total mengalikan harga dan jumlah", () => {
	expect(total(150000, 2)).toBe(300000);
});

test("formatRupiah menambahkan prefix Rp", () => {
	expect(formatRupiah(1500000)).toContain("Rp");
});

test("findProduct mencari produk berdasarkan id", () => {
	expect(findProduct(products, "PROD-001")?.name).toBe(
		"Mechanical Keyboard Pro X",
	);
	expect(findProduct(products, "TIDAK-ADA")).toBeUndefined();
});

test("semua produk punya id unik dan harga angka positif", () => {
	const ids = products.map((p) => p.id);
	expect(new Set(ids).size).toBe(ids.length);
	for (const p of products) {
		expect(typeof p.price).toBe("number");
		expect(p.price).toBeGreaterThan(0);
	}
});
