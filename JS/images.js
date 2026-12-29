// Ganti gambar bawaan dengan gambar yang diunggah admin
import { loadImages, keyOf } from './firebase-images.js';

loadImages().then((images) => {
  if (!images.size) return;
  const apply = () => document.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (src.startsWith('data:')) return;
    const data = images.get(keyOf(src));
    if (data) img.src = data;
  });
  apply();
  // Gambar yang dibuat belakangan (gallery, modal)
  new MutationObserver(apply).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
}).catch((err) => console.error('Images:', err));