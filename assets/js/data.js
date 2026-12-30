// Katalog Produk & Spesifikasi Teknis - Berkah Jaya Las & Konstruksi
const DEFAULT_PRODUCTS = [
  {
    id: "BJ-PGR-01",
    name: "Pagar Minimalis Hollow 4x6 / 4x4 (Finishing Epoxy & Spray Gun)",
    category: "Pagar & Pintu",
    price: 650000,
    oldPrice: 750000,
    rating: 4.9,
    reviews: 128,
    stock: 25,
    badge: "Best Seller",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80",
    description: "Pagar minimalis fabrikasi bengkel Berkah Jaya dengan frame utama hollow 4x6 atau 4x4 cm (tebal 1,2-1,6 mm) dan jari-jari 2x4 atau 2x2 cm (jarak 5-10 cm). Las digerinda rata, dempul besi, cat dasar Zinc Chromate/Epoxy, dan top coat spray gun.",
    specs: [
      "Frame utama: Hollow 4x6 / 4x4 cm (1,2 - 1,6 mm)",
      "Isian/jari-jari: Hollow 2x4 / 2x2 cm (jarak 5-10 cm)",
      "Finishing: Gerinda rata, dempul besi, epoxy & spray gun",
      "Satuan estimasi: per m² (survei & ukur lokasi gratis)"
    ]
  },
  {
    id: "BJ-PGR-02",
    name: "Pagar Woodplank / GRC (Conwood, Shera Plank, Lisplank GRC)",
    category: "Pagar & Pintu",
    price: 780000,
    oldPrice: 890000,
    rating: 4.8,
    reviews: 94,
    stock: 20,
    badge: "Estetik",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80",
    description: "Kombinasi rangka besi anti-karat dengan papan Conwood, Shera Plank, atau Lisplank GRC (lebar 10, 15, atau 20 cm; tebal 8-10 mm). Dipasang dengan sekrup self-drilling kepala dibenamkan dan ditutup dempul rapi.",
    specs: [
      "Media papan: Conwood / Shera Plank / Lisplank GRC (8-10 mm)",
      "Lebar papan: 10, 15, atau 20 cm",
      "Teknik pasang: Self-drilling screw + dempul rata",
      "Primer anti-karat & cat akhir sesuai request"
    ]
  },
  {
    id: "BJ-PGR-03",
    name: "Pagar Cutting Laser Plat Besi / Galvanis 1,8 - 3 mm",
    category: "Pagar & Pintu",
    price: 1150000,
    oldPrice: 1350000,
    rating: 4.9,
    reviews: 67,
    stock: 15,
    badge: "Custom",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
    description: "Pagar motif cutting laser presisi menggunakan plat besi atau galvanis 1,8-3 mm agar tidak melengkung. Dipasang dengan tack weld dari belakang ke frame hollow atau sistem clamp/baut.",
    specs: [
      "Ketebalan plat: 1,8 mm - 3 mm (besi/galvanis)",
      "Pemasangan: Tack weld belakang / clamp & baut",
      "Finishing: Zinc Chromate/Epoxy + spray gun",
      "Bisa custom motif modern & geometris"
    ]
  },
  {
    id: "BJ-PGR-04",
    name: "Paket Komponen Mekanis Gerbang (Rel Siku, Roda Bubut & Aksesoris)",
    category: "Pagar & Pintu",
    price: 950000,
    oldPrice: 1100000,
    rating: 4.8,
    reviews: 53,
    stock: 30,
    badge: "Heavy Duty",
    unit: "set",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=80",
    description: "Rel bawah besi siku 4x4 atau 5x5 cm + besi beton as 12-16 mm, roda pagar 6/8/10 cm (rel siku/V, besi bubut atau nylon), stopper atas/bawah, bracket roda atas, engsel bubut 3/4-1 inch, dan rumah kunci tanam.",
    specs: [
      "Rel bawah: Siku 4x4/5x5 cm + as beton 12-16 mm",
      "Roda: 6, 8, atau 10 cm (besi bubut / nylon)",
      "Aksesoris: Stopper, bracket atas, engsel bubut 3/4-1 inch",
      "Termasuk rumah gembok / kunci tanam"
    ]
  },
  {
    id: "BJ-KNP-01",
    name: "Kanopi Single Frame Hollow (Bentang <= 3m, Spandek / Alderon)",
    category: "Kanopi",
    price: 480000,
    oldPrice: 560000,
    rating: 4.9,
    reviews: 210,
    stock: 35,
    badge: "Terlaris",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80",
    description: "Kanopi single frame tiang hollow 4x6 / 4x8 cm dan rangka atap 4x6 cm untuk bentangan <= 3 meter. Jarak reng/gording 60-80 cm dengan sekrup roofing ring karet anti-bocor.",
    specs: [
      "Tiang: Hollow 4x6 / 4x8 cm; Rangka: Hollow 4x6 cm",
      "Jarak gording: +- 60-80 cm (Spandek/Alderon)",
      "Sekrup roofing dengan seal karet anti-bocor",
      "Opsional talang air & downspout menyatu tiang"
    ]
  },
  {
    id: "BJ-KNP-02",
    name: "Kanopi Double Frame Kremona (Bentang 4-6m, Solarflat / Tempered)",
    category: "Kanopi",
    price: 890000,
    oldPrice: 1050000,
    rating: 4.9,
    reviews: 88,
    stock: 18,
    badge: "Tahan Lendut",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=700&q=80",
    description: "Rangka bertumpuk Kremona dengan pengaku vertikal/diagonal hollow 4x4 cm untuk bentangan 4-6 meter. Mendukung Solarflat/Solartuff (list H/strip + ruang muai) atau Kaca Tempered (rubber tape + sealant netral).",
    specs: [
      "Struktur: Double Frame Kremona + bracing 4x4 cm",
      "Jarak gording: 50-60 cm (kaca) / 60-80 cm (atap)",
      "Drainase: Talang seng/galvalum/PVC + downspout",
      "Cat dasar Epoxy + spray gun anti-karat"
    ]
  },
  {
    id: "BJ-TRS-01",
    name: "Tralis Jendela Besi Nako / Beton Polos (Kupingan & Dynabolt)",
    category: "Trallis & Pengaman",
    price: 420000,
    oldPrice: 490000,
    rating: 4.8,
    reviews: 152,
    stock: 40,
    badge: "Pengaman",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=700&q=80",
    description: "Tralis jendela frame siku 2x2 / 3x3 cm atau plat strip 2,5-3 cm dengan isian besi nako 10-12 mm atau beton polos 10 mm. Kupingan 4 sudut siap sekrup kusen atau dynabolt tembok.",
    specs: [
      "Frame: Siku 2x2 / 3x3 cm atau plat strip 2,5-3 cm",
      "Isian: Nako 10-12 mm atau besi beton polos 10 mm",
      "Pasang: Kupingan 4 sudut + dynabolt/sekrup",
      "Finishing Epoxy anti-karat & cat semprot"
    ]
  },
  {
    id: "BJ-TRS-02",
    name: "Pintu Kasa Nyamuk / Pintu Tralis Baja Powder Coating",
    category: "Trallis & Pengaman",
    price: 1650000,
    oldPrice: 1900000,
    rating: 4.7,
    reviews: 74,
    stock: 16,
    badge: "Anti Nyamuk",
    unit: "unit",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80",
    description: "Pintu pengaman dengan kasa baja stainless atau carbon steel powder coating hitam/putih, kunci pelor/handle tipis, selot atas-bawah, dan opsi door closer.",
    specs: [
      "Kasa: Stainless / carbon steel powder coating",
      "Pengunci: Handle tipis/pelor + selot atas-bawah",
      "Opsi tambahan: Door closer",
      "Ukuran menyesuaikan kusen pintu"
    ]
  },
  {
    id: "BJ-TRS-03",
    name: "Kerangkeng Pengaman Box AC & Tabung Gas (Siku 3x3 + Beton)",
    category: "Trallis & Pengaman",
    price: 850000,
    oldPrice: 980000,
    rating: 4.8,
    reviews: 61,
    stock: 22,
    badge: "Akses Servis",
    unit: "unit",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80",
    description: "Kerangkeng model box rangka siku 3x3 cm dengan isian besi beton 8-10 mm, dilengkapi pintu kecil berengsel dan lubang gembok untuk kemudahan servis AC atau penggantian tabung gas.",
    specs: [
      "Rangka box: Besi siku 3x3 cm",
      "Isian: Besi beton 8-10 mm",
      "Pintu servis berengsel + lubang gembok",
      "Lapisan Epoxy + top coat tahan cuaca"
    ]
  },
  {
    id: "BJ-TNG-01",
    name: "Tangga Rebah UNP 100/120 / WF 150 + Railing Hollow 4x4",
    category: "Railing & Tangga",
    price: 1450000,
    oldPrice: 1650000,
    rating: 4.9,
    reviews: 83,
    stock: 12,
    badge: "Struktural",
    unit: "m¹",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80",
    description: "Tangga rebah tulang utama UNP 100/120 atau WF 150, trap lebar 25-30 cm, riser 17-20 cm, plat bordes 3-4 mm/kayu/GRC, serta railing tinggi 85-95 cm dengan sambungan sudut 45 derajat.",
    specs: [
      "Stringer: UNP 100/120 atau WF 150",
      "Trap 25-30 cm, riser 17-20 cm, bordes 3-4 mm",
      "Railing: Tinggi 85-95 cm, tiang hollow 4x4 cm",
      "Sambungan sudut 45 deg digerinda mulus"
    ]
  },
  {
    id: "BJ-TNG-02",
    name: "Tangga Putar Tiang Pipa 3-4 Inch + Plat Bordes Bending",
    category: "Railing & Tangga",
    price: 2850000,
    oldPrice: 3200000,
    rating: 4.8,
    reviews: 47,
    stock: 9,
    badge: "Hemat Ruang",
    unit: "m¹",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80",
    description: "Tangga putar hemat ruang dengan tiang senter pipa hitam/galvanis 3-4 inch (tebal >= 2,5-3 mm), base plate + dynabolt, dan anak tangga plat bordes bending anti-lendut.",
    specs: [
      "Tiang senter: Pipa 3-4 inch (tebal >= 2,5-3 mm)",
      "Angkur: Base plate + dynabolt lantai & dak",
      "Pijakan: Plat bordes segitiga/trapesium bending",
      "Cat dasar anti-karat + top coat spray gun"
    ]
  },
  {
    id: "BJ-MZN-01",
    name: "Lantai Mezzanine WF 150/200 atau CNP Dobel + Joist 4x6/5x10",
    category: "Mezzanine & Rangka",
    price: 1650000,
    oldPrice: 1900000,
    rating: 5.0,
    reviews: 109,
    stock: 10,
    badge: "Proyek Utama",
    unit: "m²",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
    description: "Konstruksi mezzanine balok induk WF 150/200 atau CNP dobel (box), joist hollow 4x6 atau 5x10 cm (1,6-2 mm) jarak 40-60 cm, base plate 6-8 mm dengan angkur/dynabolt M10/M12.",
    specs: [
      "Balok induk: WF 150/200 atau CNP dobel",
      "Joist: Hollow 4x6 / 5x10 cm (jarak 40-60 cm)",
      "Pengunci dinding: Base plate 6-8 mm + M10/M12",
      "Siap dikombinasikan lantai decking/GRC/kayu"
    ]
  },
  {
    id: "BJ-MZN-02",
    name: "Menara Toren Air Siku 4x4/5x5 + X-Bracing & Dudukan Rapat",
    category: "Mezzanine & Rangka",
    price: 2400000,
    oldPrice: 2750000,
    rating: 4.8,
    reviews: 64,
    stock: 14,
    badge: "Anti Goyang",
    unit: "unit",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=700&q=80",
    description: "Menara toren air kaki siku 4x4 / 5x5 cm (>= 4 mm) atau pipa 2 inch, X-bracing di tiap tingkat agar stabil saat penuh air, serta dudukan atas rapat (jarak +- 15-20 cm).",
    specs: [
      "Kaki: Siku 4x4/5x5 cm (>= 4 mm) atau pipa 2 inch",
      "Pengaku: X-bracing tiap tingkat",
      "Dudukan atas: Jarak besi +- 15-20 cm",
      "Cat dasar Epoxy + top coat tahan cuaca"
    ]
  },
  {
    id: "BJ-FRN-01",
    name: "Furnitur Industrial Kaki Hollow 2x2/3x3/4x4 + Rubber Adjuster",
    category: "Furnitur Industrial",
    price: 720000,
    oldPrice: 850000,
    rating: 4.8,
    reviews: 91,
    stock: 30,
    badge: "Cafe & Kantor",
    unit: "set",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
    description: "Kaki meja & kursi industrial hollow 2x2, 3x3, atau 4x4 cm (1,2-1,4 mm) dengan tutup kaki karet/adjuster anti-gores dan plat kupingan baut tapping kayu agar mudah dibongkar-pasang.",
    specs: [
      "Material: Hollow 2x2 / 3x3 / 4x4 cm (1,2-1,4 mm)",
      "Kaki bawah: Rubber adjuster / sepatu anti-gores",
      "Top plate: Kupingan baut tapping knockdown",
      "Finishing: Zinc Chromate/Epoxy + spray gun"
    ]
  }
];

const STORE_CONFIG = {
  storeName: "Berkah Jaya",
  domainSuffix: ".las",
  whatsappNumber: "6282130592290", // WA utama Berkah Jaya (format 62...)
  whatsappAlt: "6281320221505",   // WA Business alternatif
  address: "Jl. Sukasari No.113, Cimari, Kec. Cikoneng, Kab. Ciamis, Jawa Barat 46261",
  locationText: "Ciamis, Bekasi & Jabodetabek"
};
