/* ============================================================
 * 小树苗英语跟读 - 核心逻辑
 * ============================================================ */

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

const state = {
  book: null,          // 当前 BOOKS[i]
  level: 'all',        // 书架级别筛选：all / aa / A
  pageIndex: 0,
  rate: 0.9,
  showTrans: true,
  voice: null,
  progress: loadProgress(),   // { bookId: { stars: {pageIdx: n}, done: [..] } }
  recording: false,
  mediaRecorder: null,
  audioBlob: null,
  audioUrl: null,
  lastRecognition: '',
  autoPlaying: false,
  autoTimer: null
};

/* ---------- 进度存储 ---------- */
function loadProgress() {
  try {
    const raw = localStorage.getItem('kidsReadingProgress');
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}
function saveProgress() {
  localStorage.setItem('kidsReadingProgress', JSON.stringify(state.progress));
}
function bp() { // 当前书的进度对象
  if (!state.progress[state.book.id]) state.progress[state.book.id] = { stars: {}, done: [] };
  return state.progress[state.book.id];
}
function totalStars() {
  let n = 0;
  for (const b of BOOKS) {
    const p = state.progress[b.id];
    if (p && p.stars) for (const k in p.stars) n += p.stars[k];
  }
  return n;
}

/* ---------- 发音（Web Speech API） ---------- */
const synth = window.speechSynthesis;
function initVoices() {
  if (!synth) return;
  const sel = $('#voiceSelect');
  const voices = synth.getVoices().filter(v => /^en/i.test(v.lang));
  sel.innerHTML = '';
  if (!voices.length) {
    sel.innerHTML = '<option>浏览器默认</option>';
    state.voice = null;
    return;
  }
  // 优先 en-US
  voices.sort((a, b) => (b.lang === 'en-US') - (a.lang === 'en-US'));
  voices.forEach((v, i) => {
    const o = document.createElement('option');
    o.value = i;
    o.textContent = `${v.name} (${v.lang})`;
    sel.appendChild(o);
  });
  const saved = localStorage.getItem('kidsVoiceIndex');
  let idx = saved !== null && saved < voices.length ? +saved : 0;
  sel.value = idx;
  state.voice = voices[idx];
}
if (synth) {
  initVoices();
  synth.onvoiceschanged = initVoices;
}

let voicePrimed = false;
function primeVoice() {
  // iOS 需要在用户手势中首次触发语音引擎
  if (voicePrimed || !synth) return;
  voicePrimed = true;
  try { const u = new SpeechSynthesisUtterance(''); synth.speak(u); } catch (_) {}
}
function speak(text, { rate = state.rate, onBoundary = null, onEnd = null } = {}) {
  if (!synth) { toast('这个浏览器暂不支持朗读，可以点单词听发音或请爸爸妈妈帮忙'); return; }
  primeVoice();
  keepAwake(true);
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  u.pitch = 1.05;
  if (state.voice) u.voice = state.voice;
  if (onBoundary) u.onboundary = onBoundary;
  if (onEnd) {
    u.onend = () => { onEnd(); if (!state.autoPlaying) keepAwake(false); };
    u.onerror = () => { if (!state.autoPlaying) keepAwake(false); };
  } else {
    u.onend = () => keepAwake(false);
  }
  synth.speak(u);
  return u;
}
function speakWord(word) { speak(word, { rate: Math.min(state.rate, 0.85) }); }

/* ---------- 书架页 ---------- */
/* ---------- 书架：级别筛选 + 渲染 ---------- */
const LEVELS = [
  { key: 'all', label: '全部', sub: `${BOOKS.length} 本` },
  { key: 'aa',  label: 'AA 级', sub: '启蒙入门' },
  { key: 'A',   label: 'A 级',  sub: '进阶学习' }
];
function levelCount(key) {
  return key === 'all' ? BOOKS.length : BOOKS.filter(b => b.level === key).length;
}
function renderLevelFilter() {
  const bar = $('#levelFilter');
  bar.innerHTML = '';
  LEVELS.forEach(lv => {
    const btn = document.createElement('button');
    btn.className = 'level-tab' + (state.level === lv.key ? ' active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', state.level === lv.key ? 'true' : 'false');
    btn.innerHTML = `<span class="lv-label">${lv.label}</span><span class="lv-sub">${lv.sub}</span>`;
    btn.onclick = () => { state.level = lv.key; renderLevelFilter(); renderShelf(); };
    bar.appendChild(btn);
  });
}
function renderShelf() {
  // 按当前级别过滤
  const list = state.level === 'all' ? BOOKS : BOOKS.filter(b => b.level === state.level);
  const grid = $('#bookGrid');
  grid.innerHTML = '';
  list.forEach(b => {
    const p = state.progress[b.id] || { done: [], stars: {} };
    const done = (p.done || []).length;
    const stars = Object.values(p.stars || {}).reduce((a, c) => a + c, 0);
    const pct = Math.round(done / b.pages.length * 100);
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <div class="book-stars-mini">⭐ ${stars}</div>
      <div class="book-cover-wrap"><img src="${b.cover}" alt="${b.title}"></div>
      <div class="book-info">
        <h3>${b.title}</h3>
        <div class="zh">${b.titleZh}</div>
        <div class="book-meta">
          <span class="level-badge ${b.level === 'aa' ? 'lv-aa' : 'lv-a'}">${b.level === 'aa' ? 'AA 启蒙' : 'A 进阶'}</span>
          <span class="book-progress-txt">已读 ${done}/${b.pages.length} 页</span>
        </div>
        <div class="progress-bar"><i style="width:${pct}%"></i></div>
      </div>`;
    card.onclick = () => openBook(b);
    grid.appendChild(card);
  });
  const cnt = list.length;
  $('#shelfStats').innerHTML = `当前级别 <b>${cnt}</b> 本书 · 你一共收集了 <b>${totalStars()}</b> 颗小星星！继续加油 🌟`;
}

/* ---------- 打开书 / 渲染页 ---------- */
function openBook(book) {
  state.book = book;
  state.pageIndex = 0;
  showPage('reader');
  $('#readerBookTitle').textContent = book.title;
  $('#readerBookZh').textContent = book.titleZh;
  renderPage();
  // 进书先朗读第一句
  setTimeout(() => doListen(), 500);
}
function showPage(id) {
  $$('.page').forEach(p => p.classList.remove('active'));
  $('#' + id).classList.add('active');
  window.scrollTo(0, 0);
}

function renderPage() {
  const b = state.book;
  const page = b.pages[state.pageIndex];
  const idx = state.pageIndex;

  $('#pageImage').src = page.img;
  $('#pageIndicator').textContent = `第 ${idx + 1} / ${b.pages.length} 页`;
  $('#starCount').textContent = totalStars();
  $('#hintLine').textContent = state.showTrans ? '先听一听，再点每个词跟读 👇' : 'Listen and read along 👇';

  // 句子分词渲染（可点读）
  const tokens = tokenize(page.text);
  const sent = $('#sentence');
  sent.innerHTML = tokens.map((t, i) =>
    `<span class="word" data-i="${i}">${t.word}</span>`
  ).join(' ');
  $$('#sentence .word').forEach(el => {
    el.onclick = () => {
      const t = tokens[+el.dataset.i];
      highlightWord(+el.dataset.i);
      speakWord(t.clean);
    };
  });
  state._tokens = tokens;

  // 中文 & 关键词
  const trans = $('#translation');
  trans.textContent = page.zh;
  trans.classList.toggle('hidden', !state.showTrans);
  $('#keyWord').innerHTML = `<span class="kw-chip" id="kwChip">🔑 ${page.key} <small>${page.keyZh} · 点我发音</small></span>`;
  $('#kwChip').onclick = () => speakWord(page.key);

  // 鼓励气泡
  const bubble = $('#cheerBubble');
  bubble.textContent = page.cheer;
  bubble.classList.remove('show');
  setTimeout(() => bubble.classList.add('show'), 350);

  // 进度点
  const dots = $('#progressDots');
  dots.innerHTML = '';
  const p = bp();
  b.pages.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'pdot';
    if ((p.done || []).includes(i)) d.classList.add('done');
    if (p.stars[i]) d.classList.add('has-star');
    if (i === idx) d.classList.add('current');
    d.onclick = () => { state.pageIndex = i; renderPage(); };
    dots.appendChild(d);
  });

  // 导航按钮
  $('#prevPage').disabled = idx === 0;
  $('#nextPage').disabled = idx === b.pages.length - 1;
  $('#nextPage').textContent = idx === b.pages.length - 1 ? '读完啦 🎉' : '下一页 ›';

  resetRecordPanel();
}

/* ---------- 卡拉OK 高亮 ---------- */
function highlightWord(i) {
  $$('#sentence .word').forEach(el => el.classList.toggle('active', +el.dataset.i === i));
}
function clearHighlight() { $$('#sentence .word').forEach(el => el.classList.remove('active')); }

function doListen() {
  const page = state.book.pages[state.pageIndex];
  const tokens = state._tokens;
  speak(page.text, {
    onBoundary: (e) => {
      if (e.name && e.name !== 'word') return;
      let i = tokens.findIndex(t => e.charIndex >= t.start && e.charIndex < t.end);
      if (i < 0) return;
      highlightWord(i);
    },
    onEnd: () => setTimeout(clearHighlight, 250)
  });
  $('#hintLine').textContent = '仔细听，跟着读一读 👂';
}

/* ---------- 录音跟读 ---------- */
async function toggleRecord() {
  if (state.recording) { stopRecord(); return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    toast('当前浏览器不支持录音，请用 Chrome/Edge 并通过网页方式打开');
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mr = new MediaRecorder(stream);
    const chunks = [];
    mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    mr.onstart = () => {
      state.recording = true;
      $('#micBtn').classList.add('on');
      $('#btnRecord').classList.add('recording');
      $('#btnRecord').querySelector('span:last-child').textContent = '正在听你读…';
      $('#recordStatus').textContent = '正在录音，大声读出来吧！📣';
      startWave();
    };
    mr.onstop = () => {
      state.recording = false;
      stream.getTracks().forEach(t => t.stop());
      $('#micBtn').classList.remove('on');
      $('#btnRecord').classList.remove('recording');
      $('#btnRecord').querySelector('span:last-child').textContent = '再来一次';
      $('#recordStatus').textContent = '读好啦！听听自己的声音，再评一评 ⭐';
      stopWave();
      if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
      state.audioBlob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
      state.audioUrl = URL.createObjectURL(state.audioBlob);
      $('#playBack').classList.remove('hidden');
      $('#gradeBtn').classList.remove('hidden');
      tryRecognition();
      // 小屏上录音面板可能被翻页栏挡住，滚到结果区方便点按
      if (isNarrowScreen()) {
        setTimeout(() => $('#recordPanel').scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
      }
    };
    state.mediaRecorder = mr;
    mr.start();
  } catch (err) {
    toast('无法使用麦克风：' + (err.name === 'NotAllowedError' ? '请允许麦克风权限' : err.message));
  }
}
function stopRecord() {
  if (state.mediaRecorder && state.recording) state.mediaRecorder.stop();
}
function playMyAudio() {
  if (!state.audioUrl) return;
  const a = new Audio(state.audioUrl);
  a.play();
  $('#recordStatus').textContent = '这是你刚才读的 🔁';
}

/* 语音识别（可用时）给出客观反馈 */
let SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
function tryRecognition() {
  const out = $('#recognized');
  out.textContent = '';
  if (!SpeechRec) { out.innerHTML = '（此浏览器不支持自动识别，可听录音自己评一评）'; return; }
  const rec = new SpeechRec();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    const said = e.results[0][0].transcript.trim();
    state.lastRecognition = said;
    out.innerHTML = `听到你读的是：<b>${said}</b>`;
  };
  rec.onerror = () => {
    out.innerHTML = '（自动识别没连上，听听录音自己评一评吧）';
  };
  try { rec.start(); } catch (_) {}
}

/* ---------- 评分 & 奖励 ---------- */
function grade() {
  const page = state.book.pages[state.pageIndex];
  const idx = state.pageIndex;
  let stars = 2; // 默认：录了音就给 2 星鼓励
  const said = state.lastRecognition.toLowerCase().replace(/[^a-z ]/g, '');
  const target = page.text.toLowerCase().replace(/[^a-z ]/g, '');
  if (said) {
    const saidWords = said.split(/\s+/).filter(Boolean);
    const targetWords = target.split(/\s+/).filter(Boolean);
    let hit = 0;
    targetWords.forEach(w => { if (saidWords.includes(w)) hit++; });
    const ratio = hit / targetWords.length;
    stars = ratio >= 0.8 ? 3 : (ratio >= 0.4 ? 2 : 1);
  }

  const p = bp();
  p.stars[idx] = Math.max(p.stars[idx] || 0, stars);
  if (!p.done.includes(idx)) p.done.push(idx);
  saveProgress();
  $('#starCount').textContent = totalStars();

  const titles = ['再试一次也很棒！', '读得不错哦！', '太棒啦！', '完美发音！🌟'];
  const subs = ['多听几遍，你一定行', '继续加油，越来越好', '每个词都读准了！', '小树苗为你骄傲！'];
  showReward(stars, titles[stars], subs[stars]);
}

function showReward(stars, title, sub) {
  const layer = $('#rewardLayer');
  const starWrap = $('#rewardStars');
  starWrap.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const s = document.createElement('span');
    s.textContent = i < stars ? '⭐' : '☆';
    starWrap.appendChild(s);
  }
  $('#rewardTitle').textContent = title;
  $('#rewardSub').textContent = sub;
  layer.classList.remove('hidden');
  // 彩色纸屑
  const conf = $('#confetti');
  conf.innerHTML = '';
  const colors = ['#ff8a3d','#4fb0e8','#57c98a','#ffc63d','#ff7aa6'];
  for (let i = 0; i < 30; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + '%';
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
    c.style.animationDelay = (Math.random() * .5) + 's';
    conf.appendChild(c);
  }
  // 小铃铛音
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [0, .12, .24].forEach((t, i) => beep(ac, 660 + i * 220, t));
  } catch (_) {}
}
function beep(ac, freq, delay) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.connect(g); g.connect(ac.destination);
  o.frequency.value = freq;
  g.gain.setValueAtTime(.0001, ac.currentTime + delay);
  g.gain.exponentialRampToValueAtTime(.18, ac.currentTime + delay + .02);
  g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + delay + .2);
  o.start(ac.currentTime + delay); o.stop(ac.currentTime + delay + .22);
}

/* ---------- 波形动画 ---------- */
let waveTimer = null;
function startWave() {
  const w = $('#wave');
  w.innerHTML = Array.from({ length: 18 }, () => '<i></i>').join('');
  const bars = $$('#wave i');
  waveTimer = setInterval(() => {
    bars.forEach(b => b.style.height = (6 + Math.random() * 18) + 'px');
  }, 120);
}
function stopWave() { clearInterval(waveTimer); }

/* ---------- 自动朗读全书 ---------- */
function isNarrowScreen() { return window.innerWidth <= 480; }
function autoBtnLabel(on) {
  if (on) return '⏸ 停止';
  return isNarrowScreen() ? '▶ 读全书' : '▶ 自动朗读全书';
}
function toggleAuto() {
  state.autoPlaying = !state.autoPlaying;
  const btn = $('#autoPlay');
  btn.classList.toggle('on', state.autoPlaying);
  btn.textContent = autoBtnLabel(state.autoPlaying);
  if (state.autoPlaying) autoStep();
  else { clearTimeout(state.autoTimer); synth && synth.cancel(); }
}
// 屏幕尺寸变化时更新按钮文案
window.addEventListener('resize', () => {
  if (!state.autoPlaying) $('#autoPlay').textContent = autoBtnLabel(false);
});
function autoStep() {
  if (!state.autoPlaying) return;
  const page = state.book.pages[state.pageIndex];
  speak(page.text, {
    rate: state.rate,
    onEnd: () => {
      if (!state.autoPlaying) return;
      if (state.pageIndex < state.book.pages.length - 1) {
        state.pageIndex++;
        renderPage();
        state.autoTimer = setTimeout(autoStep, 700);
      } else {
        toggleAuto();
        toast('整本读完啦，真棒！🎉');
      }
    }
  });
}

/* ---------- 设置 ---------- */
function openSettings() { $('#settingsModal').classList.remove('hidden'); }
function closeSettings() { $('#settingsModal').classList.add('hidden'); }

/* ---------- 小工具 ---------- */
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2600);
}
function resetRecordPanel() {
  $('#recordStatus').textContent = '准备好了吗？点下面的按钮开始朗读';
  $('#playBack').classList.add('hidden');
  $('#gradeBtn').classList.add('hidden');
  $('#recognized').textContent = '';
  state.lastRecognition = '';
  state.audioBlob = null;
  clearHighlight();
}

/* ============================================================
 * 事件绑定
 * ============================================================ */
$('#backToShelf').onclick = () => { synth && synth.cancel(); if (state.autoPlaying) toggleAuto(); renderShelf(); showPage('shelf'); };
$('#btnListen').onclick = doListen;
$('#btnRecord').onclick = toggleRecord;
$('#micBtn').onclick = toggleRecord;
$('#playBack').onclick = playMyAudio;
$('#gradeBtn').onclick = grade;
$('#prevPage').onclick = () => { if (state.pageIndex > 0) { state.pageIndex--; renderPage(); doListen(); } };
$('#nextPage').onclick = () => { if (state.pageIndex < state.book.pages.length - 1) { state.pageIndex++; renderPage(); doListen(); } };
$('#autoPlay').onclick = toggleAuto;

$('#openSettings').onclick = openSettings;
$('#closeSettings').onclick = closeSettings;
$('#settingsModal').onclick = (e) => { if (e.target.id === 'settingsModal') closeSettings(); };

$('#rateSeg').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#rateSeg button').forEach(x => x.classList.remove('on'));
  b.classList.add('on');
  state.rate = parseFloat(b.dataset.rate);
};

$('#transSwitch').onchange = (e) => {
  state.showTrans = e.target.checked;
  $$('.translation').forEach(t => t.classList.toggle('hidden', !state.showTrans));
};
$('#toggleTransGlobal').onclick = () => {
  state.showTrans = !state.showTrans;
  $('#transSwitch').checked = state.showTrans;
  $$('.translation').forEach(t => t.classList.toggle('hidden', !state.showTrans));
  toast(state.showTrans ? '已显示中文' : '已隐藏中文');
};

$('#voiceSelect').onchange = (e) => {
  const voices = synth ? synth.getVoices().filter(v => /^en/i.test(v.lang)).sort((a,b)=>(b.lang==='en-US')-(a.lang==='en-US')) : [];
  state.voice = voices[e.target.value] || null;
  localStorage.setItem('kidsVoiceIndex', e.target.value);
};

$('#resetProgress').onclick = () => {
  if (confirm('确定要清空所有学习进度和星星吗？')) {
    state.progress = {};
    saveProgress();
    renderShelf();
    closeSettings();
    toast('进度已重置，重新出发吧！🌱');
  }
};

$('#rewardOk').onclick = () => {
  $('#rewardLayer').classList.add('hidden');
  if (state.pageIndex < state.book.pages.length - 1) {
    state.pageIndex++;
    renderPage();
    setTimeout(doListen, 300);
  }
};

/* ---------- 安装到主屏幕提示 ---------- */
let deferredPrompt = null;
let installTipTimer = null;
const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = window.navigator.standalone || matchMedia('(display-mode: standalone)').matches;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  clearTimeout(installTipTimer);
  showInstallTip('点这里，把小树苗安装到桌面 📲');
});

function showInstallTip(text) {
  const tip = $('#installTip');
  $('#installTipText').textContent = text;
  tip.classList.remove('hidden');
  if (!tip.dataset.bound) {
    tip.dataset.bound = '1';
    tip.onclick = async (e) => {
      if (e.target.id === 'installTipClose') { tip.classList.add('hidden'); return; }
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        tip.classList.add('hidden');
      } else {
        // 浏览器不支持主动安装时，给出手动路径
        toast(isIOSDevice
          ? '点底部「分享」→「添加到主屏幕」'
          : '点浏览器右上角「⋮」→「安装应用 / 添加到主屏幕」');
      }
    };
  }
}
$('#installTipClose').onclick = (e) => { e.stopPropagation(); $('#installTip').classList.add('hidden'); };

// 兜底：部分浏览器不触发 beforeinstallprompt，主动给出手动安装指引
(function () {
  if (isStandalone) return;
  installTipTimer = setTimeout(() => {
    if (deferredPrompt) return;
    showInstallTip(isIOSDevice
      ? 'iPhone/iPad：点底部「分享」→「添加到主屏幕」📲'
      : '安卓：点右上角「⋮」→「安装应用 / 添加到主屏幕」📲');
  }, 3500);
})();

/* ---------- 朗读时保持屏幕常亮 ---------- */
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (!('wakeLock' in navigator)) return;
    if (on && !wakeLock) wakeLock = await navigator.wakeLock.request('screen');
    else if (!on && wakeLock) { wakeLock.release(); wakeLock = null; }
  } catch (_) {}
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.autoPlaying) keepAwake(true);
});

/* ---------- 启动 ---------- */
$('#autoPlay').textContent = autoBtnLabel(false);
renderLevelFilter();
renderShelf();
