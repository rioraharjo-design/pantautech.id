// ============================================================
// BANDINGIN 2 LAPTOP
// Tombol "+ Bandingin" di tiap kartu → pilih 2 → "Lihat perbandingan".
// Data skor dan fisik ada di spek-banding.js.
// Jendela "Lihat alternatifnya" ikut pakai tabel yang sama.
// ============================================================
{
const cari = (tabel, teks) => { const t = (teks || "").toLowerCase(); const h = tabel.find(([k]) => t.includes(k)); return h ? h[1] : null; };
const DGPU = /nvidia|rtx|gtx|mx\d|quadro|\bt\d{3,4}\b|rx \d|wx\s?\d|a2000/i;
const tanpaSkorGpu = p => /apple|adreno|qualcomm|snapdragon/i.test(p.specs[1] || "");
// Data tetap "2 slot" dst, yang tampil bahasa gampangnya
const ramTeks = r => !r ? null : ({
  "4 slot": "Bisa, 4 slot", "2 slot": "Bisa, 2 slot", "1 slot": "Bisa, 1 slot",
  "1 slot + onboard": "Bisa, 1 slot", "Onboard": "Gak bisa", "Mentok 8GB": "Gak bisa"
})[r] || r;
// "Sedang" ditampilin "Agak susah", soalnya "Sedang dicari" kebaca kayak lagi dicari
const PART_TEKS = { "Susah": "Susah", "Sedang": "Agak susah", "Gampang": "Gampang" };
const NILAI_PART = { "Susah": 1, "Sedang": 2, "Gampang": 3 };
const sparepart = p => {
  if (p.category !== "bekas" || typeof SPAREPART === "undefined") return null;
  const h = SPAREPART.find(([r]) => r.test(parseProduct(p).name)); return h ? h[1] : null;
};
const ramNilai = r => !r ? -1 : /4 slot/i.test(r) ? 4 : /2 slot/i.test(r) ? 3 : /slot/i.test(r) ? 2 : 1;
const angka = n => n.toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = id => PRODUCTS.find(x => String(x.id) === String(id));
const hargaKartu = p => Math.min(p.price, ...((p.linkLain || []).filter(l => !l.bawah).map(l => l.harga)));
const KOSONG = '<span class="bd-kosong">Belum ada data</span>';

function dataLaptop(p) {
  const f = (typeof FISIK !== "undefined" && FISIK[p.id]) || {};
  return {
    harga: hargaKartu(p),
    cpu1: cari(typeof SKOR_CPU1 !== "undefined" ? SKOR_CPU1 : [], p.specs[0]),
    cpu: cari(typeof SKOR_CPU !== "undefined" ? SKOR_CPU : [], p.specs[0]),
    // dGPU dicari dari nama GPU, iGPU dicari dari prosesornya (iGPU ikut chip prosesor)
    gpu: f.gpu != null ? f.gpu : tanpaSkorGpu(p) ? "na"
      : DGPU.test(p.specs[1]) ? cari(typeof SKOR_GPU !== "undefined" ? SKOR_GPU : [], p.specs[1])
      : cari(typeof SKOR_IGPU !== "undefined" ? SKOR_IGPU : [], p.specs[0]),
    berat: f.berat ?? null, bodi: f.bodi ?? null, mil: f.mil ?? null, ram: f.ram ?? null,
    part: sparepart(p)
  };
}

// 0 = kiri unggul, 1 = kanan unggul, -1 = sama / gak bisa dibandingin
const lebihBesar = (x, y) => typeof x === "number" && typeof y === "number" ? (x > y ? 0 : y > x ? 1 : -1) : -1;
// Skor: beda di bawah 10% gak dikasih hijau (sama kayak kotak "Kencengan yang mana?")
const skorMenang = (x, y) => typeof x === "number" && typeof y === "number" && Math.abs(x - y) / Math.min(x, y) >= 0.1 ? (x > y ? 0 : 1) : -1;
// Kapasitas dalam GB. Buat SSD cuma ngitung SSD-nya (HDD lebih lambat, jadi HDD doang = 0)
const kapasitas = (t, jenis) => {
  const m = String(t || "").match(new RegExp(jenis + "\\s*(\\d+)\\s*(GB|TB)", "i"));
  return m ? Number(m[1]) * (m[2].toUpperCase() === "TB" ? 1024 : 1) : (jenis === "SSD" ? 0 : null);
};
const lebihKecil = (x, y) => typeof x === "number" && typeof y === "number" ? (x < y ? 0 : y < x ? 1 : -1) : -1;

function barisBanding(a, b) {
  const A = dataLaptop(a), B = dataLaptop(b);
  const skorGpu = v => v === "na" ? '<span class="bd-kosong">Tidak tersedia</span>' : typeof v === "number" ? angka(v) : null;
  const beratTeks = v => v ? v.toFixed(2).replace(".", ",") + " kg" : null;
  const mil = v => v == null ? null : v ? "Ada" : "Tidak diklaim";
  const rows = [
    ["Harga", formatRupiah(A.harga), formatRupiah(B.harga), lebihKecil(A.harga, B.harga)],
    ["Prosesor", esc(a.specs[0]), esc(b.specs[0]), -1],
    ["Skor single core", A.cpu1 ? angka(A.cpu1) : null, B.cpu1 ? angka(B.cpu1) : null, skorMenang(A.cpu1, B.cpu1)],
    ["Skor multi core", A.cpu ? angka(A.cpu) : null, B.cpu ? angka(B.cpu) : null, skorMenang(A.cpu, B.cpu)],
    ["GPU", esc(a.specs[1]), esc(b.specs[1]), -1],
    ["Skor GPU", skorGpu(A.gpu), skorGpu(B.gpu), skorMenang(A.gpu, B.gpu)],
    ["RAM", esc(a.specs[2]), esc(b.specs[2]), lebihBesar(kapasitas(a.specs[2], "RAM"), kapasitas(b.specs[2], "RAM"))],
    ["SSD", esc(a.specs[3]), esc(b.specs[3]), lebihBesar(kapasitas(a.specs[3], "SSD"), kapasitas(b.specs[3], "SSD"))],
    ["Upgrade RAM", ramTeks(A.ram), ramTeks(B.ram), A.ram && B.ram ? lebihBesar(ramNilai(A.ram), ramNilai(B.ram)) : -1],
    A.part && B.part ? ["Sparepart", PART_TEKS[A.part], PART_TEKS[B.part], lebihBesar(NILAI_PART[A.part], NILAI_PART[B.part])] : [],
    ["Berat", beratTeks(A.berat), beratTeks(B.berat), Math.abs((A.berat || 0) - (B.berat || 0)) >= 0.1 ? lebihKecil(A.berat, B.berat) : -1],
    ["Bahan bodi", A.bodi, B.bodi, -1],
    ["MIL-STD", mil(A.mil), mil(B.mil), A.mil != null && B.mil != null && A.mil !== B.mil ? (A.mil ? 0 : 1) : -1]
  ].filter(r => r[1] || r[2]);   // baris yang dua-duanya kosong gak ditampilin

  const nA = esc(parseProduct(a).name), nB = esc(parseProduct(b).name);
  // Kesimpulan per kebutuhan. Selisih di bawah 10% dianggap hampir sama (gak kerasa di pemakaian)
  const nm = i => i === 0 ? nA : nB;
  const adu = (kebutuhan, contoh, x, y) => {
    if (typeof x !== "number" || typeof y !== "number") return null;
    const m = skorMenang(x, y), k = Math.max(x, y) / Math.min(x, y);
    return { m, kebutuhan, contoh, hasil: m === -1 ? "Hampir sama kencengnya" : `<b>${nm(m)}</b> ${k >= 2 ? k.toFixed(1).replace(".", ",") + "x" : Math.round((k - 1) * 100) + "%"} lebih kenceng` };
  };
  const harian = adu("Sehari-hari", "Browsing, Office, coding", A.cpu1, B.cpu1);
  const berat = adu("Kerja berat", "Export video, compile, multitasking", A.cpu, B.cpu);
  const game = adu("Game dan grafis", "Game, render 3D, desain", A.gpu, B.gpu);
  const hasil = [harian, berat, game].filter(Boolean);
  const pemenang = [...new Set(hasil.map(h => h.m).filter(m => m !== -1))];
  let vonis = "";
  if (hasil.length) {
    if (!pemenang.length) vonis = "Sama kencengnya, bedanya gak kerasa. Pilih dari harga, RAM, dan SSD.";
    else if (pemenang.length === 1) vonis = `<b>${nm(pemenang[0])}</b> lebih kenceng.`;
    else if (harian && harian.m !== -1) {
      const lain = hasil.filter(h => h.m === 1 - harian.m).map(h => h.kebutuhan.toLowerCase()).join(", ").replace("berat, game dan", "berat, game, dan");
      vonis = `Buat kebanyakan orang, <b>${nm(harian.m)}</b> lebih kenceng. Pilih <b>${nm(1 - harian.m)}</b> kalau utamanya buat ${lain}.`;
    } else vonis = `Buat sehari-hari sama aja. <b>${nm(berat.m)}</b> lebih kenceng buat kerja berat, <b>${nm(game.m)}</b> buat game dan grafis.`;
  }
  // Sparepart cuma masuk kesimpulan kalau dua-duanya bekas dan udah dicek
  if (hasil.length && A.part && B.part) {
    const m = lebihBesar(NILAI_PART[A.part], NILAI_PART[B.part]);
    hasil.push({ m, kebutuhan: "Sparepart", contoh: "Baterai, LCD, keyboard, engsel, kipas", hasil: m === -1 ? "Sama sama " + PART_TEKS[A.part].toLowerCase() + " dicari" : `<b>${nm(m)}</b> lebih gampang dicari` });
    if (m !== -1) vonis += pemenang.length === 1 && pemenang[0] === m ? " Sparepartnya juga lebih gampang dicari."
      : ` ${pemenang.length ? "Tapi sparepart" : "Sparepart"} <b>${nm(m)}</b> lebih gampang dicari, jadi lebih aman dipakai lama.`;
  }
  return `${vonis ? `<div class="bd-vonis"><strong>Pilih yang mana?</strong><p>${vonis}</p>
      <dl>${hasil.map(h => `<div><dt>${h.kebutuhan}<small>${h.contoh}</small></dt><dd>${h.hasil}</dd></div>`).join("")}</dl></div>` : ""}
    <div class="bd-tabel">${rows.map(([l, x, y, w]) => `
      <div class="bd-row"><span class="bd-l">${l}</span>
        <span class="${w === 0 ? "bd-win" : ""}">${x || KOSONG}</span><span class="${w === 1 ? "bd-win" : ""}">${y || KOSONG}</span></div>`).join("")}</div>
    <p class="bd-note">Hijau = lebih unggul (skor yang bedanya di bawah 10% dan berat yang bedanya di bawah 100 gram dianggap sama). Skor prosesor dari PassMark. Skor GPU rata-rata chip, performa asli tergantung watt dan RAM.</p>`;
}

function sisi(p) {
  // Ambil bagian foto + badge dari renderCard asli, biar sama persis kayak kartu
  // (tier, bekas/baru, gaming/workstation, logo toko, pita terlaris, label pilihan mimin)
  const tmp = document.createElement("div");
  tmp.innerHTML = renderCard(p, !!p.sold_out);
  const foto = tmp.querySelector(".card-img-wrap");
  // Di jendela banding, badge tier cuma label (gak bisa dipencet)
  const bt = foto.querySelector("button.tier-badge");
  if (bt) { const sp = document.createElement("span"); sp.className = bt.className; sp.textContent = bt.textContent; bt.replaceWith(sp); }
  const label = tmp.querySelector(".card-highlight");
  if (foto) foto.querySelectorAll("img").forEach(img => img.removeAttribute("loading"));
  const info = parseProduct(p);
  const nama = p.name.replace(/'/g, "\\'");
  let tombol;
  if (p.sold_out) tombol = `<span class="btn btn-habis bd-beli">Stok habis</span>`;
  else if (linkLainAktif(p).length) tombol = `<div class="bd-shop">${shopDropdown(p, nama)}</div>`;
  else tombol = `<a class="btn btn-shop bd-beli" href="${p.shopUrl}" target="_blank" rel="noopener"
      onclick="return klikShopee(event, '${p.id}', 0)">Shopee</a>`;
  return `<div class="cmp-side bd-side">
    ${foto ? foto.outerHTML : ""}
    ${label ? label.outerHTML : ""}
    <h3 class="cmp-name">${esc(info.name)}</h3>
    ${tombol}
  </div>`;
}

function tampilkanBanding(idA, idB) {
  const a = byId(idA), b = byId(idB);
  if (!a || !b) return;
  const ov = ensureCompareModal();
  document.getElementById("cmpTitle").textContent = "Bandingin laptop";
  document.getElementById("cmpBody").innerHTML = `<div class="cmp-grid">${sisi(a)}${sisi(b)}</div>${barisBanding(a, b)}`;
  ov.classList.add("open"); ov.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  ov.querySelector(".cmp-box").scrollTop = 0;
  if (typeof gtag === "function") gtag("event", "bandingin", { laptop_a: a.name, laptop_b: b.name });
}

let pilih = [];
document.body.insertAdjacentHTML("beforeend", `
  <div class="bd-bar" id="bdBar" hidden>
    <div class="bd-bar-teks" id="bdBarTeks"></div>
    <button type="button" class="bd-bar-x" id="bdBarX" aria-label="Batal">&times;</button>
    <button type="button" class="bd-bar-go" id="bdBarGo"></button>
  </div>`);
const grid = document.getElementById("productsGrid");
const bar = document.getElementById("bdBar");

function tombolKartu() {
  grid.querySelectorAll("article.card").forEach(c => {
    const id = c.id.replace("produk-", "");
    let b = c.querySelector(".bd-card");
    if (!b) {
      b = document.createElement("button");
      b.type = "button"; b.className = "bd-card"; b.dataset.id = id;
      c.querySelector(".card-body").appendChild(b);
    }
    const on = pilih.includes(id), penuh = !on && pilih.length === 2;
    b.classList.toggle("on", on);
    b.classList.toggle("penuh", penuh);
    b.textContent = on ? "Batal pilih" : penuh ? "Maksimal 2 laptop" : "+ Bandingin";
  });
}

function ingatkanPenuh() {
  document.getElementById("bdBarTeks").innerHTML = '<b>Udah 2 laptop</b><br><span>Pencet "Batal pilih" di salah satu kartu dulu</span>';
  bar.classList.remove("goyang", "satu"); void bar.offsetWidth; bar.classList.add("goyang");
  bar.addEventListener("animationend", () => bar.classList.remove("goyang"), { once: true });
  clearTimeout(ingatkanPenuh.t); ingatkanPenuh.t = setTimeout(updateBar, 2500);
}

function updateBar() {
  document.body.classList.toggle("bd-aktif", pilih.length > 0);   // panel "Bingung pilih?" ngalah dulu
  if (!pilih.length) { bar.hidden = true; return; }
  bar.hidden = false;
  bar.classList.toggle("satu", pilih.length === 1);
  const go = document.getElementById("bdBarGo");
  if (pilih.length === 2) {
    const n = pilih.map(id => esc(parseProduct(byId(id)).name));
    document.getElementById("bdBarTeks").innerHTML = `<b>${n[0]}</b> vs <b>${n[1]}</b>`;
    go.textContent = "Lihat perbandingan"; go.className = "bd-bar-go";
  } else {
    document.getElementById("bdBarTeks").innerHTML = `<span>1 dari 2 dipilih</span>`;
    go.textContent = "Cari"; go.className = "bd-bar-go ghost";
  }
}

grid.addEventListener("click", e => {
  const b = e.target.closest(".bd-card"); if (!b) return;
  const id = b.dataset.id;
  if (pilih.includes(id)) pilih = pilih.filter(x => x !== id);
  else if (pilih.length === 2) { ingatkanPenuh(); return; }
  else pilih.push(id);
  tombolKartu(); updateBar();
});
document.getElementById("bdBarGo").addEventListener("click", () => {
  if (pilih.length === 2) return tampilkanBanding(pilih[0], pilih[1]);
  const si = document.getElementById("searchInput");
  if (si) { si.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => si.focus(), 400); }
});
document.getElementById("bdBarX").addEventListener("click", () => { pilih = []; tombolKartu(); updateBar(); });
new MutationObserver(tombolKartu).observe(grid, { childList: true });
tombolKartu();

// "Lihat alternatifnya" pakai tabel yang sama
const asliAlt = window.lihatAlternatif;
window.lihatAlternatif = function (id) {
  const judul = document.getElementById("cmpTitle");
  if (judul) judul.textContent = "Bandingin dulu";
  asliAlt(id);
  const habis = byId(id), alt = habis && findAlternatif(habis);
  const spek = document.querySelector("#cmpBody .cmp-specs");
  if (alt && spek) spek.outerHTML = barisBanding(habis, alt);
};

// ============================================================
// DETAIL LAPTOP (tombol "Detail" di kartu)
// Isinya otomatis dari products.js dan spek-banding.js, gak ada yang perlu diisi.
// Link "Lihat videonya" diambil dari video-data.js (video terbaru yang udah tayang).
// ============================================================
const URUT_TIER = ["S", "A+", "A", "B+", "B", "C"];

function hargaMirip(p) {
  const h = hargaKartu(p), t = x => (URUT_TIER.indexOf(x.tier) + 7) % 7;
  return PRODUCTS.filter(x => x !== p && !x.sold_out && isBaru(x) === isBaru(p) && Math.abs(hargaKartu(x) - h) / h <= 0.15)
    .sort((x, y) => t(x) - t(y) || Math.abs(hargaKartu(x) - h) - Math.abs(hargaKartu(y) - h));
}

function grafik(p, lain, kunci, judul, info) {
  const skor = dataLaptop(p)[kunci];
  if (typeof skor !== "number") return "";
  const banding = lain.map(x => ({ x, v: dataLaptop(x)[kunci] })).filter(o => typeof o.v === "number").slice(0, 3);
  const semua = [{ x: p, v: skor, ini: true }, ...banding].sort((a, b) => b.v - a.v || (b.ini ? 1 : -1));
  const max = semua[0].v;
  return `<div class="dl-skor"><h4>${judul}<small>${info}</small></h4>${semua.map(o => `
    <div class="dl-bar${o.ini ? " ini" : ""}"><span>${esc(parseProduct(o.x).name)}</span><b>${angka(o.v)}</b><i><u style="width:${Math.max(4, Math.round(o.v / max * 100))}%"></u></i></div>`).join("")}</div>`;
}

// Kotak "Kenapa Tier ..." (teksnya dari alasan-tier.js)
function alasanTier(p) {
  const a = typeof ALASAN_TIER !== "undefined" && ALASAN_TIER[p.id];
  if (!a || !p.tier) return "";
  let minus = a.minus || "";
  if (a.banding) {
    const x = byId(a.banding[0]), beda = x ? hargaKartu(x) - hargaKartu(p) : 0;
    const cocok = x && !x.sold_out && (a.banding[1] === "murah" ? beda < 0 : beda > 0);
    const n = Math.abs(beda);
    minus = cocok ? minus.replace("{selisih}", n >= 1e6 ? (n / 1e6).toFixed(1).replace(".0", "").replace(".", ",") + " juta" : Math.max(5, Math.round(n / 5000) * 5) + " ribu") : (a.cadangan || a.minus.split(/(?<=\.) /).filter(k => !k.includes("{selisih}")).join(" "));
  }
  return `<div class="dl-alasan"><h3>Kenapa Tier ${esc(p.tier)}</h3><h4>Kelebihan</h4><p>${esc(a.plus)}</p>${minus ? `<h4>Kekurangan</h4><p>${esc(minus)}</p>` : ""}</div>`;
}

let dlFokus = null;
function jendelaDetail() {
  let ov = document.getElementById("detailOverlay");
  if (ov) return ov;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="cmp-overlay dl-overlay" id="detailOverlay" aria-hidden="true">
      <div class="cmp-box dl-box" role="dialog" aria-modal="true" aria-labelledby="detailNama">
        <div class="cmp-head"><p class="cmp-title">Detail laptop</p><button class="cmp-close dl-tutup" type="button" aria-label="Tutup"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="18" height="18" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button></div>
        <div class="dl-isi" id="detailIsi"></div>
        <div class="dl-kaki" id="detailKaki"></div>
      </div>
    </div>`);
  ov = document.getElementById("detailOverlay");
  ov.addEventListener("click", e => { if (e.target === ov || e.target.closest(".dl-tutup")) tutupDetail(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !document.querySelector("#tokoOverlay.open")) tutupDetail();
  });
  return ov;
}

function tutupDetail() {
  const ov = document.getElementById("detailOverlay");
  if (!ov || !ov.classList.contains("open")) return;
  varianTutup?.();
  ov.classList.remove("open"); ov.setAttribute("aria-hidden", "true");
  document.body.classList.remove("dl-open");
  dlFokus?.focus?.({ preventScroll: true });
}
window.tutupDetail = tutupDetail;

// Badge tier dipencet: buka Detail langsung di kotak "Kenapa Tier ..."
window.lihatTier = function (e, id) {
  e?.stopPropagation?.();
  if (!document.body.classList.contains("dl-open")) window.bukaDetail(id);
  const isi = document.getElementById("detailIsi"), kotak = isi?.querySelector(".dl-alasan");
  if (kotak) isi.scrollTop += kotak.getBoundingClientRect().top - isi.getBoundingClientRect().top - 14;
  const p = byId(id);
  if (p && typeof gtag === "function") gtag("event", "klik_tier", { nama_laptop: p.name, kategori: p.category, tier: p.tier });
};

window.bukaDetail = function (id) {
  const p = byId(id); if (!p) return;
  const ov = jendelaDetail(), info = parseProduct(p), d = dataLaptop(p), lain = hargaMirip(p);
  const nama = p.name.replace(/'/g, "\\'");
  const tmp = document.createElement("div");
  tmp.innerHTML = renderCard(p, !!p.sold_out);
  const foto = tmp.querySelector(".card-img-wrap"), label = tmp.querySelector(".card-highlight");
  foto.querySelectorAll("img").forEach(x => x.removeAttribute("loading"));
  const kotak = arr => `<dl class="dl-kotak">${arr.filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
  const skor = grafik(p, lain, "cpu1", "Skor single core", "Browsing, Office, coding") + grafik(p, lain, "cpu", "Skor multi core", "Export video, compile, multitasking berat") + grafik(p, lain, "gpu", "Skor GPU", "Game, render 3D, desain");
  const fisik = [["Upgrade RAM", ramTeks(d.ram)], ["Sparepart", d.part ? PART_TEKS[d.part] + " dicari" : null], ["Berat", d.berat ? d.berat.toFixed(2).replace(".", ",") + " kg" : null],
    ["Bahan bodi", d.bodi], ["MIL-STD", d.mil == null ? null : d.mil ? "Ada" : "Tidak diklaim"]];
  const video = typeof videoLaptop === "function" ? videoLaptop(p) : null;

  document.getElementById("detailIsi").innerHTML = `
    <div class="dl-atas">
      ${foto.outerHTML}
      <div class="dl-info">
        ${label ? label.outerHTML : ""}
        <h2 class="dl-nama" id="detailNama">${esc(info.name)}</h2>
        ${kotak([["Prosesor", p.specs[0]], ["GPU", p.specs[1]], ["RAM", (p.specs[2] || "").replace(/^RAM /, "")], ["Penyimpanan", p.specs[3]]])}
        ${video ? `<a class="btn btn-video dl-video" href="${esc(video)}" target="_blank" rel="noopener" onclick="trackClick('video', '${nama}', '${p.category}', ${p.price})"><svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/></svg> Lihat Video</a>` : ""}
      </div>
    </div>
    ${alasanTier(p)}
    ${skor ? `<h3 class="dl-judul">Performa</h3><p class="dl-sub">Dibanding laptop ${isBaru(p) ? "baru" : "bekas"} lain di harga mirip</p><div class="dl-grafik">${skor}</div>` : ""}
    ${fisik.some(x => x[1]) ? `<h3 class="dl-judul">Bodi dan upgrade</h3>${kotak(fisik).replace("dl-kotak", "dl-kotak dl-fisik")}` : ""}
    ${skor ? `<p class="dl-catatan">Skor prosesor dari PassMark. Skor GPU rata-rata chip, performa asli tergantung watt dan RAM.</p>` : ""}`;

  const beli = p.sold_out
    ? (findAlternatif(p) ? `<button type="button" class="btn btn-shop" onclick="tutupDetail(); lihatAlternatif('${p.id}')">Lihat alternatifnya</button>` : `<span class="btn btn-habis">Stok Habis</span>`)
    : linkLainAktif(p).length ? shopDropdown(p, nama).replace(/(btn-shop-dd"[^>]*>\s*)Shopee/, "$1Beli di Shopee")
    : `<a href="${p.shopUrl}" target="_blank" rel="noopener" class="btn btn-shop" onclick="return klikShopee(event, '${p.id}', 0)">Beli di Shopee</a>`;
  document.getElementById("detailKaki").innerHTML = `<p class="dl-harga">${p.sold_out ? "<small>Stok habis</small>" : linkLainAktif(p).length ? "<small>Mulai</small>" : "<small>Harga</small>"}${formatRupiah(hargaKartu(p))}</p><div class="dl-beli">${beli}</div>`;

  dlFokus = document.activeElement;
  closeAllDropdowns();
  ov.classList.add("open"); ov.setAttribute("aria-hidden", "false");
  document.body.classList.add("dl-open");
  document.getElementById("detailIsi").scrollTop = 0;
  ov.querySelector(".dl-tutup").focus({ preventScroll: true });
  if (typeof gtag === "function") gtag("event", "buka_detail", { nama_laptop: p.name, kategori: p.category, harga: hargaKartu(p) });
};
}
