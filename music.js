/* In-store music player for dm stores.
   Plays Dino Ringov's Mixcloud mixes back to back through the Mixcloud widget.
   Store mode: open the page with ?store (or press "Store mode") for a
   full-screen player that keeps the screen awake. */
(function () {
  'use strict';

  // ---- Settings -----------------------------------------------------------
  const MIXCLOUD_USER = 'DinoRingov';
  const MIN_LENGTH = 20 * 60;      // skip short uploads (single tracks, intros)
  const MAX_LENGTH = 4 * 60 * 60;  // skip very long uploads (other artists' marathons)
  // Mixes not suitable for a family store. Matched against title and URL.
  const EXCLUDE = /pussy|klito|coitus|picku|guzen|gejshi|lucifer|sex|fuck|eboteka/i;
  // Tag keywords for each style filter.
  const MOODS = {
    all: null,
    deep: /deep/i,
    minimal: /minimal|minimix/i,
    tech: /tech/i
  };
  const STORE_KEY = 'dm-music-v1';

  // ---- Elements -----------------------------------------------------------
  const $ = id => document.getElementById(id);
  const iframe = $('mc-iframe');
  const btnPlay = $('btn-play');
  const btnPrev = $('btn-prev');
  const btnNext = $('btn-next');
  const btnShuffle = $('btn-shuffle');
  const btnStore = $('btn-store');
  const moodPills = document.querySelectorAll('#mood-pills .filter-pill');
  const queueList = $('queue-list');
  const queueCount = $('queue-count');
  const npCover = $('np-cover');
  const npLabel = $('np-label');
  const npTitle = $('np-title');
  const npMeta = $('np-meta');
  const storeStart = $('store-start');
  const storeStartBtn = $('store-start-btn');

  // ---- State --------------------------------------------------------------
  const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; } })();
  let library = [];
  let queue = [];
  let index = -1;
  let mood = MOODS.hasOwnProperty(saved.mood) ? saved.mood : 'all';
  let shuffle = saved.shuffle !== false;
  let widget = null;
  let widgetGen = 0;   // ignores events from an older player instance
  let started = false;
  let playing = false;
  let wakeLock = null;

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ mood, shuffle })); } catch (e) { /* private mode */ }
  }

  // ---- Library ------------------------------------------------------------
  async function fetchLibrary() {
    const all = [];
    let url = `https://api.mixcloud.com/${MIXCLOUD_USER}/cloudcasts/?limit=100`;
    for (let page = 0; url && page < 10; page++) {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Mixcloud returned ' + res.status);
      const json = await res.json();
      all.push(...(json.data || []));
      url = json.paging && json.paging.next;
    }
    return all
      .filter(m => m.audio_length >= MIN_LENGTH && m.audio_length <= MAX_LENGTH)
      .filter(m => !EXCLUDE.test(m.name) && !EXCLUDE.test(m.key))
      .map(m => ({
        key: m.key,
        name: m.name.replace(/\.mp3$/i, '').trim(),
        url: m.url,
        length: m.audio_length,
        cover: (m.pictures && (m.pictures['320wx320h'] || m.pictures.large)) || '',
        tags: (m.tags || []).map(t => t.name).join(' ')
      }));
  }

  function shuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQueue(keepCurrent) {
    const test = MOODS[mood];
    let list = test ? library.filter(m => test.test(m.tags)) : library.slice();
    if (!list.length) list = library.slice();
    if (shuffle) list = shuffled(list);
    const current = keepCurrent && queue[index];
    if (current) {
      list = list.filter(m => m.key !== current.key);
      list.unshift(current);
      index = 0;
    } else {
      index = -1;
    }
    queue = list;
    renderQueue();
  }

  // ---- Rendering ----------------------------------------------------------
  function fmtLength(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.round((sec % 3600) / 60);
    return h ? `${h} h ${m} min` : `${m} min`;
  }

  function showNowPlaying(mix) {
    npTitle.textContent = mix.name;
    npMeta.textContent = fmtLength(mix.length) + (mix.tags ? ' · ' + mix.tags.split(' ').slice(0, 4).join(' ') : '');
    npCover.style.backgroundImage = mix.cover ? `url("${mix.cover}")` : '';
  }

  function setPlaying(isPlaying) {
    playing = isPlaying;
    btnPlay.classList.toggle('is-playing', isPlaying);
    btnPlay.setAttribute('aria-label', isPlaying ? t('aria.pause') : t('aria.play'));
    npLabel.textContent = isPlaying ? t('np.playing') : (started ? t('np.paused') : t('np.ready'));
    document.body.classList.toggle('music-playing', isPlaying);
  }

  function renderQueue() {
    queueList.innerHTML = '';
    const upcoming = queue.slice(index + 1, index + 1 + 12);
    upcoming.forEach((mix, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'queue-item';
      btn.type = 'button';
      const cover = document.createElement('span');
      cover.className = 'queue-cover';
      if (mix.cover) cover.style.backgroundImage = `url("${mix.cover}")`;
      const name = document.createElement('span');
      name.className = 'queue-name';
      name.textContent = mix.name;
      const len = document.createElement('span');
      len.className = 'queue-len';
      len.textContent = fmtLength(mix.length);
      btn.append(cover, name, len);
      btn.addEventListener('click', () => playAt(index + 1 + i));
      li.appendChild(btn);
      queueList.appendChild(li);
    });
    queueCount.textContent = queue.length ? t('music.mixes', { n: queue.length }) : '';
    if (!started && queue[0]) showNowPlaying(queue[0]);
  }

  // ---- Mixcloud player ----------------------------------------------------
  function widgetUrl(key, autoplay) {
    const p = new URLSearchParams({ feed: key, hide_cover: '1', mini: '1', hide_artwork: '0' });
    if (autoplay) p.set('autoplay', '1');
    return 'https://player-widget.mixcloud.com/widget/iframe/?' + p.toString();
  }

  function bindWidget() {
    if (!window.Mixcloud || !iframe.src) return;
    const gen = ++widgetGen;
    const w = window.Mixcloud.PlayerWidget(iframe);
    w.ready.then(() => {
      if (gen !== widgetGen) return;
      widget = w;
      const on = (name, fn) => { if (w.events[name]) w.events[name].on((...a) => { if (gen === widgetGen) fn(...a); }); };
      on('play', () => setPlaying(true));
      on('pause', () => setPlaying(false));
      on('ended', () => next());
      on('error', () => { setPlaying(false); setTimeout(next, 3000); });
    });
  }
  iframe.addEventListener('load', bindWidget);

  function playAt(i) {
    if (!queue.length) return;
    index = ((i % queue.length) + queue.length) % queue.length;
    const mix = queue[index];
    started = true;
    $('mc-frame').classList.add('active');
    showNowPlaying(mix);
    renderQueue();
    npLabel.textContent = t('np.loading');
    if (widget && typeof widget.load === 'function') {
      widget.load(mix.key, true);
    } else {
      widget = null;
      iframe.src = widgetUrl(mix.key, true);
    }
    // Reached the end of the list: rebuild it (fresh order if shuffling).
    if (index === queue.length - 1) buildQueue(true);
  }

  function next() { playAt(index + 1); }
  function prev() { playAt(index - 1); }

  function togglePlay() {
    if (!started) { playAt(index < 0 ? 0 : index); return; }
    if (widget && typeof widget.togglePlay === 'function') widget.togglePlay();
  }

  // Safety net: if the player stopped at the end without an "ended" event, move on.
  setInterval(async () => {
    if (!widget || !started || typeof widget.getPosition !== 'function') return;
    try {
      const [pos, dur, paused] = await Promise.all([widget.getPosition(), widget.getDuration(), widget.getIsPaused()]);
      if (paused && dur > 0 && pos >= dur - 2) next();
    } catch (e) { /* ignore */ }
  }, 20000);

  // ---- Store mode ---------------------------------------------------------
  async function keepAwake() {
    if (!('wakeLock' in navigator) || wakeLock) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } catch (e) { /* not allowed; ignore */ }
  }

  function enterStoreMode(showStart) {
    document.body.classList.add('store-mode');
    btnStore.textContent = t('music.exit');
    if (showStart && !started) storeStart.hidden = false;
    keepAwake();
  }

  function exitStoreMode() {
    document.body.classList.remove('store-mode');
    btnStore.textContent = t('music.store');
    storeStart.hidden = true;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (wakeLock) wakeLock.release().catch(() => {});
  }

  btnStore.addEventListener('click', () => {
    if (document.body.classList.contains('store-mode')) { exitStoreMode(); return; }
    enterStoreMode(false);
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
  });

  storeStartBtn.addEventListener('click', () => {
    storeStart.hidden = true;
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    keepAwake();
    if (!started) togglePlay();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && document.body.classList.contains('store-mode')) keepAwake();
  });

  // ---- Controls -----------------------------------------------------------
  btnPlay.addEventListener('click', togglePlay);
  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);

  function syncShuffle() {
    btnShuffle.setAttribute('aria-pressed', String(shuffle));
    btnShuffle.classList.toggle('active', shuffle);
  }
  btnShuffle.addEventListener('click', () => {
    shuffle = !shuffle;
    save();
    syncShuffle();
    buildQueue(started);
  });

  function syncMood() {
    moodPills.forEach(p => p.classList.toggle('active', p.dataset.mood === mood));
  }
  moodPills.forEach(p => p.addEventListener('click', () => {
    if (p.dataset.mood === mood) return;
    mood = p.dataset.mood;
    save();
    syncMood();
    buildQueue(false);
    if (started) playAt(0);
  }));

  // ---- Start --------------------------------------------------------------
  syncShuffle();
  syncMood();
  const params = new URLSearchParams(location.search);
  if (params.has('store') || location.hash === '#store') enterStoreMode(true);

  fetchLibrary().then(list => {
    library = list;
    if (!library.length) throw new Error('No mixes found');
    buildQueue(false);
    [btnPlay, btnPrev, btnNext].forEach(b => { b.disabled = false; });
    npLabel.textContent = t('np.ready');
    // ?store&autostart: start playing without a tap. Works when the browser allows autoplay
    // (store PC: Chrome started with --autoplay-policy=no-user-gesture-required, see STORE-SETUP.md).
    // If the browser blocks it, the "Tap to start" screen comes back after 10 seconds.
    if (params.has('autostart') && document.body.classList.contains('store-mode')) {
      storeStart.hidden = true;
      keepAwake();
      playAt(0);
      setTimeout(() => { if (!playing) storeStart.hidden = false; }, 10000);
    }
  }).catch(err => {
    console.error(err);
    npLabel.textContent = t('np.unavailable');
    npTitle.textContent = t('np.failed');
    npMeta.textContent = t('np.failedHint');
  });
})();
