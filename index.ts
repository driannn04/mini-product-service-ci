type Product = {
	id: string;
	name: string;
	price: number;
	category: string;
	description: string;
	imageUrl: string;
};

// Data Produk dengan gambar asli (URL dari Unsplash)
const products: Product[] = [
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

// Tampilan HTML (Frontend)
const htmlView = `
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mini Store</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 font-sans">
    <!-- Navbar -->
    <nav class="bg-white shadow-sm mb-8">
        <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-gray-800">🛒 Mini<span class="text-blue-600">Store</span></h1>
            <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">Docker + Bun Edition</span>
        </div>
    </nav>

    <!-- Kontainer Produk -->
    <div class="max-w-6xl mx-auto px-4">
        <div id="product-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-10">
            <p class="text-gray-500">Memuat produk...</p>
        </div>
    </div>

    <!-- Script mengambil data dari API lokal -->
    <script>
        async function fetchProducts() {
            try {
                // Memanggil endpoint JSON API kita sendiri
                const response = await fetch('/products');
                const products = await response.json();
                
                const grid = document.getElementById('product-grid');
                grid.innerHTML = products.map(p => \`
                    <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <img src="\${p.imageUrl}" alt="\${p.name}" class="w-full h-48 object-cover">
                        <div class="p-5">
                            <span class="text-xs font-bold text-blue-600 uppercase tracking-wider">\${p.category}</span>
                            <h3 class="mt-1 text-lg font-bold text-gray-900 leading-tight">\${p.name}</h3>
                            <p class="mt-2 text-gray-500 text-sm line-clamp-2">\${p.description}</p>
                            <div class="mt-5 flex items-center justify-between">
                                <span class="text-xl font-extrabold text-gray-900">Rp \${p.price.toLocaleString('id-ID')}</span>
                            </div>
                            <button class="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                                Tambah ke Keranjang
                            </button>
                        </div>
                    </div>
                \`).join('');
            } catch (error) {
                console.error("Gagal memuat produk", error);
            }
        }
        fetchProducts();
    </script>
</body>
</html>
`;

Bun.serve({
	hostname: "0.0.0.0",
	port: 3000,
	fetch(request) {
		const url = new URL(request.url);

		// 1. Jika buka /products, kembalikan data JSON (API Backend)
		if (url.pathname === "/products") {
			return Response.json(products);
		}

		// 2. Jika buka halaman utama (/), kembalikan desain HTML (Frontend)
		if (url.pathname === "/") {
			return new Response(htmlView, {
				headers: { "Content-Type": "text/html" },
			});
		}

		return new Response("Not Found", { status: 404 });
	},
});
