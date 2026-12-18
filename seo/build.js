// ============================================================
// seo/build.js – bikin halaman SEO otomatis dari products.js
// Jalan sendiri di Cloudflare Pages tiap push (Build command: node seo/build.js).
// Bisa juga dijalanin manual: node seo/build.js (hasilnya jangan di-commit).
//
// Yang dibikin:
//   /laptop/<nama-laptop>/        satu halaman per laptop (spek, tier, harga, toko, pembanding)
//   /laptop-<n>-jutaan/           daftar laptop per budget (1–9 juta, 10–15, 15–20, 20–30, ...)
//   /sitemap.xml                  daftar semua halaman buat Google
//
// Katalog utama (index.html) gak diubah alurnya: kartu tetap langsung ke Shopee.
// ============================================================
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://www.pantautech.id";
const JT = 1_000_000;

// ── Muat data website ───────────────────────────────────────
const ctx = { window: {}, console };
vm.createContext(ctx);
for (const f of ["toko-data.js", "products.js", "spek-banding.js", "urutan.js"]) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  // const/let di level atas gak nempel ke context, jadi diganti var
  vm.runInContext(fs.readFileSync(p, "utf8").replace(/^(const|let) /gm, "var "), ctx, { filename: f });
}
const PRODUCTS = ctx.PRODUCTS || [];
const TOKO = ctx.TOKO_DATA || ctx.TOKO || [];
const FISIK = ctx.FISIK || {};
const SKOR_CPU = ctx.SKOR_CPU || [], SKOR_GPU = ctx.SKOR_GPU || [], SKOR_IGPU = ctx.SKOR_IGPU || [];

const index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const cekStok = (index.match(/stock-check[\s\S]*?<time datetime="([\d-]+)">([^<]+)<\/time>/) || []);
const TGL_STOK = cekStok[2] || "";
const versi = (index.match(/style\.css\?v=(\d+)/) || [])[1] || "1";
const hariIni = new Date();
const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const BULAN_INI = `${BULAN[hariIni.getMonth()]} ${hariIni.getFullYear()}`;
const ISO_HARI = hariIni.toISOString().slice(0, 10);

// ── Helper ──────────────────────────────────────────────────
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rp = n => "Rp" + Number(n).toLocaleString("id-ID");
const jtTeks = n => (Math.floor(n / 100000) / 10).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " juta"; // dibulatkan ke bawah biar gak lompat ke juta berikutnya
const angka = n => Number(n).toLocaleString("id-ID");
const gambar = p => "/" + encodeURI(String(p.image || "").replace(/^\.?\//, ""));
const cari = (tabel, teks) => { const t = (teks || "").toLowerCase(); const h = tabel.find(([k]) => t.includes(k)); return h ? h[1] : null; };
const DGPU = /nvidia|rtx|gtx|mx\d|quadro|\bt\d{3,4}\b|rx \d|wx\s?\d|a2000/i;
const GPU_GAMING = /\b(RTX|GTX|RX|MX)\s?\d/i;
const isBaru = p => p.category !== "bekas";
const habis = p => !!p.sold_out;
const linkAktif = p => (p.linkLain || []).filter(l => l && l.url && l.harga);
const hargaKartu = p => Math.min(p.price, ...linkAktif(p).filter(l => !l.bawah).map(l => l.harga));
const TIER_CLS = { "S": "tier-s", "A+": "tier-aplus", "A": "tier-a", "B+": "tier-bplus", "B": "tier-b", "C": "tier-c" };
const TIER_URUT = { "S": 0, "A+": 1, "A": 2, "B+": 3, "B": 4, "C": 5 };
const RAM_TEKS = { "4 slot": "4 SODIMM", "2 slot": "2 SODIMM", "1 slot": "1 SODIMM", "1 slot + onboard": "Onboard + 1 SODIMM", "Onboard": "Onboard semua" };

function namaTampil(p) { const i = info(p); return BEDA.has(p) ? `${i.name} ${kodeCpu(p)}` : i.name; }
function info(p) {
  const tags = [];
  let gaming = false, teknik = false;
  const name = p.name.replace(/\(([^)]+)\)/g, (m, inner) => {
    const up = inner.trim().toUpperCase();
    if (up === "GAMING") { gaming = true; return ""; }
    if (up === "TEKNIK") { teknik = true; return ""; }
    if (/^\d{4}$/.test(inner.trim()) || up === "INTEL" || up === "AMD") return m;
    tags.push(inner.trim());
    return "";
  }).replace(/\s{2,}/g, " ").trim();
  if (p.specs.some(s => GPU_GAMING.test(s))) gaming = true;
  return { name, tags, gaming, teknik };
}

function merek(nama) {
  const n = nama.toLowerCase();
  const peta = [[/thinkpad|ideapad|legion|loq|yoga|lenovo/, "Lenovo"], [/latitude|precision|inspiron|vostro|dell/, "Dell"],
    [/elitebook|zbook|probook|pavilion|victus|omen|omnibook|\bhp\b/, "HP"], [/macbook|apple/, "Apple"],
    [/asus|rog|tuf|vivobook|zenbook|expertbook/, "ASUS"], [/acer|nitro|aspire|swift|predator|travelmate/, "Acer"],
    [/msi/, "MSI"], [/axioo/, "Axioo"], [/advan/, "Advan"], [/polytron/, "Polytron"], [/infinix/, "Infinix"],
    [/fujitsu/, "Fujitsu"], [/toshiba|dynabook/, "Dynabook"], [/surface|microsoft/, "Microsoft"]];
  const h = peta.find(([r]) => r.test(n));
  return h ? h[1] : nama.split(" ")[0];
}

function data(p) {
  const f = FISIK[p.id] || {};
  const tanpaGpu = /apple|adreno|qualcomm|snapdragon/i.test(p.specs[1] || "");
  return {
    cpu: cari(SKOR_CPU, p.specs[0]),
    gpu: tanpaGpu ? "na" : DGPU.test(p.specs[1]) ? cari(SKOR_GPU, p.specs[1]) : cari(SKOR_IGPU, p.specs[0]),
    berat: f.berat ?? null, bodi: f.bodi ?? null, mil: f.mil ?? null, ram: f.ram ?? null
  };
}

// ── Rentang harga (sama kayak filter di katalog) ────────────
const RENTANG = [];
for (let j = 1; j <= 9; j++) RENTANG.push({ min: j * JT, max: (j + 1) * JT - 1, slug: `laptop-${j}-jutaan`, judul: `${j} Jutaan`, label: `${j} juta` });
[[10, 15], [15, 20], [20, 30], [30, 50], [50, 100]].forEach(([a, b]) =>
  RENTANG.push({ min: a * JT, max: b * JT - 1, slug: `laptop-${a}-${b}-juta`, judul: `${a} sampai ${b} Juta`, label: `${a}–${b} juta` }));
const an = r => /–/.test(r.label) ? r.label : r.label + "an";
const rentangDari = harga => RENTANG.find(r => harga >= r.min && harga <= r.max);

// ── Slug per laptop ─────────────────────────────────────────
const slugDasar = p => info(p).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const SLUG = new Map();
const KEMBAR = new Map();   // laptop yang nama + speknya sama persis → canonical ke yang pertama
const BEDA = new Set();     // nama sama tapi spek beda → judul ditambahin prosesor
const kunciSpek = p => slugDasar(p) + "|" + p.specs.join("|").toLowerCase().replace(/nvidia|geforce|amd|intel|\s/g, "");
const kodeCpu = p => (p.specs[0].match(/(i\d-\w+|ryzen\s?\d\s?(pro\s)?\w+|ultra\s?\d[\s-]?\w+|core\s?\d[\s-]\w+|xeon\s\S+|celeron\s\S+|n\d{3,4}|m\d\b|a18 pro)/i) || [p.specs[0]])[0];
const grupNama = new Map();
for (const p of PRODUCTS) { const k = slugDasar(p); grupNama.set(k, [...(grupNama.get(k) || []), p]); }
const dipakai = new Set(), pertama = new Map();
for (const p of PRODUCTS) {
  const dasar = slugDasar(p) || "laptop";
  const ks = kunciSpek(p);
  if (pertama.has(ks)) KEMBAR.set(p, pertama.get(ks)); else pertama.set(ks, p);
  let s = dasar;
  if (grupNama.get(dasar).length > 1 && new Set(grupNama.get(dasar).map(kunciSpek)).size > 1) {
    BEDA.add(p);
    s = `${dasar}-${kodeCpu(p).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`.replace(/-$/, "");
  }
  if (dipakai.has(s)) s = `${s}-${String(p.id).slice(-4)}`;
  dipakai.add(s);
  SLUG.set(p, s);
}
const urlLaptop = p => `/laptop/${SLUG.get(p)}/`;
const byId = id => PRODUCTS.find(x => String(x.id) === String(id));

// ── Kerangka halaman ────────────────────────────────────────
const IKON_TIKTOK = `<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/></svg>`;

function halaman({ judul, deskripsi, url, gambarOg, schema, isi }) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#000000" />
  <title>${esc(judul)}</title>
  <meta name="description" content="${esc(deskripsi)}">
  <link rel="canonical" href="${SITE}${url}">
  <meta property="og:title" content="${esc(judul)}">
  <meta property="og:description" content="${esc(deskripsi)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${SITE}${url}">
  ${gambarOg ? `<meta property="og:image" content="${SITE}${gambarOg}">` : ""}
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-3BEHQXMHST"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-3BEHQXMHST');</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css?v=${versi}" />
  <link rel="stylesheet" href="/seo.css?v=${versi}" />
  ${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n  ")}
</head>
<body class="seo-page">
  <header class="site-header">
    <div class="header-inner">
      <div class="brand">
        <a href="/" class="brand-home" aria-label="Pantau Tech, ke halaman utama">
          <img class="brand-logo" src="/Gambar/LOGO%20PANTAU%20TECH%20BULAT.png" width="36" height="36" alt="">
        </a>
        <div class="brand-text">
          <a href="/" class="brand-name">Pantau Tech</a>
          <a href="https://www.tiktok.com/@pantautech.id" target="_blank" rel="noopener" class="brand-tiktok"
            onclick="gtag('event','klik_tiktok',{posisi:'header_seo'})">${IKON_TIKTOK} TikTok</a>
        </div>
      </div>
      <nav class="header-nav" aria-label="Halaman">
        <a href="/" class="nav-link">Katalog<span class="nav-extra"> Laptop</span></a>
        <a href="/toko.html" class="nav-link">Toko<span class="nav-extra-sm"> Terpercaya</span></a>
      </nav>
    </div>
  </header>
  <main class="seo-main">
${isi}
  </main>
  <footer class="site-footer">
    <img class="footer-logo" src="/Gambar/LOGO%20PANTAU%20TECH%20BULAT.png" width="28" height="28" alt="">
    <p>&copy; ${hariIni.getFullYear()} Pantau Tech. Konten seputar laptop.</p>
    <a class="footer-tiktok" href="https://www.tiktok.com/@pantautech.id" target="_blank" rel="noopener">${IKON_TIKTOK} @pantautech.id</a>
  </footer>
  <script>
    function klik(tombol, nama, kategori, harga, toko) {
      if (typeof gtag !== "function") return;
      var d = { tombol: tombol, nama_laptop: nama, kategori: kategori, harga: harga, halaman: "seo" };
      if (toko) d.nama_toko = toko;
      gtag("event", "klik_produk", d);
    }
  </script>
</body>
</html>
`;
}

const badgeKondisi = p => `<span class="badge ${isBaru(p) ? "badge-baru" : "badge-bekas"}">${isBaru(p) ? "Baru" : "Bekas"}</span>`;
const badgeTier = p => p.tier ? `<span class="seo-tier ${TIER_CLS[p.tier] || ""}">Tier ${esc(p.tier)}</span>` : "";
const jsStr = s => esc(String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'"));

function tombolShopee(p, teks = "Cek harga di Shopee") {
  const links = [{ url: p.shopUrl, harga: p.price, toko: p.toko || "", varian: p.varianUtama || "" },
    ...linkAktif(p)].filter(l => l.url);
  links.sort((a, b) => (a.bawah ? 1 : 0) - (b.bawah ? 1 : 0) || a.harga - b.harga);
  const utama = links[0];
  if (!utama) return "";
  const n = info(p).name, kat = p.category;
  const btn = (l, cls, label) => `<a class="btn btn-shop ${cls}" href="${esc(l.url)}" target="_blank" rel="noopener sponsored"
      onclick="klik('shopee','${jsStr(p.name)}','${kat}',${l.harga},'${jsStr(l.toko)}')">${label}</a>`;
  let html = btn(utama, "seo-buy", `${teks}`);
  if (links.length > 1) {
    // Nama toko baru kelihatan setelah dibuka (sama kayak dropdown di katalog)
    html += `
      <details class="seo-toko">
        <summary>Pilihan toko lain (${links.length - 1})</summary>
        <ul>${links.slice(1).map(l => `
          <li>${btn(l, "seo-toko-btn", `<span>${esc(l.toko || "Toko lain")}${l.varian ? ` <small>${esc(l.varian)}</small>` : ""}</span><b>${rp(l.harga)}</b>`)}</li>`).join("")}
        </ul>
      </details>`;
  }
  return html;
}

function kartuMini(p, alasan = "") {
  const d = data(p), i = { ...info(p), name: namaTampil(p) };
  return `<a class="seo-mini" href="${urlLaptop(p)}">
      <img src="${gambar(p)}" alt="${esc(i.name)}" loading="lazy" width="120" height="90">
      <span class="seo-mini-body">
        <span class="seo-mini-top">${badgeTier(p)}${badgeKondisi(p)}</span>
        <strong>${esc(i.name)}</strong>
        <span class="seo-mini-spec">${esc(p.specs[0])}${typeof d.cpu === "number" ? `, skor ${angka(d.cpu)}` : ""}</span>
        <span class="seo-mini-harga">${rp(hargaKartu(p))}</span>
        ${alasan ? `<span class="seo-mini-note">${esc(alasan)}</span>` : ""}
      </span>
    </a>`;
}

function pembanding(p) {
  const h = hargaKartu(p);
  return PRODUCTS.filter(x => x !== p && !habis(x) && isBaru(x) === isBaru(p) && Math.abs(hargaKartu(x) - h) / h <= 0.15)
    .sort((a, b) => (TIER_URUT[a.tier] ?? 9) - (TIER_URUT[b.tier] ?? 9) || Math.abs(hargaKartu(a) - h) - Math.abs(hargaKartu(b) - h))
    .slice(0, 4);
}

function ringkasan(p) {
  const i = info(p), d = data(p), h = hargaKartu(p), r = rentangDari(h);
  const kond = isBaru(p) ? "baru" : "bekas";
  const kal = [];
  kal.push(`${i.name} ${kond} ${habis(p) ? "sempat dijual" : "sekarang dijual"} mulai ${rp(h)}${r ? `, masuk kelas laptop ${an(r)}` : ""}.`);
  if (p.tier) kal.push(`Di Pantau Tech laptop ini dapet Tier ${p.tier}. Tier dinilai dibanding laptop lain di harga mirip: performa per rupiah, RAM dan SSD, layar, bodi, dan bisa diupgrade atau enggak.`);
  let spek = `Prosesornya ${p.specs[0]}`;
  if (typeof d.cpu === "number") spek += ` dengan skor PassMark ${angka(d.cpu)}`;
  spek += `, grafisnya ${p.specs[1]}, ${p.specs[2].replace(/^RAM /, "RAM ")} dan ${p.specs[3]}.`;
  kal.push(spek);
  const fis = [];
  if (d.ram) fis.push(d.ram === "Onboard" ? "RAM-nya onboard (nempel di board, gak bisa ditambah)" : `RAM-nya ${(RAM_TEKS[d.ram] || d.ram).replace("Onboard", "onboard")}, jadi masih bisa diupgrade`);
  if (d.berat) fis.push(`beratnya sekitar ${String(d.berat).replace(".", ",")} kg`);
  if (d.bodi) fis.push(`bahan bodinya ${d.bodi.toLowerCase()}`);
  if (d.mil === true) fis.push("lolos uji ketahanan MIL-STD-810");
  if (fis.length) kal.push(fis.join(", ").replace(/^./, c => c.toUpperCase()) + ".");
  if (i.teknik) kal.push("Laptop ini masuk kategori workstation, cocok buat aplikasi desain, CAD, dan render.");
  else if (i.gaming) kal.push("Ada GPU terpisah (dGPU), jadi lebih kuat buat game dan aplikasi grafis dibanding laptop dengan grafis bawaan.");
  return kal.join(" ");
}

function tabelSpek(p) {
  const d = data(p);
  const skor = v => v === "na" ? "Tidak tersedia" : typeof v === "number" ? angka(v) : null;
  const baris = [
    ["Prosesor", esc(p.specs[0])],
    ["Skor prosesor", skor(d.cpu), "PassMark, makin tinggi makin kenceng"],
    ["GPU", esc(p.specs[1])],
    ["Skor GPU", skor(d.gpu), "Rata-rata chip, buat game dan edit"],
    ["RAM", esc(p.specs[2].replace(/^RAM /, ""))],
    ["Upgrade RAM", d.ram ? esc(RAM_TEKS[d.ram] || d.ram) : null, "SODIMM bisa diupgrade, onboard gak"],
    ["Penyimpanan", esc(p.specs[3])],
    ["Berat", d.berat ? `${String(d.berat).replace(".", ",")} kg` : null],
    ["Bahan bodi", d.bodi ? esc(d.bodi) : null],
    ["MIL-STD", d.mil === true ? "Ada" : d.mil === false ? "Tidak ada" : null],
  ].filter(b => b[1]);
  return `<table class="seo-spek">${baris.map(([k, v, s]) => `
        <tr><th>${k}${s ? `<small>${s}</small>` : ""}</th><td>${v}</td></tr>`).join("")}
      </table>`;
}

// ── Halaman per laptop ──────────────────────────────────────
function halamanLaptop(p) {
  const i = { ...info(p), name: namaTampil(p) }, h = hargaKartu(p), r = rentangDari(h), url = urlLaptop(p);
  const kond = isBaru(p) ? "Baru" : "Bekas";
  const judul = `${i.name} ${kond}: Harga ${jtTeks(h)}, Spek, Tier ${p.tier || ""} | Pantau Tech`.replace(/ ,/g, ",");
  const desk = `${i.name} ${kond.toLowerCase()} mulai ${rp(h)}. ${p.specs.join(", ")}.${p.tier ? ` Tier ${p.tier} di kelasnya.` : ""} Lengkap dengan skor performa, berat, dan link toko terpercaya.`;
  const alt = habis(p) && p.alternatif ? byId(p.alternatif) : null;
  const banding = pembanding(p);
  const links = [{ harga: p.price }, ...linkAktif(p)].filter(l => !l.bawah);
  const tagChip = [...(i.teknik ? ["Workstation"] : []), ...(i.gaming && !i.teknik ? ["Gaming"] : []), ...i.tags]
    .map(t => `<span class="seo-chip">${esc(t)}</span>`).join("");
  const schema = [{
    "@context": "https://schema.org", "@type": "Product", name: `${i.name} ${kond}`, image: [SITE + gambar(p)],
    description: desk, brand: { "@type": "Brand", name: merek(i.name) }, sku: String(p.id),
    offers: {
      "@type": "AggregateOffer", priceCurrency: "IDR", lowPrice: Math.min(...links.map(l => l.harga)), highPrice: Math.max(...links.map(l => l.harga)),
      offerCount: links.length, availability: habis(p) ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: isBaru(p) ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition"
    }
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Katalog", item: SITE + "/" },
      ...(r ? [{ "@type": "ListItem", position: 2, name: `Laptop ${r.judul}`, item: `${SITE}/${r.slug}/` }] : []),
      { "@type": "ListItem", position: r ? 3 : 2, name: i.name, item: SITE + url }]
  }];
  const video = p.videoUrl && !/tiktok\.com\/@pantautech\.id\/?$/.test(p.videoUrl)
    ? `<a class="btn btn-video seo-video" href="${esc(p.videoUrl)}" target="_blank" rel="noopener"
        onclick="klik('video','${jsStr(p.name)}','${p.category}',${h})">${IKON_TIKTOK} Lihat videonya</a>` : "";

  const isi = `
    <nav class="seo-crumb" aria-label="Lokasi halaman"><a href="/">Katalog</a>${r ? ` / <a href="/${r.slug}/">Laptop ${r.judul}</a>` : ""} / <span>${esc(i.name)}</span></nav>
    <article class="seo-produk">
      <div class="seo-foto">
        <img src="${gambar(p)}" alt="${esc(i.name)} ${kond.toLowerCase()}" width="640" height="480">
      </div>
      <div class="seo-info">
        <div class="seo-badges">${badgeTier(p)}${badgeKondisi(p)}${tagChip}</div>
        <h1>${esc(i.name)} ${kond}</h1>
        <ul class="seo-specs">${p.specs.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        ${habis(p) ? `<p class="seo-habis">Stok lagi habis di toko yang kami pantau.</p>` : `
        <p class="seo-harga"><small>Mulai</small> ${rp(h)}</p>
        <p class="seo-catatan">Harga perkiraan, bisa beda sedikit di Shopee.${TGL_STOK ? ` Stok terakhir dicek ${esc(TGL_STOK)}.` : ""}</p>
        <div class="seo-beli">${tombolShopee(p)}</div>`}
        ${video}
      </div>
    </article>
    ${alt ? `<section class="seo-blok">
      <h2>Alternatif yang masih ada</h2>
      ${p.alternatif_alasan ? `<p>${esc(p.alternatif_alasan)}</p>` : ""}
      <div class="seo-mini-grid">${kartuMini(alt)}</div>
    </section>` : ""}
    <section class="seo-blok">
      <h2>Ringkasan</h2>
      <p>${esc(ringkasan(p))}</p>
    </section>
    <section class="seo-blok">
      <h2>Spesifikasi dan data fisik</h2>
      ${tabelSpek(p)}
      <p class="seo-catatan">Skor prosesor dari PassMark. Skor GPU rata-rata chip, performa asli tergantung watt dan RAM.</p>
    </section>
    ${banding.length ? `<section class="seo-blok">
      <h2>Pembanding di harga mirip</h2>
      <div class="seo-mini-grid">${banding.map(x => kartuMini(x)).join("")}</div>
    </section>` : ""}
    <div class="seo-lanjut">
      ${r ? `<a class="btn btn-video" href="/${r.slug}/">Lihat semua laptop ${an(r)}</a>` : ""}
      <a class="btn btn-video" href="/">Buka katalog lengkap</a>
    </div>`;
  return halaman({ judul, deskripsi: desk, url: KEMBAR.has(p) ? urlLaptop(KEMBAR.get(p)) : url, gambarOg: gambar(p), schema, isi });
}

// ── Halaman per budget ──────────────────────────────────────
function kartuDaftar(p, no) {
  const i = { ...info(p), name: namaTampil(p) }, h = hargaKartu(p);
  return `<li class="seo-item">
      <a class="seo-item-foto" href="${urlLaptop(p)}"><img src="${gambar(p)}" alt="${esc(i.name)}" loading="lazy" width="200" height="150"></a>
      <div class="seo-item-body">
        <div class="seo-badges">${badgeTier(p)}${badgeKondisi(p)}</div>
        <h3><a href="${urlLaptop(p)}">${no}. ${esc(i.name)}</a></h3>
        <p class="seo-item-spec">${p.specs.map(esc).join(" / ")}</p>
        <p class="seo-harga"><small>Mulai</small> ${rp(h)}</p>
        <div class="seo-item-aksi">
          <a class="btn btn-video" href="${urlLaptop(p)}">Detail dan spek</a>
          ${tombolShopee(p, "Cek di Shopee").split("<details")[0]}
        </div>
      </div>
    </li>`;
}

function halamanBudget(r, isiLaptop) {
  const url = `/${r.slug}/`;
  const urut = arr => arr.sort((a, b) => (TIER_URUT[a.tier] ?? 9) - (TIER_URUT[b.tier] ?? 9) || hargaKartu(a) - hargaKartu(b));
  const bekas = urut(isiLaptop.filter(p => !isBaru(p))), baru = urut(isiLaptop.filter(isBaru));
  const judul = `Rekomendasi Laptop ${r.judul} Terbaik ${BULAN_INI} | Pantau Tech`;
  const desk = `${isiLaptop.length} pilihan laptop ${an(r)} yang dinilai Pantau Tech, lengkap dengan tier, spek, dan link toko terpercaya. Update ${BULAN_INI}.`;
  let no = 0;
  const daftar = (judulBag, arr) => arr.length ? `<section class="seo-blok">
      <h2>${judulBag}</h2>
      <ol class="seo-list">${arr.map(p => kartuDaftar(p, ++no)).join("")}</ol>
    </section>` : "";
  const semua = [...bekas, ...baru];
  const schema = [{
    "@context": "https://schema.org", "@type": "ItemList", name: `Laptop ${r.judul} terbaik`,
    itemListElement: semua.map((p, k) => ({ "@type": "ListItem", position: k + 1, url: SITE + urlLaptop(p), name: info(p).name }))
  }];
  const lain = RENTANG.filter(x => x !== r && ADA.has(x)).map(x => `<a href="/${x.slug}/">${x.label}</a>`).join("");
  const isi = `
    <nav class="seo-crumb" aria-label="Lokasi halaman"><a href="/">Katalog</a> / <span>Laptop ${r.judul}</span></nav>
    <header class="seo-head">
      <h1>Rekomendasi Laptop ${r.judul} Terbaik (${BULAN_INI})</h1>
      <p>Ada ${isiLaptop.length} laptop di harga ${an(r)} yang lagi dipantau${bekas.length && baru.length ? `: ${bekas.length} bekas dan ${baru.length} baru` : bekas.length ? ", semuanya bekas" : ", semuanya baru"}. Urutannya dari tier paling tinggi. Tier dinilai all-rounder, bukan cuma kencang prosesornya: performa per rupiah, RAM dan SSD, layar, bodi, dan bisa diupgrade atau enggak.${TGL_STOK ? ` Stok terakhir dicek ${esc(TGL_STOK)}.` : ""}</p>
    </header>
    ${daftar("Laptop bekas", bekas)}
    ${daftar("Laptop baru", baru)}
    <section class="seo-blok">
      <h2>Budget lain</h2>
      <div class="seo-budget">${lain}</div>
    </section>
    <div class="seo-lanjut"><a class="btn btn-video" href="/">Buka katalog lengkap</a></div>`;
  return halaman({ judul, deskripsi: desk, url, gambarOg: semua[0] ? gambar(semua[0]) : "", schema, isi });
}

// ── Tulis semua file ────────────────────────────────────────
// Bersihin hasil build lama (cuma folder buatan script ini)
const BUANG = /^laptop-\d+(-\d+)?-juta(an)?$/;
for (const f of fs.readdirSync(ROOT)) if (BUANG.test(f)) fs.rmSync(path.join(ROOT, f), { recursive: true, force: true });
fs.rmSync(path.join(ROOT, "laptop"), { recursive: true, force: true });

const tulis = (rel, isi) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, isi); };
const aktif = PRODUCTS.filter(p => !habis(p));
const ADA = new Map();
// Rentang yang isinya kurang dari 3 laptop digabung ke rentang sebelahnya (halaman tipis gak disukai Google)
const isiRentang = r => aktif.filter(p => { const h = hargaKartu(p); return h >= r.min && h <= r.max; });
let antre = null;
const gabung = (a, b) => {
  const ja = a.min / JT, jb = Math.round((b.max + 1) / JT) - (b.max + 1 - b.min === JT ? 1 : 0);
  const akhir = b.max + 1 - b.min === JT ? b.min / JT : (b.max + 1) / JT;
  return { min: a.min, max: b.max, slug: `laptop-${ja}-${akhir}-juta`, judul: `${ja} sampai ${akhir} Juta`, label: `${ja}–${akhir} juta` };
};
const FINAL = [];
for (const r of RENTANG) {
  const cur = antre ? gabung(antre, r) : r;
  if (isiRentang(cur).length === 0 && !antre) continue;
  if (isiRentang(cur).length < 3) { antre = cur; continue; }
  FINAL.push(cur); antre = null;
}
if (antre && isiRentang(antre).length) {
  if (FINAL.length && isiRentang(antre).length < 3) FINAL.push(gabung(FINAL.pop(), antre)); else FINAL.push(antre);
}
RENTANG.length = 0; RENTANG.push(...FINAL);
for (const r of RENTANG) ADA.set(r, isiRentang(r));

const urls = [{ loc: "/", prio: "1.0" }, { loc: "/toko.html", prio: "0.6" }];
for (const [r, isi] of ADA) { tulis(`${r.slug}/index.html`, halamanBudget(r, isi)); urls.push({ loc: `/${r.slug}/`, prio: "0.8" }); }
for (const p of PRODUCTS) { tulis(`laptop/${SLUG.get(p)}/index.html`, halamanLaptop(p)); if (!KEMBAR.has(p)) urls.push({ loc: urlLaptop(p), prio: habis(p) ? "0.3" : "0.6" }); }

tulis("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u.loc}</loc><lastmod>${ISO_HARI}</lastmod><priority>${u.prio}</priority></url>`).join("\n")}
</urlset>
`);

console.log(`SEO: ${PRODUCTS.length} halaman laptop, ${ADA.size} halaman budget, ${urls.length} URL di sitemap.`);