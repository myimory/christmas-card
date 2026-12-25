(() => {
  'use strict';

  /* =========================================================
     1. COORDINATES & GAME DATA (% of square-scene.jpg: 864x1152)
     ========================================================= */
  const SANTA = {
    x: 87.6,
    y: 32.7,
    rx: 2.4,
    ry: 2.6,
  };

  const EASTER_EGGS = [
    {
      id: 'big-tree',
      name: '广场中央大圣诞树（3D 星尘彩蛋）',
      clue: '最闪亮的那棵大树',
      x: 63.0,
      y: 43.0,
      rx: 8.2,
      ry: 10.5,
      action: 'stardust-tree',
      text: '✨ 触发隐藏惊喜：3D 星尘圣诞树已点亮！',
    },
    {
      id: 'reindeer-a',
      name: '招手麋鹿装路人',
      clue: '左下木屋旁穿棕色鹿装的家伙',
      x: 20.6,
      y: 73.0,
      rx: 3.2,
      ry: 3.4,
      text: '🦌 麋鹿装路人A：别抓我呀，我跟旁边那个只是来凑热闹拍合照的！',
    },
    {
      id: 'reindeer-b',
      name: '跳舞小麋鹿路人',
      clue: '滑冰场上方爱跳舞的毛绒睡衣路人',
      x: 17.8,
      y: 77.2,
      rx: 3.2,
      ry: 3.4,
      text: '🦌 麋鹿装路人B：嘿嘿被骗了吧！我这只是毛绒睡衣，真·圣诞老人哪有我这么张扬~',
    },
    {
      id: 'tree-cosplay',
      name: '人形圣诞树路人',
      clue: '桥头附近会走路的绿色圣诞树',
      x: 53.3,
      y: 58.2,
      rx: 3.2,
      ry: 3.4,
      text: '🎄 人形圣诞树：伪装失败！今晚好多人都在玩变装，别光看最显眼的哦~',
    },
    {
      id: 'rink-snowman',
      name: '滑冰场边的小雪人',
      clue: '左下角冰场旁圆滚滚的雪人',
      x: 34.5,
      y: 88.7,
      rx: 3.5,
      ry: 3.5,
      text: '⛄ 冰场雪人：圣诞老人可不敢上冰摔跤，别在冰场这边耗时间啦！',
    },
    {
      id: 'skaters',
      name: '冰场里的红衣滑冰路人',
      clue: '左下角在冰面上滑行的红衣身影',
      x: 17.5,
      y: 92.8,
      rx: 9.5,
      ry: 4.5,
      text: '⛸️ 红衣滑冰路人：哈哈穿红衣服的可不一定是圣诞老人，看清楚有没有白胡子！',
    },
    {
      id: 'red-shopper',
      name: '广场红衣逛街路人',
      clue: '下方集市里拎着袋子的红大衣路人',
      x: 44.2,
      y: 84.5,
      rx: 4.2,
      ry: 4.2,
      text: '🛍️ 红衣逛街路人：今晚穿红大衣的人多着呢，再仔细瞧瞧别认错人啦~',
    },
    {
      id: 'bridge-red',
      name: '左侧桥边红衣路人',
      clue: '左侧石桥入口附近的红衣路人',
      x: 26.8,
      y: 68.6,
      rx: 3.2,
      ry: 3.4,
      text: '🧣 桥边红衣路人：我也不是圣诞老人呀！听说他今晚在跟大家玩捉迷藏，藏得挺偏的~',
    },
  ];

  const SECRET_REWARD = {
    badge: '🏆 集市全图鉴达人',
    note: '居然把 8 个彩蛋全翻出来了，太有耐心了吧！下次见面请你喝奶茶！🧋',
  };

  const MISS_MESSAGES = [
    '❄️ 这只是逛集市的路人，放大再仔细找找~',
    '🎭 满大街都是穿红大衣、麋鹿装和圣诞树装的干扰项，别被骗啦！',
    '🔍 差一点点，沿着建筑边角和台阶慢慢扫一扫~',
    '🔔 叮叮当~ 圣诞老人今晚藏得可低调了！',
  ];

  const BLESSING = {
    title: '圣诞快乐！🎄',
    lines: [
      '哇，这么难居然真被你找到了，眼力挺绝啊！',
      '祝你圣诞快乐，吃好喝好，天天开心！',
    ],
    signature: '—— 小范',
    date: '2026 · 圣诞夜',
  };

  /* =========================================================
     2. DOM ELEMENTS & STATE
     ========================================================= */
  const el = {
    snowCanvas: document.getElementById('snow-canvas'),
    globalConfettiCanvas: document.getElementById('global-confetti-canvas'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    sceneOpening: document.getElementById('scene-opening'),
    openingBg: document.getElementById('opening-bg'),
    sceneGame: document.getElementById('scene-game'),
    sceneBlessing: document.getElementById('scene-blessing'),
    modalSave: document.getElementById('modal-save'),
    btnStart: document.getElementById('btn-start'),
    btnHint: document.getElementById('btn-hint'),
    btnResetView: document.getElementById('btn-reset-view'),
    btnSound: document.getElementById('btn-sound'),
    soundIcon: document.getElementById('sound-icon'),
    hudTimer: document.getElementById('hud-timer'),
    hudMission: document.getElementById('hud-mission'),
    eggCounter: document.getElementById('egg-counter'),
    eggPopover: document.getElementById('egg-popover'),
    eggList: document.getElementById('egg-list'),
    btnCloseEggs: document.getElementById('btn-close-eggs'),
    mapViewport: document.getElementById('map-viewport'),
    mapStage: document.getElementById('map-stage'),
    squareLqip: document.getElementById('square-lqip'),
    squareImage: document.getElementById('square-image'),
    squareLoading: document.getElementById('square-loading'),
    hintRing: document.getElementById('hint-ring'),
    foundSpotlight: document.getElementById('found-spotlight'),
    tapLayer: document.getElementById('tap-layer'),
    toastBubble: document.getElementById('toast-bubble'),
    blessingStats: document.getElementById('blessing-stats'),
    collectorBadge: document.getElementById('collector-badge'),
    secretNote: document.getElementById('secret-note'),
    btnSaveCard: document.getElementById('btn-save-card'),
    btnExplore: document.getElementById('btn-explore'),
    btnReplay: document.getElementById('btn-replay'),
    btnCloseSave: document.getElementById('btn-close-save'),
    savedCardImg: document.getElementById('saved-card-img'),
    btnDownloadCard: document.getElementById('btn-download-card'),
    modalStardust: document.getElementById('modal-stardust'),
    stardustFrame: document.getElementById('stardust-frame'),
    btnCloseStardust: document.getElementById('btn-close-stardust'),
    btnTreeMusic: document.getElementById('btn-tree-music'),
    treeMusicIcon: document.getElementById('tree-music-icon'),
    treeMusicLabel: document.getElementById('tree-music-label'),
    btnTreeTheme: document.getElementById('btn-tree-theme'),
    treeThemeLabel: document.getElementById('tree-theme-label'),
    btnTreeFirework: document.getElementById('btn-tree-firework'),
  };

  const state = {
    started: false,
    found: false,
    startTime: 0,
    elapsedSeconds: 0,
    timerId: null,
    foundEggs: new Set(),
    allEggsCelebrated: false,
    pendingAllEggsCelebrate: false,
    missIndex: 0,
    toastTimer: null,
    foundModalTimer: null,
    hintUsed: 0,
    stardustOpen: false,
    stardustPausedAt: 0,
    treeThemeIdx: 0,
    squarePreloadStarted: false,
    squareReady: false,
    // Viewport transform
    baseWidth: 0,
    baseHeight: 0,
    scale: 1,
    minScale: 1,
    maxScale: 5.5,
    tx: 0,
    ty: 0,
    // Pointer / Touch tracking
    pointers: new Map(),
    dragStartX: 0,
    dragStartY: 0,
    dragOriginTx: 0,
    dragOriginTy: 0,
    movedDistance: 0,
    pinchStartDist: 0,
    pinchStartScale: 1,
    pinchCenterX: 0,
    pinchCenterY: 0,
    pinchOriginTx: 0,
    pinchOriginTy: 0,
    lastTapTime: 0,
  };

  /* =========================================================
     3. WEB AUDIO API: CHRISTMAS CAROLS, MUSIC BOX & FESTIVE SFX
     ========================================================= */
  const NOTE_HZ = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, D6: 1174.66,
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
  };

  class ChristmasAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.mode = 'square'; // 'square' | 'tree'
      this.bgmTimer = null;
      this.noteIdx = 0;
      this.treeIdx = 0;

      // Gentle square music-box melody ("We Wish You a Merry Christmas")
      this.squareMelody = [
        ['D4', 0.44], ['G4', 0.44], ['G4', 0.24], ['A4', 0.24], ['G4', 0.24], ['Fs4', 0.24],
        ['E4', 0.44], ['E4', 0.44], ['E4', 0.44], ['A4', 0.44], ['A4', 0.24], ['B4', 0.24],
        ['A4', 0.24], ['G4', 0.24], ['Fs4', 0.44], ['D4', 0.44], ['D4', 0.44], ['B4', 0.44],
        ['B4', 0.24], ['C5', 0.24], ['B4', 0.24], ['A4', 0.24], ['G4', 0.44], ['E4', 0.44],
        ['D4', 0.24], ['D4', 0.24], ['E4', 0.44], ['A4', 0.44], ['Fs4', 0.44], ['G4', 1.05],
        [null, 0.85],
      ];

      // Lush 3D Tree Christmas Carol Medley: [melodyNote, bassNote, durationSec, jingleBell]
      // Jingle Bells -> Silent Night -> We Wish You a Merry Christmas
      this.treeMedley = [
        // --- Jingle Bells ---
        ['E5', 'C3', 0.30, true],  ['E5', null, 0.30, false], ['E5', 'G3', 0.60, true],
        ['E5', 'C3', 0.30, true],  ['E5', null, 0.30, false], ['E5', 'G3', 0.60, true],
        ['E5', 'C3', 0.30, true],  ['G5', null, 0.30, false], ['C5', 'G3', 0.44, true], ['D5', null, 0.16, false],
        ['E5', 'C3', 1.10, true],
        ['F5', 'F3', 0.30, true],  ['F5', null, 0.30, false], ['F5', 'C3', 0.44, true], ['F5', null, 0.16, false],
        ['F5', 'C3', 0.30, true],  ['E5', null, 0.30, false], ['E5', 'G3', 0.30, true], ['E5', null, 0.15, false], ['E5', null, 0.15, false],
        ['E5', 'D3', 0.30, true],  ['D5', null, 0.30, false], ['D5', 'G3', 0.30, true], ['E5', null, 0.30, false],
        ['D5', 'G3', 0.60, true],  ['G5', 'G3', 0.65, true],
        ['E5', 'C3', 0.30, true],  ['E5', null, 0.30, false], ['E5', 'G3', 0.60, true],
        ['E5', 'C3', 0.30, true],  ['E5', null, 0.30, false], ['E5', 'G3', 0.60, true],
        ['E5', 'C3', 0.30, true],  ['G5', null, 0.30, false], ['C5', 'G3', 0.44, true], ['D5', null, 0.16, false],
        ['E5', 'C3', 1.10, true],
        ['F5', 'F3', 0.30, true],  ['F5', null, 0.30, false], ['F5', 'C3', 0.44, true], ['F5', null, 0.16, false],
        ['F5', 'C3', 0.30, true],  ['E5', null, 0.30, false], ['E5', 'G3', 0.30, true], ['E5', null, 0.15, false], ['E5', null, 0.15, false],
        ['G5', 'G3', 0.30, true],  ['G5', null, 0.30, false], ['F5', 'G3', 0.30, true], ['D5', null, 0.30, false],
        ['C5', 'C3', 1.25, true],  [null, null, 0.55, false],

        // --- Silent Night (Dreamy Ghibli Celesta) ---
        ['G5', 'C3', 0.68, false], ['A5', null, 0.24, false], ['G5', 'G3', 0.46, false],
        ['E5', 'C3', 1.25, false],
        ['G5', 'C3', 0.68, false], ['A5', null, 0.24, false], ['G5', 'G3', 0.46, false],
        ['E5', 'C3', 1.25, false],
        ['D6', 'G3', 0.90, false], ['B5', null, 0.46, false],
        ['C6', 'C3', 0.90, false], ['G5', null, 0.46, false],
        ['A5', 'F3', 0.90, false], ['A5', null, 0.46, false],
        ['C6', 'F3', 0.68, false], ['B5', null, 0.24, false], ['A5', 'F3', 0.46, false],
        ['G5', 'C3', 0.68, false], ['A5', null, 0.24, false], ['G5', 'G3', 0.46, false],
        ['E5', 'C3', 1.25, false],
        ['D5', 'G3', 0.90, false], ['F5', null, 0.46, false],
        ['E5', 'C3', 1.35, true],  [null, null, 0.60, false],
      ];
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    playBell(freq, duration = 0.7, volume = 0.06, delay = 0) {
      if (this.muted || !this.ctx || !freq) return;
      const now = this.ctx.currentTime + delay;

      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const harmGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      harmGain.gain.setValueAtTime(0.0001, now);
      harmGain.gain.exponentialRampToValueAtTime(volume * 0.28, now + 0.01);
      harmGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

      osc.connect(gain);
      harmonic.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + duration + 0.05);
      harmonic.stop(now + duration + 0.05);
    }

    playWarmPad(freq, duration = 1.2, volume = 0.032) {
      if (this.muted || !this.ctx || !freq) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const fifth = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      fifth.type = 'sine';
      fifth.frequency.setValueAtTime(freq * 1.5, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.09);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      fifth.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      fifth.start(now);
      osc.stop(now + duration + 0.05);
      fifth.stop(now + duration + 0.05);
    }

    playSleighShimmer() {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [3135.96, 3729.31, 4186.01].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.014);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.014);
        gain.gain.exponentialRampToValueAtTime(0.008, now + idx * 0.014 + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.014 + 0.14);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.014);
        osc.stop(now + idx * 0.014 + 0.16);
      });
    }

    setMode(nextMode) {
      this.mode = nextMode;
      if (nextMode === 'tree') {
        this.treeIdx = 0;
      }
      if (this.bgmTimer) {
        clearTimeout(this.bgmTimer);
        this.bgmTimer = null;
      }
      this.startBGM();
    }

    syncUI() {
      el.soundIcon.textContent = this.muted ? '🔇' : '🔊';
      if (el.btnTreeMusic) {
        el.btnTreeMusic.classList.toggle('stardust-pill--muted', this.muted);
        el.treeMusicLabel.textContent = this.muted ? '配乐已静音' : '圣诞配乐';
      }
    }

    startBGM() {
      this.init();
      if (this.bgmTimer) return;
      const tick = () => {
        if (!this.muted && this.ctx && this.ctx.state === 'running') {
          if (this.mode === 'tree') {
            const [mel, bass, dur, jingle] = this.treeMedley[this.treeIdx];
            if (mel && NOTE_HZ[mel]) {
              this.playBell(NOTE_HZ[mel], Math.max(0.75, dur * 1.85), 0.052);
            }
            if (bass && NOTE_HZ[bass]) {
              this.playWarmPad(NOTE_HZ[bass], Math.max(0.95, dur * 2.1), 0.032);
            }
            if (jingle) {
              this.playSleighShimmer();
            }
            this.treeIdx = (this.treeIdx + 1) % this.treeMedley.length;
            this.bgmTimer = window.setTimeout(tick, dur * 1000);
          } else {
            const [note, dur] = this.squareMelody[this.noteIdx];
            if (note && NOTE_HZ[note]) {
              this.playBell(NOTE_HZ[note] * 2, Math.max(0.7, dur * 1.6), 0.035);
            }
            this.noteIdx = (this.noteIdx + 1) % this.squareMelody.length;
            this.bgmTimer = window.setTimeout(tick, dur * 1000);
          }
        } else {
          this.bgmTimer = window.setTimeout(tick, 420);
        }
      };
      tick();
    }

    toggleMute() {
      this.muted = !this.muted;
      this.syncUI();
      if (!this.muted) {
        this.init();
        this.playBell(880, 0.3, 0.05);
      }
    }

    playTap() {
      this.init();
      this.playBell(660, 0.22, 0.04);
    }

    playEgg() {
      this.init();
      this.playBell(587.33, 0.35, 0.055, 0);
      this.playBell(880.0, 0.45, 0.055, 0.09);
    }

    playHint() {
      this.init();
      this.playBell(783.99, 0.45, 0.055, 0);
      this.playBell(1046.5, 0.55, 0.055, 0.12);
    }

    playFound() {
      this.init();
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => {
        this.playBell(n, 1.1, 0.075, i * 0.1);
      });
    }

    playAllEggsFanfare() {
      this.init();
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5, 1567.98];
      notes.forEach((n, i) => {
        this.playBell(n, 1.25, 0.08, i * 0.085);
      });
      this.playSleighShimmer();
    }
  }

  const audio = new ChristmasAudio();

  function haptic(pattern) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore browsers blocking vibration
      }
    }
  }

  /* =========================================================
     4. AMBIENT SNOWFALL CANVAS
     ========================================================= */
  function initSnow() {
    const canvas = el.snowCanvas;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let flakes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(75, Math.max(36, Math.floor((w * h) / 14000)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.8,
        vy: 0.45 + Math.random() * 1.15,
        vx: -0.35 + Math.random() * 0.7,
        alpha: 0.3 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.015;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.35;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x < -6) f.x = w + 6;
        if (f.x > w + 6) f.x = -6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  /* =========================================================
     5. CELEBRATION CONFETTI CANVAS
     ========================================================= */
  function launchConfetti(targetCanvas = el.confettiCanvas, count = 75) {
    const canvas = targetCanvas;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ffe7a3', '#f4c15d', '#e85d5d', '#7ad39a', '#ffffff', '#ffd166'];
    const particles = Array.from({ length: count }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * w * 0.72,
      y: h * 0.28 + (Math.random() - 0.5) * 160,
      vx: (Math.random() - 0.5) * 8.5,
      vy: -3.5 - Math.random() * 7.5,
      size: 5 + Math.random() * 6.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.22,
      life: 1,
    }));

    function frame() {
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.vy += 0.14;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.life -= 0.0072;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }
    frame();
  }

  /* =========================================================
     6. MAP LAYOUT, PAN & PINCH-TO-ZOOM ENGINE
     ========================================================= */
  function layoutMap(resetTransform = true) {
    const vw = el.mapViewport.clientWidth;
    const vh = el.mapViewport.clientHeight;
    const imgRatio = 864 / 1152; // 0.75 (3:4 portrait)
    const viewRatio = vw / vh;

    // Fit nicely inside viewport with slight breathing room on desktop, full-bleed feel on mobile
    if (viewRatio > imgRatio) {
      state.baseHeight = vh;
      state.baseWidth = vh * imgRatio;
    } else {
      state.baseWidth = vw;
      state.baseHeight = vw / imgRatio;
    }

    el.mapStage.style.width = `${state.baseWidth}px`;
    el.mapStage.style.height = `${state.baseHeight}px`;

    if (resetTransform) {
      state.scale = 1;
      state.tx = (vw - state.baseWidth) / 2;
      state.ty = (vh - state.baseHeight) / 2;
      applyTransform(false);
    } else {
      clampTransform();
      applyTransform(false);
    }
  }

  function clampTransform() {
    const vw = el.mapViewport.clientWidth;
    const vh = el.mapViewport.clientHeight;
    const scaledW = state.baseWidth * state.scale;
    const scaledH = state.baseHeight * state.scale;

    if (scaledW <= vw) {
      state.tx = (vw - scaledW) / 2;
    } else {
      const minTx = vw - scaledW;
      state.tx = Math.min(0, Math.max(minTx, state.tx));
    }

    if (scaledH <= vh) {
      state.ty = (vh - scaledH) / 2;
    } else {
      const minTy = vh - scaledH;
      state.ty = Math.min(0, Math.max(minTy, state.ty));
    }
  }

  function applyTransform(smooth = false) {
    el.mapStage.classList.toggle('map-stage--smooth', smooth);
    el.mapStage.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) scale(${state.scale})`;
  }

  function zoomToPoint(targetScale, viewportX, viewportY, smooth = false) {
    const clamped = Math.min(state.maxScale, Math.max(state.minScale, targetScale));
    const ratio = clamped / state.scale;
    state.tx = viewportX - (viewportX - state.tx) * ratio;
    state.ty = viewportY - (viewportY - state.ty) * ratio;
    state.scale = clamped;
    clampTransform();
    applyTransform(smooth);
  }

  function focusOnPercent(px, py, targetScale = 2.35) {
    const vw = el.mapViewport.clientWidth;
    const vh = el.mapViewport.clientHeight;
    state.scale = Math.min(state.maxScale, targetScale);
    const targetX = (px / 100) * state.baseWidth * state.scale;
    const targetY = (py / 100) * state.baseHeight * state.scale;
    state.tx = vw / 2 - targetX;
    state.ty = vh / 2 - targetY;
    clampTransform();
    applyTransform(true);
  }

  /* =========================================================
     7. GAMEPLAY & HIT DETECTION
     ========================================================= */
  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function startTimer() {
    stopTimer();
    state.startTime = Date.now();
    state.elapsedSeconds = 0;
    el.hudTimer.textContent = '⏱ 00:00';
    state.timerId = window.setInterval(() => {
      if (state.found || state.stardustOpen) return;
      state.elapsedSeconds = Math.floor((Date.now() - state.startTime) / 1000);
      el.hudTimer.textContent = `⏱ ${formatTime(state.elapsedSeconds)}`;
    }, 300);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function showToast(message, duration = 3600) {
    el.toastBubble.textContent = message;
    el.toastBubble.hidden = false;
    requestAnimationFrame(() => {
      el.toastBubble.classList.add('toast-bubble--show');
    });
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      el.toastBubble.classList.remove('toast-bubble--show');
      window.setTimeout(() => {
        if (!el.toastBubble.classList.contains('toast-bubble--show')) {
          el.toastBubble.hidden = true;
        }
      }, 260);
    }, duration);
  }

  function spawnRipple(px, py) {
    const dot = document.createElement('div');
    dot.className = 'tap-ripple';
    dot.style.left = `${px}%`;
    dot.style.top = `${py}%`;
    el.tapLayer.appendChild(dot);
    window.setTimeout(() => dot.remove(), 600);
  }

  function isInsideEllipse(px, py, target) {
    const dx = (px - target.x) / target.rx;
    const dy = (py - target.y) / target.ry;
    return dx * dx + dy * dy <= 1;
  }

  function renderEggChecklist() {
    el.eggList.innerHTML = EASTER_EGGS.map((egg) => {
      const unlocked = state.foundEggs.has(egg.id);
      return unlocked
        ? `<li class="egg-found"><span>✅</span><span>${egg.name}</span></li>`
        : `<li><span>❓</span><span>${egg.clue}</span></li>`;
    }).join('');
  }

  function updateEggCounterUI() {
    const count = state.foundEggs.size;
    const total = EASTER_EGGS.length;
    const isComplete = count >= total;
    el.eggCounter.textContent = isComplete ? `🏆 彩蛋 ${count}/${total}` : `彩蛋 ${count}/${total}`;
    el.eggCounter.classList.toggle('egg-counter--complete', isComplete);
    if (!el.eggPopover.hidden) {
      renderEggChecklist();
    }
  }

  function celebrateAllEggsUnlocked() {
    if (state.allEggsCelebrated) return;
    state.allEggsCelebrated = true;
    state.pendingAllEggsCelebrate = false;
    haptic([30, 40, 30, 40, 90]);
    audio.playAllEggsFanfare();
    launchConfetti(el.globalConfettiCanvas, 130);
    const tip = state.found
      ? '🏆 全收集达成！已为祝福卡解锁「集市全图鉴达人」徽章和隐藏奶茶纸条，点顶部「祝福卡」查看！'
      : '🏆 哇！集齐全部 8/8 彩蛋！已解锁金色称号「集市全图鉴达人」和隐藏奶茶纸条，找到圣诞老人即可拆开！';
    showToast(tip, 5600);
  }

  function handleMapTap(clientX, clientY) {
    if (!el.eggPopover.hidden) {
      el.eggPopover.hidden = true;
    }
    const rect = el.mapViewport.getBoundingClientRect();
    const vx = clientX - rect.left;
    const vy = clientY - rect.top;

    // Convert viewport click to image % coordinates
    const imgX = (vx - state.tx) / state.scale;
    const imgY = (vy - state.ty) / state.scale;
    const px = (imgX / state.baseWidth) * 100;
    const py = (imgY / state.baseHeight) * 100;

    if (px < 0 || px > 100 || py < 0 || py > 100) return;

    spawnRipple(px, py);

    // 1. Check Santa first!
    if (isInsideEllipse(px, py, SANTA)) {
      onFoundSanta();
      return;
    }

    // 2. Check Easter Eggs
    for (const egg of EASTER_EGGS) {
      if (isInsideEllipse(px, py, egg)) {
        const wasNew = !state.foundEggs.has(egg.id);
        state.foundEggs.add(egg.id);
        updateEggCounterUI();
        const justCompletedAll = wasNew && state.foundEggs.size >= EASTER_EGGS.length && !state.allEggsCelebrated;

        if (egg.action === 'stardust-tree') {
          if (justCompletedAll) {
            state.pendingAllEggsCelebrate = true;
          }
          haptic([20, 40, 35]);
          audio.playFound();
          openStardustTree();
          return;
        }

        if (justCompletedAll) {
          celebrateAllEggsUnlocked();
        } else {
          haptic(18);
          audio.playEgg();
          showToast(egg.text, 4200);
        }
        return;
      }
    }

    // 3. Gentle miss message
    audio.playTap();
    if (!state.found) {
      const msg = MISS_MESSAGES[state.missIndex % MISS_MESSAGES.length];
      state.missIndex += 1;
      showToast(msg, 2800);
    }
  }

  function onFoundSanta() {
    if (state.found) {
      // Allow re-opening the blessing card if they chose "继续逛广场"
      openBlessingModal();
      return;
    }

    state.found = true;
    stopTimer();
    state.pointers.clear();
    const usedSec = Math.max(1, Math.round((Date.now() - state.startTime) / 1000));
    state.elapsedSeconds = usedSec;
    el.hudTimer.textContent = `🎉 ${formatTime(usedSec)}`;
    el.hudMission.textContent = '已找到圣诞老人！点顶部祝福或再点他重看';
    el.btnHint.innerHTML = '<span aria-hidden="true">📜</span><span class="hud-btn-text">祝福卡</span>';

    haptic([35, 55, 75]);
    audio.playFound();
    el.hintRing.hidden = true;

    // Spotlight on Santa + Smooth Cinematic Camera Zoom
    el.foundSpotlight.style.left = `${SANTA.x}%`;
    el.foundSpotlight.style.top = `${SANTA.y}%`;
    el.foundSpotlight.hidden = false;

    focusOnPercent(SANTA.x, SANTA.y, 3.6);
    showToast('🎅 找到真正的圣诞老人啦！正在拆开小范的留言…', 2000);

    if (state.foundModalTimer) clearTimeout(state.foundModalTimer);
    state.foundModalTimer = window.setTimeout(() => {
      openBlessingModal();
    }, 1350);
  }

  function openBlessingModal() {
    state.pointers.clear();
    el.eggPopover.hidden = true;
    const allUnlocked = state.foundEggs.size >= EASTER_EGGS.length;
    const eggNote =
      state.foundEggs.size > 0
        ? ` · 解锁 ${state.foundEggs.size}/${EASTER_EGGS.length} 个彩蛋`
        : '';
    el.blessingStats.textContent = `🎅 找到圣诞老人啦！用时 ${state.elapsedSeconds} 秒${eggNote}`;
    el.collectorBadge.hidden = !allUnlocked;
    el.secretNote.hidden = !allUnlocked;
    el.sceneBlessing.hidden = false;
    launchConfetti(el.confettiCanvas, allUnlocked ? 120 : 75);
  }

  const TREE_THEMES = [
    { id: 'ghibli', label: '暖金手绘' },
    { id: 'aurora', label: '极光夜蓝' },
    { id: 'starlight', label: '璀璨星河' },
  ];

  function postToStardust(payload) {
    try {
      if (el.stardustFrame && el.stardustFrame.contentWindow) {
        el.stardustFrame.contentWindow.postMessage(payload, '*');
      }
    } catch {
      // Ignore cross-origin edge cases
    }
  }

  function preloadImagesProgressively() {
    // Stage 1: Reveal opening background smoothly as soon as it's decoded
    const openImg = new Image();
    const markOpenReady = () => {
      el.openingBg.classList.add('opening-bg--loaded');
      // Stage 2: Start silent background preload of square-scene only AFTER opening is ready
      startSquarePreload();
    };
    openImg.onload = () => {
      if (typeof openImg.decode === 'function') {
        openImg.decode().catch(() => {}).finally(markOpenReady);
      } else {
        markOpenReady();
      }
    };
    openImg.onerror = markOpenReady;
    openImg.src = './assets/opening-scene.jpg?v=8';

    // Safety fallback: ensure square preload starts within 1.2s even on slow networks
    window.setTimeout(startSquarePreload, 1200);
  }

  function startSquarePreload() {
    if (state.squarePreloadStarted) return;
    state.squarePreloadStarted = true;
    const targetSrc = el.squareImage.dataset.src;
    if (!targetSrc) return;

    const finishSquare = () => {
      state.squareReady = true;
      el.squareImage.classList.add('square-image--loaded');
      if (el.squareLqip) el.squareLqip.classList.add('square-lqip--hidden');
      if (el.squareLoading) el.squareLoading.hidden = true;
    };

    el.squareImage.addEventListener('load', () => {
      if (typeof el.squareImage.decode === 'function') {
        el.squareImage.decode().catch(() => {}).finally(finishSquare);
      } else {
        finishSquare();
      }
    }, { once: true });

    el.squareImage.addEventListener('error', finishSquare, { once: true });
    el.squareImage.src = targetSrc;
    if (el.squareImage.complete && el.squareImage.naturalWidth > 0) {
      finishSquare();
    }
  }

  function openStardustTree() {
    if (state.stardustOpen) return;
    state.stardustOpen = true;
    state.pointers.clear();
    state.stardustPausedAt = Date.now();
    state.treeThemeIdx = 0;
    el.treeThemeLabel.textContent = TREE_THEMES[0].label;

    // Switch seamlessly into the festive Christmas Carol Medley inside the click gesture
    audio.setMode('tree');
    audio.syncUI();

    el.stardustFrame.classList.remove('stardust-frame--ready');
    el.stardustFrame.src = './stardust-tree.html?v=8';
    el.modalStardust.hidden = false;
  }

  function closeStardustTree() {
    if (!state.stardustOpen) return;
    state.stardustOpen = false;
    state.pointers.clear();
    if (!state.found && state.stardustPausedAt > 0) {
      state.startTime += Date.now() - state.stardustPausedAt;
    }
    state.stardustPausedAt = 0;
    el.modalStardust.hidden = true;
    el.stardustFrame.classList.remove('stardust-frame--ready');
    el.stardustFrame.src = 'about:blank';
    audio.setMode('square');
    audio.syncUI();
    if (state.pendingAllEggsCelebrate && !state.allEggsCelebrated) {
      window.setTimeout(() => celebrateAllEggsUnlocked(), 220);
    } else {
      showToast('🎄 回到雪夜广场啦！继续逛逛或寻找圣诞老人吧~', 2800);
    }
  }

  function handleHint() {
    if (state.found) {
      openBlessingModal();
      return;
    }
    audio.playHint();
    state.hintUsed += 1;

    if (state.hintUsed === 1) {
      showToast('💡 提示 1/3：先别只盯着热闹的广场中心和冰场，建筑边角和阴影处更容易藏人哦~', 3600);
    } else if (state.hintUsed === 2) {
      showToast('💡 提示 2/3：听说他躲在某处门廊或拱门边缘，只探出了半个身子，放大慢慢扫一扫！', 3800);
    } else {
      // Wide general search zone (slightly offset so you still have to spot him yourself!)
      el.hintRing.style.left = `${Math.min(90, SANTA.x - 4.5)}%`;
      el.hintRing.style.top = `${Math.max(12, SANTA.y + 2.5)}%`;
      el.hintRing.hidden = false;
      showToast('💡 提示 3/3：大致就在这片大区域附近，自己放大找找看吧~', 3600);
    }
  }

  function resetGame() {
    if (state.foundModalTimer) {
      clearTimeout(state.foundModalTimer);
      state.foundModalTimer = null;
    }
    state.found = false;
    state.hintUsed = 0;
    state.pointers.clear();
    state.foundEggs.clear();
    state.allEggsCelebrated = false;
    state.pendingAllEggsCelebrate = false;
    updateEggCounterUI();
    el.eggPopover.hidden = true;
    el.hudMission.textContent = '找出人群里的圣诞老人';
    el.btnHint.innerHTML = '<span aria-hidden="true">💡</span><span class="hud-btn-text">提示</span>';
    el.hintRing.hidden = true;
    el.foundSpotlight.hidden = true;
    el.sceneBlessing.hidden = true;
    el.modalSave.hidden = true;
    layoutMap(true);
    startTimer();
    showToast('🎄 新一轮开始！双指可缩放，点点广场里的角色还有小彩蛋哦~', 3200);
  }

  /* =========================================================
     8. POINTER & TOUCH GESTURES (MOBILE + DESKTOP)
     ========================================================= */
  function bindViewportEvents() {
    const vp = el.mapViewport;

    vp.addEventListener('pointerdown', (e) => {
      vp.setPointerCapture(e.pointerId);
      state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (state.pointers.size === 1) {
        state.dragStartX = e.clientX;
        state.dragStartY = e.clientY;
        state.dragOriginTx = state.tx;
        state.dragOriginTy = state.ty;
        state.movedDistance = 0;
      } else if (state.pointers.size === 2) {
        const pts = Array.from(state.pointers.values());
        state.pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        state.pinchStartScale = state.scale;
        const rect = vp.getBoundingClientRect();
        state.pinchCenterX = (pts[0].x + pts[1].x) / 2 - rect.left;
        state.pinchCenterY = (pts[0].y + pts[1].y) / 2 - rect.top;
        state.pinchOriginTx = state.tx;
        state.pinchOriginTy = state.ty;
        state.movedDistance = 999; // Never count pinch as tap
      }
    });

    vp.addEventListener('pointermove', (e) => {
      if (!state.pointers.has(e.pointerId)) return;
      state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (state.pointers.size === 1) {
        const dx = e.clientX - state.dragStartX;
        const dy = e.clientY - state.dragStartY;
        state.movedDistance = Math.max(state.movedDistance, Math.hypot(dx, dy));
        if (state.movedDistance > 4) {
          state.tx = state.dragOriginTx + dx;
          state.ty = state.dragOriginTy + dy;
          clampTransform();
          applyTransform(false);
        }
      } else if (state.pointers.size === 2) {
        const pts = Array.from(state.pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        if (state.pinchStartDist > 0) {
          const nextScale = Math.min(
            state.maxScale,
            Math.max(state.minScale, state.pinchStartScale * (dist / state.pinchStartDist))
          );
          const ratio = nextScale / state.pinchStartScale;
          const rect = vp.getBoundingClientRect();
          const cx = (pts[0].x + pts[1].x) / 2 - rect.left;
          const cy = (pts[0].y + pts[1].y) / 2 - rect.top;

          state.scale = nextScale;
          state.tx = cx - (state.pinchCenterX - state.pinchOriginTx) * ratio;
          state.ty = cy - (state.pinchCenterY - state.pinchOriginTy) * ratio;
          clampTransform();
          applyTransform(false);
        }
      }
    });

    const onPointerEnd = (e) => {
      const wasSingle = state.pointers.size === 1;
      state.pointers.delete(e.pointerId);

      if (wasSingle && state.movedDistance < 10) {
        handleMapTap(e.clientX, e.clientY);
      } else if (state.pointers.size === 1) {
        // Seamlessly continue dragging with remaining finger after pinch
        const remaining = Array.from(state.pointers.values())[0];
        state.dragStartX = remaining.x;
        state.dragStartY = remaining.y;
        state.dragOriginTx = state.tx;
        state.dragOriginTy = state.ty;
      }
    };

    vp.addEventListener('pointerup', onPointerEnd);
    vp.addEventListener('pointercancel', onPointerEnd);

    // Desktop wheel zoom
    vp.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const rect = vp.getBoundingClientRect();
        const vx = e.clientX - rect.left;
        const vy = e.clientY - rect.top;
        const factor = e.deltaY < 0 ? 1.15 : 0.87;
        zoomToPoint(state.scale * factor, vx, vy, false);
      },
      { passive: false }
    );
  }

  /* =========================================================
     9. CANVAS KEEPSAKE BLESSING CARD GENERATOR
     ========================================================= */
  function wrapChineseText(ctx, text, maxWidth) {
    const lines = [];
    let current = '';
    for (const ch of text) {
      const test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = ch;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function generateKeepsakeCard() {
    const canvas = document.createElement('canvas');
    const W = 1080;
    const H = 1440;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Background midnight gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#0b152a');
    bgGrad.addColorStop(0.55, '#132240');
    bgGrad.addColorStop(1, '#081020');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Top artwork preview (cropped nicely from square-scene.jpg)
    const img = el.squareImage;
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      const artH = 620;
      ctx.drawImage(img, 0, Math.round(img.naturalHeight * 0.08), img.naturalWidth, img.naturalHeight * 0.62, 0, 0, W, artH);
      const fadeGrad = ctx.createLinearGradient(0, artH - 220, 0, artH);
      fadeGrad.addColorStop(0, 'rgba(13, 24, 46, 0)');
      fadeGrad.addColorStop(1, '#111f3b');
      ctx.fillStyle = fadeGrad;
      ctx.fillRect(0, artH - 220, W, 220);
      ctx.restore();
    }

    // Subtle snow dots on card
    for (let i = 0; i < 48; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * W, Math.random() * H, 1.5 + Math.random() * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 248, 230, ${0.15 + Math.random() * 0.4})`;
      ctx.fill();
    }

    // Decorative gold inner border
    ctx.strokeStyle = 'rgba(244, 193, 93, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 44, W - 88, H - 88);

    // Top Badge
    ctx.fillStyle = 'rgba(11, 21, 40, 0.72)';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(W / 2 - 220, 82, 440, 58, 29);
    } else {
      ctx.rect(W / 2 - 220, 82, 440, 58);
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 224, 150, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#ffe7a3';
    ctx.font = '600 24px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`🎅 找到圣诞老人 · 用时 ${state.elapsedSeconds} 秒`, W / 2, 119);

    // Card Title
    ctx.fillStyle = '#fff8e7';
    ctx.font = '700 54px "Songti SC", "Noto Serif SC", "STSong", serif';
    ctx.fillText(BLESSING.title, W / 2, 715);

    // Gold divider
    const divGrad = ctx.createLinearGradient(W / 2 - 120, 0, W / 2 + 120, 0);
    divGrad.addColorStop(0, 'rgba(244,193,93,0)');
    divGrad.addColorStop(0.5, '#f4c15d');
    divGrad.addColorStop(1, 'rgba(244,193,93,0)');
    ctx.fillStyle = divGrad;
    ctx.fillRect(W / 2 - 120, 750, 240, 4);

    // Body text
    ctx.fillStyle = 'rgba(253, 246, 231, 0.94)';
    ctx.font = '400 34px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'left';
    let y = 830;
    const textX = 115;
    const maxW = W - 230;
    for (const para of BLESSING.lines) {
      const wrapped = wrapChineseText(ctx, para, maxW);
      for (const line of wrapped) {
        ctx.fillText(line, textX, y);
        y += 56;
      }
      y += 20;
    }

    // All 8/8 Collector Badge & Secret Milk-Tea Note on keepsake card!
    if (state.foundEggs.size >= EASTER_EGGS.length) {
      const boxY = Math.max(y + 8, 1020);
      const boxH = 195;
      ctx.save();
      ctx.fillStyle = 'rgba(244, 193, 93, 0.14)';
      ctx.strokeStyle = 'rgba(255, 224, 150, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(textX, boxY, maxW, boxH, 20);
      } else {
        ctx.rect(textX, boxY, maxW, boxH);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffe7a3';
      ctx.font = '700 28px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${SECRET_REWARD.badge} · 8/8 隐藏彩蛋`, W / 2, boxY + 48);

      ctx.fillStyle = '#fff6dc';
      ctx.font = '400 29px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'left';
      const secretLines = wrapChineseText(ctx, SECRET_REWARD.note, maxW - 60);
      let sy = boxY + 104;
      for (const sline of secretLines) {
        ctx.fillText(sline, textX + 30, sy);
        sy += 46;
      }
      ctx.restore();
    }

    // Signature
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffe7a3';
    ctx.font = '700 40px "Songti SC", "Noto Serif SC", "STSong", serif';
    ctx.fillText(BLESSING.signature, W - 115, H - 155);

    ctx.fillStyle = 'rgba(255, 231, 163, 0.72)';
    ctx.font = '400 26px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(BLESSING.date, W - 115, H - 108);

    try {
      const dataUrl = canvas.toDataURL('image/png');
      el.savedCardImg.src = dataUrl;
      el.btnDownloadCard.href = dataUrl;
      el.modalSave.hidden = false;
    } catch {
      showToast('保存功能请在网页链接（HTTP/HTTPS）下打开使用哦~', 3500);
    }
  }

  /* =========================================================
     10. SCENE TRANSITIONS & EVENT WIRING
     ========================================================= */
  el.btnStart.addEventListener('click', () => {
    audio.startBGM();
    audio.playHint();
    startSquarePreload();
    if (!state.squareReady && el.squareLoading) {
      el.squareLoading.hidden = false;
    }

    el.sceneOpening.classList.remove('scene--active');
    el.sceneGame.hidden = false;
    requestAnimationFrame(() => {
      layoutMap(true);
      el.sceneGame.classList.add('scene--active');
    });

    window.setTimeout(() => {
      el.sceneOpening.hidden = true;
    }, 650);

    state.started = true;
    startTimer();
    showToast('🎭 小心！广场里混了不少假扮圣诞老人、麋鹿和雪人的路人，放大找出真的那位吧~', 4000);
  });

  el.btnHint.addEventListener('click', handleHint);
  el.btnResetView.addEventListener('click', () => {
    audio.playTap();
    layoutMap(true);
  });
  el.btnSound.addEventListener('click', () => audio.toggleMute());

  el.eggCounter.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.playTap();
    renderEggChecklist();
    el.eggPopover.hidden = !el.eggPopover.hidden;
  });

  el.btnCloseEggs.addEventListener('click', () => {
    el.eggPopover.hidden = true;
  });

  el.btnExplore.addEventListener('click', () => {
    audio.playTap();
    if (state.foundModalTimer) {
      clearTimeout(state.foundModalTimer);
      state.foundModalTimer = null;
    }
    state.pointers.clear();
    el.sceneBlessing.hidden = true;
    el.foundSpotlight.hidden = true;
    el.hintRing.hidden = true;
    layoutMap(true);
    showToast('🎄 继续逛逛雪夜广场吧！点中央大圣诞树有惊喜，点顶部「祝福卡」可重看~', 3600);
  });

  el.btnReplay.addEventListener('click', () => {
    audio.playTap();
    resetGame();
  });

  el.btnSaveCard.addEventListener('click', () => {
    audio.playTap();
    generateKeepsakeCard();
  });

  el.btnCloseSave.addEventListener('click', () => {
    el.modalSave.hidden = true;
  });

  el.modalSave.addEventListener('click', (e) => {
    if (e.target === el.modalSave) {
      el.modalSave.hidden = true;
    }
  });

  el.btnCloseStardust.addEventListener('click', () => {
    audio.playTap();
    closeStardustTree();
  });

  el.btnTreeMusic.addEventListener('click', () => {
    audio.toggleMute();
  });

  el.btnTreeTheme.addEventListener('click', () => {
    audio.playTap();
    state.treeThemeIdx = (state.treeThemeIdx + 1) % TREE_THEMES.length;
    const theme = TREE_THEMES[state.treeThemeIdx];
    el.treeThemeLabel.textContent = theme.label;
    postToStardust({ type: 'set-theme', theme: theme.id });
  });

  el.btnTreeFirework.addEventListener('click', () => {
    haptic([15, 160, 15, 160, 22]);
    audio.playEgg();
    postToStardust({ type: 'launch-fireworks' });
  });

  el.stardustFrame.addEventListener('load', () => {
    if (state.stardustOpen) {
      el.stardustFrame.classList.add('stardust-frame--ready');
      const theme = TREE_THEMES[state.treeThemeIdx];
      postToStardust({ type: 'set-theme', theme: theme.id });
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.stardustOpen) {
      closeStardustTree();
    }
  });

  window.addEventListener('resize', () => {
    if (!el.sceneGame.hidden) {
      layoutMap(false);
    }
  });

  // Boot
  initSnow();
  bindViewportEvents();
  preloadImagesProgressively();
})();
