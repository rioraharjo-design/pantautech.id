// ============================================================
// seo.js – tombol di halaman per laptop dan per budget
// Dropdown Shopee, jendela "Pilih varian ini di Shopee", dan GA4.
// Tampilannya dari style.css, datanya dari atribut data-* (seo/build.js).
// ============================================================
(function () {
  function kirim(nama, isi) { if (typeof gtag === "function") gtag("event", nama, isi); }
  function data(a, tombol) {
    var d = { nama_laptop: a.dataset.nama, kategori: a.dataset.kategori, harga: Number(a.dataset.harga), halaman: "seo" };
    if (tombol) d.tombol = tombol;
    if (a.dataset.toko) d.nama_toko = a.dataset.toko;
    return d;
  }

  function tutupMenu(kecuali) {
    document.querySelectorAll(".shop-menu.open, .price-menu.open").forEach(function (m) {
      if (m === kecuali) return;
      m.classList.remove("open");
      m.previousElementSibling.classList.remove("open");
      m.previousElementSibling.setAttribute("aria-expanded", "false");
    });
  }

  var jendela, fokusLama;
  function buat(tag, cls, teks) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (teks) el.textContent = teks;
    return el;
  }
  function tutupVarian() {
    if (!jendela || !jendela.classList.contains("open")) return;
    jendela.classList.remove("open");
    jendela.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (fokusLama) fokusLama.focus({ preventScroll: true });
  }
  function bukaVarian(a, pilih) {
    if (!jendela) {
      document.body.insertAdjacentHTML("beforeend",
        '<div class="cmp-overlay pv-overlay" aria-hidden="true"><div class="cmp-box pv-box" role="dialog" aria-modal="true" aria-labelledby="varianTitle">' +
        '<div class="cmp-head"><h2 class="cmp-title" id="varianTitle">Pilih varian ini di Shopee</h2>' +
        '<button class="cmp-close" type="button" aria-label="Tutup"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" width="18" height="18" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg></button></div>' +
        '<div class="cmp-body"></div></div></div>');
      jendela = document.body.lastElementChild;
      jendela.addEventListener("click", function (e) {
        if (e.target === jendela || e.target.closest(".cmp-close")) tutupVarian();
      });
    }
    var isi = jendela.querySelector(".cmp-body");
    isi.textContent = "";
    if (a.dataset.toko) {
      var toko = buat("div", "pv-toko");
      if (a.dataset.logo) { var img = buat("img"); img.src = a.dataset.logo; img.alt = ""; toko.appendChild(img); }
      toko.appendChild(document.createTextNode(a.dataset.toko));
      isi.appendChild(toko);
    }
    pilih.forEach(function (x) {
      var baris = buat("div", "pv-baris");
      baris.appendChild(buat("div", "pv-judul", x[0]));
      baris.appendChild(buat("span", "pv-chip", x[1]));
      isi.appendChild(baris);
    });
    var lanjut = buat("a", "btn btn-shop pv-lanjut", "Lanjut ke Shopee");
    lanjut.href = a.href; lanjut.target = "_blank"; lanjut.rel = "noopener sponsored";
    lanjut.addEventListener("click", function () {
      kirim("klik_produk", data(a, "shopee"));
      setTimeout(tutupVarian, 300);
    });
    isi.appendChild(lanjut);
    fokusLama = document.activeElement;
    tutupMenu();
    jendela.classList.add("open");
    jendela.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lanjut.focus({ preventScroll: true });
    kirim("buka_varian", data(a));
  }

  document.addEventListener("click", function (e) {
    var tombol = e.target.closest("[data-menu]");
    if (tombol) {
      var menu = tombol.nextElementSibling, buka = !menu.classList.contains("open");
      tutupMenu();
      menu.classList.toggle("open", buka);
      tombol.classList.toggle("open", buka);
      tombol.setAttribute("aria-expanded", String(buka));
      return;
    }
    var a = e.target.closest("[data-shopee]");
    if (a) {
      if (a.dataset.pilih) { e.preventDefault(); bukaVarian(a, JSON.parse(a.dataset.pilih)); }
      else kirim("klik_produk", data(a, "shopee"));
      return;
    }
    var v = e.target.closest("[data-video]");
    if (v) kirim("klik_produk", data(v, "video"));
    if (!e.target.closest(".shop-menu, .price-menu")) tutupMenu();
  });
  // ── Filter di halaman budget: cara kerjanya sama kayak katalog ──
  var daftar = document.getElementById("daftar");
  if (daftar) {
    var kartu = Array.prototype.slice.call(daftar.children);
    var cari = document.getElementById("cari"), jumlah = document.getElementById("jumlah"), kosong = document.getElementById("kosong");
    var F = { cat: "semua", tier: "", sort: "" };
    var saring = function () {
      var q = cari.value.toLowerCase().trim(), ada = 0, habis = 0;
      kartu.slice().sort(function (a, b) {
        var h = a.dataset.habis - b.dataset.habis;
        if (h) return h;
        if (F.sort) return (F.sort === "asc" ? 1 : -1) * (a.dataset.harga - b.dataset.harga);
        return kartu.indexOf(a) - kartu.indexOf(b);
      }).forEach(function (k) {
        var d = k.dataset, h = d.habis === "1";
        var cocok = (F.cat === "semua" || (F.cat === "habis" ? h : d.jenis === F.cat)) &&
          (!F.tier || d.tier === F.tier) && (!q || d.cari.indexOf(q) > -1);
        k.hidden = !cocok;
        if (cocok) { if (h) habis++; else ada++; }
        daftar.appendChild(k);
      });
      jumlah.innerHTML = !ada && !habis ? "" : F.cat === "habis" ? "<strong>" + habis + "</strong> habis"
        : "<strong>" + ada + "</strong> tersedia" + (habis ? '<span class="count-muted">, ' + habis + " habis</span>" : "");
      kosong.hidden = ada + habis > 0;
      var jenis = F.cat === "semua" ? "laptop" : F.cat === "habis" ? "laptop habis" : "laptop " + F.cat;
      kosong.querySelector(".empty-text").textContent = q || F.tier
        ? "Belum ada " + jenis + " yang cocok di budget " + kosong.dataset.budget + "."
        : F.cat === "habis" ? "Semua laptop di budget " + kosong.dataset.budget + " masih ada stoknya."
        : "Belum ada " + jenis + " di budget " + kosong.dataset.budget + ". Coba pilih harga lain.";
    };
    var pilihTab = function (c) {
      F.cat = c;
      document.querySelectorAll(".category-tabs .tab").forEach(function (t) { t.classList.toggle("active", t.dataset.cat === c); });
    };
    var pilihMenu = function (opsi) {
      var bungkus = opsi.closest(".price-dropdown-wrap"), btn = bungkus.querySelector(".price-btn"), jenis = "tier" in opsi.dataset ? "tier" : "sort";
      F[jenis] = opsi.dataset[jenis];
      bungkus.querySelectorAll(".price-option").forEach(function (o) { o.classList.toggle("active", o === opsi); });
      btn.firstElementChild.textContent = jenis === "tier" ? (F.tier ? "Tier " + F.tier : "Tier") : (F.sort ? opsi.textContent : "Urutkan");
      btn.classList.toggle("is-set", !!F[jenis]);
    };
    document.querySelector(".category-tabs").addEventListener("click", function (e) {
      var t = e.target.closest(".tab");
      if (t) { pilihTab(t.dataset.cat); saring(); }
    });
    document.querySelector(".control-row").addEventListener("click", function (e) {
      var o = e.target.closest("button.price-option");
      if (o) { pilihMenu(o); tutupMenu(); saring(); }
    });
    cari.addEventListener("input", saring);
    kosong.querySelector(".btn-reset").addEventListener("click", function () {
      pilihTab("semua"); cari.value = "";
      pilihMenu(document.querySelector('[data-sort=""]')); pilihMenu(document.querySelector('button[data-tier=""]'));
      saring();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { tutupVarian(); tutupMenu(); }
  });
})();
