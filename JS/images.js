// Tampilkan gambar unggahan admin, dan aktifkan mode edit untuk admin
import { app, db, fs, keyOf, loadImages } from './firebase-images.js';

let images = new Map();
function apply() {
  document.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (!src.startsWith('data:')) img.dataset.orig = src;
    if (!img.dataset.orig) return;
    const item = images.get(keyOf(img.dataset.orig));
    const want = item?.data || img.dataset.orig;
    if (src !== want) img.setAttribute('src', want);
    if (item?.zoom) {
      const pos = `${item.x}% ${item.y}%`;
      img.dataset.pos ??= img.style.objectPosition; // simpan posisi bawaan
      Object.assign(img.style, { objectPosition: pos, transformOrigin: pos, scale: item.zoom });
      img.dataset.adjusted = '1';
    } else if (img.dataset.adjusted) {
      Object.assign(img.style, { objectPosition: img.dataset.pos, transformOrigin: '', scale: '' });
      delete img.dataset.adjusted;
    }
  });
}
new MutationObserver(apply).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
loadImages().then((m) => { images = m; apply(); }).catch((err) => console.error('Images:', err));

if (sessionStorage.getItem('psychora_admin') === 'true') startAdmin();

async function startAdmin() {
  const fa = await import('https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js');
  const auth = fa.getAuth(app);
  await auth.authStateReady();
  if (auth.currentUser?.email !== 'geraldrexcia7@gmail.com') { sessionStorage.removeItem('psychora_admin'); return; }

  const style = document.createElement('style');
  style.textContent = `.char-card:hover,.gallery-item:hover,.poll-card:hover,img:hover{cursor:pointer!important;outline:2px dashed #00d9ff;outline-offset:-2px}
  .adm{position:fixed;z-index:2147483647;display:flex;gap:8px;align-items:center;padding:10px 14px;background:#110e1c;border:1px solid #6d28d9;border-radius:14px;color:#fff;font:14px system-ui}
  .adm-bar{box-sizing:border-box;left:8px;right:8px;bottom:calc(12px + env(safe-area-inset-bottom,0px));width:fit-content;max-width:calc(100% - 16px);margin:0 auto;flex-wrap:wrap;justify-content:center}
  @media(max-width:600px){.adm-bar{width:auto;gap:6px;padding:8px 10px}.adm-bar span{flex:0 0 100%;text-align:center;font-size:13px}.adm-bar a,.adm-bar button{flex:1;text-align:center}.bgm-toggle-wrap{bottom:120px!important}}
  .adm button,.adm a{font:inherit;color:#fff;background:#6d28d9;border:0;border-radius:8px;padding:6px 10px;cursor:pointer;text-decoration:none}`;
  document.head.append(style);

  const bar = document.createElement('div');
  bar.className = 'adm adm-bar';
  bar.innerHTML = '<span>Mode admin: klik gambar</span><a href="/index.html">Dashboard</a><a href="/portofolio.html">Portfolio</a><button>Keluar</button>';
  const status = bar.querySelector('span');
  bar.querySelector('button').onclick = async () => {
    await fa.signOut(auth);
    sessionStorage.clear();
    location.assign('/LoginPAGE/HTML/mainlogin.html');
  };
  document.body.append(bar);

  // Kartu vote yang terkunci tetap harus bisa diklik admin
  const unlock = () => document.querySelectorAll('.poll-card:disabled').forEach((c) => { c.disabled = false; });
  unlock();
  setInterval(unlock, 500);

  let menu;
  let undo; // membatalkan pratinjau yang belum disimpan
  const close = () => { undo?.(); undo = null; menu?.remove(); };

  window.addEventListener('click', (e) => {
    if (e.target.closest('.adm')) return;
    // Navbar, menu, dan tombol kontrol bekerja biasa, walaupun ada gambar di belakangnya
    if (e.target.closest('.nav-bar, .mobile-menu, .bgm-toggle-wrap, .modal-close, .modal-video-btn, .voice-play-btn, .scene-audio-volume, .pf-lightbox-close')) {
      if (e.target.closest('.mobile-menu-btn')) close();
      return;
    }
    // Gambar pointer-events:none hanya dibuka sesaat untuk mencari target klik,
    // supaya hover dan animasi halaman sama persis dengan tampilan biasa
    const probe = document.createElement('style');
    probe.textContent = 'img{pointer-events:auto!important}';
    document.head.append(probe);
    const img = document.elementsFromPoint(e.clientX, e.clientY)
      .find((el) => el.tagName === 'IMG' && el.dataset.orig && el.checkVisibility({ opacityProperty: true }));
    probe.remove();
    if (!img) return;
    // Saat popup terbuka, gambar halaman di belakangnya tidak ikut terpilih
    const layer = e.target.closest('.modal-overlay, .pf-lightbox');
    if (layer && !layer.contains(img)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openEditor(img.dataset.orig);
  }, true);

  function openEditor(orig) {
    close();
    const key = keyOf(orig);
    const ref = fs.doc(db, 'images', key);
    const before = images.get(key);
    const draft = { x: 50, y: 50, zoom: 1, ...before };
    const preview = () => { images.set(key, { ...draft }); apply(); };
    undo = () => { if (before) images.set(key, before); else images.delete(key); apply(); };

    menu = document.createElement('div');
    menu.className = 'adm';
    menu.style.cssText = 'right:16px;top:90px;flex-direction:column;align-items:stretch;width:240px';
    menu.innerHTML = '<button data-a="change">Ganti gambar</button>'
      + '<label>Geser kiri / kanan<input name="x" type="range" min="0" max="100"></label>'
      + '<label>Geser atas / bawah<input name="y" type="range" min="0" max="100"></label>'
      + '<label>Zoom<input name="zoom" type="range" min="1" max="3" step="0.05"></label>'
      + '<button data-a="save">Simpan</button><button data-a="reset">Reset ke awal</button><button data-a="cancel">Batal</button>'
      + '<input type="file" accept="image/*" hidden>';
    menu.querySelectorAll('input[type=range]').forEach((slider) => {
      slider.style.width = '100%';
      slider.value = draft[slider.name];
      slider.oninput = () => { draft[slider.name] = Number(slider.value); preview(); };
    });
    const file = menu.querySelector('input[type=file]');
    const on = (action, fn) => { menu.querySelector(`[data-a=${action}]`).onclick = fn; };
    on('change', () => file.click());
    on('cancel', close);
    on('save', () => save(() => fs.setDoc(ref, draft), () => images.set(key, draft)));
    on('reset', () => save(() => fs.deleteDoc(ref), () => images.delete(key)));
    file.onchange = async () => {
      if (!file.files[0]) return;
      const data = await shrink(file.files[0]).catch(() => null);
      if (!data) { status.textContent = 'Gambar tidak bisa diproses.'; return; }
      draft.data = data;
      preview();
      status.textContent = 'Atur posisi, lalu Simpan.';
    };
    document.body.append(menu);
  }

  async function save(write, done) {
    status.textContent = 'Menyimpan...';
    const slow = setTimeout(() => { status.textContent = 'Belum tersambung. Cek koneksi dan Firestore.'; }, 8000);
    try {
      await write();
      done();
      apply();
      undo = null;
      menu.remove();
      status.textContent = 'Tersimpan.';
    } catch (err) { status.textContent = 'Gagal: ' + err.code; }
    clearTimeout(slow);
  }
}

// Perkecil gambar agar muat di satu dokumen Firestore (batas 1 MB)
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  for (let max = 1200; max >= 300; max -= 150) {
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/webp', 0.85);
    if (url.length < 700000) return url;
  }
  return null;
}