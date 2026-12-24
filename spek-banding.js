/**
 * spek-banding.js – Data tambahan buat fitur "Bandingin 2 laptop"
 * Terpisah dari products.js, jadi products.js gak perlu diubah.
 * ============================================================
 * SKOR_CPU1: skor PassMark satu core (kerjaan sehari-hari).
 * SKOR_CPU : skor PassMark CPU Mark per chip (semua core, kerja berat).
 *            Format [kata kunci, skor]. Kata kunci dicocokkan ke specs[0]
 *            (huruf kecil). Satu chip cukup diisi sekali, semua laptop
 *            yang pakai chip itu otomatis kebagian.
 * SKOR_GPU : skor 3DMark Time Spy Graphics buat GPU terpisah (dGPU:
 *            RTX, GTX, MX, Quadro), dicocokkan ke specs[1]. Taruh yang
 *            lebih spesifik di atas ("rtx 3050 ti" sebelum "rtx 3050").
 * SKOR_IGPU: skor Time Spy Graphics buat iGPU, dicocokkan ke PROSESOR
 *            (specs[0]), karena iGPU ikut chip prosesornya.
 *            Apple dan Snapdragon gak usah diisi, otomatis "Tidak tersedia".
 * FISIK    : data per laptop, kunci = id di products.js.
 *            { berat: 1.47, bodi: "Aluminium", mil: true, ram: "2 slot" }
 *            ram: "4 slot" / "2 slot" / "1 slot + onboard" / "1 slot" / "Onboard"
 * Nilai "na" = benchmark-nya memang gak ada (GPU lawas), tampil "Tidak tersedia".
 * Data yang belum diisi otomatis disembunyikan di tabel.
 * Sumber: PassMark CPU Mega Page dan Notebookcheck (avg), dicek 16-12-2026.
 * ============================================================
 */
const SKOR_CPU = [
  ["255hx", 47814], ["12450hx", 17586], ["6800h", 22838], ["6850u", 20503],
  ["6600h", 18495], ["5850u", 16271], ["6650u", 16247], ["7430u", 15015], ["4750u", 14458],
  ["5650u", 13793], ["i7-1265u", 13017], ["i5-1245u", 12723], ["i5-1235u", 12439],
  ["core 3 304", 12210], ["4650u", 11895], ["4500u", 10600], ["i3-1215u", 10101],
  ["i7-8850h", 10007], ["i5-1135g7", 9275], ["e3-1535m", 7849], ["3500u", 6762],
  ["i5-8265u", 5759], ["n100", 5300], ["i5-1345u", 13780], ["i5-1145g7", 9160],
  ["e3-1505m", 6958], ["3700u", 7139], ["i7-13620h", 23091], ["i5-10210u", 6001],
  ["i7-7700hq", 6893], ["i7-8665u", 6128], ["i7-10510u", 6325], ["i7-1165g7", 9712],
  ["i7-9750h", 10526], ["i7-8750h", 9724], ["i7-1255u", 12900], ["9850h", 10752],
  ["i7-11800h", 19528], ["5800h", 20406], ["4600h", 14029], ["i5-12500h", 20154],
  ["i5-11400h", 15083], ["3865u", 1348], ["i5-4300u", 2486], ["i5-3320m", 2657],
  ["i5-4200u", 2181], ["i5-6200u", 2996], ["i5-8350u", 6075], ["i5-8250u", 5781],
  ["i5-6300u", 3198], ["i7-4770hq", 5998], ["i5-7300u", 3613], ["i7-8650u", 6169],
  ["i5-13420h", 16708], ["7445hs", 18416], ["210h", 17893], ["i7-6700hq", 6523],
  ["3020e", 2390], ["ai 7 350", 25007], ["ryzen 7 255", 28583], ["ryzen 7 260", 27861], ["7-240h", 23901],
  ["9 270h", 26998], ["x7 358h", 33440], ["7 250", 25037], ["9 285h", 34260],
  ["apple m5", 26768], ["5400u", 10682], ["n4500", 1763], ["5 125h", 19865],
  ["8745hs", 28478], ["i7-12650h", 21161], ["5500h", 11216], ["7540u", 17458],
  ["8940hx", 49220], ["7735hs", 22098], ["x1-26-100", 16314], ["5 135h", 21770],
  ["i7-1260p", 16316], ["i7-12700h", 24884], ["i7-11850h", 19512], ["5600h", 16303],
  ["i5-12450h", 15821], ["226v", 17944], ["ultra 7 255h", 30754], ["258v", 18893],
  ["ryzen 5 240", 22554], ["ryzen 7 170", 20465], ["a18 pro", 11806], ["ai 7 445", 18214],
  ["i5-10310u", 5955], ["3200u", 3696], ["i3-1115g4", 5793], ["n4020", 1532],
  ["i7-8565u", 5931], ["i7-8550u", 5795], ["7535hs", 17520], ["i7-1270p", 16071], ["5 115u", 11735],
  ["i3-1315u", 10946], ["i5-1335u", 13709], ["3 100u", 12207], ["10850h", 11452],
  ["ai 5 340", 19686], ["5 225h", 27844], ["7840u", 24323], ["8840hs", 24460],
  ["ultra 5 325", 18994]
];

// Skor SATU core (PassMark Single Thread, Okt/Nov 2026). Kata kunci sama kayak SKOR_CPU.
// Prosesor baru: isi di SKOR_CPU dan di sini juga.
const SKOR_CPU1 = [
  ["255hx", 4542], ["12450hx", 3291], ["6800h", 3179], ["6850u", 3196], ["6600h", 3139],
  ["5850u", 2832], ["6650u", 2991], ["7430u", 2887], ["4750u", 2444], ["5650u", 2725],
  ["i7-1265u", 3103], ["i5-1245u", 3021], ["i5-1235u", 3040], ["4650u", 2350], ["4500u", 2395],
  ["i3-1215u", 3086], ["i7-8850h", 2341], ["i5-1135g7", 2592], ["e3-1535m", 2098], ["3500u", 1884],
  ["i5-8265u", 2000], ["n100", 1879], ["i5-1345u", 3268], ["i5-1145g7", 2652], ["e3-1505m", 2016],
  ["3700u", 1931], ["i7-13620h", 3547], ["i5-10210u", 2087], ["i7-7700hq", 2047], ["i7-8665u", 2141],
  ["i7-10510u", 2187], ["i7-1165g7", 2711], ["i7-9750h", 2380], ["i7-8750h", 2261], ["i7-1255u", 3142],
  ["9850h", 2437], ["i7-11800h", 3003], ["5800h", 2984], ["4600h", 2409], ["i5-12500h", 3361],
  ["i5-11400h", 2944], ["3865u", 1050], ["i5-4300u", 1470], ["i5-3320m", 1603], ["i5-4200u", 1283],
  ["i5-6200u", 1535], ["i5-8350u", 1975], ["i5-8250u", 1868], ["i5-6300u", 1628], ["i7-4770hq", 1895],
  ["i5-7300u", 1867], ["i7-8650u", 2093], ["i5-13420h", 3345], ["7445hs", 3442], ["210h", 3516],
  ["i7-6700hq", 1915], ["3020e", 1382], ["ai 7 350", 3836], ["ryzen 7 255", 3713], ["ryzen 7 260", 3723],
  ["7-240h", 3779], ["9 270h", 3778], ["x7 358h", 4058], ["7 250", 3679], ["9 285h", 4418],
  ["apple m5", 5771], ["5400u", 2719], ["n4500", 1252], ["5 125h", 3311], ["8745hs", 3718],
  ["i7-12650h", 3467], ["5500h", 2865], ["7540u", 3407], ["8940hx", 3867], ["7735hs", 3233],
  ["x1-26-100", 2863], ["5 135h", 3458], ["i7-1260p", 3188], ["i7-12700h", 3478], ["i7-11850h", 3030],
  ["5600h", 2868], ["i5-12450h", 3265], ["226v", 3753], ["ultra 7 255h", 4309], ["258v", 4010],
  ["ryzen 5 240", 3669], ["ryzen 7 170", 3154], ["a18 pro", 4076], ["ai 7 445", 3610], ["i5-10310u", 2102],
  ["3200u", 1761], ["i3-1115g4", 2532], ["n4020", 1122], ["i7-8565u", 2087], ["i7-8550u", 2001], ["7535hs", 3093],
  ["i7-1270p", 3226], ["5 115u", 3166], ["i3-1315u", 3255], ["i5-1335u", 3238], ["3 100u", 3459],
  ["10850h", 2658], ["ai 5 340", 3705], ["5 225h", 4251], ["7840u", 3535], ["8840hs", 3568],
  ["ultra 5 325", 3771]
];

// Sparepart laptop BEKAS: "Gampang", "Sedang", "Susah" dicari di Shopee.
// Dicek 23 Des 2026: baterai, keyboard, LCD, engsel/casing, kipas (halaman pertama Shopee).
//   Sparepart "aman" kalau dijual minimal 3 toko. 4-5 yang aman dan gak ada yang 0 = Gampang, 2-3 = Sedang, 0-1 = Susah.
//   Ada 1 sparepart yang 0 toko = paling tinggi Sedang. Ada 2 atau lebih yang 0 toko = Susah.
// Dicocokkan ke nama laptop, yang paling atas menang. Yang gak ada di sini barisnya gak ditampilin.
const SPAREPART = [
  // dicek langsung
  [/dynabook g83/i, "Susah"],        // baterai 1 (kode PS0011UA1BRS; PA5331U itu punya G83 lama), keyboard 1, LCD 3, casing 2, kipas 2
  [/lifebook u939/i, "Sedang"],      // baterai 5+, keyboard 0, LCD 4, casing 4, kipas 4
  [/thinkpad p1 gen 2/i, "Susah"],   // baterai 5+, keyboard 2, LCD 0, casing 1, kipas 0
  [/thinkpad x13 gen 1/i, "Gampang"],
  [/thinkpad t480$|thinkpad t480 /i, "Gampang"],
  [/thinkpad t14 gen 2/i, "Gampang"],
  [/latitude (5400|7420)/i, "Gampang"],
  [/elitebook 845 g8/i, "Gampang"],
  [/zbook firefly 14 g8/i, "Gampang"],
  [/thinkpad t14 gen 3/i, "Gampang"],
  [/thinkpad t14 gen 4/i, "Sedang"],           // keyboard 2, kipas 2
  [/thinkpad x1 carbon gen 10/i, "Gampang"],   // casing 2
  [/thinkpad p15 gen 2/i, "Susah"],            // baterai 4, keyboard 0, LCD 0, casing 1, kipas 0
  [/thinkpad p52/i, "Sedang"],                 // LCD 2, casing 1, kipas 2
  [/thinkpad p53/i, "Gampang"],                // casing 1 (mahal)
  [/latitude (5430|7430)/i, "Gampang"],
  [/latitude 9420/i, "Susah"],                 // baterai 3, keyboard 0, LCD 0, casing 0, kipas 5+
  [/zbook 15 g5/i, "Gampang"],                 // LCD 1
  [/zbook 15u g6/i, "Gampang"],                // LCD 1
  [/zbook fury g8/i, "Sedang"],                // LCD 0, kipas 2
  [/thinkpad x13 gen 2/i, "Gampang"],          // kipas 2, casing mahal
  [/thinkpad t14s gen 3/i, "Gampang"],         // casing 1
  [/thinkpad p1 gen 1/i, "Susah"],             // baterai 5+, keyboard 5+, LCD 0, casing 2, kipas 0
  [/thinkpad p15v gen 3/i, "Susah"],           // baterai 3, keyboard 4, LCD 0, casing 1, kipas 0
  [/thinkpad p51/i, "Sedang"],                 // casing 0, kipas mahal
  [/thinkpad p71/i, "Susah"],                  // baterai 5+, keyboard 5+, LCD 0, casing 1, kipas 0
  [/thinkpad x240/i, "Gampang"],
  [/precision 3470/i, "Susah"],                // baterai 5+ (sekitar 1 juta), keyboard 0, LCD 0, casing 0, kipas 1
  [/precision 3560/i, "Gampang"],              // LCD 1
  [/latitude e6430/i, "Gampang"],
  [/probook 640 g2/i, "Gampang"],
  [/ideapad gaming 3/i, "Gampang"],            // dicek buat tipe 15ACH6
  [/macbook pro retina 15/i, "Gampang"],       // tipe 2015, casing 2, LCD mahal
  // ngikut seri yang udah dicek. Yang gak ada di daftar ini belum dicek.
  [/thinkpad (t470|t480s|t490|t495|t14 gen 1|p14s gen 1|l490|l14 gen [12]|x270|x280|x390|x395)/i, "Gampang"],
  [/latitude (5290|5490|7290|7400|7410|5420|5330|7330)/i, "Gampang"],
  [/elitebook (845 g7|835 g8)|zbook 15u g5/i, "Gampang"]
];

// GPU terpisah. Taruh yang spesifik di atas ("3050 ti" sebelum "3050").
// P4000 sengaja "na": notebookcheck cuma punya 1 data dan angkanya lebih rendah dari P3200.
const SKOR_GPU = [
  ["3050 ti", 5227], ["3050 6gb", 5009], ["3050", 4448], ["2050", 3155], ["4050", 7679],
  ["5050", 8892], ["5060", 11674], ["5070", 13256], ["5080", 20727], ["gtx 1650", 3430],
  ["950m", 971], ["mx450", 1796], ["mx330", 1136], ["mx250", 1070], ["a2000", 5151],
  ["t1200", 3492], ["t1000", 3123], ["t2000", "na"], ["t550", 2021], ["t500", 1814],
  ["p520", 999], ["p1000", 1395], ["p2000", 2046], ["p3200", 4155], ["p4000", "na"],
  ["m2200", 1724], ["m1200", "na"], ["m2000m", "na"], ["5500m", 4209], ["wx3200", 956],
  ["wx3100", 820], ["wx 3100", 820],
  ["wx 3200", 956]
];

// iGPU, dicari dari nama PROSESOR
const SKOR_IGPU = [
  ["5650u", 980], ["4650u", 821], ["6800h", 2195], ["6850u", 2195], ["i5-1345u", 1175],
  ["i5-1145g7", 1175], ["3700u", 724], ["i5-8265u", 389], ["i5-10210u", 389],
  ["i5-1135g7", 1175], ["4500u", 821], ["3865u", 195], ["i5-4300u", "na"],
  ["i5-3320m", "na"], ["i5-4200u", "na"], ["i5-6200u", 263], ["i5-8350u", 389],
  ["i5-8250u", 389], ["3500u", 673], ["i7-8665u", 389], ["i5-6300u", 263],
  ["i5-1245u", 1175], ["4750u", 980], ["i7-4770hq", "na"], ["i5-7300u", 320],
  ["i7-8650u", 389], ["i7-1265u", 1496], ["3020e", 372], ["7430u", 980], ["5850u", 1144],
  ["ai 7 350", 2446], ["9 270h", 1496], ["x7 358h", 6514], ["9 285h", 3719],
  ["5400u", 821], ["n4500", 168], ["5 125h", 2881], ["8745hs", 2659], ["6600h", 1450],
  ["7540u", 1430], ["6650u", 1450], ["i7-1255u", 1496], ["7735hs", 2195], ["5 135h", 3230],
  ["i7-1260p", 1496], ["226v", 3361], ["ultra 7 255h", 3719], ["258v", 3883],
  ["ryzen 7 170", 2195], ["ai 7 445", 1477], ["i5-10310u", 389], ["3200u", 372],
  ["i3-1115g4", 812], ["n4020", 108], ["7535hs", 1450], ["i7-1270p", 1496],
  ["5 115u", 1855], ["i3-1315u", 1067], ["i5-1335u", 1175], ["3 100u", 1067],
  ["i5-13420h", 812], ["ryzen 7 255", 2659], ["ai 5 340", 1477], ["5 225h", 2378],
  ["7840u", 2659], ["8840hs", 2659], ["ultra 5 325", 2795], ["n100", 342]
];

// Data fisik bagian 1-3 + susulan (Claude Chrome, 17 sampai 18-12-2026). Sumber utama PSREF Lenovo, spek resmi Dell/HP/Asus/Axioo, sisanya notebookcheck.
// Berat = konfigurasi yang paling umum dijual (FHD biasa, X240/X270 dua baterai). Data yang gak ketemu dikosongin.
// gpu = skor GPU khusus laptop itu, dipakai kalau skornya beda dari rata-rata chip (contoh: Arc yang RAM bawaannya cuma 1 keping).
const FISIK = {
  2026111001: { berat: 1.59, bodi: "Plastik + rangka magnesium", mil: true, ram: "2 slot" },
  10123232: { berat: 1.29, bodi: "Tutup plastik serat kaca, bodi magnesium-aluminium", mil: true, ram: "Onboard" },
  225: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  11: { berat: 1.37, bodi: "Aluminium CNC", mil: true, ram: "2 slot" },
  19: { berat: 1.47, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2026111401: { berat: 1.19, bodi: "Tutup plastik, bawah aluminium", mil: true, ram: "Onboard" },
  2026111402: { berat: 1.16, bodi: "Aluminium", ram: "Onboard" },
  2026111406: { berat: 1.28, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "Onboard" },
  2026102004: { berat: 1.99, bodi: "Plastik", mil: false, ram: "2 slot" },
  2026112301: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2026120401: { berat: 1.61, bodi: "Plastik + rangka magnesium", mil: true, ram: "2 slot" },
  2026120402: { berat: 0.98, bodi: "Magnesium", mil: true, ram: "Onboard" },
  2026120403: { berat: 1.61, bodi: "Plastik + rangka magnesium", mil: true, ram: "2 slot" },
  2026120404: { berat: 1.37, ram: "2 slot" },
  2026112001: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2026112002: { berat: 2.55, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026112003: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2026112004: { berat: 2.55, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026112005: { berat: 1.75, bodi: "Plastik serat kaca", mil: true, ram: "1 slot + onboard" },
  2026112006: { berat: 1.55, bodi: "Plastik serat kaca", mil: true, ram: "1 slot + onboard" },
  2026112007: { berat: 2.45, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026112008: { berat: 1.35, bodi: "Aluminium", mil: true, ram: "Onboard" },
  2026112009: { berat: 1.7, bodi: "Tutup serat karbon/kaca, bawah aluminium", mil: true, ram: "2 slot" },
  2026112010: { berat: 2.5, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026112011: { berat: 2.45, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026112012: { berat: 2.6, bodi: "Aluminium, rangka magnesium", mil: true, ram: "4 slot" },
  2026112014: { berat: 1.49, bodi: "Serat karbon daur ulang", mil: true, ram: "2 slot" },
  2026112015: { berat: 1.78, bodi: "Aluminium", ram: "2 slot" },
  2026112016: { berat: 2.5, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026112017: { berat: 2.87, bodi: "Plastik serat kaca", mil: true, ram: "4 slot" },
  2026110502: { berat: 2.32, bodi: "Plastik", ram: "2 slot" },
  2026110503: { berat: 2.3, bodi: "Plastik", mil: false, ram: "2 slot" },
  2026110506: { berat: 2.29, bodi: "Tutup aluminium, bodi plastik", ram: "2 slot" },
  2026110507: { berat: 2.3, bodi: "Tutup logam, bodi plastik", mil: true, ram: "2 slot" },
  2026102401: { berat: 0.8, mil: false, ram: "Onboard" },
  2026111601: { berat: 1.42, bodi: "Plastik serat kaca", mil: true, ram: "Mentok 8GB" },
  2026111602: { berat: 2.01, bodi: "Tutup aluminium, bawah magnesium", mil: true, ram: "2 slot" },
  2026102402: { berat: 1.59, bodi: "Tutup serat karbon hybrid, bawah magnesium", mil: true, ram: "1 slot + onboard" },
  2026112302: { berat: 1.36, bodi: "Plastik serat kaca", mil: true, ram: "1 slot" },
  2026112303: { berat: 1.36, bodi: "Tutup serat karbon, bodi plastik", ram: "2 slot" },
  2026112801: { berat: 1.58, bodi: "Tutup plastik, bawah plastik serat kaca", mil: true, ram: "2 slot" },
  2026112802: { berat: 1.69, bodi: "Plastik", mil: true, ram: "2 slot" },
  2026112803: { berat: 1.28, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "Onboard" },
  2026112804: { berat: 1.13, bodi: "Tutup serat karbon, bawah magnesium-aluminium", mil: true, ram: "Onboard" },
  2026112805: { berat: 0.92, bodi: "Magnesium", mil: false, ram: "Onboard" },
  2026112304: { berat: 1.67, bodi: "Plastik", ram: "2 slot" },
  2026102302: { berat: 1.22, bodi: "Tutup serat karbon, bawah magnesium", ram: "Onboard" },
  2026102303: { berat: 1.19, bodi: "Tutup plastik, dek magnesium, bawah aluminium", mil: true, ram: "Onboard" },
  2026102304: { berat: 1.5, bodi: "Aluminium CNC", mil: true, ram: "2 slot" },
  2026102305: { berat: 1.33, bodi: "Serat karbon atau aluminium", ram: "Onboard" },
  2026102307: { berat: 1.61, bodi: "Plastik + rangka magnesium", mil: true, ram: "2 slot" },
  2026102308: { berat: 2.04, bodi: "Aluminium unibody", mil: false, ram: "Onboard" },
  2026102310: { berat: 1.58, bodi: "Tutup plastik, bawah plastik serat kaca", mil: true, ram: "2 slot" },
  2026102311: { berat: 1.6, bodi: "Tutup serat karbon, bodi plastik", ram: "2 slot" },
  2026102312: { berat: 1.2, bodi: "Serat karbon daur ulang", mil: true, ram: "Onboard" },
  2026102313: { berat: 1.77, bodi: "Aluminium CNC", mil: true, ram: "2 slot" },
  2026102314: { berat: 1.36, bodi: "Tutup plastik serat karbon/kaca, bawah plastik", mil: true, ram: "1 slot + onboard" },
  2026102315: { berat: 1.13, bodi: "Serat karbon", ram: "Onboard" },
  2026110401: { berat: 1.13, bodi: "Serat karbon", ram: "Onboard" },
  2026102316: { berat: 2.55, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026102006: { berat: 2.29, bodi: "Plastik", ram: "2 slot" },
  2026102007: { berat: 1.99, bodi: "Plastik", mil: false, ram: "2 slot" },
  2026102008: { berat: 2.1, bodi: "Tutup aluminium, bodi plastik", ram: "2 slot" },
  2026102009: { berat: 2.11, bodi: "Plastik", ram: "2 slot" },
  2132423235123123200: { berat: 2.5, bodi: "Plastik", ram: "1 slot + onboard" },
  233213333: { berat: 1.33, bodi: "Aluminium", mil: true, ram: "2 slot" },
  9232231: { berat: 1.41, bodi: "Plastik", mil: false },
  4: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  6: { berat: 1.41, bodi: "Plastik", mil: false, ram: "2 slot" },
  623523523532: { berat: 1.41, bodi: "Plastik", mil: false, ram: "2 slot" },
  18: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2026110402: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2026102101: { berat: 1.23, bodi: "Logam", mil: true, ram: "Onboard" },
  2026102103: { berat: 2.35, bodi: "Tutup logam", mil: false, ram: "2 slot" },
  2026102107: { berat: 1.95, bodi: "Plastik", mil: true, ram: "2 slot" },
  2026102108: { berat: 1.42, bodi: "Aluminium", mil: true, ram: "Onboard" },
  2026102109: { berat: 2.1, bodi: "Tutup dan bawah aluminium", ram: "2 slot" },
  2026102111: { berat: 1.12, bodi: "Logam, panel bawah plastik", ram: "Onboard" },
  2026102113: { berat: 1.87, bodi: "Tutup aluminium, bodi plastik", mil: true, ram: "2 slot" },
  2026102114: { berat: 1.28, bodi: "Aluminium", mil: true, ram: "Onboard" },
  2026102117: { berat: 2.3, bodi: "Tutup dan bawah aluminium", ram: "2 slot" },
  2026102118: { berat: 2.2, bodi: "Tutup aluminium, bodi plastik", mil: true, ram: "2 slot" },
  2026102119: { berat: 1.23, bodi: "Aluminium", mil: false, ram: "Onboard" },
  2232411: { berat: 1.3, ram: "2 slot" },
  222352529: { berat: 2.11, bodi: "Plastik", ram: "2 slot" },
  232352351: { berat: 1.3, bodi: "Campuran aluminium, magnesium, plastik", ram: "Onboard" },
  232532532: { berat: 2.38, bodi: "Plastik", mil: true, ram: "2 slot" },
  2323523: { berat: 1.99, bodi: "Plastik", mil: false, ram: "2 slot" },
  9: { bodi: "Tutup dan bawah logam, dek plastik", mil: false, ram: "Onboard" },
  2323423425: { berat: 1.86, bodi: "Tutup dan dek aluminium", mil: false, ram: "2 slot" },
  23253536: { berat: 2.25, bodi: "Plastik", mil: false, ram: "2 slot" },
  2234320: { berat: 1.3, mil: false, ram: "Onboard" },
  2026110301: { berat: 1.35, bodi: "Tutup serat karbon hybrid, bawah plastik", mil: true, ram: "Onboard" },
  3878074: { berat: 1.33, bodi: "Plastik", mil: false, ram: "Onboard" },
  30324234: { berat: 1.36, bodi: "Serat karbon daur ulang", mil: true, ram: "2 slot" },
  3342420: { berat: 2.5, bodi: "Tutup aluminium, bodi plastik", ram: "2 slot" },
  34322420: { berat: 1.23, bodi: "Tutup serat karbon hybrid, bawah aluminium", mil: true, ram: "Onboard" },
  13249: { berat: 1.41, bodi: "Tutup plastik serat karbon/kaca, bawah plastik", mil: true, ram: "Onboard" },
  2234231: { berat: 1.36, bodi: "Serat karbon daur ulang", mil: true, ram: "2 slot" },
  2026110421: { berat: 1.03, bodi: "Magnesium-aluminium", ram: "Onboard" },
  2026110422: { berat: 1.3, mil: false, ram: "Onboard" },
  2026110424: { berat: 1.35, bodi: "Logam", ram: "Onboard" },
  2026110410: { berat: 1.4, bodi: "Serat karbon, palmrest plastik", mil: true, ram: "2 slot" },
  2026110415: { berat: 1.12, bodi: "Tutup serat karbon, bawah aluminium", mil: true, ram: "Onboard" },
  2026110416: { berat: 2.23, bodi: "Plastik", mil: true, ram: "2 slot" },
  2026110417: { berat: 2.35, bodi: "Tutup aluminium, rangka dan bawah magnesium", mil: true, ram: "4 slot" },
  2026110420: { berat: 1.98 },
  2132423235236: { berat: 1.86, bodi: "Tutup dan palm rest aluminium, bodi plastik", ram: "2 slot" },
  2132423235237: { berat: 1.86, bodi: "Tutup dan palm rest aluminium, bodi plastik", ram: "2 slot" },
  2132423235238: { berat: 2.3, bodi: "Plastik", ram: "2 slot" },
  160000001: { berat: 2.11, bodi: "Plastik", ram: "2 slot" },
  170000001: { berat: 2.2, bodi: "Tutup logam, bodi plastik", ram: "2 slot" },
  170000002: { berat: 1.27, bodi: "Aluminium", mil: true, ram: "Onboard" },
  180000001: { berat: 2.11, bodi: "Plastik", ram: "2 slot" },
  190000001: { berat: 2.11, bodi: "Plastik", ram: "2 slot" },
  190000002: { berat: 1.19, bodi: "Aluminium", mil: true, ram: "Onboard" },
  200000001: { berat: 2.21, bodi: "Tutup aluminium, bodi plastik", ram: "2 slot" },
  200000002: { berat: 1.27, bodi: "Aluminium", mil: true, ram: "Onboard" },
  212322: { berat: 1.4, bodi: "Plastik", mil: true, ram: "2 slot" },
  140: { berat: 1.23, bodi: "Aluminium", mil: false, ram: "Onboard" },
  25364: { berat: 2.11, bodi: "Plastik", ram: "2 slot" },
  180000002: { berat: 1.29, bodi: "Aluminium", mil: true, ram: "2 slot", gpu: 2466 },
  22211: { berat: 1.43, bodi: "Tutup aluminium, bodi plastik", mil: true, ram: "2 slot", gpu: 2466 },
  213242434343: { berat: 1.95, bodi: "Plastik", ram: "1 slot + onboard" },
  2132422243434: { mil: false, ram: "2 slot" },
  21235235324234: { berat: 1.99, bodi: "Plastik", mil: false, ram: "2 slot" },
  2132423235234: { berat: 2.5, bodi: "Plastik", ram: "2 slot" },
  213242323435234: { berat: 1.9, bodi: "Plastik", ram: "1 slot + onboard" },
  210: { berat: 1.19, bodi: "Tutup magnesium", ram: "1 slot" },
  224: { berat: 1.48, bodi: "Serat karbon", ram: "2 slot" },
  226: { berat: 1.22, bodi: "Tutup plastik, bawah magnesium-aluminium", mil: true, ram: "Onboard" },
  1: { berat: 1.32, bodi: "Tutup serat karbon, bawah magnesium", mil: true, ram: "1 slot + onboard" },
  224454: { berat: 1.57, bodi: "Plastik serat kaca", mil: true, ram: "1 slot + onboard" },
  2: { berat: 1.35, bodi: "Tutup serat karbon, bawah magnesium", ram: "2 slot" },
  10: { berat: 1.33, bodi: "Serat karbon atau aluminium", ram: "Onboard" },
  13: { berat: 1.53, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  2223235: { berat: 1.55, bodi: "Plastik serat kaca + rangka magnesium", mil: true, ram: "1 slot + onboard" },
  224245: { berat: 1.59, bodi: "Plastik + rangka magnesium", mil: true, ram: "2 slot" },
  90: { berat: 1.46, mil: false, ram: "2 slot" },
  232: { berat: 3.09, bodi: "Magnesium, tutup lapis serat karbon", mil: true, ram: "4 slot" },
  234: { berat: 1.4, mil: false, ram: "1 slot" },
  23564: { berat: 1.91, bodi: "Aluminium + magnesium", mil: true, ram: "2 slot" },
  17: { berat: 1.27, mil: true, ram: "2 slot" },
  83: { berat: 2.5, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  20: { berat: 1.18, bodi: "Aluminium", mil: true, ram: "Onboard" },
  25: { berat: 1.24, bodi: "Tutup serat karbon, bawah magnesium", ram: "Onboard" },
  22: { berat: 1.4, bodi: "Plastik", mil: true, ram: "1 slot + onboard" },
  28: { berat: 1.46, bodi: "Tutup logam, bodi plastik", ram: "2 slot" },
  29: { berat: 1.4, bodi: "Plastik", mil: true, ram: "2 slot" },
  8: { berat: 1.25, bodi: "Plastik", mil: false, ram: "2 slot", gpu: "na" },
  100: { berat: 2.74, bodi: "Plastik serat kaca", mil: true, ram: "4 slot" },
  32: { berat: 1.37, bodi: "Plastik", mil: true, ram: "Onboard" },
  36: { berat: 3.4, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  31: { berat: 1.55, bodi: "Logam", mil: false, ram: "2 slot" },
  160: { berat: 1.34, bodi: "Tutup dan bawah aluminium", mil: false, ram: "2 slot" },
  120: { berat: 1.34, bodi: "Aluminium", ram: "Onboard" },
  170: { berat: 1.7, bodi: "Tutup serat karbon/kaca, bawah aluminium", mil: true, ram: "2 slot" },
  216: { berat: 1.4, bodi: "Plastik", mil: true, ram: "1 slot + onboard" },
  218: { berat: 1.38, bodi: "Aluminium", mil: false, ram: "Onboard" },
  219: { berat: 1.86, bodi: "Tutup dan dek aluminium", mil: false, ram: "2 slot" },
  223: { berat: 1.28, bodi: "Logam", mil: true, ram: "Onboard" },
  5: { berat: 2.45, bodi: "Tutup plastik serat kaca, bawah magnesium-aluminium", mil: true, ram: "4 slot" },
  2026102001: { bodi: "Tutup dan bawah logam, dek plastik", mil: false, ram: "Onboard" },
  2026111403: { berat: 1.4, bodi: "Aluminium", ram: "Onboard" },
  2026111404: { berat: 1.22, bodi: "Serat karbon", ram: "Onboard" },
  2026111405: { berat: 2.09, bodi: "Aluminium + magnesium", ram: "2 slot" },
  2026112013: { berat: 1.59, bodi: "Plastik + serat karbon", ram: "2 slot" },
  2026110501: { berat: 2.38, bodi: "Plastik", ram: "2 slot" },
  2026102403: { berat: 1.95, bodi: "Plastik", mil: true, ram: "2 slot" },
  2026111101: { berat: 1.33, ram: "1 slot" },
  223223123411: { berat: 1.5, bodi: "Plastik", ram: "2 slot" },
  92: { berat: 1.5 },
  912312311: { berat: 1.38, bodi: "Plastik", mil: false, ram: "2 slot" },
  26: { mil: false },
  7: { berat: 1.55, mil: false, ram: "2 slot" },
  110: { berat: 1.4 },
  201: { ram: "Onboard" }
};
