// Tampilkan gambar unggahan admin, dan aktifkan mode edit untuk admin
import { app, db, fs, keyOf } from './firebase-images.js';

let images = new Map();
const texts = new Map(); // posisi teks -> teks baru
const nodes = new WeakMap(); // text node -> { orig, shown }

// Alamat unik satu teks: halaman + karakter popup + posisi elemen + isi asli
function placeOf(node, orig) {
  const parts = [];
  let el = node.parentElement;
  while (el && el !== document.body) {
    if (el.id) { parts.unshift('#' + el.id); break; }
    const same = [...el.parentElement.children].filter((c) => c.tagName === el.tagName);
    parts.unshift(el.tagName + same.indexOf(el));
    el = el.parentElement;
  }
  const index = [...node.parentElement.childNodes].filter((n) => n.nodeType === 3).indexOf(node);
  const modal = node.parentElement.closest('#modal');
  const label = modal && document.getElementById('modalLabel')?.firstChild;
  const context = modal?.dataset.entry || (label ? (nodes.get(label)?.orig ?? label.nodeValue).trim() : '');
  const page = location.pathname === '/' ? '/index.html' : location.pathname;
  return JSON.stringify([page, context, parts.join('>'), index, orig]);
}

function applyText() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest('script,style,textarea,.adm')) continue;
    let info = nodes.get(node);
    if (!info || node.nodeValue !== info.shown) info = { orig: node.nodeValue, shown: node.nodeValue };
    const core = info.orig.trim();
    if (!core) continue;
    // Isi popup berganti per karakter, jadi alamatnya selalu dihitung ulang
    if (!info.at || node.parentElement.closest('#modal')) info.at = placeOf(node, core);
    info.shown = texts.has(info.at) ? info.orig.replace(core, () => texts.get(info.at)) : info.orig;
    nodes.set(node, info);
    if (node.nodeValue !== info.shown) node.nodeValue = info.shown;
  }
}

// Gambar arsip punya kunci sendiri, terpisah dari gambar character file
function keyFor(img) {
  const entry = img.closest('[data-entry]')?.dataset.entry;
  return keyOf(entry ? `/${entry}/${img.dataset.orig}` : img.dataset.orig);
}

function apply() {
  applyText();
  document.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (!src.startsWith('data:')) img.dataset.orig = src;
    if (!img.dataset.orig) return;
    const key = keyFor(img);
    if (img.dataset.key !== key) { // popup berpindah gambar: buang pengaturan lama
      if (img.dataset.adjusted) Object.assign(img.style, { transformOrigin: '', scale: '' });
      delete img.dataset.adjusted;
      delete img.dataset.pos;
      img.dataset.key = key;
    }
    const item = images.get(key);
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
new MutationObserver(apply).observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['src'] });
// Real-time: setiap perubahan admin langsung tampil di semua pengunjung
fs.onSnapshot(fs.collection(db, 'images'), (snap) => {
  images = new Map(snap.docs.map((d) => [d.id, d.data()]));
  texts.clear();
  images.forEach((v) => { if (v.at) texts.set(v.at, v.text); });
  apply();
}, (err) => console.error('Images:', err));

if (sessionStorage.getItem('psychora_admin') === 'true') startAdmin();

async function startAdmin() {
  const fa = await import('https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js');
  const auth = fa.getAuth(app);
  await auth.authStateReady();
  if (auth.currentUser?.email !== 'geraldrexcia7@gmail.com') { sessionStorage.removeItem('psychora_admin'); return; }

  const style = document.createElement('style');
  style.textContent = `body.adm-edit img{pointer-events:auto!important}body.adm-edit img:hover,body.adm-edit .gallery-item:hover{outline:2px dashed #00d9ff;outline-offset:-2px}
  body.adm-edit *:not(.adm *){cursor:crosshair!important}
  .adm textarea{font:inherit;width:100%;box-sizing:border-box;min-height:120px;border-radius:8px;padding:8px;background:#fff!important;color:#000!important;-webkit-text-fill-color:#000!important;caret-color:#000;text-transform:none;letter-spacing:normal}
  div.adm{box-sizing:border-box}
  .adm{position:fixed;z-index:2147483647;display:flex;gap:8px;align-items:center;padding:10px 14px;background:#110e1c;border:1px solid #6d28d9;border-radius:14px;color:#fff;font:14px system-ui}
  .adm button,.adm a{font:inherit;color:#fff;background:#6d28d9;border:0;border-radius:8px;padding:6px 10px;cursor:pointer;text-decoration:none}`;
  document.head.append(style);

  const bar = document.createElement('div');
  bar.className = 'adm';
  bar.style.cssText = 'left:50%;bottom:16px;transform:translateX(-50%);white-space:nowrap';
  bar.innerHTML = '<span>Mode Lihat</span><button data-mode>Mode Edit</button><a href="/index.html">Dashboard</a><a href="/portofolio.html">Portfolio</a><button>Keluar</button>';
  const status = bar.querySelector('span');
  bar.querySelector('button:not([data-mode])').onclick = async () => {
    await fa.signOut(auth);
    sessionStorage.clear();
    location.assign('/LoginPAGE/HTML/mainlogin.html');
  };
  document.body.append(bar);

  const toggle = bar.querySelector('[data-mode]');
  const setMode = (on) => {
    document.body.classList.toggle('adm-edit', on);
    sessionStorage.setItem('psychora_edit', on);
    status.textContent = on ? 'Mode Edit: klik teks / gambar' : 'Mode Lihat';
    toggle.textContent = on ? 'Mode Lihat' : 'Mode Edit';
  };
  toggle.onclick = () => { close(); setMode(!document.body.classList.contains('adm-edit')); };

  // Kartu vote yang terkunci tetap harus bisa diklik admin
  const unlock = () => document.querySelectorAll('.poll-card:disabled').forEach((c) => { c.disabled = false; });
  unlock();
  setInterval(unlock, 500);

  let menu;
  setTimeout(() => setMode(sessionStorage.getItem('psychora_edit') === 'true'));
  let undo; // membatalkan pratinjau yang belum disimpan
  const close = () => { undo?.(); undo = null; menu?.remove(); };

  window.addEventListener('click', (e) => {
    if (e.target.closest('.adm') || !document.body.classList.contains('adm-edit')) return;
    const hit = textAt(e.clientX, e.clientY);
    if (hit) {
      e.preventDefault();
      e.stopImmediatePropagation();
      openTextEditor(hit);
      return;
    }
    const img = document.elementsFromPoint(e.clientX, e.clientY)
      .find((el) => el.tagName === 'IMG' && el.dataset.orig && el.checkVisibility({ opacityProperty: true }));
    if (!img) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openEditor(img.dataset.key);
  }, true);

  // Cari teks tepat di bawah kursor (tombol 1 karakter seperti X tetap berfungsi)
  function textAt(x, y) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (!el.checkVisibility({ opacityProperty: true })) continue;
      for (const node of el.childNodes) {
        const info = nodes.get(node);
        if (!info || info.orig.trim().length < 2) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        if ([...range.getClientRects()].some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)) return info;
      }
      if (el.tagName === 'IMG') return null;
    }
    return null;
  }

  function openTextEditor(info) {
    close();
    const orig = info.orig.trim();
    const at = info.at;
    menu = document.createElement('div');
    menu.className = 'adm';
    menu.style.cssText = 'right:16px;top:90px;flex-direction:column;align-items:stretch;width:300px';
    menu.innerHTML = '<textarea></textarea><button data-a="save">Simpan</button><button data-a="reset">Reset ke awal</button><button data-a="cancel">Batal</button>';
    const area = menu.querySelector('textarea');
    area.value = texts.get(at) ?? orig;
    const ref = async () => {
      const hash = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(at));
      return fs.doc(db, 'images', 't_' + [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join(''));
    };
    menu.querySelector('[data-a=cancel]').onclick = close;
    menu.querySelector('[data-a=save]').onclick = () => {
      const text = area.value.trim();
      if (!text) { status.textContent = 'Teks tidak boleh kosong.'; return; }
      save(async () => fs.setDoc(await ref(), { at, orig, text }), () => texts.set(at, text));
    };
    menu.querySelector('[data-a=reset]').onclick = () => save(async () => fs.deleteDoc(await ref()), () => texts.delete(at));
    document.body.append(menu);
    area.focus();
  }

  function openEditor(key) {
    close();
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