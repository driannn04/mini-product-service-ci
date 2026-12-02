import type { Product } from "./product";

// Data Produk dengan gambar asli (URL dari Unsplash)
export const products: Product[] = [
	{
		id: "PROD-001",
		name: "Mechanical Keyboard Pro X",
		price: 1500000,
		category: "Electronics",
		description:
			"Keyboard mekanikal dengan switch red linear dan RGB lighting yang mulus.",
		imageUrl:
			"https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
	},
	{
		id: "PROD-002",
		name: "Wireless Ergonomic Mouse",
		price: 750000,
		category: "Accessories",
		description:
			"Mouse nirkabel dengan desain ergonomis untuk kenyamanan kerja maksimal.",
		imageUrl:
			"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
	},
	{
		id: "PROD-003",
		name: "Noise Cancelling Headphones",
		price: 2300000,
		category: "Audio",
		description:
			"Headphone over-ear dengan fitur active noise cancelling kelas atas.",
		imageUrl:
			"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80",
	},
	{
		id: "PROD-004",
		name: "Ultrawide Monitor 34 inch",
		price: 5500000,
		category: "Electronics",
		description:
			"Layar lengkung 144Hz untuk pengalaman kerja dan gaming terbaik.",
		imageUrl:
			"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
	},
];
