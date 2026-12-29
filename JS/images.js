// Tampilkan gambar unggahan admin, dan aktifkan mode edit untuk admin
import { app, db, fs, keyOf, loadImages } from './firebase-images.js';

let images = new Map();
function apply() {
  document.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (!src.startsWith('data:')) img.dataset.orig = src;
    if (!img.dataset.orig) return;
    const want = images.get(keyOf(img.dataset.orig)) || img.dataset.orig;
    if (src !== want) img.setAttribute('src', want);
  });
}
new MutationObserver(apply).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
loadImages().then((m) => { images = m; apply(); }).catch((err) => console.error('Images:', err));

if (sessionStorage.getItem('psychora_admin') === 'true') startAdmin();

async function startAdmin() {
  const fa = await import('https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js');
  const auth = fa.getAuth(app);
  await auth.authStateReady();
  if (!auth.currentUser) { sessionStorage.removeItem('psychora_admin'); return; }

  const style = document.createElement('style');
  style.textContent = `img{pointer-events:auto!important;cursor:pointer!important}img:hover{outline:3px dashed #00d9ff}
  .adm{position:fixed;z-index:2147483647;display:flex;gap:8px;align-items:center;padding:10px 14px;background:#110e1c;border:1px solid #6d28d9;border-radius:14px;color:#fff;font:14px system-ui}
  .adm button,.adm a{font:inherit;color:#fff;background:#6d28d9;border:0;border-radius:8px;padding:6px 10px;cursor:pointer;text-decoration:none}`;
  document.head.append(style);

  const bar = document.createElement('div');
  bar.className = 'adm';
  bar.style.cssText = 'left:50%;bottom:16px;transform:translateX(-50%);white-space:nowrap';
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
  window.addEventListener('click', (e) => {
    if (e.target.closest('.adm')) return;
    menu?.remove();
    const img = document.elementsFromPoint(e.clientX, e.clientY)
      .find((el) => el.tagName === 'IMG' && el.dataset.orig && el.checkVisibility({ opacityProperty: true }));
    if (!img) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openMenu(img.dataset.orig, e.clientX, e.clientY);
  }, true);

  function openMenu(orig, x, y) {
    const ref = fs.doc(db, 'images', keyOf(orig));
    menu = document.createElement('div');
    menu.className = 'adm';
    menu.style.left = Math.min(x, innerWidth - 270) + 'px';
    menu.style.top = Math.min(y, innerHeight - 70) + 'px';
    menu.innerHTML = '<button>Ganti gambar</button><button>Reset</button><button>Batal</button><input type="file" accept="image/*" hidden>';
    const [change, reset, cancel] = menu.querySelectorAll('button');
    const input = menu.querySelector('input');
    input.onclick = (e) => e.stopPropagation();
    change.onclick = () => input.click();
    cancel.onclick = () => menu.remove();
    reset.onclick = () => save(() => fs.deleteDoc(ref), () => images.delete(keyOf(orig)));
    input.onchange = async () => {
      if (!input.files[0]) return;
      const data = await shrink(input.files[0]).catch(() => null);
      if (!data) { status.textContent = 'Gambar tidak bisa diproses.'; return; }
      save(() => fs.setDoc(ref, { data }), () => images.set(keyOf(orig), data));
    };
    document.body.append(menu);
  }

  async function save(write, done) {
    menu.remove();
    status.textContent = 'Menyimpan...';
    const slow = setTimeout(() => { status.textContent = 'Belum tersambung. Cek Firestore Database sudah dibuat.'; }, 8000);
    try {
      await write();
      done();
      apply();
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