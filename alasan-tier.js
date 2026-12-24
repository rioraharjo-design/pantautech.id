/**
 * ALASAN TIER (tampil di jendela Detail, "Kenapa Tier ...")
 * plus = kelebihan, minus = kekurangan. Dibandingin sama laptop di harga mirip.
 * banding: [id laptop pembanding, "murah" atau "mahal"], wajib kalau minus pakai {selisih}.
 * {selisih} dihitung otomatis dari harga katalog. Kalau laptop pembandingnya habis atau
 * harganya kebalik, kalimat yang ada {selisih} gak ditampilin (atau diganti cadangan).
 * Laptop yang gak ada di sini gak nampilin kotak alasan.
 */
const ALASAN_TIER = {
  // Dell Latitude E6430
  2026111602: { plus: "Masuk 2 jutaan, RAM udah 8GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Prosesor cuma 2 core dan gak didukung Windows 11. Nambah {selisih} dapet Dell Latitude 5290 yang 4 core dan didukung.", banding: [2026112303, "mahal"] },
  // ThinkPad X270
  2026112302: { plus: "Bodi ringkas 12,5 inci dan beratnya cuma 1,36 kg.",
    minus: "Prosesor cuma 2 core dan gak didukung Windows 11. Nambah {selisih} dapet Dell Latitude 5290 yang 4 core dan didukung.", banding: [2026112303, "mahal"] },
  // ThinkPad X240
  2026111601: { plus: "SSD 256GB dan bodi ringkas 12,5 inci.",
    minus: "RAM mentok di 8GB. Lebih mahal {selisih} dari ThinkPad X270, padahal prosesornya lebih lemot.", banding: [2026112302, "murah"] },
  // HP ProBook 640 G2
  2026102403: { plus: "SSD 256GB, layar 14 inci, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Prosesor cuma 2 core dan gak didukung Windows 11. Nambah {selisih} dapet Dell Latitude 5290 yang 4 core dan didukung.", banding: [2026112303, "mahal"] },
  // Dell Latitude 5290
  2026112303: { plus: "Prosesor 4 core, udah didukung Windows 11, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "SSD cuma 128GB dan layarnya 12,5 inci." },
  // ThinkPad L490
  2026112802: { plus: "Prosesor 4 core, layar 14 inci, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM cuma 8GB. Nambah {selisih} udah dapet Dell Latitude 5400 dengan RAM 16GB.", banding: [224, "mahal"],
    cadangan: "RAM cuma 8GB, perlu nambah ke 16GB supaya performa lebih maksimal." },
  // ThinkPad T480
  2026112801: { plus: "Layar 14 inci, 2 slot RAM jadi gampang diupgrade, dan sparepart gampang dicari.",
    minus: "RAM cuma 8GB. Nambah {selisih} udah dapet Dell Latitude 5400 dengan RAM 16GB.", banding: [224, "mahal"],
    cadangan: "RAM cuma 8GB, perlu nambah ke 16GB supaya performa lebih maksimal." },
  // ThinkPad X280
  2026112804: { plus: "RAM udah 16GB dan bodinya ringan, cuma 1,13 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Nambah {selisih} dapet Dell Latitude 5400 dengan layar 14 inci dan RAM yang bisa diupgrade.", banding: [224, "mahal"] },
  // ThinkPad X395 Ryzen 5
  2026112803: { plus: "iGPU Vega 8, paling kenceng di laptop bekas 3 jutaan.",
    minus: "RAM cuma 8GB onboard, gak bisa diupgrade. Nambah {selisih} dapet Dell Latitude 5400 dengan RAM 16GB.", banding: [224, "mahal"] },
  // Dell Latitude 5400
  224: { plus: "RAM udah 16GB, 2 slot jadi gampang diupgrade, layar 14 inci, dan sparepart gampang dicari.",
    minus: "iGPUnya lebih lemot dari ThinkPad X395 Ryzen 5 di harga mirip." },
  // Fujitsu Lifebook U939
  2026112805: { plus: "Beratnya cuma 0,92 kg, RAM udah 16GB, dan prosesornya i7-8665U.",
    minus: "RAM onboard, gak bisa diupgrade, dan sparepart agak susah dicari." },
  // Dell Latitude 7290
  210: { plus: "RAM udah 16GB dan beratnya cuma 1,19 kg.",
    minus: "Prosesor cuma 2 core dan gak didukung Windows 11. Dell Latitude 5400 {selisih} lebih murah dengan 4 core.", banding: [224, "murah"] },
  // ThinkPad X390
  226: { plus: "RAM udah 16GB, layar 13,3 inci, dan beratnya cuma 1,22 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Dell Latitude 5400 {selisih} lebih murah dengan prosesor yang sama dan RAMnya bisa diupgrade.", banding: [224, "murah"] },
  // ThinkPad T470
  2026102310: { plus: "RAM udah 16GB, masih bisa diupgrade, dan sparepart gampang dicari.",
    minus: "Prosesor cuma 2 core. Lebih lemot dari Dell Latitude 5400 yang {selisih} lebih murah.", banding: [224, "murah"] },
  // Macbook Pro Retina 15 (2015)
  2026102308: { plus: "Layar Retina 15 inci yang tajam, prosesor 4 core, dan RAM udah 16GB.",
    minus: "macOSnya udah gak dapet update, dan beratnya 2 kg." },
  // ThinkPad T490
  2026112301: { plus: "Layar 14 inci, RAM 16GB yang masih bisa diupgrade, dan sparepart gampang dicari.",
    minus: "Lebih mahal {selisih} dari Dell Latitude 5400, padahal prosesor, RAM, dan SSDnya sama.", banding: [224, "murah"] },
  // Dell Latitude 7410
  2026102305: { plus: "Layar 14 inci di bodi 1,33 kg, dan RAM udah 16GB.",
    minus: "RAM onboard, gak bisa diupgrade. Dell Latitude 5400 {selisih} lebih murah dengan kecepatan yang hampir sama dan RAMnya bisa diupgrade.", banding: [224, "murah"] },
  // Toshiba Dynabook G83
  2026120402: { plus: "Single core paling kenceng di laptop bekas 4 jutaan, dan beratnya cuma 0,98 kg.",
    minus: "RAM onboard, gak bisa diupgrade, dan sparepart susah dicari." },
  // Dell Latitude 7400
  2: { plus: "Layar 14 inci di bodi 1,35 kg, RAM udah 16GB, dan masih bisa diupgrade.",
    minus: "Lebih mahal {selisih} dari Dell Latitude 5400, padahal prosesornya sama.", banding: [224, "murah"] },
  // ThinkPad T495
  224454: { plus: "Layar 14 inci, RAM bisa diupgrade, dan iGPUnya lebih kenceng dari ThinkPad T490.",
    minus: "Prosesornya kalah, nambah {selisih} dapet ThinkPad X13 Gen 1 yang multi corenya sekitar 1,7x lebih kenceng.", banding: [10123232, "mahal"] },
  // ThinkPad X395 Ryzen 7
  2026111406: { plus: "Prosesor Ryzen 7, RAM udah 16GB, dan beratnya cuma 1,28 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Nambah {selisih} dapet ThinkPad X13 Gen 1 yang multi corenya sekitar 1,6x lebih kenceng.", banding: [10123232, "mahal"] },
  // Lenovo ThinkPad T480s
  1: { plus: "Bodi tipis 1,32 kg, layar 14 inci, dan RAM 16GB yang masih bisa diupgrade.",
    minus: "Lebih mahal {selisih} dari ThinkPad T480, padahal prosesornya sama.", banding: [2026112801, "murah"] },
  // Dell Latitude 7410
  10: { plus: "Layar 14 inci di bodi 1,33 kg, dan RAM udah 16GB.",
    minus: "RAM onboard, gak bisa diupgrade. Lebih mahal {selisih} dari Dell Latitude 7410 i5-10210U, padahal kencengnya hampir sama.", banding: [2026102305, "murah"] },
  // Dell Latitude 5490 i7
  2026102311: { plus: "SSD lega 1TB, RAM udah 16GB, dan 2 slot jadi gampang diupgrade.",
    minus: "Prosesornya kalah, nambah {selisih} dapet ThinkPad X13 Gen 1 yang multi corenya hampir 2x lebih kenceng.", banding: [10123232, "mahal"] },
  // ThinkPad L14 Gen 1 Intel
  2026120401: { plus: "Layar 14 inci, RAM udah 16GB, dan 2 slot jadi gampang diupgrade.",
    minus: "Prosesornya kalah, nambah {selisih} dapet ThinkPad X13 Gen 1 yang multi corenya hampir 2x lebih kenceng.", banding: [10123232, "mahal"] },
  // ThinkPad X13 Gen 1
  10123232: { plus: "Skor multi core paling tinggi di laptop bekas 4 jutaan, jadi paling kenceng buat multitasking.",
    minus: "RAM onboard, gak bisa diupgrade. ThinkPad T495 di harga mirip masih bisa." },
  // Dell Latitude 7420
  2026111404: { plus: "Single core lebih kenceng dari ThinkPad T14 Gen 1 Ryzen 5 di harga mirip, dan beratnya cuma 1,22 kg.",
    minus: "RAM onboard, gak bisa diupgrade, dan multi corenya kalah dari ThinkPad T14 Gen 1 Ryzen 5." },
  // ThinkPad T14 Gen 1 Ryzen 5
  4: { plus: "Prosesor 6 core, layar 14 inci, RAM bisa diupgrade, dan sparepart gampang dicari.",
    minus: "Single corenya kalah dari Dell Latitude 7420 di harga mirip." },
  // ThinkPad T14 Gen 1 MX330
  2026112003: { plus: "Ada dGPU MX330 2GB buat gaming ringan, dan RAM masih bisa diupgrade.",
    minus: "Prosesornya lebih lemot dari ThinkPad T14 Gen 1 Ryzen 5 yang {selisih} lebih murah.", banding: [4, "murah"] },
  // ThinkPad T14 Gen 2 (INTEL)
  13: { plus: "Single core kenceng, layar 14 inci, dan RAM masih bisa diupgrade.",
    minus: "Multi corenya kalah, nambah {selisih} dapet ThinkPad T14 Gen 2 Ryzen 5 yang hampir 1,5x lebih kenceng.", banding: [225, "mahal"] },
  // HP Elitebook 845 G7
  233213333: { plus: "Layar 14 inci di bodi 1,33 kg, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Lebih mahal {selisih} dari ThinkPad T14 Gen 1 Ryzen 5, padahal prosesornya sama.", banding: [4, "murah"] },
  // ThinkPad T14 Gen 1 Ryzen 7
  2223235: { plus: "Prosesor 8 core, layar 14 inci, dan RAM 16GB yang masih bisa diupgrade.",
    minus: "Single corenya kalah dari ThinkPad T14 Gen 2 Ryzen 5 di harga mirip." },
  // Dell Latitude 5420
  2026120404: { plus: "SSD udah 512GB, 2 slot RAM jadi gampang diupgrade, dan beratnya 1,37 kg.",
    minus: "Multi corenya kalah, nambah {selisih} dapet ThinkPad T14 Gen 2 Ryzen 5 yang sekitar 1,5x lebih kenceng.", banding: [225, "mahal"] },
  // HP Zbook 15U G5 (TEKNIK)
  23564: { plus: "Ada dGPU Radeon Pro 2GB buat desain dan 3D ringan, plus 2 slot RAM.",
    minus: "Nambah {selisih} dapet HP ZBook 15U G6 dengan VRAM 4GB dan SSD 512GB.", banding: [2026102313, "mahal"] },
  // ThinkPad L14 Gen 2 Ryzen 5
  2026111001: { plus: "SSD udah 512GB, layar 14 inci, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Lebih mahal {selisih} dari ThinkPad L14 Gen 2 Ryzen 7 yang lebih kenceng.", banding: [224245, "murah"] },
  // ThinkPad L14 Gen 1 Ryzen 7
  2026102307: { plus: "Prosesor 8 core, RAM udah 16GB, dan 2 slot jadi gampang diupgrade.",
    minus: "Single corenya kalah dari ThinkPad T14 Gen 2 Ryzen 5 di harga mirip." },
  // ThinkPad T14 Gen 2 Ryzen 5
  225: { plus: "Prosesor kenceng di 5 jutaan, layar 14 inci, RAM bisa diupgrade, dan sparepart gampang dicari.",
    minus: "Cuma ada 1 slot RAM, sementara ThinkPad L14 Gen 1 Ryzen 7 di harga mirip punya 2 slot." },
  // HP Zbook 15U G6 (TEKNIK)
  2026102313: { plus: "Ada dGPU Radeon Pro 4GB buat desain dan 3D ringan, SSD 512GB, dan 2 slot RAM.",
    minus: "Prosesornya 4 core, kalah kenceng buat render dibanding laptop Ryzen 5 di harga mirip." },
  // ThinkPad X13 Gen 2
  2026102303: { plus: "SSD udah 512GB, single core kenceng, dan beratnya cuma 1,19 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Nambah {selisih} dapet Dell Latitude 5330 yang prosesornya lebih kenceng.", banding: [2026102312, "mahal"] },
  // Dell Latitude 9420 2 in 1
  2026111403: { plus: "Layar bisa dilipat 360 derajat, bodi aluminium, dan RAM udah 16GB.",
    minus: "RAM onboard, gak bisa diupgrade, dan sparepart susah dicari." },
  // Dell Latitude 5330
  2026102312: { plus: "Prosesor i5-1245U yang kenceng, SSD 512GB, dan beratnya cuma 1,2 kg.",
    minus: "RAM onboard, gak bisa diupgrade, dan layarnya 13,3 inci." },
  // Dell Latitude 7430
  2026102302: { plus: "Prosesor i5-1245U yang kenceng, layar 14 inci, dan beratnya cuma 1,22 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Dell Latitude 5330 {selisih} lebih murah dengan prosesor yang sama dan SSD 512GB.", banding: [2026102312, "murah"] },
  // HP Elitebook 845 G8
  11: { plus: "Prosesor kenceng, layar 14 inci, 2 slot RAM jadi gampang diupgrade, dan beratnya cuma 1,37 kg.",
    minus: "Nambah {selisih} dapet ThinkPad L14 Gen 2 yang multi corenya lebih kenceng.", banding: [224245, "mahal"] },
  // ThinkPad L14 Gen 2
  224245: { plus: "Multi core paling kenceng di laptop bekas 6 jutaan, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Beratnya 1,59 kg, lebih berat dari HP EliteBook 845 G8 yang 1,37 kg." },
  // Dell Latitude 5430 i5
  30324234: { plus: "Prosesor i5-1245U yang kenceng, layar 14 inci, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Lebih mahal {selisih} dari Dell Latitude 7430, padahal prosesornya sama.", banding: [2026102302, "murah"] },
  // ThinkPad P14s Gen 1 (TEKNIK)
  2026112006: { plus: "Ada dGPU Quadro P520 di bodi 1,55 kg, dan RAM masih bisa diupgrade.",
    minus: "dGPUnya lemah, skornya di bawah iGPU ThinkPad L14 Gen 2 yang {selisih} lebih murah.", banding: [224245, "murah"] },
  // Dell Latitude 7330 i7
  2026102315: { plus: "Single core kenceng, iGPU Iris Xe 96EU, dan beratnya cuma 1,13 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Multi corenya kalah dari ThinkPad L14 Gen 2 yang {selisih} lebih murah.", banding: [224245, "murah"] },
  // ThinkPad P51 (TEKNIK)
  2026102316: { plus: "4 slot RAM dan dGPU Quadro M1200M 4GB buat desain dan 3D ringan.",
    minus: "Beratnya 2,55 kg. Nambah {selisih} dapet ThinkPad P71 dengan Quadro P4000 8GB yang lebih kenceng.", banding: [36, "mahal"] },
  // ThinkPad T14 Gen 3 (INTEL)
  2026102314: { plus: "Prosesor i5-1245U yang kenceng, RAM bisa diupgrade, dan beratnya 1,36 kg.",
    minus: "Lebih mahal {selisih} dari Dell Latitude 7430, padahal prosesornya sama.", banding: [2026102302, "murah"] },
  // ThinkPad T14 Gen 2 Ryzen 7
  18: { plus: "Ryzen 7 8 core, layar 14 inci, dan RAM masih bisa diupgrade.",
    minus: "Lebih mahal {selisih} dari ThinkPad L14 Gen 2, padahal prosesor, RAM, dan SSDnya sama.", banding: [224245, "murah"] },
  // Dell Latitude 7330 i7 SSD 512GB
  2026110401: { plus: "SSD 512GB, single core kenceng, dan beratnya cuma 1,13 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Nambah {selisih} dapet ThinkPad T14 Gen 2 Ryzen 7 yang multi corenya lebih kenceng dan RAMnya bisa diupgrade.", banding: [2026110402, "mahal"] },
  // ThinkPad T14 Gen 2 Ryzen 7 SSD 512GB
  2026110402: { plus: "Ryzen 7 8 core, SSD 512GB, layar 14 inci, dan RAM masih bisa diupgrade.",
    minus: "Cuma ada 1 slot RAM, sementara ThinkPad L14 Gen 2 punya 2 slot." },
  // ThinkPad T14 Gen 3 Ryzen 5
  13249: { plus: "iGPU Radeon 660M yang lebih kenceng dari ThinkPad T14 Gen 2 Ryzen 7, dan beratnya 1,41 kg.",
    minus: "RAM onboard, gak bisa diupgrade." },
  // HP ZBook Firefly 14 G8 (TEKNIK)
  2026112008: { plus: "Workstation ringan 1,35 kg dengan dGPU T500 4GB.",
    minus: "RAM onboard, gak bisa diupgrade. Nambah {selisih} dapet ThinkPad P52 P3200 yang GPUnya lebih dari 2x lebih kenceng.", banding: [2026112011, "mahal"] },
  // ThinkPad P71 (TEKNIK)
  36: { plus: "Quadro P4000 8GB, VRAM paling gede di laptop bekas 8 jutaan, dan 4 slot RAM.",
    minus: "Beratnya 3,4 kg dan sparepart susah dicari." },
  // ThinkPad P1 Gen 1 (TEKNIK)
  2026112009: { plus: "Quadro P2000 di bodi tipis 1,7 kg, SSD 512GB, dan 2 slot RAM.",
    minus: "Sparepart susah dicari. Nambah {selisih} dapet ThinkPad P52 P3200 yang GPUnya 2x lebih kenceng.", banding: [2026112011, "mahal"] },
  // ThinkPad P52 P3200 (TEKNIK)
  2026112011: { plus: "Quadro P3200 6GB yang kenceng buat 3D dan gaming, plus 4 slot RAM.",
    minus: "Beratnya 2,45 kg dan sparepart agak susah dicari." },
  // HP ZBook 15 G5 (TEKNIK)
  2026112012: { plus: "SSD lega 1TB, 4 slot RAM, dan sparepart gampang dicari.",
    minus: "Beratnya 2,6 kg. ThinkPad P52 P3200 {selisih} lebih murah dengan GPU hampir 3x lebih kenceng.", banding: [2026112011, "murah"] },
  // HP Elitebook 835 G8
  17: { plus: "RAM udah 32GB, Ryzen 7 8 core, dan beratnya cuma 1,27 kg.",
    minus: "Layarnya 13,3 inci. ThinkPad L14 Gen 2 {selisih} lebih murah dengan prosesor yang sama, walau RAMnya 16GB.", banding: [224245, "murah"] },
  // ThinkPad P52 P1000 (TEKNIK)
  2026112007: { plus: "SSD 512GB dan 4 slot RAM jadi gampang diupgrade.",
    minus: "ThinkPad P52 P3200 {selisih} lebih murah dengan GPU hampir 3x lebih kenceng.", banding: [2026112011, "murah"] },
  // Dell Latitude 5430 i7
  2234231: { plus: "RAM udah 32GB, layar 14 inci, dan beratnya cuma 1,36 kg.",
    minus: "Multi corenya kalah dari HP EliteBook 835 G8 yang {selisih} lebih murah dengan RAM yang sama.", banding: [17, "murah"] },
  // Dell Precision 3560 (TEKNIK)
  2026112013: { plus: "SSD 512GB, 2 slot RAM jadi gampang diupgrade, dan beratnya 1,59 kg.",
    minus: "dGPUnya cuma T500 2GB. ThinkPad P52 P3200 {selisih} lebih murah dengan GPU 2x lebih kenceng.", banding: [2026112011, "murah"] },
  // Dell Precision 3470 (TEKNIK)
  2026112014: { plus: "Single core kenceng, dGPU T550 4GB, dan beratnya cuma 1,49 kg.",
    minus: "Sparepart susah dicari. ThinkPad P52 P3200 {selisih} lebih murah dengan GPU 2x lebih kenceng.", banding: [2026112011, "murah"] },
  // ThinkPad P53 (TEKNIK)
  83: { plus: "dGPU Quadro T1000 4GB, 4 slot RAM, dan sparepart gampang dicari.",
    minus: "Beratnya 2,5 kg. ThinkPad P52 P3200 {selisih} lebih murah dengan GPU yang lebih kenceng.", banding: [2026112011, "murah"] },
  // ThinkPad P1 Gen 2 (TEKNIK)
  170: { plus: "Quadro T2000 di bodi tipis 1,7 kg, SSD 512GB, dan 2 slot RAM.",
    minus: "Sparepart susah dicari." },
  // ThinkPad P52 (TEKNIK)
  5: { plus: "SSD lega 1TB dan 4 slot RAM jadi gampang diupgrade.",
    minus: "Lebih mahal {selisih} dari HP ZBook 15 G5, padahal prosesor, GPU, dan SSDnya sama.", banding: [2026112012, "murah"] },
  // ThinkPad P53 T2000 (TEKNIK)
  2026112016: { plus: "Quadro T2000, SSD 512GB, 4 slot RAM, dan sparepart gampang dicari.",
    minus: "Beratnya 2,5 kg. ThinkPad P1 Gen 2 {selisih} lebih murah dengan GPU yang sama di bodi 1,7 kg.", banding: [170, "murah"] },
  // ThinkPad T14 Gen 4 Ryzen 5
  2026110301: { plus: "Single core paling kenceng di laptop bekas 9 jutaan, dan beratnya 1,35 kg.",
    minus: "RAM onboard, gak bisa diupgrade. Nambah {selisih} dapet ThinkPad T14s Gen 3 Ryzen 7 yang multi core dan iGPUnya lebih kenceng.", banding: [34322420, "mahal"] },
  // ThinkPad T14s Gen 3 Ryzen 7
  34322420: { plus: "Prosesor 8 core dan iGPU Radeon 680M yang kenceng, beratnya cuma 1,23 kg.",
    minus: "RAM onboard, gak bisa diupgrade." },
  // Lenovo IdeaPad Gaming 3
  23253536: { plus: "RTX 2050 4GB, SSD 512GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Beratnya 2,25 kg. ThinkPad P52 P3200 {selisih} lebih murah dengan GPU yang lebih kenceng dan VRAM 6GB.", banding: [2026112011, "murah"] },
  // ThinkPad P15 Gen 2 (TEKNIK)
  2026112017: { plus: "Prosesor 8 core, dGPU T1200 4GB, dan 4 slot RAM.",
    minus: "Beratnya 2,87 kg dan sparepart susah dicari. Nambah {selisih} dapet ThinkPad P15v Gen 3 yang lebih ringan dan prosesornya lebih kenceng.", banding: [2026110416, "mahal"] },
  // ThinkPad P15v Gen 3 (TEKNIK)
  2026110416: { plus: "Prosesor 14 core yang kenceng buat render, SSD 512GB, dan 2 slot RAM.",
    minus: "Sparepart susah dicari. Nambah {selisih} dapet HP ZBook Fury G8 yang GPUnya hampir 1,5x lebih kenceng.", banding: [2026110417, "mahal"] },
  // HP Zbook Fury G8 (TEKNIK)
  2026110417: { plus: "RTX A2000 yang kenceng buat 3D dan gaming, prosesor 8 core, dan 4 slot RAM.",
    minus: "Beratnya 2,35 kg dan sparepart agak susah dicari." },
  // ThinkPad X1 Carbon Gen 10
  2026110415: { plus: "Beratnya cuma 1,12 kg, layar 14 inci, dan SSD 512GB.",
    minus: "RAM onboard, gak bisa diupgrade. ThinkPad T14s Gen 3 Ryzen 7 {selisih} lebih murah dengan multi core dan iGPU yang lebih kenceng.", banding: [34322420, "murah"] },
  // Advan T-Book
  2026111101: { plus: "Baru dan garansi resmi di 3 jutaan, prosesornya lebih kenceng dari Celeron, dan RAM masih bisa diupgrade.",
    minus: "Penyimpanannya eMMC 128GB yang lebih lemot dari SSD, dan layarnya masih HD." },
  // Axioo Hype 1 (WAJIB NONTON VIDEO)
  234: { plus: "Baru dan garansi resmi, dan RAM masih bisa diupgrade.",
    minus: "Prosesor Celeron dan RAM cuma 4GB. Advan T-Book {selisih} lebih murah dengan multi core 3x lebih kenceng dan RAM 8GB.", banding: [2026111101, "murah"] },
  // Advan 2 in 1 Go Touchscreen
  92: { plus: "Baru dan garansi resmi, layar sentuh yang bisa dilipat, dan SSD 256GB.",
    minus: "Prosesor cuma 2 core, jadi cocoknya buat kerja ringan." },
  // Advan Workmate
  912312311: { plus: "Baru dan garansi resmi, prosesor 4 core, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM cuma 8GB, perlu nambah ke 16GB supaya performa lebih maksimal. Nambah {selisih} dapet Axioo Hype 5 AMD X5-2 yang multi corenya 2x lebih kenceng.", banding: [6, "mahal"] },
  // Axioo Hype 5 AMD X5-2
  6: { plus: "Baru dan garansi resmi, prosesor 6 core, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM cuma 8GB, perlu nambah ke 16GB supaya performa lebih maksimal." },
  // Acer Aspire Lite 14-36P
  223223123411: { plus: "Baru dan garansi resmi, dengan SSD 256GB.",
    minus: "Prosesor Celeron. Axioo Hype 5 AMD X5-2 {selisih} lebih murah dengan multi core 8x lebih kenceng.", banding: [6, "murah"] },
  // Acer Aspire Lite 14
  2232411: { plus: "SSD 512GB, 2 slot RAM jadi gampang diupgrade, dan beratnya cuma 1,3 kg.",
    minus: "Prosesornya lebih lemot dari Axioo Hype 5 AMD X5-2 yang {selisih} lebih murah.", banding: [6, "murah"] },
  // Advan Workplus Heritage
  7: { plus: "Baru dan garansi resmi, prosesor kenceng, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM cuma 8GB. Nambah {selisih} dapet Axioo Hype 5 AMD X6-11 dengan RAM 16GB.", banding: [2234320, "mahal"],
    cadangan: "RAM cuma 8GB, perlu nambah ke 16GB supaya performa lebih maksimal." },
  // Axioo Hype 5 AMD X5-2 RAM 16GB
  623523523532: { plus: "RAM udah 16GB, prosesor 6 core, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Nambah {selisih} dapet Axioo Hype 5 AMD X6-11 yang prosesor dan iGPUnya lebih kenceng.", banding: [2234320, "mahal"] },
  // Axioo Hype 5 AMD X6-11
  2234320: { plus: "RAM udah 16GB, prosesor seri H, dan iGPU Radeon 660M yang kenceng.",
    minus: "RAM onboard, gak bisa diupgrade." },
  // Infinix Xbook B14
  20: { plus: "SSD 512GB, iGPU Radeon 660M, dan beratnya cuma 1,18 kg.",
    minus: "RAM cuma 8GB onboard, gak bisa diupgrade. Axioo Hype 5 AMD X6-11 {selisih} lebih murah dengan RAM 16GB.", banding: [2234320, "murah"] },
  // Asus Vivobook 14 A1404VA
  22: { plus: "Single core kenceng, SSD 512GB, dan RAM masih bisa diupgrade.",
    minus: "RAM cuma 8GB, perlu nambah ke 16GB supaya performa lebih maksimal." },
  // Axioo Hype Ai 5
  8: { plus: "2 slot RAM jadi gampang diupgrade, dan beratnya cuma 1,25 kg.",
    minus: "RAM cuma 8GB, jadi iGPU Arcnya belum jalan penuh sebelum RAMnya 16GB dual channel. Axioo Hype 5 AMD X6-11 {selisih} lebih murah dengan RAM udah 16GB.", banding: [2234320, "murah"] },
  // Advan Workplus Ai
  31: { plus: "Prosesor 8 core paling kenceng di laptop baru 9 jutaan, SSD 512GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM cuma 8GB, sementara Axioo Hype 7 AMD X8-1 di harga mirip udah 16GB." },
  // Asus Expertbook P1 P1403CVA
  29: { plus: "Single core kenceng, SSD 512GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM cuma 8GB, dan multi corenya kalah dari Axioo Hype 7 AMD X8-1 di harga mirip." },
  // Axioo Hype 7 AMD X8-1
  3878074: { plus: "RAM 16GB, SSD 512GB, prosesor 8 core, dan iGPU Radeon 680M yang kenceng.",
    minus: "RAM onboard, gak bisa diupgrade." },
  // Polytron Luxia Pro Ultra 5
  2026110421: { plus: "Beratnya cuma 1,03 kg, bodi magnesium, iGPU Intel Arc, dan SSD 512GB.",
    minus: "RAM onboard, gak bisa diupgrade." },
  // Apple Macbook Neo
  140: { plus: "Single core kenceng, SSD 512GB, dan beratnya cuma 1,23 kg.",
    minus: "RAM cuma 8GB dan gak bisa diupgrade." },
  // Asus Vivobook S14 S3407QA OLED
  2026110424: { plus: "Layar OLED, SSD 512GB, dan beratnya 1,35 kg.",
    minus: "Prosesornya ARM, jadi ada aplikasi Windows yang gak jalan. Nambah {selisih} dapet Asus Expertbook P5405CSA yang bukan ARM.", banding: [170000002, "mahal"] },
  // HP Victus 15
  2026102006: { plus: "RTX 3050 6GB, SSD 512GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Beratnya 2,29 kg. Nambah {selisih} dapet Asus TUF A16 dengan RTX 4050 yang sekitar 1,5x lebih kenceng.", banding: [170000001, "mahal"] },
  // Asus Expertbook P5405CSA
  170000002: { plus: "Single core dan iGPU Arc 130V yang kenceng, beratnya cuma 1,27 kg.",
    minus: "RAM onboard, gak bisa diupgrade." },
  // Asus Expertbook P3 G1
  22211: { plus: "Prosesor paling kenceng di laptop baru 16 jutaan, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM bawaannya umumnya cuma 1 keping, jadi iGPU Arcnya baru jalan penuh kalau ditambah 1 keping lagi. Beratnya 1,43 kg, lebih berat dari Asus Expertbook P5405CSA yang 1,27 kg." },
  // HP Omnibook 3 14-HV0036AU
  2132422243434: { plus: "Single core kenceng, RAM 16GB, dan SSD 512GB.",
    minus: "Asus Expertbook P3 G1 {selisih} lebih murah dengan prosesor dan iGPU yang lebih kenceng.", banding: [22211, "murah"] },
  // Asus Expertbook P5406CCA
  180000002: { plus: "Layar OLED dengan warna 100% DCI-P3, bodi full aluminium, beratnya 1,29 kg, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "RAM bawaannya umumnya cuma 1 keping, jadi iGPU Arcnya baru jalan penuh kalau ditambah 1 keping lagi. Lebih mahal {selisih} dari Asus Expertbook P3 G1, padahal prosesor, RAM, dan SSDnya sama.", banding: [22211, "murah"] },
  // Asus TUF A16 FA607NUG
  170000001: { plus: "RTX 4050 6GB, SSD 512GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Beratnya 2,2 kg. Nambah {selisih} dapet Acer Nitro V15 dengan RTX 5050 8GB.", banding: [190000001, "mahal"] },
  // Acer Nitro V15 52-777R
  190000001: { plus: "RTX 5050 8GB, SSD 512GB, dan 2 slot RAM jadi gampang diupgrade.",
    minus: "Beratnya 2,11 kg, lebih berat dari Asus Gaming V16 yang 1,95 kg." },
  // Asus Gaming V16 V3607VM
  2026102107: { plus: "RTX 5060 8GB yang sekitar 1,3x lebih kenceng dari RTX 5050, dan beratnya 1,95 kg.",
    minus: "Lebih mahal {selisih} dari Acer Nitro V15, padahal prosesor, RAM, dan SSDnya sama.", banding: [190000001, "murah"] },
  // Apple MacBook Air 13 M5
  2026102119: { plus: "Single core paling kenceng di katalog, SSD 1TB, dan beratnya cuma 1,23 kg.",
    minus: "RAM 16GB gak bisa diupgrade." },
};
