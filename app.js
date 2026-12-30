// ヨージの国際交流 — ページの動き
// 日英切替 / 顔の壁 / 質問の字幕 / 質問・動画・ショートの描画 / プレーヤー / ナビ / 出現
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  if (new URLSearchParams(location.search).has('og')) document.documentElement.classList.add('og');
  const D = window.YOHJI;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TH = (id, small) => `assets/thumbs/${id}${small ? '-s' : ''}.webp`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- 文言 ----------
  const T = {
    ja: {
      skip: '本文へ', brand: 'ヨージの国際交流',
      nav_q: '質問', nav_videos: '動画', nav_about: 'ヨージとは', nav_work: 'お仕事', still_off: '動きを止める', prev_ans: '前の答え', next_ans: '次の答え', count: (a, b) => `${a} / ${b} 人目`, still_on: '動かす', lbl_nav: 'サイト内', lbl_stats: 'チャンネルの数字', lbl_shorts: 'ショート動画', lbl_outro: 'おわりに', lbl_dock: 'すぐ行く', lbl_player: '動画', desc: '渋谷スクランブル交差点で、世界中の人にマイクを向ける街頭インタビュー「ヨージの国際交流」。YouTube 登録者13.4万人・総再生2.1億回。', answer_label: 'この質問の答えを見る',
      hero_eyebrow: '渋谷スクランブル交差点から、毎日',
      hero_title: '渋谷で、<br>世界と話す。',
      hero_lead: '世界一の交差点で、行き交う人にマイクを向ける。ひとりに、ひとつの質問。返ってくるのは、教科書には載っていない本音。',
      cta_watch: 'YouTube で見る', cta_work: 'お仕事の相談',
      st_subs: 'YouTube 登録者', st_views: '総再生回数', st_videos: '公開した動画', st_award: 'YouTube クリエイター アワード', st_award_v: '銀の盾',
      st_note: '2026年12月時点の公開値（YouTube）',
      q_label: 'これまでに聞いたこと', q_title: '質問は、<br>いつもひとつ。',
      q_lead: '同じ質問を、国も育ちも違う人に。答えが重なるところに、日本の今が見えてくる。質問を選ぶと、答えの動画が流れます。',
      q_count: (n) => `${n}本`,
      v_label: '動画', latest: '最新', v_title: 'じっくり聞いた回', more: 'YouTube でもっと見る', play: '再生',
      s_label: 'ショート', s_title: '毎日、ひとりに。',
      a_label: 'ヨージとは', a_quote: '臆すな、<br>日本人。',
      a_p1: '「ヨージの国際交流」は、渋谷を拠点に世界中の人へマイクを向ける街頭インタビュー。スクランブル交差点で声をかけ、日本の第一印象、驚いたこと、言いにくい本音まで聞いていく。',
      a_p2: '名乗るのは、「ジャパニーズドリーマー」。日本の良いところを自分の言葉で世界に手渡し、世界の目を通して日本を映す。その積み重ねが、登録者13.4万人・総再生2.1億回になった。',
      p1_t: '交差点で、直接聞く', p1_d: '台本なし。行き交う人に、その場で。',
      p2_t: '外の目で、日本を映す', p2_d: '好きなところも、変えた方がいいところも。',
      p3_t: '字幕で、両方に届ける', p3_d: '日本語と英語の字幕で、日本にも世界にも。',
      c_label: 'お仕事・コラボ', c_title: '<span class="ph">一緒に、</span><span class="ph">世界に</span><br><span class="ph">聞いてみよう。</span>',
      c_lead: '聞いてみたい質問、届けたい相手があれば、まずは気軽に。',
      c_btn: 'メールで相談する', c_mail_label: 'ご相談はメールで', copy: 'コピー', copied: 'コピーしました', ask1: 'コラボ動画', ask2: '企業・ブランドとのタイアップ', ask3: 'メディア出演・取材', ask4: 'イベント・海外向けの企画', q_more: 'ほかの質問も見る', outro_ja: '次は、あなたに聞いてもいいですか？', outro_en: 'Can I ask you next?', dock_yt: 'YouTube', mail_subject: '【ご相談】',
      foot: '東京・渋谷', to_top: 'トップへ ↑',
      prev: '前へ', next: '次へ', close: '閉じる',
      title: 'ヨージの国際交流 — 渋谷で、世界と話す。'
    },
    en: {
      skip: 'Skip to content', brand: 'Yohji<span class="brand__sub"> Kokusai Koryu</span>',
      nav_q: 'Questions', nav_videos: 'Videos', nav_about: 'About', nav_work: 'Contact', still_off: 'Pause motion', prev_ans: 'Previous answer', next_ans: 'Next answer', count: (a, b) => `${a} of ${b}`, still_on: 'Play motion', lbl_nav: 'Site', lbl_stats: 'Channel numbers', lbl_shorts: 'Shorts', lbl_outro: 'Closing', lbl_dock: 'Quick links', lbl_player: 'Video', desc: 'Street interviews at Shibuya Crossing: Yohji hands the mic to people from all over the world. 134K subscribers and 210M views on YouTube.', answer_label: 'Watch an answer',
      hero_eyebrow: 'From Shibuya Crossing, every day',
      hero_title: 'Shibuya,<br>where the world<br>talks back.',
      hero_lead: 'At the world’s busiest crossing, Yohji hands the mic to whoever walks by. One person, one question. Answers you won’t find in any guidebook.',
      cta_watch: 'Watch on YouTube', cta_work: 'Work with Yohji',
      st_subs: 'YouTube subscribers', st_views: 'Total views', st_videos: 'Videos published', st_award: 'YouTube Creator Award', st_award_v: 'Silver Button',
      st_note: 'Public YouTube numbers as of December 2026',
      q_label: 'Questions we’ve asked', q_title: 'One question,<br>every time.',
      q_lead: 'The same question, asked of people from different countries and backgrounds. Where their answers overlap, you see Japan as it is today. Pick a question to watch the answers.',
      q_count: (n) => `${n} ${n === 1 ? 'video' : 'videos'}`,
      v_label: 'Videos', latest: 'Latest', v_title: 'The longer conversations', more: 'More on YouTube', play: 'Play',
      s_label: 'Shorts', s_title: 'One person, every day.',
      a_label: 'About', a_quote: 'Don’t be shy,<br>Japan.',
      a_p1: 'Yohji Kokusai Koryu is a street interview channel based in Shibuya. At the scramble crossing, Yohji stops people from all over the world and asks what they really think: first impressions, surprises, the things that are hard to say. (Kokusai koryu means “international exchange.”)',
      a_p2: 'He calls himself a Japanese Dreamer: someone who hands the best of Japan to the world in his own words, and shows Japan through the world’s eyes. That work has added up to 134,000 subscribers and 210 million views.',
      p1_t: 'Asked on the street', p1_d: 'No script. Whoever walks by, on the spot.',
      p2_t: 'Japan, seen from outside', p2_d: 'What people love, and what they would change.',
      p3_t: 'Subtitled both ways', p3_d: 'Japanese and English subtitles on every video, for Japan and everyone else.',
      c_label: 'Work & collaborations', c_title: 'Let’s ask<br>the world together.',
      c_lead: 'If there is a question you want answered, or an audience you want to reach, say hello.',
      c_btn: 'Email Yohji', c_mail_label: 'Get in touch by email', copy: 'Copy', copied: 'Copied', ask1: 'Collab videos', ask2: 'Brand partnerships', ask3: 'Media appearances and interviews', ask4: 'Events and projects for audiences abroad', q_more: 'See more questions', outro_ja: 'Can I ask you next?', outro_en: '次は、あなたに聞いてもいいですか？', dock_yt: 'YouTube', mail_subject: '[Inquiry] ',
      foot: 'Shibuya, Tokyo', to_top: 'Back to top ↑',
      prev: 'Previous', next: 'Next', close: 'Close',
      title: 'Yohji Kokusai Koryu — Shibuya, where the world talks back.'
    }
  };
  let lang = 'ja';
  const t = (k) => T[lang][k] ?? T.ja[k];
  const other = () => (lang === 'ja' ? 'en' : 'ja');

  const fmt = {
    subs: (n) => lang === 'ja' ? `${(n / 1e4).toFixed(1).replace(/\.0$/, '')}万` : `${Math.round(n / 1e3)}K`,
    views: (n) => lang === 'ja' ? `${(n / 1e8).toFixed(1)}億` : `${Math.round(n / 1e6)}M`,
    videos: (n) => n.toLocaleString(lang === 'ja' ? 'ja-JP' : 'en-US')
  };
  const shortDate = (d) => {
    const [, m, day] = d.split('-').map(Number);
    return lang === 'ja' ? `${m}月${day}日` : new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  };

  // ---------- 描画 ----------
  const byQ = (key) => D.shorts.filter((s) => s.q === key);

  function renderQuestions() {
    const qs = D.questions.filter((q) => byQ(q.key).length);
    $('#qlist').innerHTML = qs.map((q, i) => {
      const vids = byQ(q.key);
      const faces = vids.slice(0, 3).map((v) => `<img src="${TH(v.id)}" alt="" loading="lazy" width="36" height="64">`).join('');
      return `<li class="q reveal${i >= 4 ? ' q--more' : ''}" style="--d:${i * 50}ms"><a class="q__btn" href="${YT(vids[0].id, 1)}" data-video="${vids[0].id}" data-vertical="1">
        <span class="q__no">Q.${String(i + 1).padStart(2, '0')}</span>
        <span><span class="q__ja">${esc(q[lang])}</span><span class="q__en" lang="${other()}">${esc(q[other()])}</span></span>
        <span class="q__meta"><span class="q__faces">${faces}</span><span class="q__count">${t('q_count')(vids.length)}</span><span class="q__go"><svg class="ic" aria-hidden="true"><use href="#i-play"/></svg></span></span>
      </a></li>`;
    }).join('');
  }

  function renderVideos() {
    const [f, ...rest] = D.longform;
    $('#feature').innerHTML = `<a class="vbtn reveal" href="${YT(f.id)}" data-video="${f.id}">
      <span class="feature__img"><img src="${TH(f.id)}" alt="" width="1280" height="720" loading="lazy" decoding="async"></span>
      <span class="feature__meta"><span class="feature__tag">${t('latest')} · ${shortDate(f.date)}${tagOf(f[lang]) ? ' · ' + esc(tagOf(f[lang])) : ''}</span><span class="feature__t">${esc(f[lang].replace(/【.+?】/, '').trim())}</span><span class="play" aria-hidden="true"><svg class="ic"><use href="#i-play"/></svg></span></span>
    </a>`;
    $('#vgrid').innerHTML = rest.slice(0, 4).map((v, i) => `<a class="vbtn vcard reveal" style="--d:${i * 60}ms" href="${YT(v.id)}" data-video="${v.id}">
      <span class="vcard__img"><img src="${TH(v.id, true)}" alt="" width="640" height="360" loading="lazy" decoding="async"><span class="play" aria-hidden="true"><svg class="ic"><use href="#i-play"/></svg></span></span>
      <span class="vcard__t">${esc(v[lang])}</span>
    </a>`).join('');
  }

  function renderShorts() {
    $('#rail').innerHTML = D.shorts.slice(0, 14).map((v) => `<a class="vbtn short" href="${YT(v.id, 1)}" data-video="${v.id}" data-vertical="1">
      <span class="short__img"><img src="${TH(v.id)}" alt="" width="432" height="768" loading="lazy" decoding="async"><span class="short__date">${shortDate(v.date)}</span></span>
      <span class="short__t">${esc(v[lang])}</span>
    </a>`).join('');
  }

  function renderStats() {
    const c = D.channel;
    $$('[data-n]').forEach((el) => { el.textContent = fmt[el.dataset.n](c[el.dataset.n === 'subs' ? 'subscribers' : el.dataset.n]); });
  }

  const tagOf = (x) => (x.match(/【(.+?)】/) || [])[1] || '';
  const YT = (id, short) => short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
  let rendered = false;
  function applyLang(l) {
    lang = T[l] ? l : 'ja';
    document.documentElement.lang = lang;
    document.title = t('title');
    $('meta[name=description]').content = t('desc');
    $('meta[property="og:title"]').content = t('title');
    $('meta[property="og:description"]').content = t('desc');
    $('#outroA').lang = lang; $('#outroB').lang = other();
    $('#still span[data-i]').dataset.i = still ? 'still_on' : 'still_off';
    $$('[data-i]').forEach((el) => { const v = t(el.dataset.i); if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-sub]').forEach((el) => { el.textContent = (T[other()][el.dataset.sub] || '').replace(/<br>/g, other() === 'ja' ? '' : ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); el.lang = other(); });
    $$('[data-i-label]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.iLabel)));
    $$('.lang__btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    renderStats(); renderQuestions(); renderVideos(); renderShorts();
    if (rendered) $$('.reveal').forEach((el) => el.classList.add('is-in'));
    else observeReveals();
    rendered = true;
    sub.restart();
    setMail();
    try { localStorage.setItem('yohji-lang', lang); } catch (e) {}
  }

  // ---------- 顔の壁 (ショートの縦サムネが、交差点を渡る人のように流れる) ----------
  function buildWall() {
    const wall = $('#wall');
    const cols = 7, per = 4;
    // 並べる順: 各質問の 1 本目 → 2 本目 → 残り。スマホで見える先頭 3 列に全部の質問が入る
    const qs = D.questions.filter((q) => byQ(q.key).length);
    const order = [];
    for (let r = 0; r < 3; r++) qs.forEach((q) => { const v = byQ(q.key)[r]; if (v && !order.includes(v.id)) order.push(v.id); });
    D.shorts.forEach((v) => { if (!order.includes(v.id)) order.push(v.id); });
    const pick = (n) => order[n % order.length];
    let html = '';
    for (let c = 0; c < cols; c++) {
      const set = Array.from({ length: per }, (_, k) => pick(c * per + k));
      const tiles = [...set, ...set].map((id, k) => `<div class="tile" data-id="${id}"><img src="${TH(id)}" alt="" width="432" height="768" ${c < 3 && k < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`).join('');
      html += `<div class="col"><div class="col__track" style="--dur:${70 + (c % 3) * 18}s;margin-top:${-(c % 2) * 22}%">${tiles}</div></div>`;
    }
    wall.innerHTML = html;
    $$('img', wall).forEach((img) => {
      const on = () => img.classList.add('is-in');
      img.complete ? on() : img.addEventListener('load', on, { once: true });
    });
  }
  buildWall();
  // 動きを止める (WCAG 2.2.2)。選んだ状態は覚えておく
  let still = false;
  try { still = localStorage.getItem('yohji-still') === '1'; } catch (e) {}
  const setStill = (v) => {
    still = v;
    document.documentElement.classList.toggle('is-still', v);
    const b = $('#still'); b.setAttribute('aria-pressed', String(v));
    const sp = $('span[data-i]', b); sp.dataset.i = v ? 'still_on' : 'still_off'; sp.textContent = t(sp.dataset.i);
    try { localStorage.setItem('yohji-still', v ? '1' : '0'); } catch (e) {}
  };
  $('#still').addEventListener('click', () => setStill(!still));
  setStill(still);
  // 見えていない時は壁を止める
  const hero = $('.hero');
  new IntersectionObserver(([e]) => hero.classList.toggle('is-paused', !e.isIntersecting)).observe(hero);

  // ---------- 字幕: 実際に聞いた質問を順に ----------
  const sub = (() => {
    const el = $('#sub'), ja = $('#subJa'), en = $('#subEn'), faces = $('#subFaces');
    let hold = false, cur = '';
    const goQ = () => {
      const first = byQ(cur)[0]; if (!first) return;
      const row = $(`#qlist [data-video="${first.id}"]`); if (!row) return;
      const li = row.closest('.q'); li.classList.remove('q--more'); li.style.display = 'block';
      row.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      li.classList.remove('is-flash'); void li.offsetWidth; li.classList.add('is-flash');
    };
    ja.addEventListener('click', goQ); en.addEventListener('click', goQ);
    el.addEventListener('pointerenter', () => (hold = true)); el.addEventListener('pointerleave', () => (hold = false));
    el.addEventListener('focusin', () => (hold = true)); el.addEventListener('focusout', () => (hold = false));
    let i = 0, timer = 0;
    const qs = () => D.questions.filter((q) => byQ(q.key).length);
    // 文字に隠れない「空いた所」: スマホは上の帯、PC は右側。そこに半分以上見えている答えのタイルだけ光らせる
    const visibleTiles = (ids) => {
      const h = hero.getBoundingClientRect();
      const narrow = matchMedia('(max-width:640px)').matches;
      const seen = $$('#wall .tile').filter((tl) => {
        if (!ids.has(tl.dataset.id)) return false;
        const r = tl.getBoundingClientRect();
        if (!r.width) return false;
        const w = Math.max(0, Math.min(r.right, h.right) - Math.max(r.left, h.left));
        const v = Math.max(0, Math.min(r.bottom, h.bottom) - Math.max(r.top, h.top));
        return (w * v) / (r.width * r.height) > 0.45;
      });
      const open = seen.filter((tl) => {
        const r = tl.getBoundingClientRect();
        const cx = (r.left + r.right) / 2 - h.left, cy = (r.top + r.bottom) / 2 - h.top;
        return narrow ? cy < h.height * 0.42 : cx > h.width * 0.5;
      });
      return open.length ? open : seen;
    };
    const show = () => {
      const list = qs();
      let q, lit = [];
      for (let k = 0; k < list.length; k++, i++) {
        q = list[i % list.length];
        lit = visibleTiles(new Set(byQ(q.key).map((v) => v.id)));
        if (lit.length) break;
      }
      cur = q.key;
      ja.textContent = q[lang]; en.textContent = q[other()];
      ja.lang = lang; en.lang = other();
      faces.innerHTML = byQ(q.key).slice(0, 3).map((v) =>
        `<button type="button" class="sub__face" tabindex="-1" data-video="${v.id}" data-vertical="1" aria-label="${esc(t('answer_label'))}: ${esc(q[lang])}"><img src="${TH(v.id)}" alt="" width="432" height="768"></button>`).join('');
      $$('#wall .tile.is-lit').forEach((tl) => { if (!lit.includes(tl)) tl.classList.remove('is-lit'); });
      lit.forEach((tl) => tl.classList.add('is-lit'));
    };
    const next = () => {
      el.classList.add('is-out');
      setTimeout(() => { i++; show(); el.classList.remove('is-out'); }, 520);
    };
    return {
      restart() {
        clearInterval(timer); show();
        if (!reduce) timer = setInterval(() => { if (!hold && !still && !player.open && !hero.classList.contains('is-paused') && !document.hidden) next(); }, 4200);
      }
    };
  })();

  // ---------- プレーヤー ----------
  const player = $('#player'), box = $('#playerBox');
  let lastFocus = null;
  let queue = [], qi = 0;
  const pNav = $('#playerNav');
  const loadVideo = (id) => {
    const vertical = player.classList.contains('is-vertical');
    const v = [...D.longform, ...D.shorts].find((x) => x.id === id);
    const vt = v ? v[lang].replace(/【.+?】/, '').trim() : 'YouTube';
    player.setAttribute('aria-label', `${t('lbl_player')}: ${vt}`);
    box.style.backgroundImage = `url(${TH(id, !vertical)})`;
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${esc(vt)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    pNav.hidden = queue.length < 2;
    $('#pCount').textContent = queue.length > 1 ? t('count')(qi + 1, queue.length) : '';
    $('#pPrev').disabled = qi <= 0; $('#pNext').disabled = qi >= queue.length - 1;
    if (document.activeElement?.disabled) (qi > 0 ? $('#pPrev') : $('#playerClose')).focus();
  };
  const openVideo = (id, vertical) => {
    lastFocus = document.activeElement;
    const sv = D.shorts.find((x) => x.id === id);
    queue = vertical && sv && sv.q ? byQ(sv.q).map((x) => x.id) : [id];
    qi = Math.max(0, queue.indexOf(id));
    player.classList.toggle('is-vertical', vertical);
    loadVideo(id);
    player.showModal();
    openedAt = performance.now();
    $('#playerClose').focus();
    document.documentElement.classList.add('has-modal');
  };
  const closeVideo = () => {
    if (!player.open || player.classList.contains('is-closing')) return;
    if (reduce) { player.close(); return; }
    player.classList.add('is-closing');
    setTimeout(() => { player.classList.remove('is-closing'); player.close(); }, 200);
  };
  const step2 = (d) => { const n = qi + d; if (n < 0 || n >= queue.length) return; qi = n; loadVideo(queue[qi]); };
  $('#pPrev').addEventListener('click', () => step2(-1));
  $('#pNext').addEventListener('click', () => step2(1));
  document.addEventListener('keydown', (e) => {
    if (!player.open) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); step2(1); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); step2(-1); }
  });
  player.addEventListener('cancel', (e) => { e.preventDefault(); closeVideo(); });
  // スマホ: 下に引いて閉じる
  let pull = null, swiped = false, openedAt = 0;
  player.addEventListener('pointercancel', () => (pull = null));
  player.addEventListener('pointerdown', (e) => { if (e.target === player) pull = e.clientY; });
  player.addEventListener('pointerup', (e) => { if (pull != null) { const dy = e.clientY - pull; if (Math.abs(dy) > 80) swiped = true; if (dy > 80) closeVideo(); else if (dy < -80) step2(1); } pull = null; });
  player.addEventListener('close', () => {
    box.innerHTML = ''; box.style.backgroundImage = '';
    document.documentElement.classList.remove('has-modal');
    (lastFocus?.isConnected ? lastFocus : $('#still')).focus();
  });
  $('#playerClose').addEventListener('click', closeVideo);
  player.addEventListener('click', (e) => {
    if (swiped) { swiped = false; return; }
    if (e.target === player && performance.now() - openedAt > 400) closeVideo();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-video]');
    if (!b) return;
    e.preventDefault();
    openVideo(b.dataset.video, b.dataset.vertical === '1');
  });

  // ---------- ショートの送り ----------
  const rail = $('#rail');
  const step = (d) => {
    const card = $('.short', rail);
    rail.scrollBy({ left: d * (card.offsetWidth + 20) * 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  $('#railPrev').addEventListener('click', () => step(-1));
  $('#railNext').addEventListener('click', () => step(1));
  rail.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });

  // ---------- ナビ: スクロールで背景、今いる章に印 ----------
  const nav = $('#nav');
  const paper = $$('.questions, .about');
  const onScroll = () => {
    nav.classList.toggle('is-solid', scrollY > 40);
    const y = nav.offsetHeight / 2;
    nav.classList.toggle('is-paper', paper.some((el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const links = $$('.nav__links a');
  const secIO = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${e.target.id}`));
      links.forEach((a) => a.hasAttribute('aria-current') && a.setAttribute('aria-current', 'true'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'questions', 'videos', 'about', 'contact'].forEach((id) => secIO.observe(document.getElementById(id)));

  // ---------- 出現 ----------
  const revealIO = reduce ? null : new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  function observeReveals() {
    $$('.reveal:not(.is-in)').forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add('is-in')));
  }

  // ---------- お仕事: 件名つき mailto とコピー ----------
  const setMail = () => { $('#mailto').href = `mailto:${D.channel.email}?subject=${encodeURIComponent(t('mail_subject'))}`; };
  $('#copyMail').addEventListener('click', async (e) => {
    try { await navigator.clipboard.writeText(D.channel.email); e.target.textContent = t('copied'); setTimeout(() => (e.target.textContent = t('copy')), 1800); } catch (err) {}
  });
  // 質問: スマホでほかの質問を開く
  $('#qmore').addEventListener('click', () => { $('#qlist').classList.add('is-open'); $('.q--more .q__btn')?.focus(); });
  // スマホの下のバー: ヒーローを過ぎてから、お仕事の章では隠す
  const dock = $('#dock');
  const dockOn = () => {
    const past = scrollY > innerHeight * .8;
    const c = $('#contact').getBoundingClientRect();
    const inContact = c.top < innerHeight && c.bottom > 0;
    const o = $('.outro').getBoundingClientRect();
    dock.classList.toggle('is-on', past && !inContact && !(o.top < innerHeight));
  };
  addEventListener('scroll', dockOn, { passive: true });

  // ---------- 言語 ----------
  $$('.lang__btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  let first = 'ja';
  const q = new URLSearchParams(location.search).get('lang');
  try { first = q || localStorage.getItem('yohji-lang') || 'ja'; } catch (e) { first = q || 'ja'; }
  applyLang(first);
})();
