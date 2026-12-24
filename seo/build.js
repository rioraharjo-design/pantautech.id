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
for (const f of ["toko-data.js", "products.js", "spek-banding.js", "video-data.js", "urutan.js", "alasan-tier.js"]) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) continue;
  // const/let di level atas gak nempel ke context, jadi diganti var
  vm.runInContext(fs.readFileSync(p, "utf8").replace(/^(const|let) /gm, "var "), ctx, { filename: f });
}
const PRODUCTS = ctx.PRODUCTS || [];
const TOKO = ctx.TOKO_DATA || ctx.TOKO || [];
const FISIK = ctx.FISIK || {};
const SKOR_CPU1 = ctx.SKOR_CPU1 || [], SKOR_CPU = ctx.SKOR_CPU || [], SKOR_GPU = ctx.SKOR_GPU || [], SKOR_IGPU = ctx.SKOR_IGPU || [];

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
const RAM_TEKS = { "4 slot": "Bisa, 4 slot", "2 slot": "Bisa, 2 slot", "1 slot": "Bisa, 1 slot", "1 slot + onboard": "Bisa, 1 slot", "Onboard": "Gak bisa", "Mentok 8GB": "Gak bisa" };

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
    cpu1: cari(SKOR_CPU1, p.specs[0]),
    cpu: cari(SKOR_CPU, p.specs[0]),
    gpu: f.gpu != null ? f.gpu : tanpaGpu ? "na" : DGPU.test(p.specs[1]) ? cari(SKOR_GPU, p.specs[1]) : cari(SKOR_IGPU, p.specs[0]),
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

function halaman({ judul, deskripsi, url, gambarOg, schema, isi, hero = "" }) {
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
  <main>
${hero}
    <div class="seo-main">
${isi}
    </div>
  </main>
  <footer class="site-footer">
    <img class="footer-logo" src="/Gambar/LOGO%20PANTAU%20TECH%20BULAT.png" width="28" height="28" alt="">
    <p>&copy; ${hariIni.getFullYear()} Pantau Tech. Konten seputar laptop.</p>
    <a class="footer-tiktok" href="https://www.tiktok.com/@pantautech.id" target="_blank" rel="noopener">${IKON_TIKTOK} @pantautech.id</a>
  </footer>
  <script src="/seo.js?v=${versi}"></script>
  <script src="/kembali.js?v=${versi}"></script>
</body>
</html>
`;
}

const badgeKondisi = p => `<span class="badge ${isBaru(p) ? "badge-baru" : "badge-bekas"}">${isBaru(p) ? "Baru" : "Bekas"}</span>`;
const badgeTier = p => p.tier ? `<span class="tier-badge ${TIER_CLS[p.tier] || ""}">Tier ${esc(p.tier)}</span>` : "";
const badgePakai = i => i.gaming || i.teknik ? `<div class="badge-use-row">${i.gaming ? `<span class="badge-use">Gaming</span>` : ""}${i.teknik ? `<span class="badge-use">Workstation</span>` : ""}</div>` : "";
const PANAH = (cls, titik, uk = 13) => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" width="${uk}" height="${uk}" aria-hidden="true"><polyline points="${titik}"/></svg>`;
const cariToko = n => (n && typeof ctx.cariToko === "function" ? ctx.cariToko(n) : null);
const logoToko = t => t && t.logo ? "/" + encodeURI(String(t.logo).replace(/^\.?\//, "")) : "";

// Semua link laptop, urut termurah (sama kayak semuaLink di app.js)
function semuaLink(p) {
  return [{ url: p.shopUrl, harga: p.price, toko: p.toko || "", varian: p.varianUtama || "", pilih: p.pilihUtama }, ...linkAktif(p)]
    .filter(l => l.url)
    .sort((a, b) => (a.bawah ? 1 : 0) - (b.bawah ? 1 : 0) || a.harga - b.harga)
    .map(l => ({ ...l, logo: logoToko(cariToko(l.toko)) }));
}

// Logo toko di pojok foto. Namanya gak ditulis, sama kayak di katalog.
function tandaToko(p) {
  if (isBaru(p)) return `<span class="card-toko-mall">Mall</span>`;
  const logo = [...new Set(semuaLink(p).map(l => l.logo).filter(Boolean))];
  return logo.length ? `<span class="card-toko seo-logo-toko">${logo.map(l => `<img src="${l}" alt="" loading="lazy">`).join("")}</span>` : "";
}

// Atribut yang dibaca seo.js: tracking dan jendela "Pilih varian ini di Shopee"
const atribut = (p, l) => `href="${esc(l.url)}" target="_blank" rel="noopener sponsored" data-shopee data-nama="${esc(p.name)}" data-kategori="${esc(p.category)}" data-harga="${l.harga}" data-toko="${esc(l.toko || "")}" data-logo="${esc(l.logo || "")}"${l.pilih ? ` data-pilih="${esc(JSON.stringify(l.pilih))}"` : ""}`;

function tombolShopee(p, teks = "Shopee") {
  const links = semuaLink(p);
  if (!links.length) return "";
  if (links.length === 1) return `<a class="btn btn-shop" ${atribut(p, links[0])}>${teks}</a>`;
  return `<button type="button" class="btn btn-shop btn-shop-dd" aria-haspopup="true" aria-expanded="false" data-menu>
              ${teks} ${PANAH("chevron", "6 9 12 15 18 9")}
            </button>
            <div class="shop-menu">${links.map((l, i) => `
              <a class="shop-opt${i === 0 ? " shop-opt-utama" : ""}" ${atribut(p, l)}>
                ${l.logo ? `<img class="shop-opt-logo" src="${l.logo}" alt="" loading="lazy">` : ""}
                <span class="shop-opt-text">
                  <span class="shop-opt-label">${esc([l.toko || "Toko lain", l.varian].filter(Boolean).join(" "))}${i === 0 && !l.varian ? " (Pilihan Utama)" : ""}</span>
                  <span class="shop-opt-price">${rp(l.harga)}</span>
                </span>
                ${PANAH("shop-opt-go", "9 6 15 12 9 18", 14)}
              </a>`).join("")}
            </div>`;
}

// Kartu yang sama persis kayak di katalog, tombol Video diganti Detail
// Kata yang bisa dicari, sama kayak pencarian di katalog (matchesFilters + kataKunci di app.js)
function kataCari(p) {
  const i = info(p), spek = p.specs.join(" | ");
  const k = [p.name, spek, isBaru(p) ? "baru | mall | original | ori" : "bekas | second"];
  if (p.category === "odm") k.push("odm | lokal | merek lokal | merk lokal");
  if (p.category === "global") k.push("global");
  if (i.gaming) k.push("gaming");
  if (i.teknik) k.push("teknik | workstation");
  semuaLink(p).forEach(l => l.toko && k.push(l.toko));
  return k.join(" | ").toLowerCase();
}

function kartu(p, H = "h3", saring = false) {
  const kosong = habis(p), alt = kosong && p.alternatif ? byId(p.alternatif) : null;
  const i = { ...info(p), name: namaTampil(p) };
  return `<article class="card${kosong ? " card-sold-out" : ""}"${saring ? ` data-jenis="${isBaru(p) ? "baru" : "bekas"}" data-habis="${kosong ? 1 : 0}" data-tier="${esc(p.tier || "")}" data-harga="${hargaKartu(p)}" data-cari="${esc(kataCari(p))}"` : ""}>
          <a class="card-img-wrap" href="${urlLaptop(p)}" tabindex="-1" aria-hidden="true">
            <img src="${gambar(p)}" alt="" class="card-img" loading="lazy">
            ${badgeTier(p)}${badgeKondisi(p)}${badgePakai(i)}${kosong ? `<span class="badge-habis">Habis</span>` : tandaToko(p)}
          </a>
          <div class="card-body">
            ${i.tags.length ? `<p class="card-highlight">${esc(i.tags.join(" / "))}</p>` : ""}
            <${H} class="card-title"><a href="${urlLaptop(p)}">${esc(i.name)}</a></${H}>
            <ul class="card-specs">${p.specs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            <p class="card-price">${rp(hargaKartu(p))}</p>
            <div class="card-actions">
            <a class="btn btn-video" href="${urlLaptop(p)}">Detail</a>
            ${kosong ? `<span class="btn btn-habis">Stok Habis</span>` : tombolShopee(p)}
            ${alt && !habis(alt) ? `<a class="btn btn-alt" href="${urlLaptop(p)}#alternatif">Lihat alternatifnya</a>` : ""}
            </div>
          </div>
        </article>`;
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
  if (typeof d.cpu === "number") spek += ` dengan skor PassMark ${typeof d.cpu1 === "number" ? `${angka(d.cpu1)} (single core) dan ` : ""}${angka(d.cpu)} (multi core)`;
  spek += `, GPU-nya ${p.specs[1]}, ${p.specs[2]} dan ${p.specs[3]}.`;
  kal.push(spek);
  const fis = [];
  if (d.ram) fis.push(d.ram === "Onboard" ? "RAM-nya onboard (nempel di board, gak bisa ditambah)" : d.ram === "Mentok 8GB" ? "RAM-nya mentok di 8GB, gak bisa ditambah lagi" : `RAM-nya masih bisa diupgrade, ada ${d.ram.replace("1 slot + onboard", "1 slot (sebagian RAM-nya onboard)")}`);
  if (d.berat) fis.push(`beratnya sekitar ${String(d.berat).replace(".", ",")} kg`);
  if (d.bodi) fis.push(`bahan bodinya ${d.bodi.toLowerCase()}`);
  if (d.mil === true) fis.push("lolos uji ketahanan MIL-STD-810");
  if (fis.length) kal.push(fis.join(", ").replace(/^./, c => c.toUpperCase()) + ".");
  if (i.teknik) kal.push("Laptop ini masuk kategori workstation, cocok buat aplikasi desain, CAD, dan render.");
  else if (i.gaming) kal.push("Ada GPU terpisah (dGPU), jadi lebih kuat buat game dan render dibanding laptop yang cuma pakai iGPU.");
  return kal;
}

// Kotak "Kenapa Tier ..." (teks dari alasan-tier.js, aturannya sama kayak alasanTier di bandingin.js)
function alasanTier(p) {
  const a = (ctx.ALASAN_TIER || {})[p.id];
  if (!a || !p.tier || habis(p)) return "";
  let minus = a.minus || "";
  if (a.banding) {
    const x = byId(a.banding[0]), beda = x ? hargaKartu(x) - hargaKartu(p) : 0;
    const cocok = x && !habis(x) && (a.banding[1] === "murah" ? beda < 0 : beda > 0);
    const n = Math.abs(beda);
    minus = cocok
      ? minus.replace("{selisih}", n >= 1e6 ? (n / 1e6).toFixed(1).replace(".0", "").replace(".", ",") + " juta" : Math.max(5, Math.round(n / 5000) * 5) + " ribu")
      : (a.cadangan || minus.split(/(?<=\.) /).filter(k => !k.includes("{selisih}")).join(" "));
  }
  return `<section class="seo-blok" id="kenapa-tier">
      <h2>Kenapa Tier <span>${esc(p.tier)}</span></h2>
      <div class="dl-alasan dt-alasan"><h3>Kelebihan</h3><p>${esc(a.plus)}</p>${minus ? `<h3>Kekurangan</h3><p>${esc(minus)}</p>` : ""}</div>
    </section>`;
}

// Data fisik dan skor: kotak-kotak, yang datanya kosong gak ditampilkan
function kotakData(p) {
  const d = data(p);
  const isi = [
    ["Berat", d.berat ? `${String(d.berat).replace(".", ",")} kg` : null],
    ["Bahan bodi", d.bodi],
    ["Upgrade RAM", d.ram ? RAM_TEKS[d.ram] || d.ram : null],
    ["MIL-STD-810", d.mil === true ? "Lolos" : d.mil === false ? "Tidak ada" : null],
  ].filter(b => b[1]);
  return isi.length ? `<dl class="dt-data">${isi.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "";
}

// Grafik batang skor, dibandingin sama laptop lain di harga mirip
function grafikSkor(p, banding, kunci, judul) {
  const skor = data(p)[kunci];
  if (typeof skor !== "number") return "";
  const lain = banding.map(x => ({ x, v: data(x)[kunci] })).filter(o => typeof o.v === "number").slice(0, 3);
  if (!lain.length) return "";
  const semua = [{ x: p, v: skor, ini: true }, ...lain].sort((a, b) => b.v - a.v || (b.ini ? 1 : -1));
  const max = semua[0].v;
  return `<div class="dt-skor">
          <h3>${judul}</h3>
          ${semua.map(o => `<div class="dt-bar${o.ini ? " dt-bar-ini" : ""}">
            <span class="dt-bar-nama">${esc(namaTampil(o.x))}</span><b>${angka(o.v)}</b>
            <span class="dt-bar-rel"><i style="width:${Math.max(4, Math.round(o.v / max * 100))}%"></i></span>
          </div>`).join("")}
        </div>`;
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
  const linkVideo = typeof ctx.videoLaptop === "function" ? ctx.videoLaptop(p) : null;
  const video = linkVideo
    ? `<a class="btn btn-video" href="${esc(linkVideo)}" target="_blank" rel="noopener" data-video data-nama="${esc(p.name)}" data-kategori="${esc(p.category)}" data-harga="${h}">${IKON_TIKTOK} Video</a>` : "";
  const LABEL = ["Prosesor", "GPU", "RAM", "Penyimpanan"];
  const grafik = grafikSkor(p, banding, "cpu1", "Skor single core") + grafikSkor(p, banding, "cpu", "Skor multi core") + grafikSkor(p, banding, "gpu", "Skor GPU");
  const fisik = kotakData(p), alasan = alasanTier(p);

  const isi = `
    <nav class="seo-crumb" aria-label="Lokasi halaman"><a href="/">Katalog</a><i>/</i>${r ? `<a href="/${r.slug}/">Laptop ${r.judul}</a><i>/</i>` : ""}<span>${esc(i.name)}</span></nav>
    <article class="dt${habis(p) ? " dt-habis" : ""}">
      <div class="dt-foto">
        <img src="${gambar(p)}" alt="${esc(i.name)} ${kond.toLowerCase()}" width="640" height="400">
        ${alasan ? `<a class="tier-badge ${TIER_CLS[p.tier] || ""}" href="#kenapa-tier" aria-label="Tier ${esc(p.tier)}, lihat alasannya">Tier ${esc(p.tier)}</a>` : badgeTier(p)}${badgeKondisi(p)}${badgePakai(i)}${habis(p) ? "" : tandaToko(p)}
      </div>
      <div class="dt-info">
        ${i.tags.length ? `<p class="card-highlight">${esc(i.tags.join(" / "))}</p>` : ""}
        <h1 class="dt-nama">${esc(i.name)} <span class="sr">${kond}</span></h1>
        <dl class="dt-spek">${p.specs.map((x, n) => `<div><dt>${LABEL[n] || ""}</dt><dd>${esc(n === 2 ? x.replace(/^RAM /, "") : x)}</dd></div>`).join("")}</dl>
        ${habis(p) ? `<p class="dt-stok-habis">Stok lagi habis di toko yang kami pantau</p>${video ? `<div class="dt-aksi card-actions">${video}</div>` : ""}` : `
        <p class="dt-harga"><small>Mulai</small>${rp(h)}</p>
        <div class="dt-aksi card-actions${video ? "" : " dt-aksi-satu"}">
            ${video}
            ${tombolShopee(p, "Beli di Shopee")}
        </div>
        <p class="stock-check dt-cek">${TGL_STOK ? `Stok terakhir dicek: ${esc(TGL_STOK)}` : ""}</p>`}
      </div>
    </article>
    ${alasan}
    ${alt ? `<section class="seo-blok">
      <h2 id="alternatif">Alternatif yang masih ada</h2>
      ${p.alternatif_alasan ? `<p class="seo-sub">${esc(p.alternatif_alasan)}</p>` : ""}
      <div class="products-grid">${kartu(alt)}</div>
    </section>` : ""}
    ${grafik ? `<section class="seo-blok">
      <h2>Performa</h2>
      <p class="seo-sub">Dibanding laptop ${kond.toLowerCase()} lain di harga mirip</p>
      <div class="dt-skor-grid">${grafik}</div>
      <p class="seo-kecil">Skor prosesor dari PassMark. Skor GPU rata-rata chip, performa asli tergantung watt dan RAM.</p>
    </section>` : ""}
    ${fisik ? `<section class="seo-blok">
      <h2>Bodi dan upgrade</h2>
      ${fisik}
    </section>` : ""}
    <section class="seo-blok">
      <h2>Ringkasan</h2>
      <div class="seo-teks">${ringkasan(p).map(k => `<p>${esc(k)}</p>`).join("")}</div>
    </section>
    ${banding.length ? `<section class="seo-blok">
      <h2>Harga mirip</h2>
      <div class="products-grid">${banding.map(x => kartu(x)).join("")}</div>
    </section>` : ""}
    <div class="seo-lanjut">
      ${r ? `<a class="btn btn-video" href="/${r.slug}/">Semua laptop ${an(r)}</a>` : ""}
      <a class="btn btn-shop" href="/">Buka katalog lengkap</a>
    </div>`;
  return halaman({ judul, deskripsi: desk, url: KEMBAR.has(p) ? urlLaptop(KEMBAR.get(p)) : url, gambarOg: gambar(p), schema, isi });
}

// ── Halaman per budget ──────────────────────────────────────
function halamanBudget(r, isiLaptop) {
  const url = `/${r.slug}/`;
  const urut = arr => arr.sort((a, b) => (TIER_URUT[a.tier] ?? 9) - (TIER_URUT[b.tier] ?? 9) || hargaKartu(a) - hargaKartu(b));
  const bekas = urut(isiLaptop.filter(p => !isBaru(p))), baru = urut(isiLaptop.filter(isBaru));
  const judul = `Rekomendasi Laptop ${r.judul} Terbaik ${BULAN_INI} | Pantau Tech`;
  const desk = `${isiLaptop.length} pilihan laptop ${an(r)} yang dinilai Pantau Tech, lengkap dengan tier, spek, dan link toko terpercaya. Update ${BULAN_INI}.`;
  const semua = urut([...isiLaptop]);
  // Yang habis di budget ini, selalu paling bawah kayak di katalog
  const kosong = urut(PRODUCTS.filter(p => habis(p) && hargaKartu(p) >= r.min && hargaKartu(p) <= r.max));
  const panah = `<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="13" height="13" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
  const huruf = x => x.label.replace("juta", "Juta");
  const schema = [{
    "@context": "https://schema.org", "@type": "ItemList", name: `Laptop ${r.judul} terbaik`,
    itemListElement: semua.map((p, k) => ({ "@type": "ListItem", position: k + 1, url: SITE + urlLaptop(p), name: info(p).name }))
  }];
  const jumlah = bekas.length && baru.length ? `${bekas.length} laptop bekas dan ${baru.length} laptop baru` : `${isiLaptop.length} laptop ${bekas.length ? "bekas" : "baru"}`;
  const hero = `    <section class="hero">
      <h1 class="hero-title">
        <span class="hero-line hero-line-top">Rekomendasi Laptop</span>
        <span class="hero-line hero-line-big">${r.judul}</span>
        <span class="hero-band"><span>Terbaik ${BULAN_INI}</span></span>
      </h1>
      <p class="hero-sub">${jumlah}, urut dari tier paling tinggi</p>
      ${TGL_STOK ? `<p class="stock-check">Stok terakhir dicek: ${esc(TGL_STOK)}</p>` : ""}
    </section>`;
  const isi = `
    <div class="filter-section" role="group" aria-label="Filter laptop">
      <div class="category-tabs">
        <button class="tab active" type="button" data-cat="semua">Semua</button>
        <button class="tab" type="button" data-cat="baru">Baru</button>
        <button class="tab" type="button" data-cat="bekas">Bekas</button>
        <button class="tab tab-habis" type="button" data-cat="habis">Habis</button>
      </div>
      <div class="search-wrap">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="17" height="17" aria-hidden="true"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"/></svg>
        <input type="search" id="cari" placeholder="Cari laptop, prosesor, gaming, workstation..." aria-label="Cari laptop" class="search-input" autocomplete="off">
      </div>
      <div class="control-row">
        <nav class="price-dropdown-wrap" aria-label="Pilih budget">
          <button class="price-btn is-set" type="button" data-menu aria-expanded="false"><span>${huruf(r)}</span>${panah}</button>
          <ul class="price-menu"><li><a class="price-option" href="/">Semua Harga</a></li>${RENTANG.filter(x => ADA.has(x)).map(x =>
            `<li><a class="price-option${x === r ? " active" : ""}" href="/${x.slug}/"${x === r ? ' aria-current="page"' : ""}>Rp ${huruf(x)}</a></li>`).join("")}</ul>
        </nav>
        <div class="price-dropdown-wrap">
          <button class="price-btn" type="button" data-menu aria-expanded="false"><span>Urutkan</span>${panah}</button>
          <ul class="price-menu"><li><button type="button" data-sort="" class="price-option active">Normal</button></li><li><button type="button" data-sort="asc" class="price-option">Termurah</button></li><li><button type="button" data-sort="desc" class="price-option">Termahal</button></li></ul>
        </div>
        <div class="price-dropdown-wrap">
          <button class="price-btn" type="button" data-menu aria-expanded="false"><span>Tier</span>${panah}</button>
          <ul class="price-menu"><li><button type="button" data-tier="" class="price-option active">Semua</button></li>${[["S", "s"], ["A+", "aplus"], ["A", "a"], ["B+", "bplus"], ["B", "b"], ["C", "c"]].map(([t, c]) =>
            `<li><button type="button" data-tier="${t}" class="price-option tier-opt tier-${c}">${t}</button></li>`).join("")}</ul>
        </div>
      </div>
    </div>
    <p class="result-count" id="jumlah" aria-live="polite"><strong>${semua.length}</strong> tersedia${kosong.length ? `<span class="count-muted">, ${kosong.length} habis</span>` : ""}</p>
    <div class="products-grid" id="daftar">${[...semua, ...kosong].map(p => kartu(p, "h2", true)).join("")}</div>
    <div class="empty-state" id="kosong" data-budget="${esc(an(r))}" hidden>
      <p class="empty-title">Laptopnya gak ada</p>
      <p class="empty-text"></p>
      <button class="btn-reset" type="button">Tampilkan semua laptop</button>
    </div>
    <section class="seo-blok">
      <h2>Cara mimin nilai tier</h2>
      <div class="seo-teks"><p>Tier dinilai dibanding laptop lain di harga mirip, bukan cuma dari kencangnya prosesor. Yang dilihat: performa per rupiah, RAM dan SSD, layar, bodi, dan bisa diupgrade atau enggak.</p></div>
    </section>
    <div class="seo-lanjut"><a class="btn btn-shop" href="/">Buka katalog lengkap</a></div>`;
  return halaman({ judul, deskripsi: desk, url, gambarOg: semua[0] ? gambar(semua[0]) : "", schema, isi, hero });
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

// Rentang harga bisa gabung atau hilang kalau stoknya berubah, padahal Google masih nyimpen
// alamat lamanya. Semua alamat rentang yang lagi gak ada diarahin ke rentang terdekat.
const TANDA = "# Dibuat otomatis oleh seo/build.js, jangan diedit";
const adaSlug = new Set(RENTANG.map(r => r.slug));
const terdekat = juta => RENTANG.find(r => juta * JT <= r.max) || RENTANG[RENTANG.length - 1];
const titik = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 30, 50, 100], alih = [];
const alihkan = (slug, juta) => {
  if (adaSlug.has(slug)) return;
  const ke = `/${terdekat(juta).slug}/`;
  alih.push(`/${slug} ${ke} 301`, `/${slug}/ ${ke} 301`);
};
for (const a of titik) {
  if (a < 10) alihkan(`laptop-${a}-jutaan`, a);
  for (const b of titik) if (b > a) alihkan(`laptop-${a}-${b}-juta`, a);
}
const fileAlih = path.join(ROOT, "_redirects");
const alihAsli = fs.existsSync(fileAlih) ? fs.readFileSync(fileAlih, "utf8").split(TANDA)[0].trimEnd() : "";
fs.writeFileSync(fileAlih, `${alihAsli}\n\n${TANDA}\n${alih.join("\n")}\n`);

console.log(`SEO: ${PRODUCTS.length} halaman laptop, ${ADA.size} halaman budget, ${urls.length} URL di sitemap.`);