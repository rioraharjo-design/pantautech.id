// ============================================================
// kembali.js – tombol kembali di HP nutup jendela dulu, bukan keluar dari web
// Berlaku otomatis buat SEMUA jendela: .cmp-overlay (bandingin, info toko,
// pilih varian, detail, alternatif), .modal-overlay (catatan toko), dan
// "Mau lihat yang mana?" di katalog. Jendela baru gak perlu kode tambahan
// asal pakai class itu, dibuka dengan class "open", dan ketutup kalau
// area gelap di belakangnya diklik.
// ============================================================
(function () {
  if (!window.MutationObserver || !history.pushState) return;
  var urutan = [];   // jendela yang lagi kebuka, yang terakhir paling atas
  var dalam = (history.state && history.state.jendela) || 0;   // jumlah langkah yang ditambah ke riwayat
  var nunggu = false;

  function terbuka() {
    var ada = Array.prototype.slice.call(document.querySelectorAll(".cmp-overlay.open, .modal-overlay.open"));
    if (document.body.classList.contains("guide-open") && document.getElementById("guide")) ada.unshift(document.body);
    urutan = urutan.filter(function (x) { return ada.indexOf(x) > -1; });
    ada.forEach(function (x) { if (urutan.indexOf(x) < 0) urutan.push(x); });
    return urutan.length;
  }

  // Samain jumlah langkah di riwayat dengan jumlah jendela yang kebuka
  function samain() {
    if (nunggu) return;
    var n = terbuka();
    if (n > dalam) {
      while (dalam < n) { dalam++; history.pushState({ jendela: dalam }, ""); }
    } else if (n < dalam) {
      nunggu = true;
      history.go(n - dalam);
    }
  }

  function tutupTeratas() {
    var x = urutan[urutan.length - 1];
    if (!x) return;
    if (x === document.body) { if (typeof closeGuide === "function") closeGuide(false); }
    else x.click();
  }

  window.addEventListener("popstate", function (e) {
    var baru = (e.state && e.state.jendela) || 0;
    var mundur = baru < dalam;
    dalam = baru;
    if (nunggu) { nunggu = false; samain(); return; }
    terbuka();
    if (mundur) while (urutan.length > dalam) {
      var sebelum = urutan.length;
      tutupTeratas();
      if (terbuka() === sebelum) break;
    }
    samain();
  });

  new MutationObserver(samain).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
  samain();
})();
