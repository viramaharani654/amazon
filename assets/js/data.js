// Data Default Katalog Produk Marketplace
const DEFAULT_PRODUCTS = [
  {
    id: "PRD-001",
    name: "Laptop Ultrabook Pro 14 Inch Core i7 16GB RAM 512GB SSD",
    category: "Elektronik",
    price: 12499000,
    oldPrice: 14200000,
    rating: 4.8,
    reviews: 342,
    stock: 15,
    badge: "Terlaris",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
    description: "Laptop tipis dan ringan dengan bodi aluminium premium, layar IPS Full HD anti-glare, baterai tahan hingga 12 jam, cocok untuk kerja profesional dan multitasking berat.",
    specs: ["Prosesor Intel Core i7 Gen-13", "RAM 16GB LPDDR5", "Storage 512GB NVMe SSD", "Layar 14 Inch FHD IPS", "Garansi Resmi 2 Tahun"]
  },
  {
    id: "PRD-002",
    name: "Headphone Wireless Noise Cancelling ANC Studio Max",
    category: "Elektronik",
    price: 1450000,
    oldPrice: 1990000,
    rating: 4.7,
    reviews: 518,
    stock: 28,
    badge: "Diskon 27%",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Nikmati kualitas audio jernih dengan teknologi Active Noise Cancelling generasi terbaru, bantalan telinga empuk, serta daya tahan baterai hingga 40 jam.",
    specs: ["Bluetooth 5.3 Multipoint", "Active Noise Cancelling (ANC)", "Baterai 40 Jam + Fast Charging", "Built-in Dual Mic Jernih"]
  },
  {
    id: "PRD-003",
    name: "Smartwatch Sport GPS AMOLED Tahan Air 5ATM",
    category: "Gadget & Aksesoris",
    price: 899000,
    oldPrice: 1250000,
    rating: 4.6,
    reviews: 215,
    stock: 40,
    badge: "Pilihan Editor",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
    description: "Jam tangan pintar dengan layar AMOLED cerah, pemantau detak jantung 24 jam, SpO2, GPS terintegrasi, dan lebih dari 100 mode olahraga.",
    specs: ["Layar 1.43 Inch AMOLED", "Waterproof 5ATM", "100+ Mode Olahraga & GPS", "Baterai Tahan 14 Hari"]
  },
  {
    id: "PRD-004",
    name: "Mesin Kopi Espresso Otomatis Barista Home 15 Bar",
    category: "Rumah & Dapur",
    price: 2350000,
    oldPrice: 2890000,
    rating: 4.9,
    reviews: 184,
    stock: 10,
    badge: "Promo Spesial",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80",
    description: "Seduh espresso, cappuccino, dan latte ala kafe langsung di rumah dengan pompa tekanan 15 bar dan steam wand pembuih susu stainless steel.",
    specs: ["Tekanan Pompa 15 Bar Italia", "Tangki Air 1.5 Liter", "Steam Wand Frother", "Daya 1100W Hemat Listrik"]
  },
  {
    id: "PRD-005",
    name: "Kursi Kerja Ergonomis Mesh Sandaran Tinggi & Lumbar Support",
    category: "Kantor & Furnitur",
    price: 1680000,
    oldPrice: 2100000,
    rating: 4.7,
    reviews: 412,
    stock: 19,
    badge: "Hemat 20%",
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=600&q=80",
    description: "Kursi kantor ergonomis dengan jaring breathable anti-gerah, penyangga pinggang adaptif, sandaran kepala adjustable, dan hidrolik kelas 4.",
    specs: ["Bahan Breathable Mesh Premium", "3D Adjustable Armrest", "Beban Maksimal 150 Kg", "Roda PU Silent Anti-Gores"]
  },
  {
    id: "PRD-006",
    name: "Sepatu Lari Pria & Wanita Ultra Cushion Breathable",
    category: "Fashion & Olahraga",
    price: 549000,
    oldPrice: 799000,
    rating: 4.6,
    reviews: 629,
    stock: 55,
    badge: "Flash Sale",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    description: "Sepatu lari super ringan dengan bantalan empuk responsif untuk lari jarak jauh maupun aktivitas harian, upper rajut sirkulasi udara optimal.",
    specs: ["Outsole Karet Anti-Slip", "Midsole High-Rebound Foam", "Berat Hanya 230 Gram", "Ukuran 38 - 44 Tersedia"]
  },
  {
    id: "PRD-007",
    name: "Bor Listrik Cordless Impact Drill 20V Brushless + 2 Baterai",
    category: "Perkakas & Industri",
    price: 975000,
    oldPrice: 1350000,
    rating: 4.9,
    reviews: 295,
    stock: 22,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600",
    description: "Mesin bor baterai brushless bertenaga tinggi untuk besi, kayu, dan tembok beton ringan. Dilengkapi koper penyimpanan dan 24 mata bor.",
    specs: ["Motor Brushless 20V Max", "Torsi Maksimal 55 Nm", "2x Baterai Li-Ion 2.0Ah", "Bonus Koper & Set Mata Bor"]
  },
  {
    id: "PRD-008",
    name: "Kamera Mirrorless 4K Kit Lensa 15-45mm Vlog & Konten",
    category: "Elektronik",
    price: 8450000,
    oldPrice: 9500000,
    rating: 4.8,
    reviews: 127,
    stock: 8,
    badge: "Terbatas",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    description: "Kamera mirrorless ringkas dengan sensor APS-C 24.2MP, perekaman video 4K tajam, layar sentuh flip, dan autofocus deteksi mata super cepat.",
    specs: ["Sensor APS-C 24.2 Megapixel", "Video 4K UHD & Full HD 120fps", "Layar Flip Touch Screen", "Wi-Fi & Bluetooth Transfer"]
  }
];

const STORE_CONFIG = {
  storeName: "AmazStore",
  domainSuffix: ".id",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp Anda (format 62...)
  locationText: "Indonesia"
};
