const PRODUCTS = [


  // Tier S: 6,56jt, prosesor sama kayak ThinkPad T14 Gen 2 Ryzen 5, SSD 512GB, RAM 2 slot SODIMM. Varian 256GB (5,89jt) habis di Gugel 24 Des 2026, sementara pakai 512GB. ThinkPad L14 Gen 2 Ryzen 7 256GB (6,46jt, S) lebih murah dan lebih kenceng, tapi keputusan Rio 24 Des 2026: tetap S dan tetap Pilihan Mimin karena SSD 512GB itu nilai plus
  {
    id: 2026111001,
    name: "ThinkPad L14 Gen 2 Ryzen 5 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 6560000,
    specs: [
      "AMD Ryzen 5 Pro 5650U",
      "Radeon Vega 7",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1qdTPZ18IV",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "L14 G2/ R5-5650U"], ["RAM / SSD", "16GB / 512GB"]],
    image:    "./LAPTOP 5 JUTA/ThinkPad L14 Gen 2 Ryzen 5 5 Juta.webp"
  },

    {
    id: 10123232,
    name: "ThinkPad X13 Gen 1 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 4690000,
    specs: [
      "AMD Ryzen 5 Pro 4650U",
      "Radeon Vega 6",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/AKc8Wy3Nzv",
    toko: "WDComputer.id",
    pilihUtama: [["Type Laptop", "X13 G1 Ryzen 5 16 Gb"], ["STORAGE", "SSD 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/1gLCMOcDJb", harga: 5230000, toko: "M6 Store", varian: "SSD 512GB", pilih: [["SERI&PROCESSOR", "X13 G1 R5/4650U PRO"], ["RAM&SSD", "16GB+512GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/thinkpad x13.webp"
  },

          {
    id: 225,
    name: "ThinkPad T14 Gen 2 Ryzen 5 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 6180000,
    specs: [
      "AMD Ryzen 5 Pro 5650U",
      "Radeon Vega 7",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7689440374204501255",
    shopUrl:  "https://s.shopee.co.id/1qdnXmGsXD",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "T14 G2/ R5-5650U"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/1gL3AnMTkJ", harga: 5959000, toko: "MBM Tech Store", pilih: [["Type", "GEN 2 RYZEN 5"], ["RAM & SSD", "16GB/256GB SSD"]] }
    ],
    image:    "./LAPTOP 5 JUTA/thinkpad t.webp"
  },

        {
    id: 11,
    name: "HP Elitebook 845 G8 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 6275000,
    specs: [
      "AMD Ryzen 5 Pro 5650U",
      "Radeon Vega 7",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/9KjE5sCWPJ",
    toko:     "Gugel Laptop",
    pilihUtama: [["Konfigurasi", "G8 / R5 PRO 5650U"], ["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 5 JUTA/HP Elitebook 845 G8.webp"
  },

    {
    id: 19,
    name: "ThinkPad T14 Gen 2 MX450",
    category: "bekas",
    tier: "S",
    sold_out: true,
    alternatif: 2026112003,
    alternatif_alasan: "Gen 1 dengan dGPU MX330, lebih murah",
    price: 6145000,
    specs: [
      "Intel Core i5-1135G7",
      "Nvidia MX450",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648254926623182098?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/9zyjv8qdQP",
    toko:     "Electro Com",
    image:    "./LAPTOP 6 JUTA/Thinkpad MX.webp"
  },

  {
    id: 2026102001,
    name: "Advan Pixwar",
    sold_out: true,
    category: "odm",
    tier: "A+",
    price: 11599050,
    specs: [
      "AMD Ryzen 7 6800H",
      "Radeon 680M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/8fTHLUPV9n",
    image:    "./LAPTOP 11 JUTA/Advan Pixwar 11 Juta.webp"
  },


    // Tier S: Prosesor dan iGPU Radeon 680M sama kayak ThinkPad T14s Gen 3 Ryzen 7 (9,65jt, S), tapi 1,53jt lebih murah dengan bodi 13 inci yang lebih ringkas
  {
    id: 2026111401,
    name: "ThinkPad X13 Gen 3 Ryzen 7",
    sold_out: true,
    alternatif: 13249,
    alternatif_alasan: "Prosesor satu generasi, lebih murah",
    category: "bekas",
    tier: "S",
    price: 8881000,
    specs: [
      "AMD Ryzen 7 Pro 6850U",
      "AMD Radeon 680M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9AQB8yTlVj",
    toko: "GudangLaptopBTM",
    image:    "./LAPTOP 7 JUTA/ThinkPad X13 Gen 3 Ryzen 7 7 Juta.webp"
  },

  // Tier A+: Prosesor i5-1345U generasi 13 di bodi Latitude seri 7000 13 inci. Tapi Dell Latitude 7330 i7 (7,03jt, S) cuma 462 ribu lebih mahal dengan RAM 32GB dan prosesor i7
  {
    id: 2026111402,
    name: "Dell Latitude 7340",
    category: "bekas",
    tier: "A+",
    sold_out: true,
    alternatif: 2026102302,
    alternatif_alasan: "i5 gen 12 dan layar 14 inci, lebih murah",
    price: 6564000,
    specs: [
      "Intel Core i5-1345U",
      "Intel Iris Xe",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3g5Eawdbpn",
    toko: "Letopgars",
    image:    "./LAPTOP 6 JUTA/Dell Latitude 7340 6 Juta.webp"
  },

  // Tier A+: 6,1 juta, 2 in 1 aluminium dengan i5-1145G7. Gak dibandingin ke laptop biasa
  {
    id: 2026111403,
    name: "Dell Latitude 9420 2 in 1",
    category: "bekas",
    tier: "A+",
    price: 6085000,
    specs: [
      "Intel Core i5-1145G7",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6fjj816y2B",
    toko:     "M6 Store",
    pilihUtama: [["Processor", "9420 2 in1 i5-11"], ["Ram & SSD", "16GB + 256GB"]],
    image:    "./LAPTOP 5 JUTA/Dell Latitude 9420 2 in 1 5 Juta.webp"
  },

  // Tier A+: iGPU Iris Xe cuma unggul tipis, tapi CPU 4 core kalah jauh dari ThinkPad X13 Gen 1 (4,56jt, S) yang 476 ribu lebih murah
  {
    id: 2026111404,
    name: "Dell Latitude 7420",
    category: "bekas",
    tier: "A+",
    price: 5230000,
    specs: [
      "Intel Core i5-1145G7",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6VPPyFN6FA",
    toko: "Jaya Computer",
    pilihUtama: [["Processor", "i5 Gen 11"], ["Ram & Ssd", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/40iI836eX3", harga: 5265000, toko: "Glory Computer", pilih: [["Processor", "i5 Gen 11"], ["Ram & SSD", "16GB / 256GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/Dell Latitude 7420 4 Juta.webp"
  },

  // Tier S: Xeon dan Quadro M1200 di 5 jutaan dengan bodi tipis. ThinkPad P51 M2200 (6,08jt, A+) GPU-nya lebih kuat, tapi 950 ribu lebih mahal dan bodinya jauh lebih tebal
  {
    id: 2026111405,
    name: "HP ZBook Studio G4 (TEKNIK)",
    sold_out: true,
    alternatif: 23564,
    alternatif_alasan: "Prosesor lebih baru dan bodi lebih ringan",
    category: "bekas",
    tier: "S",
    price: 5126000,
    specs: [
      "Intel Xeon E3-1505M v5",
      "Nvidia Quadro M1200 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9fMRk12Huj",
    toko: "GudangLaptopBTM",
    image:    "./LAPTOP 4 JUTA/HP ZBook Studio G4 4 Juta.webp"
  },

  // Tier A+: 4,47jt, Ryzen 7 di bodi 13 inci. ThinkPad X13 Gen 1 (4,69jt, S) cuma 220 ribu lebih mahal dengan multi core 1,7x lebih kenceng
  {
    id: 2026111406,
    name: "ThinkPad X395 Ryzen 7",
    category: "bekas",
    tier: "A+",
    price: 4470000,
    specs: [
      "AMD Ryzen 7 Pro 3700U",
      "AMD Radeon Vega 10",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9zzI8oEJRT",
    toko: "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "R7 PRO 3700U"], ["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 4 JUTA/ThinkPad X395 Ryzen 7 4 Juta.webp"
  },

  {
    id: 2026102004,
    name: "Axioo Pongo 735 (PILIHAN MIMIN)",
    sold_out: true,
    category: "odm",
    tier: "S",
    price: 14763650,
    specs: [
      "Intel Core i7-13620H",
      "Nvidia GeForce RTX 3050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1gJX0mzipm",
    image:    "./LAPTOP 14 JUTA/Axioo Pongo 735 14 Juta.webp"
  },


  // =====================================================================
// WORKSTATION DAN LAPTOP BISNIS DENGAN dGPU (riset 20 Nov 2026, harga HP)
// Tipe prosesor yang gak ditulis penjual diisi tipe yang paling umum di model itu
// =====================================================================

  // Tier A: Per 4 Des link termurah (Redstar) varian i7-8th, 4,28jt. Masih Gen 8, sementara ThinkPad L14 Gen 1 Intel (4,10jt, S) lebih murah dengan Gen 10. Tipe prosesor diasumsikan i5-8265U (listing cuma nulis i5 Gen 8). Laptop laris nomor 5 di laporan pesanan Okt-Nov
  {
    id: 2026112301,
    name: "ThinkPad T490",
    category: "bekas",
    tier: "A",
    price: 4461000,
    specs: [
      "Intel Core i5-8265U",
      "Intel UHD 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1gKOvJndiv",
    toko:     "GudangLaptopBTM JKT",
    pilihUtama: [["PROC", "i5 GEN 8 NO Touch"], ["Konfigurasi", "RAM 16/ 256 GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/2BGwACIfvf", harga: 4280000, toko: "Redstar Electronic", varian: "T490 i7-8th", pilih: [["Type", "T490 i7 8th (NON TS)"], ["Kapasitas", "16GB/256SSD"]] },
      { url: "https://s.shopee.co.id/5LDhI6lSiL", harga: 4613000, toko: "LockStore", pilih: [["Type", "T490 i5 Gen 8"], ["KAPASITAS", "16GB SSD 256GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/ThinkPad T490 4 Juta.webp"
  },
  // Tier B+: 4,66jt, hampir seharga ThinkPad X13 Gen 1 (4,69jt, S) yang multi core-nya 2x. Dell Latitude 5400 (3,76jt, S) juga 14 inci 2 slot RAM dan jauh lebih murah
  {
    id: 2026120401,
    name: "ThinkPad L14 Gen 1 Intel",
    category: "bekas",
    tier: "B+",
    price: 4657000,
    specs: [
      "Intel Core i5-10210U",
      "Intel UHD Graphics",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2gDaMda8K1",
    toko:     "Electro Com",
    pilihUtama: [["Tipe", "L14 G1 i5 Gen10"], ["Kapasitas", "RAM 16GB SSD 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/2qX0YwZUz2", harga: 4850000, toko: "Gugel Laptop", pilih: [["Seri/Processor", "L14 G1/ i5-10th"], ["RAM / SSD", "16GB / 256GB"]] },
      { url: "https://s.shopee.co.id/3B9qxYYEJ8", harga: 4969000, toko: "WDComputer.id", pilih: [["Type Laptop", "L14 I I5 Gen 10"], ["Spesifikasi", "16 GB I 256 GB"]] },
      { url: "https://s.shopee.co.id/7fcGJpTKqr", harga: 4850000, toko: "LockStore", pilih: [["RAM&SSD", "16GB SSD 256GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/ThinkPad L14 Gen 1 Intel 4 Juta.webp"
  },
  // Tier A+: Intel Gen 11 + RAM 16GB + layar 13,3 inci Full HD di 4,38jt. Lebih murah 189 ribu dari ThinkPad X13 Gen 1 (4,56jt, S) tapi prosesornya kalah (sekitar 9.300 vs 11.900 PassMark). Listing cuma nulis i5 Gen 11, diisi i5-1135G7 (paling umum di G83). RAM onboard atau slot belum pasti
  {
    id: 2026120402,
    name: "Toshiba Dynabook G83",
    category: "bekas",
    tier: "A+",
    price: 4375000,
    specs: [
      "Intel Core i5-1135G7",
      "Intel Iris Xe",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/8Krx72j4j8",
    toko:     "M6 Store",
    pilihUtama: [["Konfigurasi", "G83 I5GEN11"], ["SSD-RAM", "16GB/256GB"]],
    image:    "./LAPTOP 4 JUTA/Toshiba Dynabook G83 4 Juta.webp"
  },
  // Tier A: Naik ke 5 juta, lebih mahal dari X13 Gen 1 Ryzen 5 4650U (4,7 juta) yang lebih kenceng
  {
    id: 2026120403,
    name: "ThinkPad L14 Gen 1 Ryzen 5",
    sold_out: true,
    alternatif: 4,
    alternatif_alasan: "Thread prosesor dua kali lebih banyak",
    category: "bekas",
    tier: "A",
    price: 5040000,
    specs: [
      "AMD Ryzen 5 4500U",
      "AMD Radeon Vega 6",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2gDaMerXCt",
    toko:     "AJ Komputer",
    image:    "./LAPTOP 4 JUTA/ThinkPad L14 Gen 1 Ryzen 5 4 Juta.webp"
  },
  // Tier A+: 5,77jt, 14 inci, SSD 512GB, dan 2 slot SODIMM. ThinkPad T14 Gen 2 Ryzen 5 (5,96jt, S) multi core-nya lebih kenceng tapi SSD 256GB | Listing cuma nulis i5 Gen 11, diisi i5-1145G7 (paling umum di 5420)
  {
    id: 2026120404,
    name: "Dell Latitude 5420",
    category: "bekas",
    tier: "A+",
    price: 5773000,
    specs: [
      "Intel Core i5-1145G7",
      "Intel Iris Xe",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7VIq7VZ349",
    toko:     "Electro Com",
    pilihUtama: [["Tipe Layar", "5420 i5 Gen11"], ["Kapasitas", "RAM 16GB SSD 512GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/7fcGJoYPjC", harga: 6750000, toko: "Kings Computer", pilih: [["Processor", "5420 i5Gen11 16/512"]] },
      { url: "https://s.shopee.co.id/7pvgW7XmOF", harga: 6703000, toko: "LockStore", pilih: [["Type", "5420 i5 Gen 11"], ["RAM&SSD", "16 GB SSD 512 GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/Dell Latitude 5420 4 Juta.webp"
  },
  // Tier B+: MX250 kelas paling bawah, dan ThinkPad T495 (4,46jt, S) 385 ribu lebih murah
  {
    id: 2026112001,
    name: "ThinkPad T490 MX250",
    category: "bekas",
    tier: "B+",
    sold_out: true,
    alternatif: 2026112301,
    alternatif_alasan: "Tanpa MX250, lebih murah",
    price: 4843000,
    specs: [
      "Intel Core i5-8265U",
      "Nvidia MX250 2GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7VI7F0MXkt",
    toko: "Electro Com",
    image:    "./LAPTOP 4 JUTA/ThinkPad T490 MX250 4 Juta.webp"
  },

  // Tier A+: Workstation dGPU 4GB termurah, 140 ribu lebih murah dari ZBook Studio G4 (4,94jt, S). Tapi prosesor gen 6 dan bodi tebal
  {
    id: 2026112002,
    name: "ThinkPad P50 M2000M (TEKNIK)",
    sold_out: true,
    category: "bekas",
    tier: "A+",
    price: 4798800,
    specs: [
      "Intel Xeon E3-1535M v5",
      "Nvidia Quadro M2000M 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/80ENq1mwgh",
    toko: "Ari Speed Comp",
    image:    "./LAPTOP 4 JUTA/ThinkPad P50 M2000M 4 Juta.webp"
  },

  // Tier A: dGPU MX330 buat gaming ringan di 5,4jt, tapi skornya setara Iris Xe di Dell Latitude 7420 (5,23jt, A+), dan prosesornya kalah dari T14 Gen 1 Ryzen 5 (5,23jt, S)
  {
    id: 2026112003,
    name: "ThinkPad T14 Gen 1 MX330",
    category: "bekas",
    tier: "A",
    price: 5610000,
    specs: [
      "Intel Core i5-10210U",
      "Nvidia MX330 2GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6fj0FjWB1e",
    toko: "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "G1/ i5-10th+MX330"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/4VeYiy4kWA", harga: 5401000, toko: "Electro Com", pilih: [["Tipe", "T14 G1 i5-10th+MX330"], ["Kapasitas", "RAM 16GB SSD 256GB"]] }
    ],
    image:    "./LAPTOP 5 JUTA/ThinkPad T14 Gen 1 MX330 5 Juta.webp"
  },

  // Tier A+: Quadro M2200 4GB dan i7 gen 7 di 6 jutaan, satu kelas di atas Quadro M1200 punya HP ZBook Studio G4 (5,13jt, S). Tapi bodinya tebal dan berat
  {
    id: 2026112004,
    name: "ThinkPad P51 M2200 (TEKNIK)",
    sold_out: true,
    alternatif: 2026102313,
    alternatif_alasan: "Prosesor lebih baru dan bodi lebih ringan",
    category: "bekas",
    tier: "A+",
    price: 6076000,
    specs: [
      "Intel Core i7-7700HQ",
      "Nvidia Quadro M2200 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2qWHgis0Ob",
    toko: "GudangLaptopBTM",
    image:    "./LAPTOP 5 JUTA/ThinkPad P51 M2200 5 Juta.webp"
  },

  // Tier A: Workstation tipis layar sentuh, tapi Quadro P520 2GB lemah dan prosesornya seri U. ThinkPad P51 M2200 (6,08jt) GPU-nya lebih kuat dan 23 ribu lebih murah
  {
    id: 2026112005,
    name: "ThinkPad P53s (TEKNIK)",
    category: "bekas",
    tier: "A",
    sold_out: true,
    alternatif: 2026102313,
    alternatif_alasan: "Workstation 15 inci, lebih murah",
    price: 6099000,
    specs: [
      "Intel Core i7-8665U",
      "Nvidia Quadro P520 2GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/AUviorT2Q9",
    toko: "Ari Speed Comp",
    image:    "./LAPTOP 5 JUTA/ThinkPad P53s 5 Juta.webp"
  },

  // Tier B+: Varian P15s Gen 1 habis (22 Nov), diganti P14s Gen 1 dari listing yang sama. GPU-nya sama kayak ThinkPad P53s (6,10jt) tapi 697 ribu lebih mahal
  {
    id: 2026112006,
    name: "ThinkPad P14s Gen 1 (TEKNIK)",
    category: "bekas",
    tier: "B+",
    price: 6796000,
    specs: [
      "Intel Core i7-10510U",
      "Nvidia Quadro P520 2GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6AmjewmW4i",
    toko: "Electro Com",
    pilihUtama: [["Tipe", "P14s G1 i7 Gen10"], ["Kapasitas", "RAM 16GB / SSD 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/1LiCm9p1To", harga: 6845000, toko: "Gugel Laptop", pilih: [["Seri/Processor", "G1/ i7-10th +P520"], ["RAM / SSD", "16GB / 256GB"]] }
    ],
    image:    "./LAPTOP 6 JUTA/ThinkPad P14s Gen 1 6 Juta.webp"
  },

  // Tier B: 8,6 juta, padahal P52 P3200 (GPU jauh lebih kuat) cuma 8,4 juta
  {
    id: 2026112007,
    name: "ThinkPad P52 P1000 (TEKNIK)",
    category: "bekas",
    tier: "B",
    price: 8605000,
    specs: [
      "Intel Core i7-8850H",
      "Nvidia Quadro P1000 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/4fyekKVU4J",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "i7-8850H + P1000 4GB"], ["RAM / SSD", "16GB / 512GB"]],
    image:    "./LAPTOP 7 JUTA/ThinkPad P52 P1000 7 Juta.webp"
  },

  // Tier A: Workstation 14 inci tipis dan ringan, tapi Nvidia T500 lemah. ThinkPad P1 Gen 1 (8,23jt, S) cuma 199 ribu lebih mahal dengan Quadro P2000 yang jauh lebih kuat
  {
    id: 2026112008,
    name: "HP ZBook Firefly 14 G8 (TEKNIK)",
    category: "bekas",
    tier: "A",
    price: 8026000,
    specs: [
      "Intel Core i7-1165G7",
      "Nvidia T500 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7VI7FTJUUo",
    toko: "Laptop WA Surabaya",
    pilihUtama: [["PROSESOR", "ZBOOK14 G8 I7 GEN 11"], ["RAM / SSD", "16GB/256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6L6sjJn5aW", harga: 9831000, toko: "GudangLaptopBTM", varian: "SSD 1TB", pilih: [["VARIAN SSD", "RAM 16/ 1 TB SSD"]] }
    ],
    image:    "./LAPTOP 7 JUTA/HP ZBook Firefly 14 G8 7 Juta.webp"
  },

  // Tier A+: 8,22jt, Quadro P2000 di bodi tipis 1,7 kg, SSD 512GB. ThinkPad P52 P3200 (8,41jt, S) GPU-nya 2x lebih kenceng, dan sparepart P1 susah dicari
  {
    id: 2026112009,
    name: "ThinkPad P1 Gen 1 (TEKNIK)",
    category: "bekas",
    tier: "A+",
    price: 8225000,
    specs: [
      "Intel Core i7-8850H",
      "Nvidia Quadro P2000 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/W8Mufe3Te",
    toko: "Gugel Laptop",
    pilihUtama: [["RAM / SSD", "16GB / 512GB"]],
    image:    "./LAPTOP 8 JUTA/ThinkPad P1 Gen 1 8 Juta.webp"
  },

  // Tier A+: Quadro T1000 (setara GTX 1650) dan prosesor gen 9, tapi ThinkPad P52 P3200 (8,42jt) GPU-nya lebih kuat dengan harga hampir sama
  {
    id: 2026112010,
    name: "ThinkPad P53 T1000 (TEKNIK)",
    category: "bekas",
    tier: "A+",
    sold_out: true,
    alternatif: 2026112011,
    alternatif_alasan: "GPU lebih kuat dan lebih murah",
    price: 8406000,
    specs: [
      "Intel Core i7-9750H",
      "Nvidia Quadro T1000 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2BGatlwGla",
    toko: "GudangLaptopBTM",
    image:    "./LAPTOP 8 JUTA/ThinkPad P53 T1000 8 Juta.webp"
  },

  // Tier S: Quadro P3200 6GB (mendekati GTX 1060) di 8 jutaan, GPU terkuat per rupiah di riset workstation. Laptop gaming bekas di harga ini rata-rata GTX 1650
  {
    id: 2026112011,
    name: "ThinkPad P52 P3200 (TEKNIK)",
    category: "bekas",
    tier: "S",
    price: 8415000,
    specs: [
      "Intel Core i7-8850H",
      "Nvidia Quadro P3200 6GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/AKcIcqytnd",
    toko: "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "i7-8850H + P3200 6GB"], ["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 8 JUTA/ThinkPad P52 P3200 8 Juta.webp"
  },

  // Tier A: SSD 1TB dan Quadro P1000, tapi ThinkPad P52 P3200 (8,42jt, S) 86 ribu lebih murah dengan GPU 2 kelas di atas
  {
    id: 2026112012,
    name: "HP ZBook 15 G5 (TEKNIK)",
    category: "bekas",
    tier: "A",
    price: 8501000,
    specs: [
      "Intel Core i7-8750H",
      "Nvidia Quadro P1000 4GB",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1BO3i2pLKI",
    toko: "GudangLaptopBTM",
    pilihUtama: [["Konfigurasi", "RAM 16/1 TB"]],
    image:    "./LAPTOP 8 JUTA/HP ZBook 15 G5 8 Juta.webp"
  },

  // Tier B+: Kemahalan: Nvidia T500 2GB lemah, dan ThinkPad P53 T1000 (8,41jt) GPU-nya jauh lebih kuat tapi 352 ribu lebih murah
  {
    id: 2026112013,
    name: "Dell Precision 3560 (TEKNIK)",
    category: "bekas",
    tier: "B+",
    price: 8758000,
    specs: [
      "Intel Core i7-1165G7",
      "Nvidia T500 2GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2BGatw5QgD",
    toko: "WDComputer.id",
    pilihUtama: [["Spesifikasi", "16 GB I 512 GB NVME"]],
    linkLain: [
      { url: "https://s.shopee.co.id/5VXljpgf7p", harga: 9460000, toko: "LockStore" }
    ],
    image:    "./LAPTOP 8 JUTA/Dell Precision 3560 8 Juta.webp"
  },

  // Tier B+: 9,13jt, prosesor gen 12 tapi Nvidia T550 masih jauh di bawah ThinkPad P52 P3200 (8,41jt, S), dan sparepart paling susah dicari
  {
    id: 2026112014,
    name: "Dell Precision 3470 (TEKNIK)",
    category: "bekas",
    tier: "B+",
    price: 9128000,
    specs: [
      "Intel Core i7-1255U",
      "Nvidia T550 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5AuCTUtl93",
    toko: "RevoComp",
    image:    "./LAPTOP 8 JUTA/Dell Precision 3470 8 Juta.webp"
  },

  // Tier S: Quadro T2000 di bodi tipis Precision seri 5000, harganya sama kayak ThinkPad P1 Gen 2 (9,03jt, S) dan 285 ribu lebih murah dari P53 T2000
  {
    id: 2026112015,
    name: "Dell Precision 5540 (TEKNIK)",
    sold_out: true,
    category: "bekas",
    tier: "S",
    price: 9120000,
    specs: [
      "Intel Core i7-9850H",
      "Nvidia Quadro T2000 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6fj0GJvVVf",
    toko: "LockStore",
    image:    "./LAPTOP 9 JUTA/Dell Precision 5540 9 Juta.webp"
  },

  // Tier A: 9,46jt. ThinkPad P52 P3200 (8,41jt, S) sekitar 1 juta lebih murah dengan GPU lebih kuat
  {
    id: 2026112016,
    name: "ThinkPad P53 T2000 (TEKNIK)",
    category: "bekas",
    tier: "A",
    price: 9460000,
    specs: [
      "Intel Core i7-9750H",
      "Nvidia Quadro T2000 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7puxeW6LwY",
    toko: "Gugel Laptop",
    pilihUtama: [["RAM / SSD", "16GB / 512GB"]],
    image:    "./LAPTOP 9 JUTA/ThinkPad P53 T2000 9 Juta.webp"
  },

  // Tier A: 10,59jt. ThinkPad P15v Gen 3 (10,69jt, A+) hampir seharga, prosesor lebih kenceng dan 600 gram lebih ringan. Kelebihannya 4 slot RAM
  {
    id: 2026112017,
    name: "ThinkPad P15 Gen 2 (TEKNIK)",
    category: "bekas",
    tier: "A",
    price: 10591000,
    specs: [
      "Intel Core i7-11800H",
      "Nvidia Quadro T1200 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1qdkVXANql",
    toko: "GudangLaptopBTM",
    pilihUtama: [["VARIAN SPEC", "RAM 16/512 GB SSD"]],
    image:    "./LAPTOP 10 JUTA/ThinkPad P15 Gen 2 10 Juta.webp"
  },

  // =====================================================================
// LAPTOP GAMING BEKAS 7–10 JUTA (riset 5 Nov 2026, harga HP)
// =====================================================================

  // Tier A+: Model beda dari Acer Nitro 5 AN515-55 (7,43jt, A+) dan RAM udah 16GB. GPU GTX 1650 sedikit di bawah GTX 1650 Ti punya Nitro 5
  {
    id: 2026110501,
    name: "HP Pavilion Gaming 15-dk0",
    sold_out: true,
    category: "bekas",
    tier: "A+",
    price: 7536000,
    specs: [
      "Intel Core i7-9750H",
      "Nvidia GeForce GTX 1650 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/8pn6osF2Ip",
    image:    "./LAPTOP 7 JUTA/HP Pavilion Gaming 15-dk0 7 Juta.webp"
  },

  // Tier A+: Ryzen 7 5800H 8 core, RAM 16GB, layar 144Hz, dan 680 ribu lebih murah dari HP Pavilion Gaming 15-ec1076AX. GPU RX 5500M masih di bawah GTX 1660 Ti
  {
    id: 2026110502,
    name: "MSI Bravo 15 B5DD",
    sold_out: true,
    category: "bekas",
    tier: "S",
    price: 8064000,
    specs: [
      "AMD Ryzen 7 5800H",
      "AMD Radeon RX 5500M 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7KyJ28KgbI",
    image:    "./LAPTOP 8 JUTA/MSI Bravo 15 B5DD 8 Juta.webp"
  },

  // Tier A+: Build dan pendinginan Legion paling bagus di kelasnya, layar 120Hz, RAM 16GB. Tapi GPU GTX 1650, dan MSI Bravo 15 yang lebih murah lebih kenceng
  {
    id: 2026110503,
    name: "Lenovo Legion 5 15ARH05",
    sold_out: true,
    category: "bekas",
    tier: "A+",
    price: 8304000,
    specs: [
      "AMD Ryzen 5 4600H",
      "Nvidia GeForce GTX 1650 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/4fxXrGGpZV",
    image:    "./LAPTOP 8 JUTA/Lenovo Legion 5 15ARH05 8 Juta.webp"
  },


  // Tier S: RTX 3050 dan i5-12500H 12 core di bawah 9,5 juta, RAM udah 16GB dan layar 144Hz. Lebih murah dari Lenovo IdeaPad Gaming 3 (9,6jt) yang masih RTX 2050
  {
    id: 2026110506,
    name: "HP Victus 15-fa0",
    sold_out: true,
    category: "bekas",
    tier: "S",
    price: 9456000,
    specs: [
      "Intel Core i5-12500H",
      "Nvidia GeForce RTX 3050 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/qkpIFcJd5",
    image:    "./LAPTOP 9 JUTA/HP Victus 15-fa0 9 Juta.webp"
  },

  // Tier S: Harganya sama persis kayak MSI Thin 15 B12UCX (10,22jt), tapi GPU-nya RTX 3050 (bukan RTX 2050) dan bodi TUF lebih tebal buat pendinginan
  {
    id: 2026110507,
    name: "Asus TUF F15 FX506HC",
    sold_out: true,
    category: "bekas",
    tier: "S",
    price: 10224000,
    specs: [
      "Intel Core i5-11400H",
      "Nvidia GeForce RTX 3050 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7KyJ2Emr1Q",
    image:    "./LAPTOP 10 JUTA/Asus TUF F15 FX506HC 10 Juta.webp"
  },


  // =====================================================================
// LAPTOP BEKAS BARU (dari koleksi affiliate, 23 Okt 2026)
// - price = harga di HP
// - image = belum ada, cari pakai cari_gambar.py (daftar_bekas.txt)
// - videoUrl masih link profil TikTok
// =====================================================================

 // =====================================================================
// LAPTOP BEKAS 1–2 JUTA (24 Okt 2026)
// - price = harga di HP
// =====================================================================

  // Tier B: Paling murah, tapi Celeron 3865U cuma 2 core 2 thread, jauh di bawah i3 atau i5. Cuma cocok buat ngetik dan browsing ringan
  {
    id: 2026102401,
    name: "Fujitsu Futro MU937",
    sold_out: true,
    alternatif: 2026111602,
    alternatif_alasan: "Prosesor lebih kencang, harga beda tipis",
    category: "bekas",
    tier: "B",
    price: 1933000,
    specs: [
      "Intel Celeron 3865U",
      "Intel HD Graphics 610",
      "RAM 8GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3g4hQK1Zrf",
    toko:     "Ari Speed Comp",
    image:    "./LAPTOP 1 JUTA/Fujitsu Futro MU937 1 Juta.webp"
  },

  // Tier B: Naik ke 2,9 juta (SSD 256GB), lebih mahal dari X270 (2,7 juta) yang prosesornya lebih baru
  {
    id: 2026111601,
    name: "ThinkPad X240",
    category: "bekas",
    tier: "B",
    price: 2855000,
    specs: [
      "Intel Core i5-4300U",
      "Intel HD Graphics 4400",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1gL3ApdCXQ",
    toko:     "Jakarta Laptop",
    pilihUtama: [["RAM", "Ram 8gb"], ["KAPASITAS", "SSD 256GB"]],
    image:    "./LAPTOP 1 JUTA/thinkpad x240 1 juta.webp"
  },

  // Tier B: Prosesor setara X240 dan RAM 2 slot SODIMM, tapi platform 2012, bodi 14 inci sekitar 2 kg lebih berat. Tipe prosesor (i5-3320M) belum dikonfirmasi penjual
  {
    id: 2026111602,
    name: "Dell Latitude E6430",
    category: "bekas",
    tier: "B",
    price: 2146000,
    specs: [
      "Intel Core i5-3320M",
      "Intel HD Graphics 4000",
      "RAM 8GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3LSRh2qWRU",
    toko: "Electro Com",
    pilihUtama: [["Tipe Layar", "6430 i5 Gen3"], ["Kapasitas", "RAM 8GB SSD 128GB"]],
    image:    "./LAPTOP 1 JUTA/Dell Latitude E6430 1 juta.webp"
  },


  // Tier B+: Bodi dan keyboard ThinkPad, i5 gen 4 masih lebih kenceng dari Celeron, tapi RAM 4GB harus diupgrade dan umurnya udah tua banget
  {
    id: 2026102402,
    name: "ThinkPad T440s (PILIHAN MIMIN)",
    sold_out: true,
    category: "bekas",
    tier: "B+",
    price: 1886000,
    specs: [
      "Intel Core i5-4200U",
      "Intel HD Graphics 4400",
      "RAM 4GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3g4hRMoWHq",
    image:    "./LAPTOP 1 JUTA/ThinkPad T440s 1 Juta.webp"
  },

  // Tier B+: Bodi ThinkPad X 12,5 inci yang ringkas, tapi i5-6200U cuma dua core. Dell Latitude 3400 (2,68jt, S) cuma 15 ribu lebih mahal dengan prosesor Gen 8 empat core dan layar 14 inci
  {
    id: 2026112302,
    name: "ThinkPad X270",
    category: "bekas",
    tier: "B+",
    price: 2665000,
    specs: [
      "Intel Core i5-6200U",
      "Intel HD Graphics 520",
      "RAM 8GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1CBMteN6s",
    toko:     "LockStore",
    pilihUtama: [["Type", "X270 i5 Gen 6"], ["RAM&HDD&SSD", "8GB SSD 128"]],
    linkLain: [
      { url: "https://s.shopee.co.id/2BHJliKZjQ", harga: 3805000, toko: "Jaya Computer", pilih: [["Processor", "i5 Gen 6"], ["Ram & Ssd", "8GB / 128GB"]] },
      { url: "https://s.shopee.co.id/20xtZPLD4P", harga: 2760000, toko: "RevoComp" }
    ],
    image:    "./LAPTOP 2 JUTA/ThinkPad X270 2 Juta.webp"
  },
  // Tier A: 3,04jt, prosesor 4 core gen 8 (multi core sekitar 2x laptop 2 jutaan) dan didukung Windows 11. RAM masih 8GB, SSD 128GB
  {
    id: 2026112303,
    name: "Dell Latitude 5290",
    category: "bekas",
    tier: "A",
    price: 3036000,
    specs: [
      "Intel Core i5-8350U",
      "Intel UHD Graphics 620",
      "RAM 8GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2VuAAKJJ3W",
    toko:     "GudangLaptopBTM",
    pilihUtama: [["RAM & SSD", "RAM 8/128 GB SSD"]],
    image:    "./LAPTOP 2 JUTA/Dell Latitude 5290 2 Juta.webp"
  },
  // Tier A+: 3,62jt, 4 core gen 8 dan 2 slot SODIMM. Nambah 145 ribu dapet Dell Latitude 5400 (3,76jt, S) yang RAM-nya udah 16GB | Listing cuma nulis i5 Gen 8, diisi i5-8250U (paling umum di T480)
  {
    id: 2026112801,
    name: "ThinkPad T480",
    category: "bekas",
    tier: "A+",
    price: 3701000,
    specs: [
      "Intel Core i5-8250U",
      "Intel UHD Graphics 620",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/W8ZFj4iNp",
    toko:     "GudangLaptopBTM JKT",
    pilihUtama: [["Konfigurasi", "i5 Gen 8 No Touch"], ["RAM & SSD", "RAM 8/256 GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/1W1cySoO8r", harga: 3820000, toko: "Electro Com", pilih: [["Tipe", "T480 i5 Gen8"], ["Kapasitas", "RAM 8GB SSD 256GB"]] },
      { url: "https://s.shopee.co.id/1gL3Alnknu", harga: 4090000, toko: "Gugel Laptop", pilih: [["Seri/Processor", "T480 i5-8th"], ["RAM / SSD", "8GB / 256GB"]] },
      { url: "https://s.shopee.co.id/1qeTN4n7Sx", harga: 3615000, toko: "Kings Computer", pilih: [["Processor", "Core i5-8"], ["RAM & SSD", "8/256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad T480 3 Juta.webp"
  },
  // Tier A+: Gen 8 empat core 14 inci termurah di 3 jutaan, 2 slot SODIMM. Cuma 95 ribu di bawah ThinkPad T480 (3,70jt, S) yang bodinya lebih kokoh dan baterainya dua. Listing cuma nulis i5 Gen 8, diisi i5-8265U (paling umum di L490)
  {
    id: 2026112802,
    name: "ThinkPad L490",
    category: "bekas",
    tier: "A+",
    price: 3606000,
    specs: [
      "Intel Core i5-8265U",
      "Intel UHD Graphics 620",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1CIeo6cOk",
    toko:     "GudangLaptopBTM",
    pilihUtama: [["Konfigurasi", "RAM 8/256 GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/9V3uV9XByh", harga: 3760000, toko: "WDComputer.id", pilih: [["Spesifikasi", "8 GB I 256 GB"]] },
      { url: "https://s.shopee.co.id/907duEZ5zc", harga: 3758000, toko: "LockStore", pilih: [["RAM - SSD", "8gb - 256gb"]] },
      { url: "https://s.shopee.co.id/9AR46XYSef", harga: 3606000, toko: "GudangLaptopBTM JKT", pilih: [["Konfigurasi", "RAM 8/256 GB SSD"]] }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad L490 3 Juta.webp"
  },
  // Tier A: Ryzen 5 Pro 3500U lebih kencang dari i5 Gen 8 dan iGPU Vega 8 lebih kuat dari UHD 620, tapi RAM 8GB onboard gak bisa ditambah dan layar 13,3 inci. 104 ribu lebih mahal dari ThinkPad T480 (3,70jt, S) yang RAM-nya bisa diupgrade
  {
    id: 2026112803,
    name: "ThinkPad X395 Ryzen 5",
    category: "bekas",
    tier: "A",
    price: 3805000,
    specs: [
      "AMD Ryzen 5 Pro 3500U",
      "AMD Radeon Vega 8",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/BVir75z3n",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "R5 PRO 3500U"], ["RAM / SSD", "8GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/907duGgXNC", harga: 4265000, toko: "Glory Computer", pilih: [["Processor", "Ryzen 5 Pro 3500u"], ["Ram & SSD", "8GB / 256GB"]] },
      { url: "https://s.shopee.co.id/9AR46Zfu2F", harga: 3710000, toko: "Kings Computer", pilih: [["Processor", "X395 Ryzen 5"], ["Ram & SSD", "8GB/256GB"]] },
      { url: "https://s.shopee.co.id/80F6iQkLP2", harga: 4090000, toko: "Jaya Computer" }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad X395 Ryzen 5 3 Juta.webp"
  },
  // Tier A: RAM 16GB di 3,62jt, tapi onboard dan layar cuma 12,5 inci. Harganya hampir sama dengan ThinkPad L490 (3,61jt, A+) yang 14 inci dan RAM-nya bisa ditambah. Listing nulis i5-8th, diisi i5-8250U (paling umum di X280)
  {
    id: 2026112804,
    name: "ThinkPad X280",
    category: "bekas",
    tier: "A",
    price: 4090000,
    specs: [
      "Intel Core i5-8250U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2LaDR5xjfE",
    toko:     "Gugel Laptop",
    pilihUtama: [["Processor/RAM", "X280 / i5-8th / 16GB"], ["SSD", "256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6L6sjLnWDX", harga: 3667000, toko: "WDComputer.id", pilih: [["SPESIFIKASI", "X280 I5 Gen 8 16Gb"], ["STORAGE", "SSD 256GB"]] },
      { url: "https://s.shopee.co.id/9V3uVAbSnA", harga: 4375000, toko: "LockStore", pilih: [["Type", "X280 i5 Gen 8"], ["RAM&HDD&SSD", "16GB SSD 256"]] },
      { url: "https://s.shopee.co.id/AUwRh0kr63", harga: 4366000, toko: "Jakarta Laptop", pilih: [["RAM", "X280 RAM 16GB"], ["KAPASITAS", "SSD 256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad X280 3 Juta.webp"
  },
  // Tier A+: 3,80jt, i7 gen 8, RAM 16GB, cuma 0,92 kg. Dell Latitude 5400 (3,76jt, S) lebih murah, RAM bisa ditambah, dan sparepart lebih gampang | Listing cuma nulis i7 Gen 8, diisi i7-8665U (paling umum di U939)
  {
    id: 2026112805,
    name: "Fujitsu Lifebook U939",
    category: "bekas",
    tier: "A+",
    price: 3796000,
    specs: [
      "Intel Core i7-8665U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2VtddOx6KH",
    toko:     "GudangLaptopBTM JKT",
    linkLain: [
      { url: "https://s.shopee.co.id/5VXljmqGHL", harga: 3891000, toko: "GudangLaptopBTM", varian: "RAM 8GB", bawah: true, pilih: [["VARIAN SPEC", "RAM 8/512 GB SSD"]] }
    ],
    image:    "./LAPTOP 3 JUTA/Fujitsu Lifebook U939 3 Juta.webp"
  },
  // Tier S: Prosesor Gen 8 empat core (i5-8265U) dengan layar 14 inci di 2,68jt. 181 ribu lebih mahal dari Dell Latitude 5290 (2,5jt, S) yang layarnya 12,5 inci, dan 210 ribu lebih murah dari HP ProBook 640 G2 (2,89jt) yang masih Gen 6
  {
    id: 2026112304,
    name: "Dell Latitude 3400",
    category: "bekas",
    tier: "S",
    sold_out: true,
    alternatif: 2026112302,
    alternatif_alasan: "Masih ada stok, layar 12,5 inci",
    price: 2680000,
    specs: [
      "Intel Core i5-8265U",
      "Intel UHD Graphics 620",
      "RAM 8GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1qdpY4tq35",
    toko:     "Ari Speed Comp",
    image:    "./LAPTOP 2 JUTA/Dell Latitude 3400 2 Juta.webp"
  },
  // Tier B+: SSD 256GB, tapi prosesornya masih Gen 6 dua core. Dell Latitude 3400 (2,68jt, S) dan Latitude 5290 (2,5jt, S) lebih murah dengan prosesor Gen 8 empat core
  {
    id: 2026102403,
    name: "HP ProBook 640 G2",
    category: "bekas",
    tier: "B+",
    price: 2890000,
    specs: [
      "Intel Core i5-6300U",
      "Intel HD Graphics 520",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3B8QqFGqeN",
    toko:     "Electro Com",
    pilihUtama: [["Tipe", "640 G2 i5 Gen6"], ["Kapasitas", "RAM 8GB SSD 256GB"]],
    image:    "./LAPTOP 2 JUTA/HP Elitebook 640 G2 2 Juta.webp"
  },

 

  // Tier A+: Bodi premium seri 7, tapi prosesornya sama kayak Latitude 5330 (5,89jt, S) yang 352 ribu lebih murah dan SSD-nya udah 512GB
  {
    id: 2026102302,
    name: "Dell Latitude 7430",
    category: "bekas",
    tier: "A+",
    price: 6238000,
    specs: [
      "Intel Core i5-1245U",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1BO11ZiQM",
    toko:     "MBM Tech Store",
    pilihUtama: [["RAM & SSD", "16GB/256GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/4LL8Wf5Nr9", harga: 7560000, toko: "Jaya Computer", pilih: [["Processor", "i5 gen 12"], ["Ram & Ssd", "16GB / 256GB"]] }
    ],
    image:    "./LAPTOP 6 JUTA/Dell Latitude 7430 6 Juta.webp"
  },

  // Tier A: 6 juta, sama dengan EliteBook 845 G8 yang Ryzen 5 5650U-nya lebih kenceng
  {
    id: 2026102303,
    name: "ThinkPad X13 Gen 2",
    category: "bekas",
    tier: "A",
    price: 5990000,
    specs: [
      "Intel Core i5-1145G7",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/8VBNJNmvUG",
    toko:     "M6 Store",
    pilihUtama: [["SERI&PROCESSOR", "X13 G2 Ci5-11Th"], ["RAM&SSD", "16GB+512GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/AAJbIRga6Y", harga: 6365000, toko: "Glory Computer", pilih: [["Ram & SSD", "16GB / 512GB"]] },
      { url: "https://s.shopee.co.id/A00B68hDRX", harga: 6145000, toko: "Laptopin.id" },
      { url: "https://s.shopee.co.id/7KzPvF4QgF", harga: 6456000, toko: "Jakarta Laptop", pilih: [["RAM", "i5 G2 RAM 16GB NT"], ["KAPASITAS", "SSD 512GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/ThinkPad X13 Gen 2 4 Juta.webp"
  },

  // Tier S: Prosesor sama kayak ThinkPad T495 (4,22jt, Tier S) tapi 450 ribu lebih murah, bonus layar sentuh. Dulu 4,44jt dapet A+
  {
    id: 2026102304,
    name: "HP Elitebook 745 G6 (PILIHAN MIMIN)",
    sold_out: true,
    category: "bekas",
    tier: "S",
    price: 3772000,
    specs: [
      "AMD Ryzen 5 3500U",
      "Radeon Vega 8",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6L5RYXMT0r",
    image:    "./LAPTOP 3 JUTA/HP Elitebook 745 G6 3 Juta.webp"
  },

  // Tier A: 4,29jt, bodi premium seri 7. Kencengnya hampir sama kayak Dell Latitude 5400 (3,76jt, S) yang 525 ribu lebih murah dan RAM-nya bisa ditambah
  {
    id: 2026102305,
    name: "Dell Latitude 7410",
    category: "bekas",
    tier: "A",
    price: 4332000,
    specs: [
      "Intel Core i5-10210U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/1BO0rtqCr",
    toko:     "MBM Tech Store",
    pilihUtama: [["RAM & SSD", "16GB/256GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6L6CuKxlnT", harga: 4285000, toko: "Letopgars", pilih: [["KAPASITAS", "16GB / 256GB SSD"]] }
    ],
    image:    "./LAPTOP 3 JUTA/Dell Latitude 7410 3 Juta.webp"
  },

  // Tier A+: 5,9 juta, Ryzen 7 4750U setara Ryzen 5 5650U dan ada 2 slot RAM. Tapi T14 Gen 2 Ryzen 5 (5,96 juta, S) harganya mirip dan lebih baru
  {
    id: 2026102307,
    name: "ThinkPad L14 Gen 1 Ryzen 7",
    category: "bekas",
    tier: "A+",
    price: 5895000,
    specs: [
      "AMD Ryzen 7 Pro 4750U",
      "Radeon Vega 7",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5qAc8SaJZY",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "L14 G1/ R7-4750U"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/5frBw9awuX", harga: 6275000, toko: "LockStore" }
    ],
    image:    "./LAPTOP 5 JUTA/ThinkPad L14 Gen 1 Ryzen 7 5 Juta.webp"
  },

  // Tier A: Jauh lebih murah dari entri MacBook Pro 2015 yang lama (5,51jt, B+), tapi umurnya udah 10 tahun dan macOS-nya udah gak dapet update
  {
    id: 2026102308,
    name: "Macbook Pro Retina 15 (2015)",
    category: "bekas",
    tier: "A",
    price: 4099000,
    specs: [
      "Intel Core i7-4770HQ",
      "Intel Iris Pro 5200",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/qkV0A1P17",
    toko:     "Electro Com",
    pilihUtama: [["Tipe", "Pro2015-i716/256 15\""]],
    image:    "./LAPTOP 3 JUTA/Macbook Pro Retina 15 (2015) 3 Juta.webp"
  },

  // Tier B: 4,09jt masih i5-7300U 2 core dan gak didukung Windows 11, malah lebih mahal dari Dell Latitude 5400 (3,76jt, S)
  {
    id: 2026102310,
    name: "ThinkPad T470",
    category: "bekas",
    tier: "B",
    price: 4090000,
    specs: [
      "Intel Core i5-7300U",
      "Intel HD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/4B2O9PXO5G",
    toko:     "M6 Store",
    pilihUtama: [["Konfigurasi", "T470 Ci5-7TH"], ["RAM&SSD", "16GB+256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/4VfEY1W7PI", harga: 4185000, toko: "Gugel Laptop", pilih: [["Seri/Processor", "T470 i5-7th"], ["RAM / SSD", "16GB / 256GB"]] },
      { url: "https://s.shopee.co.id/4LLoLiWkkH", harga: 4375000, toko: "LockStore", pilih: [["TYPE", "T470 i5 gen 7"], ["KAPASITAS", "16GB SSD 256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad T470 3 Juta.webp"
  },

  // Tier A+: Varian 256GB dan 512GB habis, sisa SSD 1TB jadi 4,56jt. Lebih mahal dari Latitude 5400 (4,23jt, S) dan hampir sama kayak ThinkPad T495 (4,46jt, S)
  {
    id: 2026102311,
    name: "Dell Latitude 5490 i7",
    category: "bekas",
    tier: "A+",
    price: 4556000,
    specs: [
      "Intel Core i7-8650U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/4qGdlCpelc",
    toko:     "GudangLaptopBTM JKT",
    image:    "./LAPTOP 3 JUTA/Dell Latitude 5490 i7 3 Juta.webp"
  },

  // Tier S: 6,13jt dengan i5-1245U dan SSD 512GB. Lebih murah dari HP Elitebook 845 G8 (6,28jt, S), single core dan iGPU lebih kenceng. Kekurangan: RAM onboard, 13,3 inci
  {
    id: 2026102312,
    name: "Dell Latitude 5330 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 6133000,
    specs: [
      "Intel Core i5-1245U",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6q39KK6KhC",
    toko:     "Jaya Computer",
    pilihUtama: [["Processor", "i5 Gen 12"], ["Ram & Ssd", "16GB / 512GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6q3FFraNpk", harga: 6415000, toko: "Glory Computer", pilih: [["Processor", "i5 Gen 12"], ["Ram & SSD", "16GB / 512GB"]] }
    ],
    image:    "./LAPTOP 5 JUTA/Dell Latitude 5330 5 Juta.webp"
  },

  // Tier A+: Upgrade dari ZBook 15U G5 (5,77jt, A): VRAM 4GB dan SSD 512GB, nambah 208 ribu. Tetap A+ karena ThinkPad P51 M2200 (6,08jt, A+) cuma 95 ribu lebih mahal dengan prosesor seri H dan Quadro yang lebih kuat
  {
    id: 2026102313,
    name: "HP Zbook 15U G6 (TEKNIK)",
    category: "bekas",
    tier: "A+",
    price: 5981000,
    specs: [
      "Intel Core i7-8665U",
      "Radeon Pro WX3200 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/906CimcZPM",
    toko:     "GudangLaptopBTM",
    pilihUtama: [["Konfigurasi", "RAM 16/512 GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/8fUnVcaMfa", harga: 6610000, toko: "Electro Com", pilih: [["Tipe", "Zbook G6 i7 Gen8"], ["Kapasitas", "RAM 16/512 SSD"]] },
      { url: "https://s.shopee.co.id/60U2KjK3eW", harga: 5981000, toko: "GudangLaptopBTM JKT", pilih: [["Konfigurasi", "RAM 16/ 512 GB"]] }
    ],
    image:    "./LAPTOP 5 JUTA/HP Zbook 15U G6 (TEKNIK) 5 Juta.webp"
  },

  // Tier A: Kemahalan: prosesor sama kayak Dell Latitude 7430 (6,24jt, A+) yang 912 ribu lebih murah, dan T14 Gen 3 Ryzen 5 (7,99jt, S) iGPU-nya jauh lebih kencang
  {
    id: 2026102314,
    name: "ThinkPad T14 Gen 3 (INTEL)",
    category: "bekas",
    tier: "A",
    price: 7150000,
    specs: [
      "Intel Core i5-1245U",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2LZr0N8wk9",
    toko: "Laptopin.id",
    pilihUtama: [["Storage", "Ssd 256GB"], ["Tipe", "T14 G3 i5 Gen12"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6VQIvcmSFZ", harga: 7332000, toko: "Lap-Top", pilih: [["Pilih Laptop", "T14 G3 - i5 Gen12"], ["RAM / SSD", "RAM 16GB SSD 256GB"]] },
      { url: "https://s.shopee.co.id/9KkUIqXpJe", harga: 7560000, toko: "Gugel Laptop", pilih: [["Seri/Processor", "G3 / i5-12th"], ["RAM/SSD", "16GB / 256GB"]] }
    ],
    image:    "./LAPTOP 7 JUTA/ThinkPad T14 Gen 3 (INTEL) 7 Juta.webp"
  },

  // Tier A: RAM 32GB habis di semua toko, yang ada tinggal RAM 16GB, jadi spek diganti 16GB. 7 juta, T14 Gen 2 Ryzen 7 (7,2 juta, S) prosesornya lebih kencang dan RAM masih bisa ditambah
  {
    id: 2026102315,
    name: "Dell Latitude 7330 i7 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "A",
    price: 7015000,
    specs: [
      "Intel Core i7-1265U",
      "Intel Iris Xe 96EU",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6VQIveI9df",
    toko:     "WDComputer.id",
    pilihUtama: [["Spesifikasi", "16 GB I 256 GB NVME"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6AnSX2JQJZ", harga: 7275000, toko: "Kings Computer", pilih: [["Processor", "7330 i7Gen12 16/256"]] },
      { url: "https://s.shopee.co.id/6L6sjLImyc", harga: 7026000, toko: "GudangLaptopBTM JKT" }
    ],
    image:    "./LAPTOP 6 JUTA/Dell Latitude 7330 i7 6 Juta.webp"
  },

  // Tier A: Toko yang ada cuma jual RAM 16GB, jadi spek diganti 16GB. 7,6 juta, T14 Gen 2 Ryzen 7 512GB (7,8 juta) prosesornya lebih kenceng
    {
    id: 2026110401,
    name: "Dell Latitude 7330 i7 SSD 512GB (PILIHAN MIMIN)",
    category: "bekas",
    tier: "A",
    price: 7551000,
    specs: [
      "Intel Core i7-1265U",
      "Intel Iris Xe 96EU",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7VIq7WTyBq",
    toko:     "GudangLaptopBTM JKT",
    linkLain: [
      { url: "https://s.shopee.co.id/7KzPvDUbWp", harga: 7623000, toko: "WDComputer.id", pilih: [["Spesifikasi", "16 GB I 512 GB NVME"]] }
    ],
    image:    "./LAPTOP 6 JUTA/Dell Latitude 7330 i7 6 Juta.webp"
  },

  // Tier B: 7 juta, padahal P51 M2200 (GPU lebih kuat) cuma 6,1 juta
  {
    id: 2026102316,
    name: "ThinkPad P51 (TEKNIK)",
    category: "bekas",
    tier: "B",
    price: 7035000,
    specs: [
      "Intel Xeon E3-1505M v5",
      "Nvidia Quadro M1200M 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/4qI4wdUqjK",
    toko:     "Gugel Laptop",
    pilihUtama: [["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 6 JUTA/ThinkPad P51 (TEKNIK) 6 Juta.webp"
  },

  {
    id: 2026102006,
    name: "HP Victus 15",
    category: "global",
    tier: "A",
    price: 15908000,
    specs: [
      "Intel Core i5-13420H",
      "Nvidia GeForce RTX 3050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5fpfmAodWC",
    pilihUtama: [["RAM", "16GB/512GB"], ["BUNDLING", "TANPA ANTIGORES"]],
    image:    "./LAPTOP 16 JUTA/HP Victus 15 16 Juta.webp"
  },

  {
    id: 2026102007,
    name: "Axioo Pongo 750",
    sold_out: true,
    category: "odm",
    tier: "S",
    price: 16099000,
    specs: [
      "Intel Core i7-13620H",
      "Nvidia GeForce RTX 4050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9APXwcsAB7",
    image:    "./LAPTOP 16 JUTA/Axioo Pongo 750 16 Juta.webp"
  },

  {
    id: 2026102008,
    name: "Acer Nitro V15 ANV15-42",
    sold_out: true,
    alternatif: 170000001,
    alternatif_alasan: "Prosesor dan GPU sama persis",
    category: "global",
    tier: "S",
    price: 18098000,
    specs: [
      "AMD Ryzen 7 7445HS",
      "Nvidia GeForce RTX 4050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/8V9r9Pu1R8",
    image:    "./LAPTOP 17 JUTA/Acer Nitro V15 ANV15-42 17 Juta.webp"
  },

  {
    id: 2026102009,
    name: "Acer Nitro V15 52-50FX (PILIHAN MIMIN)",
    category: "global",
    tier: "S",
    sold_out: true,
    alternatif: 170000001,
    alternatif_alasan: "RTX 4050 6GB, masih ada stok",
    price: 18725000, // PERKIRAAN (Windows Rp19.999.000 - selisih + 200rb). Cek harga varian RTX 5050 "Normal" di HP lalu +200rb
    specs: [
      "Intel Core 5-210H",
      "Nvidia GeForce RTX 5050 8GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7fak9vRBVx",
    image:    "./LAPTOP 19 JUTA/Acer Nitro V15 52-50FX 19 Juta.webp"
  },

    {
  id: 2132423235123123240,
  name: "Asus Baby ROG X550VXK",
  category: "bekas",
  tier: "A",
    sold_out: true,
    alternatif: 23253536,
    alternatif_alasan: "Laptop gaming yang masih ada stok",
  price: 4945000,
  specs: [
    "Intel Core i7-6700HQ",
    "GTX 950M 2GB",
    "RAM 8GB",
    "HDD 1TB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/",
  shopUrl: "https://s.shopee.co.id/Lnu8Y9okb",
  toko:     "DM Komputer",
  image: "./LAPTOP 4 JUTA/asusbaby.webp"
},


  {
    id: 912312311,
    name: "Advan Workmate",
    category: "odm",
    tier: "A",
    price: 6090000,
    specs: [
      "AMD Ryzen 5 3500U",
      "Radeon Vega 8",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7647900471994125576?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/9pezKO367F",
    pilihUtama: [["Warna", "BLU"], ["Paket", "UNIT ONLY"]],
    image:    "./LAPTOP 5 JUTA/Advan Workmate.webp"
  },

    // Tier A: Harga naik dari 5,33 ke 5,71 juta. ThinkPad T14 Gen 1 Ryzen 5 (5,23jt, S) prosesornya sama tapi 475 ribu lebih murah
    {
    id: 233213333,
    name: "HP Elitebook 845 G7 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "A",
    price: 5705000,
    specs: [
      "AMD Ryzen 5 Pro 4650U",
      "Radeon Vega 6",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/6AmmhnqrPR",
    toko:     "Gugel Laptop",
    pilihUtama: [["Konfigurasi", "G7 / R5 PRO 4650U"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/5LELXTqtcI", harga: 6646000, toko: "GudangLaptopBTM", varian: "RAM 32GB", pilih: [["Varian SSD Ram", "Ryzen 5 Pro NoTouch"], ["SSD VARIAN", "Ram 32/256 GB SSD"]] }
    ],
    image:    "./LAPTOP 5 JUTA/HP Elitebook 845 G8.webp"
  },


  {
    id: 9232231,
    name: "Advan Soulmate X2",
    sold_out: true,
    category: "odm",
    tier: "B",
    price: 4370070,
    specs: [
      "AMD Athlon 3020e",
      "Radeon Vega 3",
      "RAM 8GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5q8u5LRrEY",
    image:    "./LAPTOP 4 JUTA/soulmate.webp"
  },


  // Tier S: Ryzen 5 Pro 4650U 6 core, RAM 16GB, 1 slot SODIMM. Per 4 Des link RevoComp 4,85jt, jadi T14 paling laku udah masuk 4 jutaan; lebih kencang dari ThinkPad X13 Gen 1 (4,56jt, S) dan Dell Latitude 5420 (4,84jt, A+)
  {
    id: 4,
    name: "ThinkPad T14 Gen 1 Ryzen 5 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 5230000,
    specs: [
      "AMD Ryzen 5 Pro 4650U",
      "Radeon Vega 6",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/1gKNLTHVsA",
    toko:     "M6 Store",
    varianUtama: "T14",
    pilihUtama: [["SERI&PROCESSOR", "T14 G1 R5/4650U"], ["RAM&SSD", "16GB+256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/1qdnXmGsXD", harga: 5610000, toko: "Gugel Laptop", varian: "T14", pilih: [["Seri/Processor", "T14 G1/ R5-4650U"], ["RAM / SSD", "16GB / 256GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/ThinkPad T14 G1.webp"
  },

    {
    id: 6,
    name: "Axioo Hype 5 AMD X5-2 (PILIHAN MIMIN)",
    category: "odm",
    tier: "A+",
    price: 7080000,
    specs: [
      "AMD Ryzen 5 7430U",
      "Radeon Vega 7",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/6L6m1AV0tf",
    toko:     "Axioo Authorized Store Bogor",
    pilihUtama: [["Paket Bundling", "Bundle Normal"], ["RAM", "8GB"]],
    image:    "./LAPTOP 6 JUTA/Axioo Hype 5 AMD X5-2.webp"
  },

  

  // up 15 des tier saya naikin ke a+, jauh banget nurunin ke a anda Tier A: Restok 14 Des (Bogor 16/256). RAM 16GB SODIMM dan baru, tapi ThinkPad T14 Gen 2 Ryzen 7 bekas (7,18jt, S) lebih kencang (5850U) dan 1jt lebih murah
    {
    id: 623523523532,
    name: "Axioo Hype 5 AMD X5-2 RAM 16GB (PILIHAN MIMIN)",
    category: "odm",
    tier: "A+",
    price: 8235000,
    specs: [
      "AMD Ryzen 5 7430U",
      "Radeon Vega 7",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694951056178040082",
    shopUrl:  "https://s.shopee.co.id/6L6m1AV0tf",
    toko:     "Axioo Authorized Store Bogor",
    pilihUtama: [["Paket Bundling", "Bundle Normal"], ["RAM", "16GB"]],
    image:    "./LAPTOP 6 JUTA/Axioo Hype 5 AMD X5-2.webp"
  },


  // Tier A+: 7,18jt. ThinkPad L14 Gen 2 Ryzen 7 (6,46jt, S) prosesornya sama dan 2 slot RAM, sekitar 700 ribu lebih murah
  {
    id: 18,
    name: "ThinkPad T14 Gen 2 Ryzen 7 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "A+",
    price: 7180000,
    specs: [
      "AMD Ryzen 7 Pro 5850U",
      "Radeon Vega 8",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7688678696181419282",
    shopUrl:  "https://s.shopee.co.id/3VhpKL328P",
    toko:     "Gugel Laptop",
    varianUtama: "T14",
    pilihUtama: [["Seri/Processor", "T14 G2/ R7-5850U"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/W9EyHbirI", harga: 7361000, toko: "GudangLaptopBTM", pilih: [["Konfigurasi", "AMD RYZEN 7"], ["Penyimpanan", "RAM 16/256 GB SSD"]] }
    ],
    image:    "./LAPTOP 6 JUTA/ThinkPad T14 G2 AMD.webp"
  },

    {
    id: 2026110402,
    name: "ThinkPad T14 Gen 2 Ryzen 7 SSD 512GB (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 7750000,
    specs: [
      "AMD Ryzen 7 Pro 5850U",
      "Radeon Vega 8",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7688678696181419282",
    shopUrl:  "https://s.shopee.co.id/3VhpKL328P",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "T14 G2/ R7-5850U"], ["RAM / SSD", "16GB / 512GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/5qAc8OozbN", harga: 8121000, toko: "GudangLaptopBTM", pilih: [["Konfigurasi", "AMD RYZEN 7"], ["Penyimpanan", "RAM 16/512 GB SSD"]] }
    ],
    image:    "./LAPTOP 6 JUTA/ThinkPad T14 G2 AMD.webp"
  },

  // =====================================================================
// LAPTOP BARU 20-30 JUTA (riset Shopee Mall, 21 Okt 2026)
// price = harga varian di Shopee - Rp800.000
// shopUrl = link affiliate (sudah dicek, semua mengarah ke produk yang benar)
// =====================================================================

  {
    id: 2026102101,
    name: "Asus Zenbook 14 OLED UM3406KA (PILIHAN MIMIN)",
    sold_out: true,
    alternatif: 180000002,
    alternatif_alasan: "Intel Ultra 7, lebih murah",
    category: "global",
    tier: "A+",
    price: 19449000,
    specs: [
      "AMD Ryzen AI 7 350",
      "Radeon 860M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3VlCUp1yHJ",
    image:    "./LAPTOP 19 JUTA/Asus Zenbook 14 OLED UM3406KA 19 Juta.webp"
  },


  {
    id: 2026102103,
    name: "Axioo Pongo 765",
    sold_out: true,
    category: "odm",
    tier: "S",
    price: 20999000,
    specs: [
      "AMD Ryzen 7 255",
      "Nvidia GeForce RTX 5060 8GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3g4chDGEDp",
    image:    "./LAPTOP 20 JUTA/Axioo Pongo 765 20 Juta.webp"
  },


  {
    id: 2026102107,
    name: "Asus Gaming V16 V3607VM",
    category: "global",
    tier: "A+",
    price: 23584000,
    specs: [
      "Intel Core 7-240H",
      "Nvidia GeForce RTX 5060 8GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9APZFS1tDe",
    pilihUtama: [["RAM", "16GB/512GB"], ["BUNDLING", "TANPA ANTIGORES"]],
    image:    "./LAPTOP 21-30 JUTA/Asus Gaming V16 V3607VM 22 Juta.webp"
  },

  {
    id: 2026102108,
    name: "HP OmniBook 7 OLED 14 (PILIHAN MIMIN)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 23469000,
    specs: [
      "Intel Core 9 270H",
      "Intel Arc 140T",
      "RAM 32GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3g4chMCSIV",
    image:    "./LAPTOP 21-30 JUTA/HP OmniBook 7 OLED 14 23 Juta.webp"
  },

  {
    id: 2026102109,
    name: "Acer Nitro V16S ANV16S-41 (PILIHAN MIMIN)",
    category: "global",
    tier: "S",
    sold_out: true,
    alternatif: 2026102107,
    alternatif_alasan: "Laptop gaming 16 inci yang masih ada stok",
    price: 24198000,
    specs: [
      "AMD Ryzen 7 260",
      "Nvidia GeForce RTX 5060 8GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/40hT5zB3cq",
    image:    "./LAPTOP 21-30 JUTA/Acer Nitro V16S ANV16S-41 23 Juta.webp"
  },


  {
    id: 2026102111,
    name: "Acer Swift Go 14 AI OLED (PILIHAN MIMIN)",
    sold_out: true,
    alternatif: 180000002,
    alternatif_alasan: "Intel Ultra 7, lebih murah",
    category: "global",
    tier: "A+",
    price: 25199000,
    specs: [
      "Intel Ultra X7 358H",
      "Intel Arc B390",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/30ovuC0SBF",
    image:    "./LAPTOP 21-30 JUTA/Acer Swift Go 14 AI OLED 25 Juta.webp"
  },


  {
    id: 2026102113,
    name: "Lenovo Legion 5A OLED (PILIHAN MIMIN)",
    sold_out: true,
    alternatif: 190000001,
    alternatif_alasan: "GPU sama, lebih murah",
    category: "global",
    tier: "S",
    price: 27999000,
    specs: [
      "AMD Ryzen AI 7 250",
      "Nvidia GeForce RTX 5050 8GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5VWGspGBQ0",
    image:    "./LAPTOP 21-30 JUTA/Lenovo Legion 5A OLED 28 Juta.webp"
  },

// ---- tambahan harga 29-30 juta ----
  {
    id: 2026102114,
    name: "Asus Zenbook 14 OLED UX3405CA Ultra 9 (PILIHAN MIMIN)",
    category: "global",
    tier: "S",
    sold_out: true,
    alternatif: 180000002,
    alternatif_alasan: "Intel Ultra 7, masih ada stok",
    price: 29074000,
    specs: [
      "Intel Ultra 9 285H",
      "Intel Arc 140T",
      "RAM 32GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9APZFZtulN",
    image:    "./LAPTOP 21-30 JUTA/Asus Zenbook 14 OLED UX3405CA Ultra 9 29 Juta.webp"
  },
  {
    id: 2026102117,
    name: "Acer Predator Helios Neo 16S AI OLED (PILIHAN MIMIN)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 29674000,
    specs: [
      "Intel Ultra 7 255HX",
      "Nvidia GeForce RTX 5060 8GB",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/6q1eTKJ2Qb",
    image:    "./LAPTOP 21-30 JUTA/Acer Predator Helios Neo 16S AI OLED 29 Juta.webp"
  },
  {
    id: 2026102118,
    name: "Asus TUF A16 FA608UP (PILIHAN MIMIN)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 29499000,
    specs: [
      "AMD Ryzen 7 260",
      "Nvidia GeForce RTX 5070 8GB",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/2VsfJPkYnA",
    image:    "./LAPTOP 21-30 JUTA/Asus TUF A16 FA608UP 29 Juta.webp"
  },
  {
    id: 2026102119,
    name: "Apple MacBook Air 13 M5 (PILIHAN MIMIN)",
    category: "global",
    tier: "S",
    price: 29789000,
    specs: [
      "Apple M5 10-core",
      "GPU Apple M5 10-core",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5VWGst5d80",
    image:    "./LAPTOP 21-30 JUTA/Apple MacBook Air 13 M5 29 Juta.webp"
  },

      {
    id: 2232411,
    name: "Acer Aspire Lite 14",
    category: "global",
    tier: "B+",
    price: 7992000,
    specs: [
      "AMD Ryzen 3 5400U",
      "Radeon Vega 6",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/4qG0m86hfM",
    pilihUtama: [["Memory", "Silver - 8GB/512GB"], ["Bundle", "Normal"]],
    image:    "./LAPTOP 7 JUTA/Acer14.webp"
  },

        {
    id: 223223123411,
    name: "Acer Aspire Lite 14-36P",
    category: "global",
    tier: "C",
    price: 7429000,
    specs: [
      "Intel Celeron N4500",
      "Intel UHD 16Eu",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3Vkuxkf5GG",
    pilihUtama: [["Warna", "Lunar Grey - 256"]],
    image:    "./LAPTOP 6 JUTA/al146jt.webp"
  },


{
  id: 222352529,
  name: "Acer Nitro V15 (PILIHAN MIMIN)",
  category: "global",
  tier: "S",
  sold_out: true,
  price: 15789000,
  specs: [
    "Intel Core i5-210H",
    "Nvidia GeForce RTX 3050 6GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/7VHCk1IxzE",
  image: "./LAPTOP 14 JUTA/acernitro.webp"
},

    {
    id: 207,
    name: "Acer Aspire 7 Pro 3050 6GB (PILIHAN MIMIN)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 15074000,
    specs: [
      "Intel Core i5-13420H",
      "Nvidia GeForce RTX 3050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
    shopUrl:  "https://s.shopee.co.id/7KxmXsB1aF",
    image:    "./LAPTOP 12 JUTA/Acer 7.webp"
  },


// Tier A: RTX 3050 tapi VRAM cuma 4GB. Versi 6GB-nya habis per 27 Nov
{
  id: 23235250,
  name: "Acer Aspire 7 Pro 3050 4GB",
  category: "global",
  tier: "A",
    sold_out: true,
    alternatif: 2026102006,
    alternatif_alasan: "RTX 3050 yang masih ada stok",
  price: 14800000,
  specs: [
    "Intel Core i5-210H",
    "Nvidia GeForce RTX 3050 4GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/9APQjMnL62",
  image: "./LAPTOP 12 JUTA/acer4gb.webp"
},

{
  id: 232352351,
  name: "Asus ROG Flow X13 ",
  category: "bekas",
  tier: "S",
  sold_out: true,
  price: 13632000,
  specs: [
    "AMD Ryzen 7 6800HS",
    "Nvidia GeForce RTX 3050 Ti 4GB",
    "RAM 16GB",
    "SSD 1TB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/AAHl7pyTiq",
  image: "./LAPTOP 13 JUTA/rog13jt.webp"
},

// Tier A+: Harganya naik jadi 13,63jt. Selisihnya tinggal 1,4 juta sama Acer Aspire 7 Pro RTX 3050 6GB baru (15,07jt, S) yang masih garansi resmi
{
  id: 232532532,
  name: "Lenovo LOQ 15IAX9 ",
  category: "bekas",
  tier: "A+",
  sold_out: true,
  price: 13630000,
  specs: [
    "Intel Core i5-12450HX",
    "Nvidia GeForce RTX 3050 6GB",
    "RAM 12GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/5LCTzdSpnc",
  image: "./LAPTOP 12 JUTA/loq12jt.webp"
},

{
  id: 2323523,
  name: "Axioo Pongo 725 V2 (PILIHAN MIMIN)",
  category: "odm",
  tier: "S",
  sold_out: true,
  price: 12699000,
  specs: [
    "Intel Core i7-13620H",
    "Nvidia GeForce RTX 2050 4GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/113UuLKVnu",
  image: "./LAPTOP 8 JUTA/pongo 725.webp"
},


  {
    id: 110,
    name: "HP 14 (PILIHAN MIMIN)",
    sold_out: true,
    alternatif: 2026110421,
    alternatif_alasan: "Prosesor dan iGPU sama (Ultra 5 125H), RAM/SSD sama",
    category: "global",
    tier: "S",
    price: 11798000,
    specs: [
      "Intel Ultra 5 125H",
      "Intel Arc",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/5VWc0TlDbr",
    image:    "./LAPTOP 10 JUTA/HP 14.webp"
  },

  {
    id: 9,
    name: "Advan Pixwar T (PILIHAN MIMIN)",
    category: "odm",
    tier: "S",
    sold_out: true,
    price: 12071000,
    specs: [
      "AMD Ryzen 7 8745HS",
      "Radeon 780M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/4fx8Tud1Fw",
    image:    "./LAPTOP 9 JUTA/Advan Pixwar.webp"
  },

{
  id: 2323423425,
  name: "MSI Thin 15 B12UCX",
  category: "bekas",
  tier: "S",
  sold_out: true,
  price: 10224000,
  specs: [
    "Intel Core i7-12650H",
    "Nvidia GeForce RTX 2050 4GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/1LgMbqhzPw",
  image: "./LAPTOP 11 JUTA/MSI Thin.webp"
},

{
  id: 23253536,
  name: "Lenovo IdeaPad Gaming 3",
  category: "bekas",
  tier: "A+",
  sold_out: false,
  price: 9750000,
  specs: [
    "AMD Ryzen 5 5500H",
    "Nvidia GeForce RTX 2050 4GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7694173225537817864",
  shopUrl: "https://s.shopee.co.id/50ZeySAN0r",
  toko:     "Reog Komputer",
  image: "./LAPTOP 8 JUTA/lenovoig1.webp"
},

{
  id: 2234320,
  name: "Axioo Hype 5 AMD X6-11 (PILIHAN MIMIN)",
  category: "odm",
  tier: "S",
  price: 8581000,
  specs: [
    "AMD Ryzen 5 6600H",
    "Radeon 660M",
    "RAM 16GB",
    "SSD 256GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
  shopUrl:  "https://s.shopee.co.id/7KxLjlM6u5",
  toko:     "Agres Authorized Store Cilegon",
  varianUtama: "SSD 256GB",
  pilihUtama: [["Paket", "Tanpa Paket"], ["Penyimpanan", "16/256GB"]],
  linkLain: [
    { url: "https://s.shopee.co.id/1Li63x6FTa", harga: 8912000, toko: "Axioo Authorized Store Bogor", varian: "SSD 256GB", pilih: [["Paket Bundling", "Bundle Normal"]] },
    { url: "https://s.shopee.co.id/6VQCDTUNYg", harga: 8581000, toko: "Axioo Slimbook Official Shop", varian: "SSD 256GB" },
    { url: "https://s.shopee.co.id/1Li63x6FTa", harga: 9861000, toko: "Axioo Authorized Store Bogor", varian: "SSD 512GB", pilih: [["Paket Bundling", "+512GB Normal"]] }
  ],
  image:    "./LAPTOP 8 JUTA/axioo8jt.webp"
},

  // Tier A: Varian SSD 256GB. Prosesor generasi lebih baru, tapi ThinkPad T14 Gen 3 Ryzen 5 (7,99jt, S) 1,47jt lebih murah dengan RAM/SSD sama, dan T14s Gen 3 Ryzen 7 (9,65jt, S) cuma 190 ribu lebih mahal dengan iGPU Radeon 680M yang jauh lebih kenceng
  {
    id: 2026110301,
    name: "ThinkPad T14 Gen 4 Ryzen 5",
    category: "bekas",
    tier: "A",
    price: 9460000,
    specs: [
      "AMD Ryzen 5 Pro 7540U",
      "Radeon 740M",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/40ho2wEzXV",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "G4 / R5-7540U"], ["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 9 JUTA/ThinkPad T14 Gen 4 Ryzen 5 9 Juta.webp"
  },


    {
    id: 3878074,
    name: "Axioo Hype 7 AMD X8-1 (PILIHAN MIMIN)",
    category: "odm",
    tier: "S",
    price: 9917000,
    specs: [
      "AMD Ryzen 7 6800H",
      "Radeon 680M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/9pdoOODyne",
    toko:     "AMD Official Shop",
    pilihUtama: [["Paket", "NORMAL"], ["SOFTWARE", "NO OFFICE"]],
    linkLain: [
      { url: "https://s.shopee.co.id/2BHD3U34mh", harga: 10195000, toko: "Axioo Authorized Store Bogor", pilih: [["Paket Bundling", "Bundle Normal"]] },
      { url: "https://s.shopee.co.id/1gKwSZ4ync", harga: 9825000, toko: "Axioo Slimbook Official Shop", pilih: [["BUNDLING", "NORMAL"]] },
      { url: "https://s.shopee.co.id/5qAVQFWuuc", harga: 10666000, toko: "Axioo Official Store" }
    ],
    image:    "./LAPTOP 9 JUTA/axioohype7.webp"
  },


  // Tier B+: Naik ke 6,7 juta. Latitude 7430 prosesor sama (i5-1245U) cuma 6,2 juta
      {
    id: 30324234,
    name: "Dell Latitude 5430 i5",
    category: "bekas",
    tier: "B+",
    price: 6703000,
    specs: [
      "Intel Core i5-1245U",
      "Intel Iris Xe 80EU",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7Afziw541E",
    toko:     "LockStore",
    pilihUtama: [["Type", "5430 i5 Gen 12"], ["RAM&SSD", "16 GB SSD 256 GB"]],
    image:    "./LAPTOP 5 JUTA/dell5430.webp"
  },


      {
    id: 3342420,
    name: "Asus ROG Strix G16 (Laptop Spiderman)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 59293000,
    specs: [
      "Ryzen 9 8940HX",
      "Nvidia RTX 5080 16GB",
      "RAM 32GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7692188578423655688",
    shopUrl:  "https://s.shopee.co.id/3B7sdZxTs0",
    image:    "./spiderman.webp"
  },
    {
    id: 34322420,
    name: "ThinkPad T14s Gen 3 Ryzen 7 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 9650000,
    specs: [
      "Ryzen 7 Pro 6850U",
      "Radeon 680M",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/5q8XsW3reZ",
    toko:     "Gugel Laptop",
    pilihUtama: [["Konfigurasi", "G3 / R7 PRO 6850U"], ["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 8 JUTA/ThinkPad T14 G3 AMD.webp"
  },
  // Tier S: iGPU Radeon 660M dan prosesor 6 core generasi Zen 3+. Varian SSD 256GB di LockStore 1,19jt lebih murah dari varian 512GB di Gugel Laptop
  {
  id: 13249,
  name: "ThinkPad T14 Gen 3 Ryzen 5 (PILIHAN MIMIN)",
  category: "bekas",
  tier: "S",
  price: 7988000,
  specs: [
    "AMD Ryzen 5 Pro 6650U",
    "Radeon 660M",
    "RAM 16GB",
    "SSD 256GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
  shopUrl:  "https://s.shopee.co.id/5VWsmgWCuf",
  toko: "LockStore",
  pilihUtama: [["Ram&Ssd", "16GB ssd 256gb"]],
  linkLain: [
    { url: "https://s.shopee.co.id/BUB7rYvvq", harga: 9460000, toko: "Gugel Laptop", pilih: [["Seri/Processor", "G3 / R5-6650U"], ["RAM / SSD", "16GB / 256GB"]] }
  ],
  image:    "./LAPTOP 8 JUTA/ThinkPad T14 G3 AMD.webp"
},

// Tier B+: 8,70jt, RAM 32GB, 14 inci, sparepart gampang. Prosesornya masih di bawah Ryzen 7 5850U
{
  id: 2234231,
  name: "Dell Latitude 5430 i7",
  category: "bekas",
  tier: "B+",
  price: 8700000,
  specs: [
    "Intel Core i7-1255U",
    "Intel Iris Xe Graphics 96EU",
    "RAM 32GB",
    "SSD 256GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
  shopUrl:  "https://s.shopee.co.id/70MZWd5hMD",
  toko:     "LockStore",
  pilihUtama: [["Type", "5430 i7 Gen 12"], ["RAM&SSD", "32 GB SSD 256 GB"]],
  image:    "./LAPTOP 6 JUTA/dell6jt.webp"
},

// =====================================================================
// LAPTOP BARU 10–13 JUTA (riset 4 Nov 2026, harga HP + 200rb)
// =====================================================================

  // Tier S: Intel Core Ultra 5 125H, layar 16:10 sRGB 100% dan bodi magnesium 1kg. Jadi pengganti HP 14 Ultra 5 125H yang lagi habis
  {
    id: 2026110421,
    name: "Polytron Luxia Pro Ultra 5",
    category: "odm",
    tier: "S",
    price: 10858000,
    specs: [
      "Intel Core Ultra 5 125H",
      "Intel Arc",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/5VXrUHL4RE",
    image:    "./LAPTOP 10 JUTA/Polytron Luxia Pro Ultra 5 10 Juta.webp"
  },

  //15 des, tetep tier s karena axioo terbaik di 10 juta Tier A+: Prosesor 8 core dan Radeon 680M, layar 16:10. Tapi Axioo Hype 7 AMD X8-1 (9,88jt, S) performanya hampir sama dan 909 ribu lebih murah
  {
    id: 2026110422,
    name: "Axioo Hype 7 AMD X8-21",
    sold_out: true,
    alternatif: 3878074,
    alternatif_alasan: "iGPU sama persis, lebih murah",
    category: "odm",
    tier: "S",
    price: 10790000,
    specs: [
      "AMD Ryzen 7 7735HS",
      "Radeon 680M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/7KyHIRYdNp",
    image:    "./LAPTOP 10 JUTA/Axioo Hype 7 AMD X8-21 10 Juta.webp"
  },


  // Tier B+: Harga naik dari 12,8 ke 15,2 juta. Nambah sekitar 1,1 juta udah dapet Expertbook P5405CSA (16,35jt, S) yang bukan ARM, jadi semua aplikasi jalan
  {
    id: 2026110424,
    name: "Asus Vivobook S14 S3407QA OLED",
    category: "global",
    tier: "B+",
    price: 15196000,
    specs: [
      "Snapdragon X X1-26-100",
      "Qualcomm Adreno",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/qknYc2jUi",
    pilihUtama: [["Warna", "SILVER-OLED-512GB"], ["Paket", "TANPA ANTIGORES"]],
    image:    "./LAPTOP 12 JUTA/Asus Vivobook S14 S3407QA OLED 12 Juta.webp"
  },


// =====================================================================
// LAPTOP 10–12 JUTA BARU (riset 4 Nov 2026, harga HP)
// - bekas & baru <10jt = harga HP, baru >=10jt = harga HP + 200rb
// - image belum ada
// =====================================================================

  // Tier S: Core Ultra 5 135H + Intel Arc di 10 juta pas, 1,8 juta lebih murah dari HP 14 Ultra 5 125H (11,8jt, S). Build bisnis seri 5000
  {
    id: 2026110410,
    name: "Dell Latitude 5450",
    sold_out: true,
    category: "bekas",
    tier: "S",
    price: 10000000,
    specs: [
      "Intel Core Ultra 5 135H",
      "Intel Arc",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/3B8iB7EJfc",
    image:    "./LAPTOP 10 JUTA/Dell Latitude 5450 10 Juta.webp"
  },


  // Tier B+: Harga naik dari 10,8 ke 12,6 juta. T14s Gen 3 Ryzen 7 (9,65jt, S) 2,9 juta lebih murah dengan iGPU Radeon 680M yang lebih kencang
  {
    id: 2026110415,
    name: "ThinkPad X1 Carbon Gen 10",
    category: "bekas",
    tier: "B+",
    price: 12570000,
    specs: [
      "Intel Core i7-1260P",
      "Intel Iris Xe",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/8KqoKgx1kI",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "i7-12th"], ["RAM / SSD", "16GB / 512GB"]],
    image:    "./LAPTOP 10 JUTA/ThinkPad X1 Carbon Gen 10 10 Juta.webp"
  },

  // Tier A+: Prosesor H 14 core dan GPU workstation T1200, cocok buat CAD dan render. Tapi tambah 665 ribu udah dapet HP ZBook Fury G8 (11,35jt) yang GPU-nya jauh lebih kenceng
  {
    id: 2026110416,
    name: "ThinkPad P15v Gen 3 (TEKNIK)",
    category: "bekas",
    tier: "A+",
    price: 10686000,
    specs: [
      "Intel Core i7-12700H",
      "Nvidia T1200 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/9zz2K0bh8G",
    toko:     "GudangLaptopBTM",
    pilihUtama: [["Varian", "RAM 16/512 GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/9KkUIr7MtE", harga: 10686000, toko: "GudangLaptopBTM JKT", pilih: [["VARIAN SPEC", "RAM 16/512 GB SSD"]] }
    ],
    image:    "./LAPTOP 10 JUTA/ThinkPad P15v Gen 3 10 Juta.webp"
  },

  // Tier S: GPU RTX A2000 kelas RTX 3050 Ti dan prosesor 8 core, build dan pendinginan kelas workstation. Cuma 665 ribu lebih mahal dari ThinkPad P15v Gen 3 yang GPU-nya T1200
  {
    id: 2026110417,
    name: "HP Zbook Fury G8 (TEKNIK)",
    category: "bekas",
    tier: "S",
    price: 11351000,
    specs: [
      "Intel Core i7-11850H",
      "Nvidia RTX A2000 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/AKbsibf1VY",
    toko:     "GudangLaptopBTM",
    pilihUtama: [["Varian", "Ram 16/512 GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/2VuAAIka71", harga: 12491000, toko: "GudangLaptopBTM JKT", pilih: [["VARIAN", "RAM 16/512 GB"]] }
    ],
    image:    "./LAPTOP 11 JUTA/HP Zbook Fury G8 11 Juta.webp"
  },


  // Tier S: Satu-satunya laptop baru RTX 3050 di bawah 12,5 juta, GPU-nya jauh di atas RTX 2050 punya Axioo Pongo 725 V2 (12,70jt). Kekurangannya model lama (2021)
  {
    id: 2026110420,
    name: "HP Pavilion Gaming 15-ec2010AX",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 12549050,
    specs: [
      "AMD Ryzen 5 5600H",
      "Nvidia GeForce RTX 3050 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/4LKfZ3lA5L",
    image:    "./LAPTOP 12 JUTA/HP Pavilion Gaming 15-ec2010AX 12 Juta.webp"
  },

{
  id: 2132423235236,
  name: "MSI Thin GF63 12UC",
  category: "bekas",
  tier: "S",
  sold_out: true,
  price: 9400000,
  specs: [
    "Intel Core i5-12450H",
    "Nvidia RTX 3050 4GB",
    "RAM 8GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7687156829813591304",
  shopUrl: "https://s.shopee.co.id/3LQx1sF79q",
  image: "./LAPTOP 9 JUTA/thin9jt.webp"
},
{
  id: 2132423235237,
  name: "MSI Thin GF63 11UC ",
  category: "bekas",
  tier: "S",
  sold_out: true,
  price: 8700000,
  specs: [
    "Intel Core i5-11400H",
    "Nvidia RTX 3050 4GB",
    "RAM 8GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7687156829813591304",
  shopUrl: "https://s.shopee.co.id/9AOjzzxypZ",
  image: "./LAPTOP 8 JUTA/thin8jt.webp"
},
{
  id: 2132423235238,
  name: "Acer Nitro 5 AN515-45 ",
  category: "bekas",
  tier: "S",
  sold_out: true,
  price: 7252000,
  specs: [
    "AMD Ryzen 5 5600H",
    "Nvidia GTX 1650 4GB",
    "RAM 16GB",
    "SSD 512GB, HDD 500GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7687156829813591304",
  shopUrl: "https://s.shopee.co.id/4LJUFlZQ7O",
  image: "./LAPTOP 7 JUTA/nitro7jt.webp"
},


{
  id: 160000001,
  name: "Acer Nitro V15 52-51TE (PILIHAN MIMIN)",
  category: "global",
  tier: "S",
    sold_out: true,
    alternatif: 170000001,
    alternatif_alasan: "RTX 4050 6GB, masih ada stok",
  price: 16806000,
  specs: [
    "Intel Core 5-210H",
    "Nvidia RTX 4050 6GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/60RVCfB6wL",
  image: "./LAPTOP 16 JUTA/acer210h.webp"
},


{
  id: 170000001,
  name: "Asus TUF A16 FA607NUG (PILIHAN MIMIN)",
  category: "global",
  tier: "S",
  price: 19349000,
  specs: [
    "AMD Ryzen 7 7445HS",
    "Nvidia RTX 4050 6GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/7VHCl94v8W",
  pilihUtama: [["PAKET", "UNIT ONLY"]],
  image: "./LAPTOP 17 JUTA/asustuf.webp"
},

{
  id: 170000002,
  name: "Asus Expertbook P5405CSA (PILIHAN MIMIN)",
  category: "global",
  tier: "S",
  price: 16350000,
  specs: [
    "Intel Ultra 5 226V",
    "Intel Arc 130V",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/3qN0eGbj0Q",
  pilihUtama: [["VARIAN", "NORMAL"]],
  image: "./LAPTOP 17 JUTA/asus17jt.webp"
},

{
  id: 180000001,
  name: "Acer Nitro V15 52-50FX",
  category: "global",
  tier: "S",
  sold_out: true,
  alternatif: 170000001,
  alternatif_alasan: "RTX 4050 6GB, masih ada stok",
  price: 18619000,
  specs: [
    "Intel Core 5-210H",
    "Nvidia RTX 5050 8GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/3LQkWS5ace",
  image: "./LAPTOP 18 JUTA/acer18jt.webp"
},

{
  id: 180000002,
  name: "Asus Expertbook P5406CCA (PILIHAN MIMIN)",
  category: "global",
  tier: "S",
  price: 18297000,
  specs: [
    "Intel Ultra 7 255H",
    "Intel Arc 140T",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/5fofIe0VPk",
  pilihUtama: [["VARIAN", "NORMAL"]],
  image: "./LAPTOP 18 JUTA/asus18jt.webp"
},

{
  id: 190000001,
  name: "Acer Nitro V15 52-777R (PILIHAN MIMIN)",
  category: "global",
  tier: "S",
  price: 20163000,
  specs: [
    "Intel Core 7-240H",
    "Nvidia RTX 5050 8GB",
    "RAM 16GB",
    "SSD 512GB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/qkIp9EUHq",
  pilihUtama: [["Bundling", "Unit Only"]],
  image: "./LAPTOP 19 JUTA/acer19jt.webp"
},

{
  id: 190000002,
  name: "Lenovo Slim 7 Aura Edition",
  category: "global",
  tier: "S",
  sold_out: true,
  alternatif: 180000002,
  alternatif_alasan: "Intel Ultra 7, masih ada stok",
  price: 19300000,
  specs: [
    "Intel Ultra 7 258V",
    "Intel Arc 140V",
    "RAM 32GB",
    "SSD 1TB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/1AI6e8SeP",
  image: "./LAPTOP 19 JUTA/slim7.webp"
},

{
  id: 200000001,
  name: "HP Omen 15 GB0555AX ",
  category: "global",
  tier: "S",
  sold_out: true,
  alternatif: 190000001,
  alternatif_alasan: "Harga sama, GPU sama (RTX 5050)",
  price: 20139000,
  specs: [
    "AMD Ryzen 5 240",
    "Nvidia RTX 5050 8GB",
    "RAM 16GB",
    "SSD 1TB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/6AkvtRddz8",
  image: "./LAPTOP 20 JUTA/omen.webp"
},

{
  id: 200000002,
  name: "Asus Expertbook P5405CSA",
  category: "global",
  tier: "S",
  sold_out: true,
  alternatif: 180000002,
  alternatif_alasan: "Harga sama, seri Expertbook yang lebih baru",
  price: 20399000,
  specs: [
    "Intel Core Ultra 7 258V",
    "Intel Arc 140V",
    "RAM 32GB",
    "SSD 1TB"
  ],
  videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7684241462149598471",
  shopUrl: "https://s.shopee.co.id/9zxe1yTfDt",
  image: "./LAPTOP 20 JUTA/asus20jt.webp"
},


    {
    id: 212322,
    name: "Asus Expertbook PM1403CDA",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 13300000,
    specs: [
      "AMD Ryzen 7 170",
      "Radeon 780M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7683519139616394513",
    shopUrl:  "https://s.shopee.co.id/1LglGIJrBy",
    image:    "./LAPTOP 12 JUTA/asuspm1.webp"
  },


  {
    id: 140,
    name: "Apple Macbook Neo (PILIHAN MIMIN)",
    category: "global",
    tier: "A+",
    price: 13548000,
    specs: [
      "Apple A18 Pro",
      "GPU Apple A18 Pro",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7683519139616394513",
    shopUrl:  "https://s.shopee.co.id/7fXRngXlhb",
    pilihUtama: [["Variasi", "Silver - 8GB/512GB"], ["Bundle", "Non Bundle"]],
    image:    "./LAPTOP 10 JUTA/Apple Macbook Neo.webp"
  },

  {
    id: 25364,
    name: "Acer Nitro V15 ",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 14800000,
    specs: [
      "Intel Core 5-210H",
      "Nvidia RTX 3050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7683519139616394513",
    shopUrl:  "https://s.shopee.co.id/30ozF51bz0",
    image:    "./LAPTOP 14 JUTA/acernitro.webp"
  },

  {
    id: 22211,
    name: "Asus Expertbook P3 G1 (PILIHAN MIMIN)",
    category: "global",
    tier: "S",
    price: 16540000,
    specs: [
      "Intel Ultra 7 255H",
      "Intel Arc 140T",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7683519139616394513",
    shopUrl:  "https://s.shopee.co.id/3LQhROnEMZ",
    pilihUtama: [["PAKET", "NON PAKET"], ["Konfigurasi", "16/512 W11"]],
    image:    "./LAPTOP 14 JUTA/asusp3.webp"
  },

  {
    id: 213242434343,
    name: "Acer Nitro Lite 16 ",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 16678999,
    specs: [
      "Intel Core 5-210H",
      "Nvidia RTX 4050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7683519139616394513",
    shopUrl:  "https://s.shopee.co.id/4LJEcPpeoE",
    image:    "./LAPTOP 15 JUTA/acernitrolite.webp"
  },

  // Tier A+: 17,1jt. Asus Expertbook P3 (16,54jt, S) lebih murah dengan prosesor dan iGPU lebih kenceng
  {
    id: 2132422243434,
    name: "HP Omnibook 3 14-HV0036AU (PILIHAN MIMIN)",
    category: "global",
    tier: "A+",
    price: 17100000,
    specs: [
      "AMD Ryzen AI 7 445",
      "Radeon 840M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7683519139616394513",
    shopUrl:  "https://s.shopee.co.id/6q0ZcU4Umq",
    image:    "./LAPTOP 15 JUTA/hpomni.webp"
  },

    {
    id: 21235235324234,
    name: "Axioo Pongo 725 ",
    category: "bekas",
    tier: "S",
    sold_out: true,
    price: 8640000,
    specs: [
      "Intel Core i7-12650H",
      "Nvidia RTX 2050 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7679067640475979016",
    shopUrl:  "https://s.shopee.co.id/gPd6CAHFk",
    image:    "./LAPTOP 8 JUTA/pongo 725.webp"
  },
    {
    id: 2132423235234,
    name: "Acer Nitro 5 AN515-58 ",
    category: "bekas",
    tier: "S",
    sold_out: true,
    price: 9216000,
    specs: [
      "Intel Core i5-12500H",
      "Nvidia RTX 3050 4GB",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7679067640475979016",
    shopUrl:  "https://s.shopee.co.id/7fZNTHBXTV",
    image:    "./LAPTOP 9 JUTA/nitro 58.webp"
  },
  {
    id: 213242323435234,
    name: "Asus ROG Zephyrus M16 GU603HM",
    category: "bekas",
    tier: "S",
    sold_out: true,
    price: 9888000,
    specs: [
      "Intel Core i7-11800H",
      "Nvidia RTX 3050 Ti 4GB",
      "RAM 12GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7679067640475979016",
    shopUrl:  "https://s.shopee.co.id/3VjoVi3OK1",
    image:    "./LAPTOP 10 JUTA/m16.webp"
  },
  // Tier B+: 3,81jt tapi masih i5-7300U 2 core dan gak didukung Windows 11. Dell Latitude 5400 (3,76jt, S) lebih murah dengan 4 core
  {
    id: 210,
    name: "Dell Latitude 7290",
    category: "bekas",
    tier: "B+",
    price: 3805000,
    specs: [
      "Intel Core i5-7300U",
      "Intel HD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7653819332434070802",
    shopUrl:  "https://s.shopee.co.id/4LH6HHflF4",
    toko:     "M6 Store",
    pilihUtama: [["SERI&PROCESSOR", "7290 I5-7TH"], ["RAM&SSD", "16GB+256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/40iI7q3F53", harga: 3891000, toko: "GudangLaptopBTM JKT", pilih: [["Konfigurasi", "RAM 16/256 GB SSD"]] }
    ],
    image:    "./LAPTOP 2 JUTA/Dell.webp"
  },
  // Tier S: Terbaik di 3 jutaan (3,76jt): RAM 16GB, 2 slot SODIMM, 14 inci, sparepart gampang. ThinkPad T480 (3,62jt, A+) cuma 145 ribu lebih murah tapi RAM 8GB
  {
    id: 224,
    name: "Dell Latitude 5400",
    category: "bekas",
    tier: "S",
    price: 3760000,
    specs: [
      "Intel Core i5-8265U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7690951547634699528",
    shopUrl:  "https://s.shopee.co.id/9KkUIrpISq",
    toko:     "WDComputer.id",
    pilihUtama: [["Spesifikasi", "16 GB I 256 GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/9V3uVAof7t", harga: 4471000, toko: "Letopgars", pilih: [["VARIASI", "DELL 5400 i5 8TH"], ["KAPASITAS", "16GB/256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/dell 5400.webp"
  },
  // Tier A: 3,90jt, ringkas 13,3 inci. Dell Latitude 5400 (3,76jt, S) lebih murah, prosesor sama, dan RAM-nya bisa ditambah
  {
    id: 226,
    name: "ThinkPad X390",
    category: "bekas",
    tier: "A",
    price: 3900000,
    specs: [
      "Intel Core i5-8265U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7656357978982894866",
    shopUrl:  "https://s.shopee.co.id/4LL8WS1yP9",
    toko:     "M6 Store",
    pilihUtama: [["SERI&PROCESSOR", "X390 Ci5-8TH"], ["RAM&SSD", "16B+256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/907jprS0Pc", harga: 4090000, toko: "LockStore", varian: "i5-8365U", pilih: [["RAM - SSD", "16GB - 256GB"], ["Processor", "CORE I5 GEN 8"]] }
    ],
    image:    "./LAPTOP 3 JUTA/thinkpad x.webp"
  },
  // Tier A: 4,47jt, bodi tipis 1,32 kg. Prosesor sama kayak ThinkPad T480 (3,62jt, A+) yang 855 ribu lebih murah
  {
    id: 1,
    name: "Lenovo ThinkPad T480s",
    category: "bekas",
    tier: "A",
    price: 4470000,
    specs: [
      "Intel Core i5-8250U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7646777812036160786?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/4VeYil1L4A",
    toko:     "M6 Store",
    pilihUtama: [["SERI&PROCESSOR", "T480s Ci5-8TH"], ["RAM & SSD", "16GB+256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/6AnSX2o9YS", harga: 4755000, toko: "Gugel Laptop", pilih: [["Seri/ Procesor", "T480s i5-8th"], ["RAM / SSD", "16GB / 256GB"]] },
      { url: "https://s.shopee.co.id/60U2KjomtR", harga: 4865000, toko: "Glory Computer", pilih: [["Konfigurasi", "i5 Gen 8"], ["Ram & SSD", "16GB / 256GB"]] },
      { url: "https://s.shopee.co.id/6VQIvemssY", harga: 4613000, toko: "LockStore", pilih: [["Type", "T480s i5 Gen 8"], ["KAPASITAS", "16GB SSD 256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad T480s.webp"
  },
  // Tier A+: 4,46jt, pilihan buat yang butuh 14 inci dan RAM bisa ditambah. ThinkPad X13 Gen 1 (4,69jt, S) multi core-nya 1,7x lebih kenceng tapi 13 inci dan RAM onboard
  {
    id: 224454,
    name: "ThinkPad T495",
    category: "bekas",
    tier: "A+",
    price: 4461000,
    specs: [
      "AMD Ryzen 5 3500U",
      "Radeon Vega 8",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7673058681805720852",
    shopUrl:  "https://s.shopee.co.id/80C5tj9wDD",
    toko:     "Planet Laptop PSI",
    pilihUtama: [["LENOVO T495", "T495 AMD R.5 16/256"]],
    linkLain: [
      { url: "https://s.shopee.co.id/4B1iKM61C4", harga: 4565000, toko: "M6 Store", pilih: [["SERI&PROCESSOR", "T495 R5/3500U"], ["RAM&SSD", "16GB+256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/ThinkPad T495.webp"
  },
  // Tier A: Tetap A. 4,4 juta, setara T480s dan Latitude 5400 di harga mirip. Latitude 7400 gak pernah pakai i5-8250U, i5 gen 8-nya 8265U atau 8365U (spec sheet Dell)
  {
    id: 2,
    name: "Dell Latitude 7400",
    category: "bekas",
    tier: "A",
    price: 4375000,
    specs: [
      "Intel Core i5-8265U",
      "Intel UHD Graphics 620",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7646777812036160786?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/AUwRh3fJQa",
    toko:     "M6 Store",
    pilihUtama: [["Processor", "7400 i5-8TH"], ["Ram & SSD", "16GB/256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/AKd1UkfwlZ", harga: 4750000, toko: "Electro Com", varian: "Touchscreen", pilih: [["Tipe", "7400 i5 Gen8 TS"], ["Kapasitas", "RAM 16GB SSD 256GB"]] }
    ],
    image:    "./LAPTOP 3 JUTA/Dell Latitude 7400.webp"
  },
  // Tier B+: 4,50jt, hampir sama persis kayak Latitude 7410 i5-10210U (4,29jt, A) tapi lebih mahal
  {
    id: 10,
    name: "Dell Latitude 7410",
    category: "bekas",
    tier: "B+",
    price: 4504000,
    specs: [
      "Intel Core i5-10310U",
      "Intel UHD Graphics 10th Gen",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7647551966968646919?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/30qQlGqGWv",
    toko:     "WDComputer.id",
    pilihUtama: [["Spesifikasi", "16 GB I 256 GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/4fyekKjv9D", harga: 4936000, toko: "Electro Com", pilih: [["Tipe Layar", "7410 i5 Gen10"], ["Kapasitas", "RAM 16GB SSD 256GB"]] },
      { url: "https://s.shopee.co.id/3B9qxZpdBw", harga: 4657000, toko: "Letopgars", pilih: [["TYPE", "7410 i5 10th"], ["KAPASITAS", "16/256"]] },
      { url: "https://s.shopee.co.id/2qX0Yxqtru", harga: 4865000, toko: "Glory Computer", pilih: [["Processor", "i5 Gen 10"], ["Ram & SSD", "16GB / 256GB"]] }
    ],
    image:    "./LAPTOP 4 JUTA/Dell Latitude 7410.webp"
  },


  {
    id: 13,
    name: "ThinkPad T14 Gen 2 (INTEL)",
    category: "bekas",
    tier: "A+",
    price: 5990000,
    specs: [
      "Intel Core i5-1135G7",
      "Intel Iris Xe",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7647900471994125576?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/60QFanNvAP",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "T14-G2/ i5-11th"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/20xDk5GFCG", harga: 5587000, toko: "MBM Tech Store", pilih: [["RAM & SSD", "16GB/256GB SSD"]] }
    ],
    image:    "./LAPTOP 5 JUTA/ThinkPad T14 G2.webp"
  },
  {
    id: 92,
    name: "Advan 2 in 1 Go Touchscreen",
    category: "odm",
    tier: "B",
    price: 6032000,
    specs: [
      "AMD Ryzen 3 3200U",
      "Radeon Vega 3",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7647900471994125576?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/4LGwJSZjMn",
    pilihUtama: [["Konfigurasi", "8GB/256GB"], ["Tambahan", "360 Go Win 11"]],
    image:    "./LAPTOP 5 JUTA/Advan 360.webp"
  },

    {
    id: 2223235,
    name: "ThinkPad T14 Gen 1 Ryzen 7",
    category: "bekas",
    tier: "S",
    price: 6085000,
    specs: [
      "AMD Ryzen 7 Pro 4750U",
      "Radeon Vega 7",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7689440374204501255",
    shopUrl:  "https://s.shopee.co.id/9ANHSEyLIM",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "T14 G1/ R7-4750U"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/1gKNLTHVsA", harga: 5705000, toko: "M6 Store", pilih: [["SERI&PROCESSOR", "T14 G1 R7/4750U"], ["RAM&SSD", "16GB+256GB"]] }
    ],
    image:    "./LAPTOP 5 JUTA/thinkpadr7.webp"
  },
  {
    id: 224245,
    name: "ThinkPad L14 Gen 2 (PILIHAN MIMIN)",
    category: "bekas",
    tier: "S",
    price: 6465000,
    specs: [
      "AMD Ryzen 7 5850U",
      "Radeon Vega 8",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7656357978982894866",
    shopUrl:  "https://s.shopee.co.id/6L3euSMF4y",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "L14 G2/ R7-5850U"], ["RAM / SSD", "16GB / 256GB"]],
    linkLain: [
      { url: "https://s.shopee.co.id/5LELXWhISm", harga: 7275000, toko: "LockStore" }
    ],
    image:    "./LAPTOP 5 JUTA/thinkpad l.webp"
  },

  {
    id: 90,
    name: "Axioo Hype 3 G11",
    category: "odm",
    tier: "B+",
    sold_out: true,
    price: 6750000,
    specs: [
      "Intel Core i3-1115G4",
      "Intel UHD Graphics 11th Gen",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7647900471994125576?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/4VaMVbGAtR",
    image:    "./LAPTOP 5 JUTA/Axioo Hype 3.webp"
  },
  {
    id: 232,
    name: "Dell Precision 7730 (TEKNIK)",
    category: "bekas",
    tier: "S",
    sold_out: true,
    price: 6080000,
    specs: [
      "Intel Core i7-8850H",
      "Nvidia Quadro P3200 6GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7664957995209542919",
    shopUrl:  "https://s.shopee.co.id/111UtB08HV",
    image:    "./LAPTOP 6 JUTA/Dell 7730.webp"
  },
    {
    id: 234,
    name: "Axioo Hype 1 (WAJIB NONTON VIDEO)",
    category: "odm",
    tier: "C",
    price: 4850000,
    specs: [
      "Intel Celeron N4020",
      "Intel UHD Graphics 600",
      "RAM 4GB",
      "SSD 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7667920615688523015",
    shopUrl:  "https://s.shopee.co.id/7VHrvb9amm",
    pilihUtama: [["Color", "4GB WIN"], ["PAKET", "TANPA ANTIGORES"]],
    image:    "./LAPTOP 3 JUTA/Axioo Hype 1.webp"
  },
  // Tier A: turun dari A+ (24 Des 2026). G5 aslinya WX3100 2GB dan i7-8550U/8650U (HP QuickSpecs), bukan spek G6. Nambah 208rb udah dapet G6 VRAM 4GB dan SSD 512GB. Tipe i7 gak ketulis di listing, diisi 8550U
  {
    id: 23564,
    name: "HP Zbook 15U G5 (TEKNIK)",
    category: "bekas",
    tier: "A",
    price: 5773000,
    specs: [
      "Intel Core i7-8550U",
      "Radeon Pro WX3100 2GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7667920615688523015",
    shopUrl:  "https://s.shopee.co.id/9ANSf5XKTG",
    toko:     "Electro Com",
    pilihUtama: [["Tipe", "Zbook G5 i7 Gen8"], ["Kapasitas", "RAM 16/256 SSD"]],
    image:    "./LAPTOP 5 JUTA/zbook.webp"
  },


  // Tier A: 8,50jt, RAM 32GB di bodi 1,27 kg dengan Ryzen 7 Pro 5850U. Kekurangan: SSD 256GB, dan yang RAM 16GB jauh lebih murah
  {
    id: 17,
    name: "HP Elitebook 835 G8",
    category: "bekas",
    tier: "A",
    price: 8501000,
    specs: [
      "AMD Ryzen 7 Pro 5850U",
      "Radeon Vega 8",
      "RAM 32GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648254926623182098?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/8fUnVhCYKl",
    toko:     "Jakarta Laptop",
    pilihUtama: [["RAM", "835 RAM 32GB R7-5850"], ["KAPASITAS", "SSD 256GB"]],
    image:    "./LAPTOP 6 JUTA/HP Elitebook 835 G8.webp"
  },
  // Tier B+: 9,2 juta sama mahalnya dengan P1 Gen 2 (i7-9850H + T2000, SSD 512GB) yang GPU-nya lebih kuat
  {
    id: 83,
    name: "ThinkPad P53 (TEKNIK)",
    category: "bekas",
    tier: "B+",
    price: 9166000,
    specs: [
      "i7-9850H",
      "Nvidia Quadro T1000 4GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7680825353316633874",
    shopUrl:  "https://s.shopee.co.id/5AuvLEQcFS",
    toko:     "GudangLaptopBTM",
    varianUtama: "SSD 512GB",
    pilihUtama: [["VARIAN", "RAM 16/512 GB SSD"]],
    linkLain: [
      { url: "https://s.shopee.co.id/2Lajy1JwOV", harga: 9175000, toko: "LockStore", pilih: [["RAM DAN SSD", "16GB- 256GB"]] }
    ],
    image:    "./LAPTOP 6 JUTA/ThinkPad T15 G2.webp"
  },
  {
    id: 7,
    name: "Advan Workplus Heritage",
    category: "odm",
    tier: "A+",
    price: 8225000,
    specs: [
      "AMD Ryzen 5 7535HS",
      "Radeon 660M",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648607001504730386?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/W4Dl99kBh",
    pilihUtama: [["SSD", "SSD256GB"], ["RAM&ANTIGORES", "RAM8GB"]],
    image:    "./LAPTOP 7 JUTA/Advan Workplus Heritage.webp"
  },
  {
    id: 20,
    name: "Infinix Xbook B14",
    category: "odm",
    tier: "A",
    price: 8695000,
    specs: [
      "AMD Ryzen 5 7535HS",
      "Radeon 660M",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648607001504730386?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/7fXOIQsUM6",
    pilihUtama: [["Konfigurasi", "Ryzen 5 8GB-Silver"]],
    image:    "./LAPTOP 7 JUTA/Infinix Xbook B14.webp"
  },
  {
    id: 25,
    name: "Dell Latitude 7430",
    category: "bekas",
    tier: "S",
    sold_out: true,
    price: 7500000,
    specs: [
      "Intel Core i7-1270P",
      "Intel Iris Xe G7",
      "RAM 32GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648607001504730386?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/1LdKlvIdib",
    image:    "./LAPTOP 7 JUTA/Dell Latitude 7430.webp"
  },

  {
    id: 26,
    name: "Advan Workmate Ultra",
    sold_out: true,
    alternatif: 623523523532,
    alternatif_alasan: "RAM 16GB, harga beda tipis",
    category: "odm",
    tier: "A",
    price: 7902000,
    specs: [
      "Intel Ultra 5 115U",
      "Intel Arc",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648994950436228359?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/3B8DcZTVSk",
    image:    "./LAPTOP 7 JUTA/Advan Workmate Ultra.webp"
  },
  {
    id: 22,
    name: "Asus Vivobook 14 A1404VA",
    category: "global",
    tier: "A",
    price: 8755000,
    specs: [
      "Intel Core i3-1315U",
      "Intel UHD Graphics 13th Gen",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648607001504730386?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/3qKfjkUIbu",
    pilihUtama: [["Konfigurasi", "8GB/512GB SILVER"], ["Paket", "NORMAL"]],
    image:    "./LAPTOP 7 JUTA/Asus Vivobook 14.webp"
  },
  {
    id: 28,
    name: "Acer TravelMate P40 (PILIHAN MIMIN)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 10411080,
    specs: [
      "Intel Core i5-1335U",
      "Intel Iris Xe",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7678246023713656072",
    shopUrl:  "https://s.shopee.co.id/3qNuPvemll",
    image:    "./LAPTOP 8 JUTA/Acer TravelMate P40.webp"
  },
  {
    id: 29,
    name: "Asus Expertbook P1 P1403CVA (PILIHAN MIMIN)",
    category: "global",
    tier: "A",
    price: 9754000,
    specs: [
      "Intel Core 3 100U",
      "Intel® Graphics",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648994950436228359?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/LknbWZiWC",
    pilihUtama: [["Variasi", "Standard"]],
    image:    "./LAPTOP 8 JUTA/Asus Expertbook.webp"
  },
  // Tier A: turun dari A+ (24 Des 2026). RAM bawaan 8GB, padahal iGPU Arc butuh 16GB dual channel. Axioo Hype 5 AMD X6-11 (8,58jt, S) lebih murah dan udah 16GB dual channel
  // Catatan lama: restok 14 Des. Core Ultra 5 125H kencang dan RAM DDR5 SODIMM bisa ditambah, tapi baru 8GB/256GB. Axioo Hype 7 AMD X8-1 (9,88jt, S) cuma beda dikit udah dapet 16GB/512GB dan prosesor lebih kencang
  {
    id: 8,
    name: "Axioo Hype Ai 5",
    category: "odm",
    tier: "A",
    price: 9240000,
    specs: [
      "Intel Ultra 5 125H",
      "Intel Arc",
      "RAM 8GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7648994950436228359?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/5LEEpKYovV",
    toko:     "Axioo Authorized Store Bogor",
    pilihUtama: [["Paket Bundle", "Bundle Normal"], ["0S", "Dos"]],
    image:    "./LAPTOP 8 JUTA/Axioo Hype Ai 5.webp"
  },
  {
    id: 100,
    name: "ThinkPad P15 Gen 1 (TEKNIK)",
    category: "bekas",
    tier: "S",
    sold_out: true,
    alternatif: 170,
    alternatif_alasan: "GPU lebih kenceng (T2000), +460rb",
    price: 8544000,
    specs: [
      "i7-10850H",
      "Nvidia Quadro T1000",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7650475605644905735?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/902mDBFWzY",
    image:    "./LAPTOP 8 JUTA/ThinkPad T14 G3 AMD.webp"
  },

  // Tier B+: Kemahalan: RAM cuma 8GB dan iGPU-nya UHD. Di harga segini Tecno Megabook K14SFA (10,65jt, A+) udah RAM 16GB dengan iGPU Radeon 680M yang jauh lebih kenceng
  {
    id: 32,
    name: "Lenovo Ideapad Slim 3 14",
    sold_out: true,
    category: "global",
    tier: "B+",
    price: 10519878,
    specs: [
      "Intel Core i5-13420H",
      "Intel UHD Graphics 13th Gen",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7649347329555729682?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/gNe0m4CIa",
    image:    "./LAPTOP 9 JUTA/Lenovo Ideapad Slim 3.webp"
  },
  {
    id: 36,
    name: "ThinkPad P71 (TEKNIK)",
    category: "bekas",
    tier: "S",
    price: 8035000,
    specs: [
      "Intel Xeon E3-1535M v6",
      "Nvidia Quadro P4000 8GB",
      "RAM 16GB",
      "SSD 256GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7680825353316633874",
    shopUrl:  "https://s.shopee.co.id/2qUDjaXQBj",
    toko:     "Gugel Laptop",
    pilihUtama: [["RAM / SSD", "16GB / 256GB"]],
    image:    "./LAPTOP 9 JUTA/ThinkPad P71.webp"
  },

  {
    id: 31,
    name: "Advan Workplus Ai",
    category: "odm",
    tier: "A+",
    price: 9554000,
    specs: [
      "AMD Ryzen 7 255",
      "Radeon 780M",
      "RAM 8GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7678246023713656072",
    shopUrl:  "https://s.shopee.co.id/2VrDegH68c",
    pilihUtama: [["GARANSI", "GARANSI DEFAULT"], ["BUNDILING", "UNIT ONLY"]],
    image:    "./LAPTOP 9 JUTA/Advan Workplus Ai.webp"
  },
  {
    id: 160,
    name: "Axioo Hype 7 AMD X9",
    category: "odm",
    tier: "S",
    sold_out: true,
    alternatif: 3878074,
    alternatif_alasan: "Sama-sama Axioo Hype 7, lebih murah 470rb",
    price: 10128000,
    specs: [
      "AMD Ryzen 7 8745HS",
      "Radeon 780M",
      "RAM 32GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7651227474537270536?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/20t53TtreC",
    image:    "./LAPTOP 10 JUTA/Axioo Hype 7 AMD X9.webp"
  },


  {
    id: 120,
    name: "Acer Swift Go 14 AI",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 10463000,
    specs: [
      "Snapdragon X Plus",
      "Qualcomm Adreno",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7651227474537270536?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/1LdODPWdOg",
    image:    "./LAPTOP 10 JUTA/Acer Swift Go 14 AI.webp"
  },
  // Tier A+: 9,18jt, Quadro T2000 di bodi tipis 1,7 kg, SSD 512GB. Sparepart susah dicari
  {
    id: 170,
    name: "ThinkPad P1 Gen 2 (TEKNIK)",
    category: "bekas",
    tier: "A+",
    price: 9175000,
    specs: [
      "Intel Core i7-9850H",
      "Nvidia Quadro T2000 4GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7680825353316633874",
    shopUrl:  "https://s.shopee.co.id/8fS0gSl2Sn",
    toko:     "Gugel Laptop",
    pilihUtama: [["Seri/Processor", "i7-9850H"], ["RAM / SSD", "16GB / 512GB"]],
    image:    "./LAPTOP 10 JUTA/ThinkPad P1 G2.webp"
  },
  {
    id: 201,
    name: "HP Omnibook 3 Next Gen Ai 14",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 10880000,
    specs: [
      "AMD Ryzen AI 5 340",
      "Radeon 840M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7651590893132107026?is_from_webapp=1&sender_device=pc",
    shopUrl:  "https://s.shopee.co.id/3B53omfidq",
    image:    "./LAPTOP 10 JUTA/HP Omnibook.webp"
  },

  {
    id: 216,
    name: "Asus Vivobook S14",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 13014000,
    specs: [
      "Intel Ultra 5 225H",
      "Intel Arc 130T",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7654537785574984978",
    shopUrl:  "https://s.shopee.co.id/7AbP7wO4xV",
    image:    "./LAPTOP 13 JUTA/Asus.webp"
  },
  {
    id: 218,
    name: "HP Pavilion Plus 14",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 13994000,
    specs: [
      "AMD Ryzen 7-7840U",
      "Radeon 780M",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7654537785574984978",
    shopUrl:  "https://s.shopee.co.id/4VadxYRDTU",
    image:    "./LAPTOP 13 JUTA/HP.webp"
  },
  {
    id: 219,
    name: "MSI Thin 15 B13VE-3415 ",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 14439000,
    specs: [
      "Intel Core i5-13420H",
      "Nvidia GeForce RTX 4050 6GB",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7656043970857913618",
    shopUrl:  "https://s.shopee.co.id/1gGZItsz7U",
    image:    "./LAPTOP 13 JUTA/MSIT.webp"
  },
  {
    id: 223,
    name: "Asus Zenbook 14 OLED",
    category: "global",
    tier: "S",
    sold_out: true,
    price: 14274000,
    specs: [
      "AMD Ryzen 7 8840HS",
      "Radeon 780M",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7656043970857913618",
    shopUrl:  "https://s.shopee.co.id/2LWG6YWjzk",
    image:    "./LAPTOP 14 JUTA/Asus.webp"
  },
  {
    id: 221,
    name: "HP Omnibook 3 Ai 14 (PILIHAN MIMIN)",
    sold_out: true,
    category: "global",
    tier: "S",
    price: 14724000,
    specs: [
      "Intel Ultra 5 325",
      "Intel Xe3",
      "RAM 16GB",
      "SSD 512GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7656043970857913618",
    shopUrl:  "https://s.shopee.co.id/70I5f17yL5",
    image:    "./LAPTOP 14 JUTA/HP Omni.webp"
  },
  // Tier B: Cuma ada SSD 1TB di 9,5 juta. ZBook 15 G5 (i7-8750H + P1000, SSD 1TB) cuma 8,5 juta, P52 P3200 8,4 juta
  {
    id: 5,
    name: "ThinkPad P52 (TEKNIK)",
    category: "bekas",
    tier: "B",
    price: 9451000,
    specs: [
      "Intel Core i7-8750H",
      "Nvidia Quadro P1000 4GB",
      "RAM 16GB",
      "SSD 1TB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/photo/7680825353316633874",
    shopUrl:  "https://s.shopee.co.id/50bV8vRFaR",
    toko:     "GudangLaptopBTM",
    pilihUtama: [["VARIAN", "RAM 16/1 TB"]],
    image:    "./LAPTOP 5 JUTA/ThinkPad P52.webp"
  },

  // Tier B+: Laptop baru termurah yang masih layak buat kerja ringan. Intel N100 4 core jauh di atas Celeron N4020 punya Axioo Hype 1 (4,38jt, C) dan 475 ribu lebih murah. Tapi penyimpanannya eMMC 128GB (bukan SSD) dan layar HD. RAM 1 slot, maks 16GB, ada slot SSD kosong
  {
    id: 2026111101,
    name: "Advan T-Book",
    category: "odm",
    tier: "B+",
    price: 3900000,
    specs: [
      "Intel N100",
      "Intel UHD Graphics",
      "RAM 8GB",
      "eMMC 128GB"
    ],
    videoUrl: "https://www.tiktok.com/@pantautech.id/",
    shopUrl:  "https://s.shopee.co.id/BVHBvcACt",
    image:    "./LAPTOP 3 JUTA/Advan T-Book 3 Juta.webp"
  },
];