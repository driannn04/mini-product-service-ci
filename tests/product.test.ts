import { expect, test } from "bun:test";
import { formatRupiah, isInStock, total } from "../src/product";

test("total mengalikan harga dan jumlah", () => {
	expect(total(150000, 2)).toBe(300000);
});

test("formatRupiah menambahkan prefix Rp", () => {
	expect(formatRupiah(1000)).toContain("Rp");
});

test("isInStock true bila stok > 0", () => {
	expect(isInStock({ id: 1, name: "Mouse", price: 75000, stock: 3 })).toBe(
		true,
	);
	expect(isInStock({ id: 2, name: "Mouse", price: 75000, stock: 0 })).toBe(
		false,
	);
});
