const images = {
  sarako: 'assetbio/Sarako-Cell_Sword.png',
  shiro: 'assetbio/Shiro-Baddie.png'
};

const characterData = {
  sarako: {
    num: 'CHAR.001 // VIOLET/PURPLE',
    label: 'CHAR.001 // CHARACTER FILE',
    name: 'SARAKO KYOGA',
    nameJp: 'サラコ・キョウガ',
    alias: 'The Violet AbyssBlade',
    image: images.sarako,
    imageClass: '',
    pos: 'center top',
    quote: '"You will not hear me arrive. You will only see me leave."',
    bio: 'Last heir of the Violet Court, Sarako walks the line between memory and vengeance. Trained in the silent arts since childhood, she speaks rarely and strikes without hesitation. Her blade carries the weight of a fallen kingdom — and the promise of a debt yet unpaid.',
    personality: 'Composed · Observant · Quietly Merciless',
    weapon: 'Hush — A spirit-bound katana that absorbs sound around it, leaving only silence in its wake.',
    color: 'Neon Violet',
    colorHex: '#b026ff'
  },
  shiro: {
    num: 'CHAR.002 // CYAN-WHITE',
    label: 'CHAR.002 // CHARACTER FILE',
    name: 'SHIRO MIAZAKI',
    nameJp: '宮崎 シロ',
    alias: 'The Ice Fang Wolf',
    image: images.shiro,
    imageClass: 'cyan',
    pos: 'center top',
    quote: '"Smile first. They never expect the second move."',
    bio: 'Born in the neon underbelly of Psychora, Shiro dances between chaos and precision. A street-fighter turned elite, she hides a tactical mind beneath a playful exterior. Every laugh is a calculation. Every glance, a threat assessment dressed as charm.',
    personality: 'Playful · Sharp · Dangerously Unpredictable',
    weapon: 'Chain Lightning — An electric whip-blade pulsing with storm energy, linked to her neural signature.',
    color: 'Electric Cyan/White',
    colorHex: '#00d9ff'
  },
  kara: {
    num: 'CHAR.003 // EMERALD/GREEN',
    label: 'CHAR.003 // CHARACTER FILE',
    name: 'KARA SEIRO',
    nameJp: '',
    alias: 'The Emerald Mirage',
    image: 'assetbio/Char-Kara-ShortMovie.jpg',
    imageClass: 'emerald',
    voice: 'assetbio/Audio/Kara_tease2.MP3',
    decoWhite: true,
    pos: 'center top',
    quote: '"I already know how this ends. I just like watching you get there."',
    bio: 'A witch of the Mystiara realm, Kara Seiro carries herself with quiet confidence and an almost effortless sense of elegance. Cloaked in emerald, she rarely needs to raise her voice—or even her hand—to make her presence known. Kara prefers observation over confrontation, allowing others to reveal their intentions while she patiently waits for the right moment to act. Beneath her calm demeanor lies a sharp and calculating mind, capable of turning even the smallest detail into an advantage. Her true strength is not found in overwhelming force, but in restraint, precision, and the ability to remain composed when everything around her begins to unravel.',
    personality: 'Placeholder — e.g. Calm · Watchful · Quietly Mischievous',
    weapon: 'Verdantia — Kara\'s signature emerald staff, channeling Mystiara\'s quiet power with precision and restraint.',
    color: 'Emerald Green',
    colorHex: '#00e6a8'
  },
  zairas: {
    num: 'CHAR.004 // YELLOW PSYCHORA',
    label: 'CHAR.004 // CHARACTER FILE',
    name: 'ZAIRAS TAMARO',
    nameJp: '',
    alias: "Zairas's Rose",
    image: 'assetbio/Zai_scene.png',
    imageClass: 'gold',
    pos: 'center top',
    quote: '"A single rose can say what words never could."',
    bio: 'Zairas/Zai-chan offers a rose with a calm smile, turning an ordinary gesture into a scene of quiet charm. Beneath his warm golden presence is someone who understands that gentleness can be deliberate, powerful, and impossible to forget.',
    personality: 'Radiant · Gentle · Quietly Enigmatic',
    weapon: 'Solaric Duskbreaker — A disarming presence that authorizes flames into more influence.',
    color: 'Golden Yellow',
    colorHex: '#ffd447'
  }
};

function handleImgError(img) {
  if (img.id === 'modalImage' && !img.src) return;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.classList.add('img-broken');
}

document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => handleImgError(img));
});

document.addEventListener('play', (event) => {
  const activeAudio = event.target;
  document.querySelectorAll('audio').forEach((audio) => {
    if (audio !== activeAudio) audio.pause();
  });
}, true);

function openModal(charId, elOrOverrides, maybeOverrides) {
  const base = characterData[charId];
  let el = null;
  let overrides = null;
  if (elOrOverrides instanceof Element) {
    el = elOrOverrides;
    overrides = maybeOverrides || null;
  } else {
    overrides = elOrOverrides || null;
  }
  const data = overrides ? Object.assign({}, base, overrides) : Object.assign({}, base);
  if (!overrides || !('voice' in overrides)) {
    if (el && el.dataset.voice) data.voice = el.dataset.voice;
  }
  delete document.getElementById('modal').dataset.entry; // character file
  removeVideo();
  const modalImg = document.getElementById('modalImage');
  
  modalImg.classList.remove('img-broken');
  delete modalImg.dataset.fallbackApplied;
  
  modalImg.src = data.image;
  modalImg.alt = data.name;
  modalImg.style.objectPosition = data.pos || 'center top';
  const modalImageDecoEl = document.getElementById('modalImageDeco');
  modalImageDecoEl.textContent = data.num;
  modalImageDecoEl.classList.toggle('deco-white', !!data.decoWhite);
  const modalImageWrap = document.getElementById('modalImageWrap');
  modalImageWrap.className = 'modal-image ' + data.imageClass + (data.fullImage ? ' full-image' : '');
  document.getElementById('modalContent').className = 'modal-content ' + data.imageClass + (data.fullImage ? ' full-image-layout' : '');
  modalImageWrap.style.setProperty('--modal-bg', 'url("' + new URL(data.image, document.baseURI).href + '")');
  document.getElementById('modalLabel').textContent = data.label;
  document.getElementById('modalName').textContent = data.name;
  document.getElementById('modalNameJp').textContent = data.nameJp;
  const modalNameJpEl = document.getElementById('modalNameJp');
  if (data.nameJpWhite) {
    modalNameJpEl.style.color = '#ffffff';
    modalNameJpEl.style.textShadow = '0 0 9px rgba(255, 255, 255, 0.75), 0 0 20px rgba(255, 255, 255, 0.3)';
  } else {
    modalNameJpEl.style.color = '';
    modalNameJpEl.style.textShadow = '';
  }
  document.getElementById('modalAlias').textContent = data.alias;
  document.getElementById('modalQuote').textContent = data.quote;
  const modalMomentWrap = document.getElementById('modalMomentWrap');
  const modalMomentEl = document.getElementById('modalMoment');
  if (data.description) {
    modalMomentEl.textContent = data.description;
    modalMomentWrap.style.display = '';
  } else {
    modalMomentWrap.style.display = 'none';
  }
  const sceneDialogueEl = document.getElementById('sceneDialogue');
  if (sceneDialogueEl) {
    sceneDialogueEl.textContent = data.sceneDialogue || '';
    sceneDialogueEl.hidden = !data.sceneDialogue;
  }
  const modalSections = document.querySelectorAll('.modal-info > .modal-section');
  modalSections.forEach((section, index) => {
    section.style.display = data.sceneOnly && index > 0 ? 'none' : '';
  });
  document.getElementById('modalBio').textContent = data.bio;
  document.getElementById('modalPersonality').textContent = data.personality;
  document.getElementById('modalWeapon').textContent = data.weapon;
  document.getElementById('modalColor').innerHTML = '<span class="color-swatch" style="background:' + data.colorHex + ';color:' + data.colorHex + '"></span>' + data.color;
  document.getElementById('modal').classList.add('active');
  document.body.style.overflow = 'hidden';

  setupSceneAudioControls(!!data.sceneOnly);
  setupVoicePlayer(data.voice);
}

function setupSceneAudioControls(isSceneOnly) {
  const controls = document.getElementById('sceneAudioVolume');
  const slider = document.getElementById('sceneAudioVolumeSlider');
  const audio = document.getElementById('voiceAudio');
  if (!controls || !slider || !audio) return;

  controls.hidden = true;
  controls.classList.remove('is-visible');
  if (!isSceneOnly) return;

  slider.value = '65';
  audio.volume = 0.65;
  slider.oninput = () => {
    audio.volume = Number(slider.value) / 100;
  };
}

function setupVoicePlayer(voiceSrc) {
  const audio = document.getElementById('voiceAudio');
  const btn = document.getElementById('voicePlayBtn');
  const icon = document.getElementById('voicePlayIcon');

  stopVoice();

  if (voiceSrc) {
    audio.src = voiceSrc;
    btn.classList.remove('disabled');
    btn.removeAttribute('disabled');
    btn.style.display = '';
    btn.setAttribute('aria-label', 'Play character voice bio');
  } else {
    audio.removeAttribute('src');
    btn.classList.add('disabled');
    btn.setAttribute('disabled', 'true');
    btn.style.display = 'none';
    btn.setAttribute('aria-label', 'Voice bio not available');
  }
  icon.className = 'fas fa-play';
  btn.classList.remove('playing');
  btn.setAttribute('aria-pressed', 'false');
}

function stopVoice() {
  const audio = document.getElementById('voiceAudio');
  const btn = document.getElementById('voicePlayBtn');
  const icon = document.getElementById('voicePlayIcon');
  if (!audio) return;
  audio.pause();
  audio.currentTime = 0;
  if (icon) icon.className = 'fas fa-play';
  if (btn) {
    btn.classList.remove('playing');
    btn.setAttribute('aria-pressed', 'false');
  }
  const volumeControl = document.getElementById('sceneAudioVolume');
  if (volumeControl) {
    volumeControl.hidden = true;
    volumeControl.classList.remove('is-visible');
  }
}

function resetVoiceButton() {
  const btn = document.getElementById('voicePlayBtn');
  const icon = document.getElementById('voicePlayIcon');
  if (icon) icon.className = 'fas fa-play';
  if (btn) {
    btn.classList.remove('playing');
    btn.setAttribute('aria-pressed', 'false');
  }
  const volumeControl = document.getElementById('sceneAudioVolume');
  if (volumeControl) {
    volumeControl.hidden = true;
    volumeControl.classList.remove('is-visible');
  }
}

function toggleVoice(e) {
  if (e) e.stopPropagation();
  const audio = document.getElementById('voiceAudio');
  const btn = document.getElementById('voicePlayBtn');
  const icon = document.getElementById('voicePlayIcon');
  if (!audio || !audio.src || btn.hasAttribute('disabled')) return;

  if (audio.paused) {
    audio.play().then(() => {
      if (audio.paused) return;
      icon.className = 'fas fa-pause';
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed', 'true');
      const volumeControl = document.getElementById('sceneAudioVolume');
      if (volumeControl && audio.src.includes('Kara-&-SarakoXmas.MP3')) {
        volumeControl.hidden = false;
        requestAnimationFrame(() => volumeControl.classList.add('is-visible'));
      }
    }).catch(resetVoiceButton);
  } else {
    audio.pause();
    icon.className = 'fas fa-play';
    btn.classList.remove('playing');
    btn.setAttribute('aria-pressed', 'false');
    const volumeControl = document.getElementById('sceneAudioVolume');
    if (volumeControl) {
      volumeControl.classList.remove('is-visible');
      window.setTimeout(() => { volumeControl.hidden = true; }, 220);
    }
  }
}

let activeCardAudio = null;

function resetCardAudio(audio) {
  const button = audio.closest('.char-card-image')?.querySelector('.char-audio-btn');
  if (button) {
    button.classList.remove('playing');
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Play Kara Seiro audio');
    const icon = button.querySelector('i');
    if (icon) icon.className = 'fas fa-play';
  }
  if (activeCardAudio === audio) activeCardAudio = null;
}

function toggleCardAudio(e, button) {
  e.stopPropagation();
  const audio = button.closest('.char-card-image')?.querySelector('.char-card-audio');
  if (!audio) return;

  if (activeCardAudio && activeCardAudio !== audio) {
    activeCardAudio.pause();
    activeCardAudio.currentTime = 0;
    resetCardAudio(activeCardAudio);
  }

  if (audio.paused) {
    audio.play().then(() => {
      if (audio.paused) return;
      activeCardAudio = audio;
      button.classList.add('playing');
      button.setAttribute('aria-pressed', 'true');
      button.setAttribute('aria-label', 'Pause Kara Seiro audio');
      const icon = button.querySelector('i');
      if (icon) icon.className = 'fas fa-pause';
    }).catch(() => resetCardAudio(audio));
  } else {
    audio.pause();
    resetCardAudio(audio);
  }
}

let activeGalleryAudio = null;

function resetGalleryAudio(audio) {
  const button = audio.closest('.gallery-item')?.querySelector('.gallery-audio-btn');
  if (button) {
    button.classList.remove('playing');
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Play Kara Seiro Quiet Hours audio');
    const icon = button.querySelector('i');
    if (icon) icon.className = 'fas fa-play';
  }
  if (activeGalleryAudio === audio) activeGalleryAudio = null;
}

function toggleGalleryAudio(e, button) {
  e.stopPropagation();
  const audio = button.closest('.gallery-item')?.querySelector('.gallery-audio');
  if (!audio) return;

  if (activeGalleryAudio && activeGalleryAudio !== audio) {
    activeGalleryAudio.pause();
    activeGalleryAudio.currentTime = 0;
    resetGalleryAudio(activeGalleryAudio);
  }

  if (audio.paused) {
    audio.play().then(() => {
      if (audio.paused) return;
      activeGalleryAudio = audio;
      button.classList.add('playing');
      button.setAttribute('aria-pressed', 'true');
      button.setAttribute('aria-label', 'Pause Kara Seiro Quiet Hours audio');
      const icon = button.querySelector('i');
      if (icon) icon.className = 'fas fa-pause';
    }).catch(() => resetGalleryAudio(audio));
  } else {
    audio.pause();
    resetGalleryAudio(audio);
  }
}

document.querySelectorAll('.char-card-audio').forEach((audio) => {
  audio.addEventListener('pause', () => resetCardAudio(audio));
  audio.addEventListener('ended', () => {
    resetCardAudio(audio);
  });
});

const voiceAudioEl = document.getElementById('voiceAudio');
if (voiceAudioEl) {
  voiceAudioEl.addEventListener('pause', resetVoiceButton);
  voiceAudioEl.addEventListener('ended', stopVoice);
}

document.querySelectorAll('.char-card[data-voice]').forEach((card) => {
  card.addEventListener('pointerenter', () => {
    const cardVoiceSrc = new URL(card.dataset.voice, document.baseURI).href;
    document.querySelectorAll('audio').forEach((audio) => {
      if (audio.id !== 'bgmAudio' && !audio.paused && audio.src !== cardVoiceSrc) {
        audio.pause();
      }
    });
  });
});

function closeModal() {
  removeVideo();
  document.getElementById('modal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modal').addEventListener('click', (e) => {
  if (e.target.id === 'modal') closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function switchSynopsis(lang, btn) {
  document.querySelectorAll('.synopsis-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.synopsis-body').forEach(b => b.classList.remove('active'));
  document.getElementById('synopsis-' + lang).classList.add('active');
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('active');
  document.getElementById('mobileMenuBtn').classList.toggle('active');
}

// Character Poll / Vote -> Firebase (Firestore + Anonymous Auth), tanpa server sendiri
// GANTI dengan config dari Firebase Console > Project settings > Your apps (Web).
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDVDDGsV1Pve93_g3ikqGB2u_2hBEH_7_A',
  authDomain: 'psychora-bio.firebaseapp.com',
  projectId: 'psychora-bio',
  appId: '1:1066566826982:web:d1d4a55a9971f17776b427'
};
// Suara lama dari Railway, ditambahkan ke hitungan Firestore.
const POLL_BASELINE = { sarako: 18, shiro: 12, kara: 4 };
const FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/12.0.0/';

let firebasePromise = null;
function safeStorageGoogle() {
  try { return sessionStorage.getItem('psychora_google') === 'true'; } catch (e) { return false; }
}
function getFirebase() {
  if (!firebasePromise) {
    firebasePromise = Promise.all(['app', 'auth', 'firestore'].map((m) => import(`${FIREBASE_SDK}firebase-${m}.js`)))
      .then(([appMod, auth, fs]) => {
        // Login Google: pakai sesi akunnya supaya vote sama di semua perangkat
        const app = appMod.initializeApp(FIREBASE_CONFIG, safeStorageGoogle() ? 'login' : 'poll');
        return { auth: auth.getAuth(app), signIn: auth.signInAnonymously, db: fs.getFirestore(app), fs };
      })
      .catch((err) => { firebasePromise = null; throw err; });
  }
  return firebasePromise;
}

async function loadCounts() {
  const { db, fs } = await getFirebase();
  const entries = await Promise.all(Object.keys(POLL_BASELINE).map(async (name) => {
    const q = fs.query(fs.collection(db, 'votes'), fs.where('character', '==', name));
    const snap = await fs.getCountFromServer(q);
    return [name, POLL_BASELINE[name] + snap.data().count];
  }));
  return Object.fromEntries(entries);
}

// Satu dokumen per pengunjung: votes/{uid}. Mengembalikan karakter yang tercatat.
async function castVote(character) {
  const { auth, signIn, db, fs } = await getFirebase();
  await auth.authStateReady();
  const user = auth.currentUser || (await signIn(auth)).user;
  const ref = fs.doc(db, 'votes', user.uid);
  const existing = await fs.getDoc(ref);
  if (existing.exists() && existing.data().character === character) return character;
  await fs.setDoc(ref, { character, createdAt: fs.serverTimestamp() });
  return character;
}

function showCounts(counts) {
  renderPollResults(counts);
  safeStorage('set', POLL_CACHE_KEY, JSON.stringify({ counts }));
  pollLoaded = true;
  pollLastFetch = Date.now();
}

const POLL_STORAGE_KEY = 'psychora_voted_character';
const POLL_CACHE_KEY = 'psychora_poll_cache';

const pollCards = document.querySelectorAll('.poll-card');
const pollStatus = document.getElementById('pollStatus');
const pollTotal = document.getElementById('pollTotal');

function safeStorage(action, key, value) {
  try {
    if (action === 'get') return localStorage.getItem(key);
    if (action === 'set') localStorage.setItem(key, value);
  } catch (e) { /* mode privat / storage penuh: abaikan */ }
  return null;
}

function formatPercent(n) {
  const rounded = Math.round(n * 10) / 10;
  return (Number.isInteger(rounded) ? rounded : rounded.toFixed(1)) + '%';
}

function renderPollResults(counts, total, percentages) {
  counts = counts || {};
  const sum = Object.values(counts).reduce((a, b) => a + (Number(b) || 0), 0);
  total = Number(total) || sum;

  pollCards.forEach((card) => {
    const character = card.dataset.character;
    const votes = Number(counts[character]) || 0;
    // Pakai persentase dari server; kalau tidak ada, hitung sendiri dari jumlah vote.
    const pct = percentages && percentages[character] != null
      ? Number(percentages[character])
      : (total ? (votes / total) * 100 : 0);

    const bar = card.querySelector('.poll-bar');
    const valueEl = card.querySelector('.poll-percent-value');
    const countEl = card.querySelector('.poll-percent-count');
    // scaleX (transform) jauh lebih murah daripada animasi width di HP.
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, pct / 100)) + ')';
    valueEl.textContent = formatPercent(pct);
    countEl.textContent = votes + (votes === 1 ? ' vote' : ' votes');
    card.classList.add('has-results');
  });
  pollTotal.textContent = total > 0 ? `${total} total votes` : 'Be the first to vote!';
}

function lockPoll(votedCharacter) {
  pollCards.forEach((card) => {
    card.disabled = card.dataset.character === votedCharacter; // pilihan lain tetap bisa diklik
    card.classList.toggle('voted', card.dataset.character === votedCharacter);
  });
}

let pollLoaded = false;
let pollFetching = false;
let pollLastFetch = 0;

async function fetchPollResults() {
  if (pollFetching) return;
  pollFetching = true;
  try {
    await watchPoll();
  } catch (err) {
    pollError(err);
  }
}

function pollError(err) {
  console.error('Poll:', err);
  pollFetching = false; // boleh dicoba lagi
  if (!pollLoaded) pollTotal.textContent = 'Live results unavailable right now. Scroll back here to retry.';
}

// Real-time: hitungan dan pilihan milik sendiri ikut berubah tanpa refresh
async function watchPoll() {
  const { auth, db, fs } = await getFirebase();
  await auth.authStateReady();
  fs.onSnapshot(fs.collection(db, 'votes'), (snap) => {
    const counts = { ...POLL_BASELINE };
    let mine = null;
    snap.docs.forEach((d) => {
      const name = d.data().character;
      if (name in counts) counts[name] += 1;
      if (d.id === auth.currentUser?.uid) mine = name;
    });
    showCounts(counts);
    if (mine) {
      if (mine !== safeStorage('get', POLL_STORAGE_KEY)) pollStatus.textContent = 'Your vote: ' + mine.toUpperCase() + '. Tap another character to change it.';
      safeStorage('set', POLL_STORAGE_KEY, mine);
      lockPoll(mine);
    } else if (safeStorageGoogle() && !snap.metadata.fromCache) {
      safeStorage('set', POLL_STORAGE_KEY, ''); // akun ini belum pernah vote
      lockPoll('');
      pollStatus.textContent = 'Choose your character.';
    }
  }, pollError);
}

if (pollCards.length) {
  const alreadyVoted = safeStorage('get', POLL_STORAGE_KEY);
  if (alreadyVoted) {
    lockPoll(alreadyVoted);
    pollStatus.textContent = 'You already voted. Tap another character to change your vote.';
  }

  // Tampilkan hasil terakhir dari cache dulu supaya persentase langsung terlihat.
  try {
    const cached = JSON.parse(safeStorage('get', POLL_CACHE_KEY) || 'null');
    if (cached && cached.counts) renderPollResults(cached.counts, cached.total, cached.percentages);
  } catch (e) { /* cache rusak: abaikan */ }

  // Ambil data terbaru setelah halaman idle, lalu segarkan lagi tiap section vote terlihat.
  const startPollFetch = () => fetchPollResults();
  if ('requestIdleCallback' in window) requestIdleCallback(startPollFetch, { timeout: 2500 });
  else setTimeout(startPollFetch, 800);

  const pollSection = document.getElementById('poll');
  if (pollSection && 'IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && (!pollLoaded || Date.now() - pollLastFetch > 60000)) {
        fetchPollResults();
      }
    }, { threshold: 0.2 }).observe(pollSection);
  }

  // Diagonal slider is hover-driven on desktop (pure CSS). On touch devices
  // there's no hover, so the first tap just expands/previews a card instead
  // of instantly casting a vote — the second tap on an already-expanded
  // card goes through to the real vote handler below.
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!canHover) {
    pollCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (card.disabled) return;
        if (!card.classList.contains('is-active')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          pollCards.forEach((c) => c.classList.remove('is-active'));
          card.classList.add('is-active');
        }
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.poll-card')) {
        pollCards.forEach((c) => c.classList.remove('is-active'));
      }
    });
  }

  pollCards.forEach((card) => {
    card.addEventListener('click', async () => {
      const previous = safeStorage('get', POLL_STORAGE_KEY);
      const character = card.dataset.character;
      if (previous === character) return;

      pollStatus.textContent = 'Submitting your vote...';
      pollCards.forEach((c) => { c.disabled = true; });

      try {
        const recorded = await castVote(character);
        safeStorage('set', POLL_STORAGE_KEY, recorded);
        lockPoll(recorded);
        pollStatus.textContent = previous ? 'Your vote has been changed!' : 'Thanks for voting!';
        pollCards.forEach((c) => c.classList.remove('is-active'));
      } catch (err) {
        console.error('Vote:', err);
        pollStatus.textContent = 'Failed to submit vote. Please try again.';
        if (previous) lockPoll(previous);
        else pollCards.forEach((c) => { c.disabled = false; });
        return;
      }
      try { showCounts(await loadCounts()); } catch (e) { console.error('Poll:', e); }
    });
  });
}

// Interactive FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Tutup item lain (accordion style: hanya satu jawaban terbuka sekaligus)
    faqItems.forEach((other) => {
      other.classList.remove('active');
      other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      question.setAttribute('aria-expanded', 'true');
    }
  });
});

// Scroll handler: passive + throttled with rAF, and it only touches the DOM when
// the state actually flips (not on every scroll event).
(function initNavScroll() {
  const nav = document.querySelector('.nav-bar');
  if (!nav) return;
  let scrolled = false;
  let ticking = false;
  const update = () => {
    ticking = false;
    const next = window.scrollY > 50;
    if (next !== scrolled) {
      scrolled = next;
      nav.classList.toggle('scrolled', next);
    }
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouseX = -1000;
    this.mouseY = -1000;
    this.isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.lastWidth = 0;
    this.lastFrame = 0;
    this.running = false;
    // Phones: ~30fps is plenty for slow drifting dots and halves the CPU/GPU work.
    this.frameInterval = this.isTouch ? 1000 / 30 : 0;
    this.sprites = {};
    this.buildSprites();
    this.resize();
    this.init();

    // Mobile browsers fire "resize" whenever the URL bar shows/hides while scrolling.
    // Re-creating the canvas + particles each time caused visible stutter, so only
    // react when the WIDTH really changes (rotation / window resize), debounced.
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth !== this.lastWidth) { this.resize(); this.init(); }
      }, 200);
    });

    if (!this.isTouch) {
      window.addEventListener('mousemove', (e) => {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
      }, { passive: true });
    }

    // Stop drawing entirely when the tab is in the background.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.stop(); else this.start();
    });
    this.start();
  }
  // Pre-render each glow once; per frame we only drawImage() it instead of
  // creating a new radial gradient for every particle (very expensive).
  buildSprites() {
    ['0, 217, 255', '176, 38, 255'].forEach((color) => {
      const size = 64;
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(' + color + ', 1)');
      grad.addColorStop(1, 'rgba(' + color + ', 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      this.sprites[color] = c;
    });
  }
  resize() {
    this.lastWidth = window.innerWidth;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  init() {
    this.particles = [];
    const max = this.isTouch ? 22 : 70;
    const count = Math.min(max, Math.floor(window.innerWidth / (this.isTouch ? 18 : 22)));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 1.8 + 0.4,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25 - 0.05,
        opacity: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.62 ? '0, 217, 255' : '176, 38, 255',
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.02
      });
    }
    if (this.reduceMotion) this.draw(); // one static frame, no loop
  }
  start() {
    if (this.running || this.reduceMotion) return;
    this.running = true;
    this.rafId = requestAnimationFrame((t) => this.animate(t));
  }
  stop() {
    this.running = false;
    cancelAnimationFrame(this.rafId); // cegah loop ganda saat kembali ke tab
  }
  animate(now) {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this.animate(t));
    if (this.frameInterval && now - this.lastFrame < this.frameInterval) return;
    this.lastFrame = now;
    this.draw();
  }
  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!this.isTouch) {
        const dx = p.x - this.mouseX;
        const dy = p.y - this.mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0 && dist < 120) {
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }
      }
      p.x += p.speedX;
      p.y += p.speedY;
      p.pulse += p.pulseSpeed;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;
      const opacity = Math.max(0, p.opacity * (0.5 + Math.sin(p.pulse) * 0.5));
      const size = Math.max(0.1, p.size);
      const glowRadius = Math.max(0.5, size * 4);
      ctx.globalAlpha = opacity * 0.6;
      ctx.drawImage(this.sprites[p.color], p.x - glowRadius, p.y - glowRadius, glowRadius * 2, glowRadius * 2);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = 'rgb(' + p.color + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
new ParticleSystem(document.getElementById('particles'));

const galleryItems = [
  { img: 'assetbio/Shiro-Fight-Alt.jpg', name: 'SHIRO MIAZAKI', tag: 'STORMDUST FORM', charId: 'shiro', pos: 'center top', accent: 'cyan' },
  { img: 'assetbio/DuoBaddie.png', name: 'SARAKO & SHIRO', nameJp: 'サラコとシロ', tag: 'DUO PSYCHORA RIVALS ', description: 'They read the threat together, then locked the field by figuring out a strategy to start fighting.', charId: 'shiro', pos: 'center', accent: 'cyan', nameJpWhite: true, num: 'CHAR.EXEC // DUO AGENTS', decoWhite: true },
  { img: 'assetbio/SarakoRage1.png', name: "SARAKO'S WRATH", tag: 'ENRAGED VOID', charId: 'sarako', pos: 'center', accent: 'purple' },
  { img: 'assetbio/Sarako_Mad.png', name: 'IMMOVABLE DESPAIR', tag: 'SHADOW MODE', charId: 'sarako', pos: 'right center', accent: 'purple' },
  { 
    img: 'assetbio/Psychora-Duel-Sword-Clash.jpg', 
    name: 'PSYCHORA DUEL', 
    nameJp: 'サイコラ決闘', 
    tag: 'SPARRING TIME', 
    label: 'PSYCHORA RECORDS // BATTLE', 
    charId: 'shiro', 
    pos: 'center', 
    accent: 'cyan', 
    nameJpWhite: true 
  },
  { img: 'assetbio/Sarako-Cell-Action.png', name: 'SARAKO KYOGA', nameJp: 'サラコ・キョウガ', tag: 'VIOLET ABYSS SURGE', charId: 'sarako', pos: 'center top', accent: 'purple' },
  {
    img: 'assetbio/Kara_room2.jpg',
    name: 'KARA SEIRO',
    tag: 'QUIET HOURS',
    label: 'CHAR.003 // CHARACTER FILE',
    description: 'Off duty and unguarded — hat set aside on the pillow, coat loosened. Even at rest her smile stays sharp, like she is already three moves ahead.',
    charId: 'kara',
    pos: 'center top',
    accent: 'emerald'
  },
  {
    img: 'assetbio/Kara_think.jpeg',
    name: "WITCH'S GAZE",
    tag: 'SUNLIT REVERIE',
    label: 'CHAR.003 // CHARACTER FILE',
    description: 'A stolen, sunlit moment by the poolside — one eye closed, her thoughts seemingly elsewhere. Beneath her playful expression, Kara remains quietly observant, calculating every detail around her. She appears relaxed, but her composure never truly slips.',
    charId: 'kara',
    pos: '70% top',
    accent: 'emerald'
  },
  {
    img: 'assetbio/Kara_cast.png',
    name: 'SHIVERING EMERATIA',
    tag: 'ARCANE CAST',
    label: 'CHAR.003 // CHARACTER FILE',
    description: 'A focused spell takes shape in Kara\'s hands, illuminating the quiet confidence behind her measured control.',
    charId: 'kara',
    pos: '65% center',
    accent: 'emerald'
  },
  {
    img: 'assetbio/Kara-Tease.jpg',
    name: 'TEASE TIME',
    tag: 'PLAYFUL GLANCE',
    label: 'CHAR.003 // CHARACTER FILE',
    description: 'A rare playful moment from the Emerald Mirage — bright, teasing, and still impossible to read completely.',
    charId: 'kara',
    pos: 'center top',
    accent: 'emerald'
  },
  {
    img: 'assetbio/Sarako-Enraged.png',
    name: 'SCORCHING DASH',
    tag: 'ENRAGED DARKFLAMES',
    label: 'CHAR.001 // CHARACTER FILE',
    description: 'Sarako draws her blade through a storm of violet darkness, her fury burning brighter than the shadows that surround her. Every movement feels like a warning that restraint has finally been abandoned.',
    sceneDialogue: 'SARAKO: "You mistook my silence for hesitation."\nOPPONENT: "Those flames will consume you too."\nSARAKO: "Then stay close. You will be the first to find out."',
    charId: 'sarako',
    pos: 'center center',
    accent: 'purple'
  },
  {
    img: 'assetbio/Zai_scene.png',
    name: 'ZAIRAS TAMARO',
    tag: 'SOLAR PSYCHORA',
    label: 'CHAR.004 // CHARACTER FILE',
    description: 'Bathed in warm light, Zairas extends a crimson rose with an easy smile. The gesture feels welcoming and intimate, as if the world has briefly paused for a quiet promise.',
    charId: 'zairas',
    pos: 'center top',
    accent: 'gold'
  },
  {
    img: 'assetbio/Sarako-and-Kara-PreWinter.jpg',
    youtube: 'qKxyq5tKQwk',
    name: 'KARA & SARAKO',
    tag: 'WINTER MISCHIEF',
    label: 'SCENE FILE // WINTER EVENING',
    quote: '"Even Sarako cannot escape a little Christmas teasing."',
    description: 'During a warm Christmas evening, Kara playfully reaches toward Sarako while Sarako tries to maintain her usual composure. The decorated cabin, glowing tree, and falling snow turn their teasing exchange into a rare moment of quiet friendship.',
    sceneDialogue: 'KARA: "Hold still, Sarako. You look almost festive."\nSARAKO: "Touch me with that ornament and you will be decorating the tree alone."\nKARA: "There is the holiday spirit."',
    charId: 'kara',
    pos: '60% center',
    fullImage: true,
    accent: 'gold',
    sceneOnly: true,
    voice: 'assetbio/Audio/Kara-&-SarakoXmas.MP3'
  },
  {
    img: 'assetbio/Shiro-cafe.png',
    name: 'SHIRO - BAR ENCOUNTER',
    tag: 'MIDNIGHT REFLECTION',
    label: 'SCENE FILE // AFTER HOURS',
    description: 'A quiet night at the bar gives Shiro a rare moment to lower her guard. Beneath the warm lights and the sharp sweetness of her drink, she watches the city outside as if waiting for the next instinct to speak first.',
    sceneDialogue: 'SHIRO: "The city looks softer from here."\nOPPONENT: "You are unusually quiet tonight."\nSHIRO: "Do not mistake quiet for harmless. I am still watching you."',
    charId: 'shiro',
    pos: 'center center',
    accent: 'cyan',
    sceneOnly: true
  },
  {
    img: 'assetbio/Sarako-raged.webp',
    name: 'SILENT FURY',
    nameJp: 'サラコ・キョウガ',
    tag: 'RAGED STARE',
    label: 'CHAR.001 // CHARACTER FILE',
    description: 'Violet darkflames coil around Sarako as she thrusts her blade forward and locks her glare onto her target. Sparks drift through the night air and her expression stays ice-cold, but the aura surging behind her says her restraint is already gone.',
    sceneDialogue: 'OPPONENT: "Why are you not saying anything?"\nSARAKO: "Because anger does not need words."\nSARAKO: "Run. It is the last kindness I will offer you."',
    charId: 'sarako',
    pos: '80% center',
    accent: 'purple'
  },
  {
    img: 'assetbio/Sarako-preview.png',
    name: 'DARKFLAME VOW',
    nameJp: 'サラコ・キョウガ',
    tag: 'BLADE PREVIEW',
    label: 'CHAR.001 // CHARACTER FILE',
    description: 'Crouched low on a moonlit rooftop under a sea of stars, Sarako raises one arm while her blade burns with black-violet flames. Her coat whips behind her in the wind, and her sharp gaze stays fixed on the fight ahead.',
    sceneDialogue: 'SARAKO: "The night is quiet. Let us see how long it stays that way."\nOPPONENT: "That blade... it is burning with your rage."\nSARAKO: "No. It is burning with my patience running out."',
    charId: 'sarako',
    pos: 'center center',
    accent: 'purple'
  }
];

const galleryGrid = document.getElementById('galleryGrid');
galleryItems.forEach((item, i) => {
  const accentClass = item.accent === 'cyan' ? ' cyan-accent' : item.accent === 'emerald' ? ' emerald-accent' : item.accent === 'gold' ? ' gold-accent' : '';
  const div = document.createElement('div');
  div.className = 'gallery-item reveal' + accentClass;
  div.style.transitionDelay = (i * 0.08) + 's';
  div.dataset.entry = 'arsip-' + i; // setiap arsip berdiri sendiri
  const hasQuietHoursAudio = item.name === 'KARA SEIRO' && item.tag === 'QUIET HOURS';
  div.innerHTML =
    '<img src="' + item.img + '" alt="' + item.name + ' — ' + item.tag + '" loading="lazy" decoding="async" style="object-position: ' + item.pos + '">' +
    (hasQuietHoursAudio ? '<button class="gallery-audio-btn" type="button" onclick="toggleGalleryAudio(event, this)" aria-label="Play Kara Seiro Quiet Hours audio" aria-pressed="false"><i class="fas fa-play" aria-hidden="true"></i></button><audio class="gallery-audio" src="assetbio/Audio/Kara_tease2.MP3" preload="metadata"></audio>' : '') +
    '<div class="gallery-overlay">' +
      '<div class="gallery-name">' + item.name + '</div>' +
      (item.nameJp ? '<div class="gallery-name-jp">' + item.nameJp + '</div>' : '') +
      '<div class="gallery-view">' + item.tag + ' — VIEW →</div>' +
    '</div>';
  const galleryImg = div.querySelector('img');
  galleryImg.addEventListener('error', () => handleImgError(galleryImg), { once: true });
  div.addEventListener('click', () => {
    const nomor = 'ARCHIVE // ' + String(i + 1).padStart(2, '0');
    openModal(item.charId, {
      image: item.img,
      imageClass: item.accent === 'cyan' ? 'cyan' : (item.accent === 'emerald' ? 'emerald' : (item.accent === 'gold' ? 'gold' : '')),
      name: item.name,
      label: nomor,
      nameJp: item.nameJp || '',
      nameJpWhite: !!item.nameJpWhite,
      alias: item.tag,
      quote: item.quote || '"Tulis kutipan adegan di sini."',
      pos: item.pos || 'center top',
      description: item.description || 'Tulis catatan adegan di sini.',
      sceneDialogue: item.sceneDialogue || null,
      sceneOnly: !!item.sceneOnly,
      fullImage: !!item.fullImage,
      num: item.num || nomor,
      decoWhite: !!item.decoWhite,
      voice: item.voice || (hasQuietHoursAudio ? 'assetbio/Audio/Kara_tease2.MP3' : null)
    });
    document.getElementById('modal').dataset.entry = div.dataset.entry;
    if (item.youtube) showVideo(item.youtube);
    // Arsip hanya berisi catatan adegan, tanpa biodata karakter
    document.querySelectorAll('.modal-info > .modal-section').forEach((section, n) => {
      if (n > 0) section.style.display = 'none';
    });
  });
  galleryGrid.appendChild(div);
  if (hasQuietHoursAudio) {
    const galleryAudio = div.querySelector('.gallery-audio');
    galleryAudio.addEventListener('pause', () => resetGalleryAudio(galleryAudio));
    galleryAudio.addEventListener('ended', () => resetGalleryAudio(galleryAudio));
  }
  observer.observe(div);
});

document.addEventListener('gesturestart', function (e) {
  e.preventDefault();
});

let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
  const now = (new Date()).getTime();
  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, false);

(function initInteractiveCursor() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(dot);

  let mouseX = -100;
  let mouseY = -100;
  let lastSpawnX = -100;
  let lastSpawnY = -100;
  const activeTrails = new Set();
  const maxActiveTrails = 40;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

    const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
    if (dist > 12) {
      spawnTrail(mouseX, mouseY);
      lastSpawnX = mouseX;
      lastSpawnY = mouseY;
    }
  });

  const colors = [
    { bg: 'radial-gradient(circle, rgba(176, 38, 255, 0.9) 0%, rgba(176, 38, 255, 0) 70%)', shadow: '0 0 15px rgba(176, 38, 255, 0.8)' },
    { bg: 'radial-gradient(circle, rgba(0, 217, 255, 0.9) 0%, rgba(0, 217, 255, 0) 70%)', shadow: '0 0 15px rgba(0, 217, 255, 0.8)' }
  ];
  let colorIdx = 0;

  function spawnTrail(x, y) {
    while (activeTrails.size >= maxActiveTrails) {
      const oldestTrail = activeTrails.values().next().value;
      activeTrails.delete(oldestTrail);
      oldestTrail.remove();
    }

    const circle = document.createElement('div');
    circle.className = 'cursor-trail';
    
    const size = Math.random() * 16 + 18; 
    const currentTheme = colors[colorIdx % colors.length];
    colorIdx++;

    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.background = currentTheme.bg;
    circle.style.boxShadow = currentTheme.shadow;
    circle.style.left = `${x}px`;
    circle.style.top = `${y}px`;

    document.body.appendChild(circle);
    activeTrails.add(circle);

    setTimeout(() => {
      activeTrails.delete(circle);
      circle.remove();
    }, 650);
  }
})();

(function initSmooth3DEngine() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const cards = document.querySelectorAll('.card-3d[data-tilt]');
  const maxTilt = 16;

  cards.forEach(card => {
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let isHovered = false;
    let animationFrameId = null;
    let pointerBounds = null;

    function render() {
      animationFrameId = null;
      currentX += (targetX - currentX) * 0.9;
      currentY += (targetY - currentY) * 0.9;

      if (Math.abs(targetX - currentX) < 0.05) currentX = targetX;
      if (Math.abs(targetY - currentY) < 0.05) currentY = targetY;

      const zDepth = isHovered ? 40 : 0;
      card.style.transform = `perspective(950px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg) translateZ(${zDepth}px)`;

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    function scheduleRender() {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    function updateTilt(e) {
      const rect = pointerBounds || card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const horizontalPosition = Math.max(-1, Math.min(1, (x - centerX) / centerX));
      const verticalPosition = Math.max(-1, Math.min(1, (y - centerY) / centerY));

      targetX = verticalPosition * -maxTilt;
      targetY = horizontalPosition * maxTilt;
      scheduleRender();
    }

    card.addEventListener('pointerenter', (e) => {
      isHovered = true;
      card.classList.add('is-tilting'); // matikan transisi lambat dari .reveal
      pointerBounds = card.getBoundingClientRect();
      updateTilt(e);
    });

    card.addEventListener('pointermove', (e) => {
      updateTilt(e);
    });

    card.addEventListener('pointerleave', () => {
      isHovered = false;
      targetX = 0;
      targetY = 0;
      pointerBounds = null;
      scheduleRender();
    });
  });
})();
/* ==========================================================================
   Ambient BGM Toggle
   - Pure front-end: remembers on/off via localStorage, no server involved.
   - Respects browser autoplay rules (never forces sound before a gesture).
   - Fades volume smoothly; the shared audio handler prevents overlapping audio.
   ========================================================================== */
(function initBgmToggle() {
  const STORAGE_KEY = 'psychora-bgm-on';
  const VOLUME_KEY = 'psychora-bgm-volume';
  const DEFAULT_VOLUME = 0.45;
  const FADE_MS = 700;

  const btn = document.getElementById('bgmToggle');
  const audio = document.getElementById('bgmAudio');
  const label = document.getElementById('bgmToggleLabel');
  const volumeSlider = document.getElementById('bgmVolumeSlider');
  const volumeValue = document.getElementById('bgmVolumeValue');
  if (!btn || !audio) return;

  // The volume the user actually wants — separate from whatever the audio
  // element is set to right now (which may be mid-fade or ducked).
  let targetVolume = DEFAULT_VOLUME;
  const savedVolume = parseFloat(window.localStorage.getItem(VOLUME_KEY));
  if (!isNaN(savedVolume) && savedVolume >= 0 && savedVolume <= 1) {
    targetVolume = savedVolume;
  }

  let fadeFrame = null;
  let isPlaying = false;

  function setVolumeUI(vol) {
    const pct = Math.round(vol * 100);
    if (volumeSlider) volumeSlider.value = String(pct);
    if (volumeValue) volumeValue.textContent = `${pct}%`;
    document.documentElement.style.setProperty('--bgm-vol', `${pct}%`);
  }

  setVolumeUI(targetVolume);

  function fadeTo(target, onDone) {
    if (fadeFrame) cancelAnimationFrame(fadeFrame);
    const start = audio.volume;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / FADE_MS);
      audio.volume = start + (target - start) * t;
      if (t < 1) {
        fadeFrame = requestAnimationFrame(step);
      } else {
        fadeFrame = null;
        if (onDone) onDone();
      }
    }
    fadeFrame = requestAnimationFrame(step);
  }

  function updateUI(playing) {
    btn.classList.toggle('playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    if (label) label.textContent = playing ? 'PAUSE MUSIC' : 'PLAY MUSIC';
  }

  audio.addEventListener('pause', () => {
    if (fadeFrame) {
      cancelAnimationFrame(fadeFrame);
      fadeFrame = null;
    }
    isPlaying = false;
    updateUI(false);
    window.localStorage.setItem(STORAGE_KEY, 'false');
  });

  function start() {
    audio.volume = 0;
    audio.play()
      .then(() => {
        if (audio.paused) return;
        isPlaying = true;
        fadeTo(targetVolume);
        updateUI(true);
        window.localStorage.setItem(STORAGE_KEY, 'true');
      })
      .catch(() => {
        updateUI(false);
      });
  }

  function stop() {
    fadeTo(0, () => {
      audio.pause();
      isPlaying = false;
    });
    updateUI(false);
    window.localStorage.setItem(STORAGE_KEY, 'false');
  }

  btn.addEventListener('click', () => {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  });

  // Volume slider — direct, immediate control. Cancels any in-flight fade
  // so a manual drag can never fight with the fade-in/fade-out animation.
  if (volumeSlider) {
    volumeSlider.addEventListener('input', () => {
      const vol = Number(volumeSlider.value) / 100;
      targetVolume = vol;
      setVolumeUI(vol);
      window.localStorage.setItem(VOLUME_KEY, String(vol));

      if (fadeFrame) {
        cancelAnimationFrame(fadeFrame);
        fadeFrame = null;
      }
      audio.volume = vol;
    });
  }

  // Resume a previously-enabled session as soon as the visitor interacts
  // anywhere on the page (satisfies autoplay restrictions gracefully).
  if (window.localStorage.getItem(STORAGE_KEY) === 'true') {
    const resumeOnGesture = () => {
      if (!isPlaying) start();
      window.removeEventListener('pointerdown', resumeOnGesture);
      window.removeEventListener('keydown', resumeOnGesture);
    };
    window.addEventListener('pointerdown', resumeOnGesture, { once: true });
    window.addEventListener('keydown', resumeOnGesture, { once: true });
  }

})();
/* ==========================================================================
   Preloader — circular progress + percentage
   - Eases toward ~92% while real assets are still loading, then completes
     to 100% on window 'load' and fades out.
   - Has a hard safety timeout so the site is never stuck behind the
     loader even if the 'load' event is delayed or JS partly fails.
   ========================================================================== */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const ring = document.getElementById('preloaderRingProgress');
  const percentEl = document.getElementById('preloaderPercentValue');
  const statusEl = document.getElementById('preloaderStatusText');
  if (!preloader || !ring || !percentEl) return;

  const CIRCUMFERENCE = 326.7256;
  const SAFETY_TIMEOUT_MS = 8000;
  const statuses = ['INITIALIZING ARCHIVE', 'LOADING CHARACTER DATA', 'SYNCING VISUALS'];

  let current = 0;
  let finished = false;
  let tickInterval = null;
  let statusInterval = null;

  function render(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    ring.style.strokeDashoffset = String(CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE);
    percentEl.textContent = String(Math.round(clamped));
  }

  function tick() {
    // Ease toward 92%, never quite reaching it until the real load fires.
    current += (92 - current) * 0.045 + 0.15;
    if (current > 92) current = 92;
    render(current);
  }

  function finish() {
    if (finished) return;
    finished = true;
    if (tickInterval) clearInterval(tickInterval);
    if (statusInterval) clearInterval(statusInterval);
    if (statusEl) statusEl.textContent = 'READY';

    const from = current;
    const start = performance.now();
    const RUSH_MS = 380;

    function rush(now) {
      const t = Math.min(1, (now - start) / RUSH_MS);
      render(from + (100 - from) * t);
      if (t < 1) {
        requestAnimationFrame(rush);
      } else {
        setTimeout(hidePreloader, 320);
      }
    }
    requestAnimationFrame(rush);
  }

  function hidePreloader() {
    preloader.classList.add('is-hidden');
    document.documentElement.classList.remove('preloader-active');
    document.body.classList.remove('preloader-active');
    preloader.addEventListener('transitionend', () => {
      preloader.style.display = 'none';
    }, { once: true });
  }

  render(0);
  tickInterval = setInterval(tick, 90);

  if (statusEl && statuses.length > 1) {
    let statusIndex = 0;
    statusInterval = setInterval(() => {
      statusIndex = (statusIndex + 1) % statuses.length;
      statusEl.textContent = statuses[statusIndex];
    }, 1400);
  }

  if (document.readyState === 'complete') {
    finish();
  } else {
    window.addEventListener('load', finish, { once: true });
  }

  // Never let the loader trap the visitor, even on a slow/broken load event.
  setTimeout(finish, SAFETY_TIMEOUT_MS);
})();

// Kartu galeri langsung responsif saat di-hover
document.addEventListener('pointerover', (e) => {
  e.target.closest?.('.gallery-item.in-view')?.classList.add('is-ready');
});

// Preview YouTube di popup arsip: thumbnail + logo, diputar di halaman, bisa full screen
function removeVideo() {
  document.getElementById('modalVideo')?.remove(); // sekaligus menghentikan video
}
function showVideo(id) {
  const box = document.createElement('div');
  box.id = 'modalVideo';
  box.style.cssText = 'position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);aspect-ratio:16/9;z-index:5';
  box.innerHTML = '<button type="button" aria-label="Putar video YouTube" style="width:100%;height:100%;border:0;cursor:pointer;background:transparent">' +
    '<i class="fab fa-youtube" aria-hidden="true" style="font-size:72px;color:#f00;filter:drop-shadow(0 0 10px #000)"></i></button>';
  box.firstChild.addEventListener('click', () => {
    document.getElementById('voiceAudio')?.pause();
    box.style.background = '#000';
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="YouTube video" ' +
      'allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="width:100%;height:100%;border:0"></iframe>';
  });
  // Efek pop saat kursor (atau fokus keyboard) berada di logo
  const logo = box.querySelector('i');
  logo.style.transition = 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.25s ease';
  const pop = (on) => {
    logo.style.transform = on ? 'scale(1.25)' : '';
    logo.style.filter = on ? 'drop-shadow(0 0 18px rgba(255,0,0,0.85))' : 'drop-shadow(0 0 10px #000)';
  };
  ['pointerenter', 'focus'].forEach((type) => (type === 'focus' ? box.firstChild : logo).addEventListener(type, () => pop(true)));
  logo.addEventListener('pointerleave', () => pop(false));
  box.firstChild.addEventListener('blur', () => pop(false));
  document.getElementById('modalImageWrap').appendChild(box);
}

// HP: nyalakan glow pada kartu yang sedang berada di tengah layar
if (window.matchMedia('(hover: none) and (pointer: coarse)').matches && 'IntersectionObserver' in window) {
  const glowObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('glow', entry.isIntersecting));
  }, { rootMargin: '-35% 0px -35% 0px' });
  document.querySelectorAll('.char-card, .gallery-item').forEach((card) => glowObserver.observe(card));
}