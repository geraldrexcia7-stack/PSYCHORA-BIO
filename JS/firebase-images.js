// Koneksi Firebase untuk gambar (dipakai halaman publik dan admin)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import * as fs from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';

export const app = initializeApp({
  apiKey: 'AIzaSyDVDDGsV1Pve93_g3ikqGB2u_2hBEH_7_A',
  authDomain: 'psychora-bio.firebaseapp.com',
  projectId: 'psychora-bio',
  appId: '1:1066566826982:web:d1d4a55a9971f17776b427'
}, 'images');
export const db = fs.getFirestore(app);
export { fs };

export const keyOf = (src) => encodeURIComponent(new URL(src, location.origin + '/').pathname);

export async function loadImages() {
  const snap = await fs.getDocs(fs.collection(db, 'images'));
  return new Map(snap.docs.map((d) => [d.id, d.data().data]));
}