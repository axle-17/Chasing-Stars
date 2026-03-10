
    (() => {
      const canvas = document.getElementById('game');
      const ctx = canvas.getContext('2d', { alpha: true });

      const $ = (id) => document.getElementById(id);

      const startScreen = $('startScreen');
      const howScreen = $('howScreen');
      const gameOverScreen = $('gameOverScreen');
      const gameOverCard = $('gameOverCard');

      const scoreEl = $('score');
      const streakEl = $('streak');
      const bestEl = $('best');
      const difficultyTag = $('difficultyTag');
      const pauseBtn = $('pauseBtn');

      const startBtn = $('startBtn');
      const howBtn = $('howBtn');
      const howBackBtn = $('howBackBtn');
      const howPlayBtn = $('howPlayBtn');

      const restartBtn = $('restartBtn');
      const goHomeBtn = $('goHomeBtn');
      const shareBtn = $('shareBtn');

      const finalScoreEl = $('finalScore');
      const finalBestEl = $('finalBest');
      const finalStarsEl = $('finalStars');
      const deathNoteEl = $('deathNote');

      const soundToggle = $('soundToggle');
      const soundSwitch = $('soundSwitch');
      const soundToggle2 = $('soundToggle2');
      const soundSwitch2 = $('soundSwitch2');

      const comfortToggle = $('comfortToggle');
      const comfortSwitch = $('comfortSwitch');

      const dashTouch = $('dashTouch');
      const pauseTouch = $('pauseTouch');

      const designGrid = $('designGrid');
      const designCards = document.querySelectorAll('.design-card');
      const characterCards = document.querySelectorAll('.char-card');

      const storageKey = 'chasingStarsBest_v2';
      const storageSoundKey = 'chasingStarsSound_v2';
      const storageComfortKey = 'chasingStarsComfort_v2';
      const storageDesignKey = 'chasingStarsDesign_v2';
      const storageCharKey = 'chasingStarsChar_v2'; // selected character

      let W = 1, H = 1, DPR = 1;

      // 10 background designs (unchanged)
      const designs = [
        { bg1: '#0d0b1a', bg2: '#1a1035', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #9400d3 0%, rgba(148,0,211,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #4b0082 0%, rgba(75,0,130,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #ff1493 0%, rgba(255,20,147,0) 50%)', bgGradient: 'linear-gradient(180deg, #0d0b1a, #1a1035)' },
        { bg1: '#001f3f', bg2: '#006994', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #00b7ff 0%, rgba(0,183,255,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #2e8b57 0%, rgba(46,139,87,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #40e0d0 0%, rgba(64,224,208,0) 50%)', bgGradient: 'linear-gradient(180deg, #001f3f, #006994)' },
        { bg1: '#1a3b1a', bg2: '#2e5a2e', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #90ee90 0%, rgba(144,238,144,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #228b22 0%, rgba(34,139,34,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #32cd32 0%, rgba(50,205,50,0) 50%)', bgGradient: 'linear-gradient(180deg, #1a3b1a, #2e5a2e)' },
        { bg1: '#4a4e6b', bg2: '#ff6b6b', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #ff9f7c 0%, rgba(255,159,124,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #ffd93d 0%, rgba(255,217,61,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #ff6b6b 0%, rgba(255,107,107,0) 50%)', bgGradient: 'linear-gradient(180deg, #4a4e6b, #ff6b6b)' },
        { bg1: '#000022', bg2: '#1a1a3a', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #ffd700 0%, rgba(255,215,0,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #c0c0c0 0%, rgba(192,192,192,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #4a4e6b 0%, rgba(74,78,107,0) 50%)', bgGradient: 'linear-gradient(180deg, #000022, #1a1a3a)' },
        { bg1: '#1b4d3d', bg2: '#2a1b4d', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #7cfc00 0%, rgba(124,252,0,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #00fa9a 0%, rgba(0,250,154,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #9370db 0%, rgba(147,112,219,0) 50%)', bgGradient: 'linear-gradient(180deg, #1b4d3d, #2a1b4d)' },
        { bg1: '#0a0a0a', bg2: '#1a0b2e', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #ff00ff 0%, rgba(255,0,255,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #00ffff 0%, rgba(0,255,255,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #ff1493 0%, rgba(255,20,147,0) 50%)', bgGradient: 'linear-gradient(180deg, #0a0a0a, #1a0b2e)' },
        { bg1: '#4b0082', bg2: '#ff1493', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #9400d3 0%, rgba(148,0,211,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #ff69b4 0%, rgba(255,105,180,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #00bfff 0%, rgba(0,191,255,0) 50%)', bgGradient: 'linear-gradient(180deg, #4b0082, #ff1493)' },
        { bg1: '#2c3e50', bg2: '#3498db', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #e74c3c 0%, rgba(231,76,60,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #f1c40f 0%, rgba(241,196,15,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #2ecc71 0%, rgba(46,204,113,0) 50%)', bgGradient: 'linear-gradient(180deg, #2c3e50, #3498db)' },
        { bg1: '#1a2f3f', bg2: '#2c3e50', gradient1: 'radial-gradient(1200px 800px at 20% 10%, #3498db 0%, rgba(52,152,219,0) 55%)', gradient2: 'radial-gradient(1000px 700px at 80% 20%, #9b59b6 0%, rgba(155,89,182,0) 55%)', gradient3: 'radial-gradient(900px 700px at 50% 80%, #e67e22 0%, rgba(230,126,34,0) 50%)', bgGradient: 'linear-gradient(180deg, #1a2f3f, #2c3e50)' }
      ];

      // Character selection (default worm)
      let selectedCharacter = 'worm'; // worm, dragon, orb, robot, ghost

      function loadCharPref() {
        const saved = localStorage.getItem(storageCharKey);
        if (saved && ['worm','dragon','orb','robot','ghost'].includes(saved)) {
          selectedCharacter = saved;
        } else {
          selectedCharacter = 'worm';
        }
        updateCharSelectionUI();
      }
      function saveCharPref(char) {
        localStorage.setItem(storageCharKey, char);
      }
      function updateCharSelectionUI() {
        characterCards.forEach(card => {
          const char = card.dataset.char;
          if (char === selectedCharacter) card.classList.add('selected');
          else card.classList.remove('selected');
        });
      }

      // Character click handlers
      characterCards.forEach(card => {
        card.addEventListener('click', () => {
          const char = card.dataset.char;
          if (char) {
            selectedCharacter = char;
            saveCharPref(char);
            updateCharSelectionUI();
            if (soundOn) { ensureAudio(); tone({freq: 440, dur: 0.05, gain: 0.15}); }
          }
        });
      });

      let currentDesign = 0;
      function loadDesignPref() {
        const saved = localStorage.getItem(storageDesignKey);
        if (saved !== null) { currentDesign = parseInt(saved) || 0; if (currentDesign >= designs.length) currentDesign = 0; }
        updateDesignSelection(); applyDesignToBody();
      }
      function saveDesignPref(designIndex) { localStorage.setItem(storageDesignKey, designIndex.toString()); }
      function updateDesignSelection() { designCards.forEach((card, index) => { if (index === currentDesign) card.classList.add('selected'); else card.classList.remove('selected'); }); }
      function applyDesignToBody() {
        const design = designs[currentDesign];
        document.body.style.background = `${design.gradient1}, ${design.gradient2}, ${design.gradient3}, ${design.bgGradient}`;
        document.documentElement.style.setProperty('--bg1', design.bg1);
        document.documentElement.style.setProperty('--bg2', design.bg2);
      }

      designCards.forEach((card, idx) => {
        card.addEventListener('click', () => {
          currentDesign = idx; saveDesignPref(idx); updateDesignSelection(); applyDesignToBody();
          if (soundOn) { ensureAudio(); tone({freq: 440, dur: 0.05, gain: 0.15}); }
        });
      });

      function resize() {
        DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
        W = Math.floor(window.innerWidth);
        H = Math.floor(window.innerHeight);
        canvas.width = Math.floor(W * DPR);
        canvas.height = Math.floor(H * DPR);
        canvas.style.width = W + 'px';
        canvas.style.height = H + 'px';
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      }
      window.addEventListener('resize', resize, { passive: true });
      resize();

      // --- Audio (unchanged) ---
      let audioCtx = null;
      let masterGain = null;
      let soundOn = true;
      let themeOsc1, themeOsc2, themeLFO, themeGain, themeFilter;
      let themeInterval = null;

      function loadPrefs() {
        const b = +localStorage.getItem(storageKey) || 0;
        const s = localStorage.getItem(storageSoundKey);
        const c = localStorage.getItem(storageComfortKey);
        best = b;
        soundOn = (s === null) ? true : (s === '1');
        comfortMode = (c === '1');
        updateSoundUI();
        updateComfortUI();
        bestEl.textContent = best;
        loadDesignPref();
        loadCharPref(); // load character preference
      }

      function ensureAudio() {
        if (!soundOn) return;
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          masterGain = audioCtx.createGain();
          masterGain.gain.value = 0.35;
          masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(()=>{});
      }

      function startTheme() { /* same as original (kept minimal) */
        if (!soundOn || !audioCtx || state !== State.PLAY) return;
        stopTheme();
        themeGain = audioCtx.createGain(); themeGain.gain.value = 0.12;
        themeFilter = audioCtx.createBiquadFilter(); themeFilter.type = 'lowpass'; themeFilter.frequency.value = 1200;
        themeGain.connect(themeFilter); themeFilter.connect(masterGain);
        themeLFO = audioCtx.createOscillator(); themeLFO.frequency.value = 0.3;
        const lfoGain = audioCtx.createGain(); lfoGain.gain.value = 500;
        themeLFO.connect(lfoGain); lfoGain.connect(themeFilter.frequency);
        themeLFO.start();
        let step = 0; const notes = [261.63, 329.63, 392.00, 466.16];
        themeInterval = setInterval(() => {
          if (!soundOn || state !== State.PLAY || !audioCtx) return;
          ensureAudio(); if (!themeGain) return;
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain();
          osc.type = 'triangle';
          let baseFreq = notes[step % 4];
          let pitchShift = Math.min(50, rawDifficulty * 2);
          osc.frequency.value = baseFreq * Math.pow(2, pitchShift / 1200);
          gain.gain.setValueAtTime(0.0001, now); gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02); gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          osc.connect(gain); gain.connect(themeGain);
          osc.start(now); osc.stop(now + 0.26);
          step++;
        }, 320);
      }
      function stopTheme() { if (themeInterval) { clearInterval(themeInterval); themeInterval = null; } if (themeLFO) { try { themeLFO.stop(); } catch(e){} themeLFO = null; } themeGain = null; themeFilter = null; }

      function soundStar(pan = 0) { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t = audioCtx.currentTime; const osc = audioCtx.createOscillator(); const g = audioCtx.createGain(); osc.type = 'sine'; osc.frequency.setValueAtTime(820, t); osc.frequency.exponentialRampToValueAtTime(1280, t + 0.09); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; if(p){ p.pan.setValueAtTime(pan, t); osc.connect(g); g.connect(p); p.connect(masterGain); } else { osc.connect(g); g.connect(masterGain); } osc.start(t); osc.stop(t + 0.13); }
      function soundSlow(pan = 0) { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t = audioCtx.currentTime; const osc = audioCtx.createOscillator(); const g = audioCtx.createGain(); osc.type = 'triangle'; osc.frequency.setValueAtTime(300, t); osc.frequency.exponentialRampToValueAtTime(150, t + 0.15); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.28, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; if(p){ p.pan.setValueAtTime(pan, t); osc.connect(g); g.connect(p); p.connect(masterGain); } else { osc.connect(g); g.connect(masterGain); } osc.start(t); osc.stop(t + 0.19); noiseBurst({dur:0.08, gain:0.12, pan}); }
      function soundSpike() { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t = audioCtx.currentTime; const osc = audioCtx.createOscillator(); const g = audioCtx.createGain(); osc.type = 'sawtooth'; osc.frequency.setValueAtTime(220, t); osc.frequency.exponentialRampToValueAtTime(110, t + 0.08); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.38, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; if(p){ p.pan.setValueAtTime(0, t); osc.connect(g); g.connect(p); p.connect(masterGain); } else { osc.connect(g); g.connect(masterGain); } osc.start(t); osc.stop(t + 0.15); noiseBurst({dur:0.1, gain:0.3}); }
      function soundInvincible(pan = 0) { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t = audioCtx.currentTime; const osc = audioCtx.createOscillator(); const g = audioCtx.createGain(); osc.type = 'sine'; osc.frequency.setValueAtTime(540, t); osc.frequency.exponentialRampToValueAtTime(980, t + 0.12); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.34, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; if(p){ p.pan.setValueAtTime(pan, t); osc.connect(g); g.connect(p); p.connect(masterGain); } else { osc.connect(g); g.connect(masterGain); } osc.start(t); osc.stop(t + 0.21); }
      function soundChrono(pan = 0) { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t = audioCtx.currentTime; const osc1 = audioCtx.createOscillator(); const osc2 = audioCtx.createOscillator(); const g = audioCtx.createGain(); osc1.type = 'sawtooth'; osc2.type = 'triangle'; osc1.frequency.value = 220; osc2.frequency.value = 443; osc1.detune.value = -30; osc2.detune.value = 45; const gain1 = audioCtx.createGain(); const gain2 = audioCtx.createGain(); gain1.gain.value = 0.2; gain2.gain.value = 0.15; osc1.connect(gain1); osc2.connect(gain2); gain1.connect(g); gain2.connect(g); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; if(p){ p.pan.setValueAtTime(pan, t); g.connect(p); p.connect(masterGain); } else { g.connect(masterGain); } osc1.start(t); osc2.start(t); osc1.stop(t+0.22); osc2.stop(t+0.22); noiseBurst({dur:0.12, gain:0.15, pan}); }
      function tone({ type='sine', freq=440, dur=0.08, gain=0.6, slide=0, pan=0 }) { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t0 = audioCtx.currentTime; const osc = audioCtx.createOscillator(); const g = audioCtx.createGain(); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; osc.type = type; osc.frequency.setValueAtTime(freq, t0); if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); if (p) { p.pan.setValueAtTime(pan, t0); osc.connect(g); g.connect(p); p.connect(masterGain); } else { osc.connect(g); g.connect(masterGain); } osc.start(t0); osc.stop(t0 + dur + 0.02); }
      function noiseBurst({ dur=0.12, gain=0.35, pan=0 }) { if (!soundOn) return; ensureAudio(); if (!audioCtx) return; const t0 = audioCtx.currentTime; const bufferSize = Math.floor(audioCtx.sampleRate * dur); const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate); const data = buffer.getChannelData(0); for (let i=0;i<bufferSize;i++){ const x = i / bufferSize; data[i] = (Math.random()*2-1) * (1 - x) * (1 - x); } const src = audioCtx.createBufferSource(); src.buffer = buffer; const filter = audioCtx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 1800; const g = audioCtx.createGain(); g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); const p = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null; if (p) { p.pan.setValueAtTime(pan, t0); src.connect(filter); filter.connect(g); g.connect(p); p.connect(masterGain); } else { src.connect(filter); filter.connect(g); g.connect(masterGain); } src.start(t0); src.stop(t0 + dur + 0.02); }

      function updateSoundUI() { const on = soundOn; soundSwitch.classList.toggle('on', on); soundSwitch2.classList.toggle('on', on); localStorage.setItem(storageSoundKey, on ? '1' : '0'); if (!on) stopTheme(); else if (state === State.PLAY && on) startTheme(); }
      function setSound(on) { soundOn = !!on; updateSoundUI(); if (soundOn) { ensureAudio(); tone({freq: 660, dur: 0.06, gain: 0.35, slide: 220}); } else stopTheme(); }
      function updateComfortUI() { comfortSwitch.classList.toggle('on', comfortMode); localStorage.setItem(storageComfortKey, comfortMode ? '1' : '0'); }
      function setComfort(on) { comfortMode = !!on; updateComfortUI(); tone({freq: comfortMode ? 520 : 320, dur: 0.06, gain: 0.28, slide: comfortMode ? 140 : -80}); }

      // --- Game State ---
      const State = { START:0, HOW:1, PLAY:2, PAUSE:3, OVER:4 };
      let state = State.START;

      let best = 0;
      let comfortMode = false;

      let time = 0;
      let dtSmoothed = 1/60;

      // Player object (common)
      const player = {
        x: 0, y: 0,
        vx: 0, vy: 0,
        r: 14,
        invuln: 0,
        invincibleTimer: 0,
        dashCD: 0,
        dashCharge: 1,
        facingX: 1,
        facingY: 0,
        wiggle: 0,    // for worm/ghost etc
        wingPhase: 0  // for dragon
      };

      let shakeIntensity = 0;
      let isTouch = false;
      let pointerActive = false;
      let pointerX = 0, pointerY = 0;
      let dragVecX = 0, dragVecY = 0;

      let score = 0;
      let streak = 0;
      let starsCollected = 0;
      let rawDifficulty = 0;
      let timeScale = 1;
      let slowTimer = 0;
      let chronoFreezeTimer = 0;

      const stars = [];
      const spikes = [];
      const slows = [];
      const invincibleStars = [];
      const chronoStars = [];
      const particles = [];

      function rand(a,b){ return a + Math.random()*(b-a); }
      function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
      function len(x,y){ return Math.hypot(x,y); }

      function spawnStar() { const margin = 40; const x = rand(margin, W - margin); const y = rand(margin + 70, H - margin - 70); const r = comfortMode ? rand(10, 13) : rand(9, 12); stars.push({ x, y, r, t: rand(0, 10), kind:'star', pulse: rand(0, Math.PI*2) }); }
      function spawnInvincibleStar() { if (invincibleStars.length >= 1) return; const margin = 60; const x = rand(margin, W - margin); const y = rand(margin + 80, H - margin - 80); const r = comfortMode ? 16 : 14; invincibleStars.push({ x, y, r, t: rand(0, 10), pulse: rand(0, Math.PI*2) }); }
      function spawnChronoStar() { if (chronoStars.length >= 1) return; const margin = 60; const x = rand(margin, W - margin); const y = rand(margin + 80, H - margin - 80); const r = comfortMode ? 16 : 14; chronoStars.push({ x, y, r, t: rand(0, 10), pulse: rand(0, Math.PI*2) }); }
      function spawnSlow() { const margin = 50; const x = rand(margin, W - margin); const y = rand(margin + 70, H - margin - 70); const r = comfortMode ? rand(14, 18) : rand(13, 17); slows.push({ x, y, r, t: rand(0, 10), kind:'slow' }); }
      function spawnSpike() { const side = Math.floor(rand(0,4)); let x,y, vx, vy; let base = comfortMode ? 110 : 130; let speed = base + rawDifficulty * 5.5; if (speed > 480 && !comfortMode) speed = Math.min(680, speed); if (side===0){ x = -30; y = rand(40, H-40); vx = speed; vy = rand(-60,60); } if (side===1){ x = W+30; y = rand(40, H-40); vx = -speed; vy = rand(-60,60); } if (side===2){ x = rand(40, W-40); y = -30; vx = rand(-60,60); vy = speed; } if (side===3){ x = rand(40, W-40); y = H+30; vx = rand(-60,60); vy = -speed; } const r = comfortMode ? rand(11, 15) : rand(10, 14); const rot = rand(0, Math.PI*2); const spin = rand(-2.2, 2.2); spikes.push({ x,y,vx,vy,r,rot,spin, t:0, kind:'spike' }); }
      function burst(x,y, color, n=16, power=1) { for (let i=0;i<n;i++){ const a = rand(0, Math.PI*2); const sp = rand(60, 260) * power; particles.push({ x,y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, r: rand(1.2, 3.2), life: rand(0.35, 0.75), max: 1, color, glow: rand(8, 18) }); } }

      function resetRun() {
        score = 0; streak = 0; starsCollected = 0; rawDifficulty = 0; timeScale = 1; slowTimer = 0; chronoFreezeTimer = 0; time = 0;
        stars.length = 0; spikes.length = 0; slows.length = 0; invincibleStars.length = 0; chronoStars.length = 0; particles.length = 0;
        player.x = W * 0.5; player.y = H * 0.55; player.vx = 0; player.vy = 0; player.invuln = 0; player.invincibleTimer = 0; player.dashCD = 0; player.dashCharge = 1; player.facingX = 1; player.facingY = 0; player.wiggle = 0; player.wingPhase = 0;
        shakeIntensity = 0;
        for (let i=0;i<4;i++) spawnStar(); for (let i=0;i<2;i++) spawnSpike(); if (Math.random() < 0.8) spawnSlow();
        updateHUD(); stopTheme(); if (soundOn) startTheme();
      }

      function updateHUD() { scoreEl.textContent = Math.floor(score); streakEl.textContent = streak; bestEl.textContent = best; let disp = Math.floor(rawDifficulty * 10) / 10; if (difficultyTag) difficultyTag.innerText = `diff ${disp}`; }
      function show(el){ el.classList.remove('hidden'); } function hide(el){ el.classList.add('hidden'); }

      function setState(s) {
        state = s;
        if (s === State.START) { show(startScreen); hide(howScreen); hide(gameOverScreen); hide(pauseBtn); dashTouch.classList.add('hidden'); pauseTouch.classList.add('hidden'); stopTheme(); }
        if (s === State.HOW) { hide(startScreen); show(howScreen); hide(gameOverScreen); hide(pauseBtn); stopTheme(); }
        if (s === State.PLAY) { hide(startScreen); hide(howScreen); hide(gameOverScreen); show(pauseBtn); pauseBtn.textContent = 'Pause'; if (isTouch) { dashTouch.classList.remove('hidden'); pauseTouch.classList.remove('hidden'); } if (soundOn) startTheme(); }
        if (s === State.PAUSE) { show(pauseBtn); pauseBtn.textContent = 'Resume'; stopTheme(); }
        if (s === State.OVER) { hide(startScreen); hide(howScreen); show(gameOverScreen); hide(pauseBtn); dashTouch.classList.add('hidden'); pauseTouch.classList.add('hidden'); stopTheme(); }
      }

      function gameOver(reason) {
        tone({type:'sawtooth', freq: 240, dur: 0.16, gain: 0.35, slide: -120}); noiseBurst({dur: 0.16, gain: 0.35}); burst(player.x, player.y, 'rgba(255,107,138,0.95)', 44, 1.1); shakeIntensity = 10;
        setState(State.OVER);
        finalScoreEl.textContent = Math.floor(score); finalStarsEl.textContent = starsCollected;
        if (score > best) { best = Math.floor(score); localStorage.setItem(storageKey, String(best)); } finalBestEl.textContent = best;
        updateHUD();
        deathNoteEl.textContent = reason === 'spike' ? 'Chrono fracture freezes spikes – grab cyan star!' : 'Endless escalation – how far can you go?';
        gameOverCard.classList.remove('shake'); void gameOverCard.offsetWidth; gameOverCard.classList.add('shake');
      }

      // Input (unchanged)
      const keys = new Set();
      function onKey(e, down) { const k = e.key; if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','W','A','S','D',' ' ,'p','P','Escape'].includes(k)) e.preventDefault(); if (down) keys.add(k); else keys.delete(k); if (down && (k === 'p' || k === 'P' || k === 'Escape')) { if (state === State.PLAY) setState(State.PAUSE); else if (state === State.PAUSE) setState(State.PLAY); } if (down && k === ' ') { if (state === State.PLAY) doDash(); } }
      window.addEventListener('keydown', (e)=>onKey(e,true), { passive:false }); window.addEventListener('keyup', (e)=>onKey(e,false), { passive:false });
      function setPointerFromEvent(e) { const rect = canvas.getBoundingClientRect(); const x = (e.clientX - rect.left); const y = (e.clientY - rect.top); pointerX = x; pointerY = y; }
      canvas.addEventListener('pointerdown', (e) => { isTouch = (e.pointerType === 'touch' || e.pointerType === 'pen'); if (state === State.START) return; if (state === State.OVER || state === State.HOW) return; if (state === State.PAUSE) { setState(State.PLAY); return; } pointerActive = true; canvas.setPointerCapture(e.pointerId); setPointerFromEvent(e); ensureAudio(); }, { passive:false });
      canvas.addEventListener('pointermove', (e) => { if (!pointerActive) return; setPointerFromEvent(e); }, { passive:true });
      canvas.addEventListener('pointerup', (e) => { pointerActive = false; dragVecX = dragVecY = 0; }, { passive:true });
      dashTouch.addEventListener('pointerdown', (e) => { e.preventDefault(); ensureAudio(); if (state===State.PLAY) doDash(); }, { passive:false });
      pauseTouch.addEventListener('pointerdown', (e) => { e.preventDefault(); if (state===State.PLAY) setState(State.PAUSE); else if (state===State.PAUSE) setState(State.PLAY); }, { passive:false });
      pauseBtn.addEventListener('click', () => { if (state === State.PLAY) setState(State.PAUSE); else if (state === State.PAUSE) setState(State.PLAY); });

      startBtn.addEventListener('click', () => { ensureAudio(); resetRun(); setState(State.PLAY); tone({freq: 660, dur: 0.07, gain: 0.35, slide: 220}); });
      howBtn.addEventListener('click', () => { ensureAudio(); setState(State.HOW); tone({freq: 520, dur: 0.06, gain: 0.25, slide: 80}); });
      howBackBtn.addEventListener('click', () => { ensureAudio(); setState(State.START); tone({freq: 420, dur: 0.06, gain: 0.22, slide: -60}); });
      howPlayBtn.addEventListener('click', () => { ensureAudio(); resetRun(); setState(State.PLAY); tone({freq: 660, dur: 0.07, gain: 0.35, slide: 220}); });
      restartBtn.addEventListener('click', () => { ensureAudio(); resetRun(); setState(State.PLAY); tone({freq: 720, dur: 0.08, gain: 0.32, slide: 160}); });
      goHomeBtn.addEventListener('click', () => { ensureAudio(); setState(State.START); tone({freq: 520, dur: 0.07, gain: 0.24, slide: -120}); });
      shareBtn.addEventListener('click', async () => { ensureAudio(); const text = `I scored ${Math.floor(score)} as a ${selectedCharacter} (difficulty ${Math.floor(rawDifficulty*10)/10})! Can you beat my best of ${best}?`; tone({freq: 600, dur: 0.06, gain: 0.2, slide: 100}); try{ if (navigator.share) await navigator.share({ title: 'Chasing Stars', text }); else { await navigator.clipboard.writeText(text); deathNoteEl.textContent = 'Copied!'; tone({freq: 880, dur: 0.06, gain: 0.22, slide: 120}); } } catch(e){} });

      function hookToggle(el, cb) { el.addEventListener('click', (e)=>{ e.preventDefault(); ensureAudio(); cb(); }, { passive:false }); el.addEventListener('pointerdown', (e)=>{ e.preventDefault(); }, { passive:false }); }
      hookToggle(soundToggle, ()=> setSound(!soundOn)); hookToggle(soundToggle2, ()=> setSound(!soundOn)); hookToggle(comfortToggle, ()=> setComfort(!comfortMode));

      function doDash() {
        if (player.dashCD > 0) { tone({freq: 220, dur: 0.05, gain: 0.15, slide: -40}); return; }
        let dx = player.facingX, dy = player.facingY; const l = Math.hypot(dx,dy) || 1; dx/=l; dy/=l;
        let dashSpeed = comfortMode ? 520 : (620 + rawDifficulty * 3); player.vx += dx * dashSpeed; player.vy += dy * dashSpeed;
        let cdBase = comfortMode ? 0.85 : (0.92 + rawDifficulty * 0.018); if (cdBase > 1.6 && !comfortMode) cdBase = Math.min(1.9, cdBase); player.dashCD = cdBase; player.invuln = Math.max(player.invuln, 0.13); player.dashCharge = 0;
        tone({type:'triangle', freq: 620, dur: 0.08, gain: 0.38, slide: 220, pan: clamp(dx, -0.8, 0.8)}); noiseBurst({dur: 0.08, gain: 0.2, pan: clamp(dx, -0.8, 0.8)}); burst(player.x, player.y, 'rgba(122,167,255,0.9)', 16, 0.9);
      }

      function updateDifficulty() { rawDifficulty = (score / 160) + (time * 0.02); if (comfortMode) rawDifficulty = Math.min(9, rawDifficulty); }
      let streakTimer = 1.8;
      function step(dt) {
        if (state !== State.PLAY) return;
        dt = clamp(dt, 0, 0.05); dtSmoothed = dtSmoothed*0.9 + dt*0.1;
        updateDifficulty();
        if (slowTimer > 0) { slowTimer -= dt; timeScale = 0.62; if (slowTimer <= 0) { timeScale = 1; tone({type:'sine', freq: 520, dur: 0.07, gain: 0.18, slide: 90}); } } else timeScale = 1;
        if (chronoFreezeTimer > 0) chronoFreezeTimer -= dt;

        const tdt = dt * timeScale;
        time += tdt;
        player.wiggle += tdt * 25;
        player.wingPhase += tdt * 20;

        let ax = 0, ay = 0;
        const up = keys.has('ArrowUp') || keys.has('w') || keys.has('W');
        const down = keys.has('ArrowDown') || keys.has('s') || keys.has('S');
        const left = keys.has('ArrowLeft') || keys.has('a') || keys.has('A');
        const right = keys.has('ArrowRight') || keys.has('d') || keys.has('D');
        if (up) ay -= 1; if (down) ay += 1; if (left) ax -= 1; if (right) ax += 1;

        if (pointerActive) {
          const dx = pointerX - player.x; const dy = pointerY - player.y; const d = Math.hypot(dx,dy); const maxD = 160; const s = clamp(d / maxD, 0, 1); dragVecX = (dx / (d||1)) * s; dragVecY = (dy / (d||1)) * s; ax += dragVecX * 1.25; ay += dragVecY * 1.25;
        }
        let al = Math.hypot(ax,ay); if (al > 1) { ax/=al; ay/=al; }
        if (al > 0.001) { player.facingX = ax; player.facingY = ay; } else { const vl = Math.hypot(player.vx, player.vy); if (vl > 10) { player.facingX = player.vx/vl; player.facingY = player.vy/vl; } }

        const accel = (comfortMode ? 1200 : 1400); let maxSpeed = (comfortMode ? 360 : 400) + rawDifficulty * 14; if (maxSpeed > 800 && !comfortMode) maxSpeed = 800;
        player.vx += ax * accel * tdt; player.vy += ay * accel * tdt;
        let damping = comfortMode ? 0.86 : (0.84 - rawDifficulty*0.002); if (damping < 0.70) damping = 0.70; const dampPow = Math.pow(damping, tdt*60); player.vx *= dampPow; player.vy *= dampPow;
        const sp = Math.hypot(player.vx, player.vy); if (sp > maxSpeed) { const k = maxSpeed / sp; player.vx *= k; player.vy *= k; }
        player.x += player.vx * tdt; player.y += player.vy * tdt;

        const padTop = 62, padBottom = 62; const minX = player.r + 10, maxX = W - player.r - 10; const minY = player.r + padTop, maxY = H - player.r - padBottom;
        if (player.x < minX){ player.x = minX; player.vx = Math.abs(player.vx)*0.55; } if (player.x > maxX){ player.x = maxX; player.vx = -Math.abs(player.vx)*0.55; } if (player.y < minY){ player.y = minY; player.vy = Math.abs(player.vy)*0.55; } if (player.y > maxY){ player.y = maxY; player.vy = -Math.abs(player.vy)*0.55; }

        player.invuln = Math.max(0, player.invuln - tdt); player.invincibleTimer = Math.max(0, player.invincibleTimer - tdt); player.dashCD = Math.max(0, player.dashCD - tdt);
        let cdMax = comfortMode ? 0.85 : (0.92 + rawDifficulty*0.018); if (cdMax > 1.9 && !comfortMode) cdMax = 1.9; player.dashCharge = 1 - (player.dashCD / cdMax);
        shakeIntensity *= 0.92;

        if (stars.length < (comfortMode?4:3)) spawnStar(); if (Math.random() < 0.0015 && invincibleStars.length < 1) spawnInvincibleStar(); if (Math.random() < 0.0018 && chronoStars.length < 1) spawnChronoStar();
        let spikeCap = 4 + Math.floor(rawDifficulty * 0.9); if (comfortMode) spikeCap = Math.min(8, spikeCap); if (spikes.length < spikeCap && Math.random() < (0.015 + rawDifficulty*0.0025)) spawnSpike();
        if (slows.length < 1 && Math.random() < 0.0025) spawnSlow(); if (Math.random() < (0.0007 + rawDifficulty*0.0004) && slows.length < 2) spawnSlow();

        for (let i=spikes.length-1;i>=0;i--){
          const s = spikes[i]; s.t += tdt;
          if (chronoFreezeTimer <= 0) {
            s.x += s.vx * tdt; s.y += s.vy * tdt; s.rot += s.spin * tdt;
            if (!comfortMode && rawDifficulty > 3) { const hx = player.x - s.x, hy = player.y - s.y; const hl = Math.hypot(hx,hy) || 1; const steer = Math.min(15, (rawDifficulty - 2) * 2.0); s.vx += (hx/hl) * steer * tdt * 10; s.vy += (hy/hl) * steer * tdt * 10; }
            else if (comfortMode && rawDifficulty > 7) { const hx = player.x - s.x, hy = player.y - s.y; const hl = Math.hypot(hx,hy) || 1; s.vx += (hx/hl) * 5 * tdt * 7; s.vy += (hy/hl) * 5 * tdt * 7; }
          }
          if (s.x < -200 || s.x > W+200 || s.y < -200 || s.y > H+200) spikes.splice(i,1);
        }

        for (let i=stars.length-1;i>=0;i--){ const st = stars[i]; const d = Math.hypot(player.x - st.x, player.y - st.y); if (d < player.r + st.r) { stars.splice(i,1); starsCollected++; const streakMult = (streak >= 8) ? 2.5 : (streak >= 4 ? 1.7 : 1.0); score += 10 * streakMult + rawDifficulty * 0.5; streak = Math.min(50, streak + 1); soundStar(clamp((st.x/W)*2-1, -0.9, 0.9)); burst(st.x, st.y, 'rgba(71,230,166,0.95)', 22, 1.0); } }
        for (let i=invincibleStars.length-1;i>=0;i--){ const ist = invincibleStars[i]; const d = Math.hypot(player.x - ist.x, player.y - ist.y); if (d < player.r + ist.r) { invincibleStars.splice(i,1); player.invincibleTimer = comfortMode ? 2.8 : 2.2; score += 20; streak = Math.min(50, streak + 2); soundInvincible(clamp((ist.x/W)*2-1, -0.9, 0.9)); burst(ist.x, ist.y, 'rgba(179,157,219,0.95)', 30, 1.2); shakeIntensity = 12; } }
        for (let i=chronoStars.length-1;i>=0;i--){ const cst = chronoStars[i]; const d = Math.hypot(player.x - cst.x, player.y - cst.y); if (d < player.r + cst.r) { chronoStars.splice(i,1); chronoFreezeTimer = comfortMode ? 2.5 : 2.0; score += 25; streak = Math.min(50, streak + 2); soundChrono(clamp((cst.x/W)*2-1, -0.9, 0.9)); burst(cst.x, cst.y, 'rgba(0,188,212,0.95)', 30, 1.3); shakeIntensity = 8; } }
        for (let i=slows.length-1;i>=0;i--){ const sl = slows[i]; const d = Math.hypot(player.x - sl.x, player.y - sl.y); if (d < player.r + sl.r) { slows.splice(i,1); let baseSlow = comfortMode ? 2.8 : (2.4 - rawDifficulty*0.05); if (baseSlow < 0.7) baseSlow = 0.7; slowTimer = baseSlow; score += 5; streak = Math.min(50, streak + 1); soundSlow(clamp((sl.x/W)*2-1, -0.9, 0.9)); burst(sl.x, sl.y, 'rgba(255,213,106,0.95)', 26, 1.0); } }

        if (player.invincibleTimer <= 0 && player.invuln <= 0) { for (let i=0;i<spikes.length;i++){ const spk = spikes[i]; const d = Math.hypot(player.x - spk.x, player.y - spk.y); if (d < player.r + spk.r*0.95) { soundSpike(); gameOver('spike'); return; } } }

        streakTimer -= tdt; if (streakTimer <= 0) { if (streak > 0) streak = Math.max(0, streak - 1); streakTimer = (comfortMode ? 2.0 : 1.6) - Math.min(1.0, rawDifficulty*0.04); }

        for (let i=particles.length-1;i>=0;i--){ const p = particles[i]; p.life -= tdt; p.x += p.vx * tdt; p.y += p.vy * tdt; p.vx *= Math.pow(0.90, tdt*60); p.vy *= Math.pow(0.90, tdt*60); if (p.life <= 0) particles.splice(i,1); }
        score += tdt * (2.0 + rawDifficulty*0.3);
        if (score > best) { best = Math.floor(score); bestEl.textContent = best; }
        updateHUD();
      }

      // ========== CHARACTER DRAWING FUNCTIONS ==========
      function drawWormAstronaut(x, y, r, facingX, facingY, invincible, wiggle) {
        ctx.save(); ctx.translate(x, y); 
        let angle = Math.atan2(facingY, facingX); ctx.rotate(angle);
        ctx.shadowColor = invincible ? 'rgba(255,255,200,0.9)' : 'rgba(200,220,255,0.7)'; ctx.shadowBlur = invincible ? 28 : 18;
        ctx.fillStyle = invincible ? 'rgba(255,255,240,1)' : 'rgba(230,245,255,1)';
        ctx.beginPath(); ctx.ellipse(0, 0, r*1.1, r*1.0, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(30,60,90,0.9)'; ctx.beginPath(); ctx.ellipse(r*0.4, -r*0.1, r*0.5, r*0.35, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(r*0.5, -r*0.15, r*0.15, r*0.1, 0, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#aaa'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, r*0.6, r*0.8, r*0.2, 0, 0, Math.PI*2); ctx.stroke();
        ctx.fillStyle = invincible ? '#ffe68f' : '#d4a76a';
        for (let i = 0; i < 3; i++) { let ox = -r*0.5 + i * r*0.5; let wy = Math.sin(wiggle + i * 1.5) * r*0.15; ctx.beginPath(); ctx.ellipse(ox, wy - r*0.1, r*0.3, r*0.2, 0, 0, Math.PI*2); ctx.fill(); }
        ctx.fillStyle = invincible ? '#ffdb9f' : '#b38b5a';
        ctx.beginPath(); ctx.ellipse(r*0.2, -r*0.25 + Math.sin(wiggle)*r*0.1, r*0.25, r*0.2, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(r*0.3, -r*0.35, r*0.07, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'white'; ctx.beginPath(); ctx.arc(r*0.32, -r*0.38, r*0.03, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = '#ccc'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-r*0.2, -r*0.8); ctx.lineTo(-r*0.4, -r*1.1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(r*0.2, -r*0.8); ctx.lineTo(r*0.4, -r*1.1); ctx.stroke();
        ctx.fillStyle = '#ffaa55'; ctx.beginPath(); ctx.arc(-r*0.4, -r*1.2, r*0.1, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(r*0.4, -r*1.2, r*0.1, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#6688aa'; ctx.beginPath(); ctx.ellipse(-r*0.8, r*0.2, r*0.5, r*0.4, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#aaccff'; ctx.beginPath(); ctx.ellipse(-r*0.9, r*0.4, r*0.2, r*0.5, 0, 0, Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(122,167,255,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r + 7, -Math.PI/2, -Math.PI/2 + Math.PI*2*player.dashCharge); ctx.stroke();
        if (player.invuln > 0 || player.invincibleTimer > 0) { ctx.globalAlpha = 0.55 + 0.35*Math.sin(time*30); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(0, 0, r+14, 0, Math.PI*2); ctx.stroke(); }
        ctx.restore();
      }

      function drawDragon(x, y, r, facingX, facingY, invincible, wingPhase) {
        ctx.save(); ctx.translate(x, y); 
        let angle = Math.atan2(facingY, facingX); ctx.rotate(angle);
        ctx.shadowColor = invincible ? 'rgba(255,215,0,0.9)' : 'rgba(200,80,20,0.8)'; ctx.shadowBlur = invincible ? 30 : 18;
        ctx.fillStyle = invincible ? 'rgba(255,220,130,1)' : 'rgba(220,120,40,1)';
        ctx.beginPath(); ctx.ellipse(0, 0, r*1.3, r*0.9, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = invincible ? 'rgba(255,240,180,1)' : 'rgba(250,180,100,1)';
        ctx.beginPath(); ctx.ellipse(-r*0.2, r*0.2, r*0.9, r*0.6, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = invincible ? 'rgba(255,200,100,0.9)' : 'rgba(180,90,30,0.9)';
        ctx.shadowBlur = 15;
        ctx.save(); ctx.translate(-r*0.7, -r*0.3); ctx.rotate(Math.sin(wingPhase) * 0.5 - 0.3); ctx.beginPath(); ctx.ellipse(0, -r*0.6, r*1.2, r*0.6, 0.2, 0, Math.PI*2); ctx.fill(); ctx.restore();
        ctx.save(); ctx.translate(r*0.7, -r*0.3); ctx.rotate(-Math.sin(wingPhase) * 0.5 + 0.3); ctx.beginPath(); ctx.ellipse(0, -r*0.6, r*1.2, r*0.6, -0.2, 0, Math.PI*2); ctx.fill(); ctx.restore();
        ctx.fillStyle = invincible ? 'rgba(220,140,60,1)' : 'rgba(160,70,20,1)';
        ctx.save(); ctx.translate(-r*1.2, 0); ctx.rotate(Math.sin(wingPhase*0.5) * 0.4 + 0.1); ctx.beginPath(); ctx.ellipse(-r*0.8, 0, r*1.0, r*0.35, 0, 0, Math.PI*2); ctx.fill(); ctx.restore();
        ctx.fillStyle = '#6b4226'; ctx.beginPath(); ctx.moveTo(-r*1.8, -r*0.2); ctx.lineTo(-r*2.2, 0); ctx.lineTo(-r*1.8, r*0.2); ctx.fill();
        ctx.fillStyle = invincible ? '#ffaa55' : '#b85e2e'; ctx.beginPath(); ctx.ellipse(r*0.9, -r*0.1, r*0.7, r*0.6, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#9c4f28'; ctx.beginPath(); ctx.ellipse(r*1.2, r*0.1, r*0.4, r*0.3, 0, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(r*1.1, -r*0.25, r*0.12, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'white'; ctx.beginPath(); ctx.arc(r*1.13, -r*0.3, r*0.05, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#5a3a1e'; ctx.save(); ctx.translate(r*1.0, -r*0.6); ctx.rotate(-0.2); ctx.fillRect(0, -r*0.4, r*0.15, r*0.7); ctx.restore();
        ctx.save(); ctx.translate(r*1.2, -r*0.6); ctx.rotate(0.2); ctx.fillRect(0, -r*0.4, r*0.15, r*0.7); ctx.restore();
        ctx.fillStyle = '#9c4f28'; ctx.save(); ctx.translate(r*0.7, -r*0.5); ctx.rotate(-0.3); ctx.beginPath(); ctx.ellipse(0, -r*0.2, r*0.3, r*0.2, 0, 0, Math.PI*2); ctx.fill(); ctx.restore();
        ctx.fillStyle = '#8b4513'; ctx.shadowBlur = 10; ctx.save(); ctx.translate(-r*0.4, r*0.4); ctx.rotate(0.1); ctx.fillRect(0, 0, r*0.4, r*0.3); ctx.restore();
        ctx.save(); ctx.translate(r*0.4, r*0.4); ctx.rotate(-0.1); ctx.fillRect(-r*0.4, 0, r*0.4, r*0.3); ctx.restore();
        ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(122,167,255,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r + 7, -Math.PI/2, -Math.PI/2 + Math.PI*2*player.dashCharge); ctx.stroke();
        if (player.invuln > 0 || player.invincibleTimer > 0) { ctx.globalAlpha = 0.55 + 0.35*Math.sin(time*30); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(0, 0, r+14, 0, Math.PI*2); ctx.stroke(); }
        ctx.restore();
      }

      function drawOrb(x, y, r, facingX, facingY, invincible, wiggle) {
        ctx.save(); ctx.translate(x, y);
        ctx.shadowColor = invincible ? 'rgba(255,255,200,0.9)' : 'rgba(122,167,255,0.7)'; ctx.shadowBlur = invincible ? 30 : 20;
        ctx.fillStyle = invincible ? 'rgba(255,255,180,1)' : 'rgba(100,200,255,0.9)';
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.arc(-r*0.3, -r*0.3, r*0.3, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(-r*0.4, -r*0.4, r*0.1, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'white'; ctx.beginPath(); ctx.arc(-r*0.45, -r*0.45, r*0.04, 0, Math.PI*2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r+3, 0, Math.PI*2); ctx.stroke();
        ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(122,167,255,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r + 7, -Math.PI/2, -Math.PI/2 + Math.PI*2*player.dashCharge); ctx.stroke();
        if (player.invuln > 0 || player.invincibleTimer > 0) { ctx.globalAlpha = 0.55 + 0.35*Math.sin(time*30); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(0, 0, r+14, 0, Math.PI*2); ctx.stroke(); }
        ctx.restore();
      }

      function drawRobot(x, y, r, facingX, facingY, invincible, wiggle) {
        ctx.save(); ctx.translate(x, y);
        let angle = Math.atan2(facingY, facingX); ctx.rotate(angle);
        ctx.shadowColor = invincible ? 'rgba(255,240,150,0.9)' : 'rgba(100,150,255,0.7)'; ctx.shadowBlur = invincible ? 30 : 20;
        ctx.fillStyle = invincible ? 'rgba(255,255,200,1)' : 'rgba(180,200,230,1)';
        ctx.fillRect(-r, -r, r*2, r*1.8);
        ctx.fillStyle = '#aaa'; ctx.fillRect(-r*0.8, -r*0.6, r*0.5, r*0.3); // left eye
        ctx.fillRect(r*0.3, -r*0.6, r*0.5, r*0.3); // right eye
        ctx.fillStyle = '#0af'; ctx.beginPath(); ctx.arc(-r*0.55, -r*0.45, r*0.1, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(r*0.55, -r*0.45, r*0.1, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#888'; ctx.fillRect(-r*0.3, r*0.1, r*0.6, r*0.4); // mouth
        ctx.fillStyle = '#666'; ctx.save(); ctx.translate(-r*0.6, r*0.6); ctx.fillRect(0, 0, r*0.4, r*0.6); ctx.restore();
        ctx.save(); ctx.translate(r*0.2, r*0.6); ctx.fillRect(0, 0, r*0.4, r*0.6); ctx.restore();
        ctx.fillStyle = '#ffaa22'; ctx.beginPath(); ctx.arc(0, -r*0.9, r*0.2, 0, Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(122,167,255,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r + 7, -Math.PI/2, -Math.PI/2 + Math.PI*2*player.dashCharge); ctx.stroke();
        if (player.invuln > 0 || player.invincibleTimer > 0) { ctx.globalAlpha = 0.55 + 0.35*Math.sin(time*30); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(0, 0, r+14, 0, Math.PI*2); ctx.stroke(); }
        ctx.restore();
      }

      function drawGhost(x, y, r, facingX, facingY, invincible, wiggle) {
        ctx.save(); ctx.translate(x, y);
        ctx.shadowColor = invincible ? 'rgba(255,255,180,0.9)' : 'rgba(200,200,255,0.5)'; ctx.shadowBlur = invincible ? 30 : 25;
        ctx.fillStyle = invincible ? 'rgba(255,255,240,0.8)' : 'rgba(220,220,255,0.7)';
        ctx.beginPath(); ctx.arc(0, -r*0.2, r, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(-r*0.3, -r*0.4, r*0.2, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(r*0.3, -r*0.4, r*0.2, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-r*0.35, -r*0.45, r*0.07, 0, Math.PI*2); ctx.fill();
        ctx.beginPath(); ctx.arc(r*0.25, -r*0.45, r*0.07, 0, Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(150,150,255,0.5)'; for (let i=0; i<3; i++) { ctx.beginPath(); ctx.arc(-r*0.5 + i*r*0.5, r*0.3, r*0.2, 0, Math.PI*2); ctx.fill(); }
        ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(122,167,255,0.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r + 7, -Math.PI/2, -Math.PI/2 + Math.PI*2*player.dashCharge); ctx.stroke();
        if (player.invuln > 0 || player.invincibleTimer > 0) { ctx.globalAlpha = 0.55 + 0.35*Math.sin(time*30); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(0, 0, r+14, 0, Math.PI*2); ctx.stroke(); }
        ctx.restore();
      }

      // Unified draw dispatcher
      function drawCharacter() {
        const pr = comfortMode ? 15 : 14; player.r = pr;
        switch (selectedCharacter) {
          case 'worm': drawWormAstronaut(player.x, player.y, pr, player.facingX, player.facingY, player.invincibleTimer > 0, player.wiggle); break;
          case 'dragon': drawDragon(player.x, player.y, pr, player.facingX, player.facingY, player.invincibleTimer > 0, player.wingPhase); break;
          case 'orb': drawOrb(player.x, player.y, pr, player.facingX, player.facingY, player.invincibleTimer > 0, player.wiggle); break;
          case 'robot': drawRobot(player.x, player.y, pr, player.facingX, player.facingY, player.invincibleTimer > 0, player.wiggle); break;
          case 'ghost': drawGhost(player.x, player.y, pr, player.facingX, player.facingY, player.invincibleTimer > 0, player.wiggle); break;
          default: drawWormAstronaut(player.x, player.y, pr, player.facingX, player.facingY, player.invincibleTimer > 0, player.wiggle);
        }
      }

      // Other drawing functions (stars, spikes, etc.) unchanged
      function drawStar(x,y,r, rot, fill, glow) { ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); const spikes = 5; const outer = r; const inner = r*0.48; for (let i=0;i<spikes*2;i++){ const ang = (i*Math.PI)/spikes; const rr = (i%2===0) ? outer : inner; ctx.lineTo(Math.cos(ang)*rr, Math.sin(ang)*rr); } ctx.closePath(); ctx.fillStyle = fill; ctx.shadowColor = glow; ctx.shadowBlur = 18; ctx.fill(); ctx.shadowBlur = 0; ctx.restore(); }
      function drawInvincibleStar(x,y,r, rot, fill, glow) { ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); const spikes = 5; const outer = r; const inner = r*0.48; for (let i=0;i<spikes*2;i++){ const ang = (i*Math.PI)/spikes; const rr = (i%2===0) ? outer : inner; ctx.lineTo(Math.cos(ang)*rr, Math.sin(ang)*rr); } ctx.closePath(); ctx.fillStyle = fill; ctx.shadowColor = glow; ctx.shadowBlur = 24; ctx.fill(); ctx.shadowBlur = 0; ctx.restore(); }
      function drawChronoStar(x,y,r, rot, fill, glow) { ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); const spikes = 5; const outer = r; const inner = r*0.48; for (let i=0;i<spikes*2;i++){ const ang = (i*Math.PI)/spikes; const rr = (i%2===0) ? outer : inner; ctx.lineTo(Math.cos(ang)*rr, Math.sin(ang)*rr); } ctx.closePath(); ctx.fillStyle = fill; ctx.shadowColor = glow; ctx.shadowBlur = 26; ctx.fill(); ctx.strokeStyle = 'white'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
      function drawBubble(x,y,r, fill, stroke, glow) { ctx.save(); ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fillStyle = fill; ctx.shadowColor = glow; ctx.shadowBlur = 22; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.arc(x - r*0.28, y - r*0.28, r*0.38, 0, Math.PI*2); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill(); ctx.restore(); }
      function drawSpike(x,y,r, rot, fill, glow) { ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.beginPath(); const points = 7; const outer = r; const inner = r*0.50; for (let i=0;i<points*2;i++){ const ang = (i*Math.PI)/points; const rr = (i%2===0) ? outer : inner; ctx.lineTo(Math.cos(ang)*rr, Math.sin(ang)*rr); } ctx.closePath(); ctx.fillStyle = fill; ctx.shadowColor = glow; ctx.shadowBlur = 18; ctx.fill(); ctx.shadowBlur = 0; ctx.beginPath(); ctx.arc(0,0,r*0.18,0,Math.PI*2); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill(); ctx.restore(); }

      function render() {
        let shakeX = 0, shakeY = 0;
        if (shakeIntensity > 0.5) { shakeX = (Math.random() * 2 - 1) * shakeIntensity; shakeY = (Math.random() * 2 - 1) * shakeIntensity; }
        ctx.save(); ctx.translate(shakeX, shakeY); ctx.clearRect(0,0,W,H);

        const bgT = time*0.12; ctx.save(); ctx.globalAlpha = 0.55;
        for (let i=0;i<40;i++){ const px = (i*97.3 + bgT*60) % (W+200) - 100; const py = (i*173.7 + bgT*40) % (H+200) - 100; const s = 1 + (i%5)*0.35; ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(px, py, s, s); } ctx.restore();

        const grd = ctx.createRadialGradient(W*0.5, H*0.55, Math.min(W,H)*0.1, W*0.5, H*0.55, Math.max(W,H)*0.75); grd.addColorStop(0,'rgba(0,0,0,0)'); grd.addColorStop(1,'rgba(0,0,0,0.38)'); ctx.fillStyle = grd; ctx.fillRect(0,0,W,H);
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 2; const cx = W*0.5, cy = H*0.55; for (let i=0;i<3;i++){ ctx.beginPath(); ctx.ellipse(cx, cy, (Math.min(W,H)*0.22)+i*44, (Math.min(W,H)*0.14)+i*28, 0, 0, Math.PI*2); ctx.stroke(); } ctx.restore();

        for (const st of stars) { const bob = Math.sin(st.t*3 + st.pulse) * 3.2; drawStar(st.x, st.y + bob, st.r, st.t*0.9, 'rgba(71,230,166,0.92)', 'rgba(71,230,166,0.55)'); }
        for (const ist of invincibleStars) { const bob = Math.sin(ist.t*3 + ist.pulse) * 3.2; drawInvincibleStar(ist.x, ist.y + bob, ist.r, ist.t*0.9, 'rgba(179,157,219,0.95)', 'rgba(179,157,219,0.7)'); }
        for (const cst of chronoStars) { const bob = Math.sin(cst.t*3 + cst.pulse) * 3.2; drawChronoStar(cst.x, cst.y + bob, cst.r, cst.t*0.9, 'rgba(0,188,212,0.95)', 'rgba(0,188,212,0.7)'); }
        for (const sl of slows) { const bob = Math.cos(sl.t*2.4) * 2.4; drawBubble(sl.x, sl.y + bob, sl.r, 'rgba(255,213,106,0.14)', 'rgba(255,213,106,0.55)', 'rgba(255,213,106,0.45)'); }
        for (const spk of spikes) { let color = chronoFreezeTimer > 0 ? 'rgba(140,140,160,0.7)' : 'rgba(255,107,138,0.92)'; drawSpike(spk.x, spk.y, spk.r, spk.rot, color, chronoFreezeTimer>0 ? 'rgba(200,200,200,0.3)' : 'rgba(255,107,138,0.5)'); }
        for (const p of particles) { const a = clamp(p.life / p.max, 0, 1); ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = p.color; ctx.shadowBlur = p.glow; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill(); ctx.restore(); }

        drawCharacter();

        if (slowTimer > 0) { const a = clamp(slowTimer / 2.4, 0, 1); ctx.save(); ctx.globalAlpha = 0.10 + 0.10*a; ctx.fillStyle = 'rgba(255,213,106,0.35)'; ctx.fillRect(0,0,W,H); ctx.restore(); }
        if (chronoFreezeTimer > 0) { ctx.save(); ctx.globalAlpha = 0.15; ctx.fillStyle = 'rgba(0,188,212,0.25)'; ctx.fillRect(0,0,W,H); ctx.restore(); }
        if (state === State.PAUSE) { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0,0,W,H); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.font = '900 28px system-ui'; ctx.textAlign = 'center'; ctx.fillText('Paused', W/2, H/2 - 10); ctx.font = '800 14px system-ui'; ctx.fillText('Press P or tap Resume', W/2, H/2 + 18); ctx.restore(); }
        if (pointerActive && state === State.PLAY) { const dx = pointerX - player.x, dy = pointerY - player.y; const d = Math.hypot(dx,dy); ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pointerX, pointerY, 18, 0, Math.PI*2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(player.x, player.y); ctx.lineTo(player.x + (dx/(d||1))*Math.min(70,d), player.y + (dy/(d||1))*Math.min(70,d)); ctx.stroke(); ctx.restore(); }

        ctx.restore(); // end shake
      }

      let last = performance.now();
      function loop(now) { const dt = (now - last) / 1000; last = now; if (state === State.PLAY) step(dt); render(); requestAnimationFrame(loop); }
      requestAnimationFrame(loop);

      function refreshTouchControls() { const touchCapable = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window; if (touchCapable) isTouch = true; if (state === State.PLAY && isTouch) { dashTouch.classList.remove('hidden'); pauseTouch.classList.remove('hidden'); } }
      refreshTouchControls();

      let lastTap = 0; document.addEventListener('touchend', (e) => { const now = Date.now(); if (now - lastTap <= 250) e.preventDefault(); lastTap = now; }, { passive:false });

      loadPrefs(); setState(State.START);
      window.addEventListener('pointerdown', () => { ensureAudio(); }, { once:true, passive:true });
    })();