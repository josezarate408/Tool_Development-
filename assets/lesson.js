/* Psychometrics lesson engine: same loop as the statistics and qualitative sites.
   Predict → experiment → the idea → do it on the Raíces scale project → practice → check yourself → defend → explain it back.
   Storage keys start with "pm-" so they never collide with the other sites. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Shared notebook store (fields typed in "Do it" sections)
  const NB = {
    fields: () => get('pm-fields', {}),
    meta: () => get('pm-meta', {}),
    set(key, val, label, lesson) { const f = NB.fields(); f[key] = val; put('pm-fields', f); const m = NB.meta(); m[key] = { label, lesson }; put('pm-meta', m); },
    val: k => (NB.fields()[k] || '')
  };
  window.PM = { NB, esc, get, put };

  const extraCss = `
.sort-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,220px);gap:10px;align-items:center;padding:10px 0;border-bottom:1px dashed var(--line)}
.sort-row .why{grid-column:1/-1;font-size:14.5px;display:none;padding:8px 12px;border-radius:10px}
.sort-row.r .why,.sort-row.w .why{display:block}
.sort-row.r .why{background:color-mix(in srgb,var(--g) 12%,transparent)}.sort-row.w .why{background:color-mix(in srgb,var(--bad) 10%,transparent)}
.sort-row.r select{border-color:var(--g)}.sort-row.w select{border-color:var(--bad)}
@media(max-width:600px){.sort-row{grid-template-columns:minmax(0,1fr)}}
.scen{border-top:1px dashed var(--line);padding-top:12px;margin-top:12px}
.fld label{display:block;font-weight:600;font-size:15px;margin:14px 0 4px}
.fld .hint{font-size:14px;color:var(--mute);margin:0 0 6px}
.fld textarea,.fld input,.fld select{width:100%;font:16px/1.5 Inter,sans-serif;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--bg);color:var(--ink)}
.fld textarea{min-height:100px;resize:vertical}
.saved{font-size:12px;color:var(--g);margin-left:8px;opacity:0;transition:opacity .3s;font-weight:500}.saved.on{opacity:1}
.preview{background:var(--bg);border:1.5px dashed var(--line);border-radius:12px;padding:14px 16px;margin-top:12px;font:17px/1.6 Newsreader,Georgia,serif}
.miss{color:var(--bad);font-family:Inter,sans-serif;font-size:13px}
.model{margin-top:8px}
table.cmp{width:100%;border-collapse:collapse;font-size:15px;margin:0 0 1rem}
table.cmp th,table.cmp td{border-bottom:1px solid var(--line);padding:9px 8px;text-align:left;vertical-align:top}
table.cmp th{font-size:13px;color:var(--mute);font-weight:600}
@media(max-width:600px){table.cmp{display:block;overflow-x:auto}}
.terms{margin:0 0 1rem}
.quote{border-left:4px solid var(--lv);padding:6px 0 6px 14px;font:17px/1.55 Newsreader,Georgia,serif;margin:0 0 1rem}
.lab-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
@media(min-width:760px){.lab-grid{grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)}}
.tx{max-height:480px;overflow:auto;border:1px solid var(--line);border-radius:12px;padding:6px 8px;background:var(--bg)}
.seg{padding:9px 10px;border-radius:10px;margin:4px 0;cursor:pointer;border:1.5px solid transparent;font:16px/1.5 Newsreader,Georgia,serif}
.seg:hover{border-color:var(--line)}.seg.sel{border-color:var(--lv);background:color-mix(in srgb,var(--lv) 10%,transparent)}
.seg .who{font:600 12px Inter,sans-serif;color:var(--mute);margin-right:6px}
.chip{display:inline-flex;align-items:center;font:500 12.5px Inter,sans-serif;background:color-mix(in srgb,var(--lv) 15%,var(--bg));border-radius:999px;padding:3px 10px;margin:5px 5px 0 0}
.chip .x{margin-left:6px;opacity:.6;cursor:pointer}
.cb{border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--bg);max-height:560px;overflow:auto;font-size:14.5px}
.cat{border:1px solid var(--line);border-radius:12px;padding:10px;margin:10px 0;background:var(--soft)}
.cat h4{margin:0 0 4px;font-size:15px;display:flex;justify-content:space-between;gap:8px}
.pill{display:inline-flex;align-items:center;gap:4px;font-size:13px;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:2px 4px 2px 10px;margin:4px 4px 0 0}
.pill select{min-height:28px;max-width:96px;font-size:12px;border:0;padding:0 2px;background:transparent}
.cb input[type=text],.codeIn{width:100%;font:15px Inter,sans-serif;border:1.5px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--bg);color:var(--ink);min-height:42px}
.cat textarea{width:100%;min-height:56px;font:14px Inter,sans-serif;border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:var(--bg);color:var(--ink);margin-top:6px}
.book section h2 .secno{color:var(--lv);font-variant-numeric:tabular-nums;margin-right:4px}
.lvtag{display:inline-block;font:600 11.5px Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase;border-radius:999px;padding:3px 10px;margin:0 0 6px}
.lv-basic{background:color-mix(in srgb,#0f8f7e 14%,transparent);color:#0b6f62}.lv-core{background:color-mix(in srgb,var(--lv) 14%,transparent);color:var(--lv)}.lv-advanced{background:color-mix(in srgb,#c2185b 13%,transparent);color:#a3144d}
figure.sim{margin:18px 0;border:1.5px solid color-mix(in srgb,var(--lv) 40%,var(--line));border-radius:16px;padding:16px 18px;background:var(--bg)}
figure.sim figcaption{font:600 13px Inter,sans-serif;color:var(--lv);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px}
.exercise{border-left:4px solid var(--lv);background:var(--soft);border-radius:0 14px 14px 0;padding:14px 16px;margin:14px 0}
.exk{font:600 12.5px Inter,sans-serif;text-transform:uppercase;letter-spacing:.05em;color:var(--lv);margin:0 0 6px}
.goalbox{border:1px solid var(--line);border-radius:16px;padding:14px 18px;margin:0 0 8px;background:var(--soft)}
.goalbox ul{margin:4px 0 0;padding-left:1.2em}
.sumlist li{margin:6px 0}
dl.gloss{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:8px 16px}dl.gloss dt{font-weight:600}dl.gloss dd{margin:0}
@media(max-width:600px){dl.gloss{grid-template-columns:minmax(0,1fr)}dl.gloss dd{margin-bottom:8px}}
.book p,.book li{font-size:17px;line-height:1.7}
.dlg{border:1px solid var(--line);border-radius:12px;padding:10px 12px;max-height:340px;overflow:auto;background:var(--soft);margin:8px 0}
.dlg .r{margin:6px 0}.dlg .r b{font:600 12px Inter,sans-serif;color:var(--mute);margin-right:6px}
.meter{height:10px;border-radius:6px;background:var(--line);overflow:hidden;margin:4px 0 10px}.meter i{display:block;height:100%;background:var(--lv);transition:width .4s}
.satsvg{width:100%;height:auto;display:block;margin:8px 0}
.alrow{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:8px;align-items:center;margin:6px 0}
.alrow select{width:100%;font:15px Inter,sans-serif;border:1.5px solid var(--line);border-radius:10px;padding:7px 9px;background:var(--bg);color:var(--ink)}
.alout li{margin:6px 0}.alout .ok{color:var(--g)}.alout .bad{color:var(--bad)}
@media(max-width:600px){.alrow{grid-template-columns:minmax(0,1fr)}}
.pos{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:8px 0 12px}
.posc{background:var(--soft);border-radius:14px;padding:12px 14px;border-left:4px solid var(--lv)}
.posc p{margin:4px 0 0;font-size:15px}
ul.refs{padding-left:0;list-style:none}ul.refs li{padding-left:2em;text-indent:-2em;margin:0 0 8px;font-size:15px}
.tag{display:inline-block;font-size:12.5px;background:var(--bg);border-radius:8px;padding:2px 8px;margin:2px 4px 2px 0;border:1px solid var(--line)}
.stance{background:var(--bg);border-radius:12px;padding:12px 14px;margin-top:8px}
.ticks{display:flex;justify-content:space-between;font-size:12px;color:var(--mute);gap:6px}
`;

  const LV = ['#0f8f7e', '#e8643c', '#7a5af0', '#2f6fe0', '#c2185b', '#b7791f'];
  const LN = ['Foundations and test construction', 'Item and test statistics', 'Reliability', 'Validity', 'Interpreting standardized test results', 'Modern measurement theory'];

  window.Lesson = function (L) {
    const key = 'pm-lesson-' + L.id;
    let st = { pick: null, lab: false, ans: L.quiz.map(() => null), labState: {}, extra: {}, streak: 0, solved: 0 };
    const s0 = get(key, null); if (s0 && s0.ans && s0.ans.length === L.quiz.length) st = Object.assign(st, s0);
    st.extra = st.extra || {};
    const save = () => put(key, st);
    document.title = L.title + ' · Psychometrics by doing';
    const style = document.createElement('style'); style.textContent = extraCss; document.head.appendChild(style);
    document.documentElement.style.setProperty('--lv', LV[L.level] || LV[0]);
    try { put('pm-last', { id: L.id, title: L.title, href: location.pathname.split('/').pop() }); const d = new Date(), k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, days = get('pm-days', []); if (!days.includes(k)) { days.push(k); put('pm-days', days.slice(-400)); } } catch (e) { }

    // ---------- assemble the chapter: sections in reading order ----------
    const D = L.doit;
    let seq = (L.book || []).slice();
    if (!seq.some(x => x.idea)) seq.splice(Math.min(1, seq.length), 0, { idea: true });
    if (!seq.some(x => x.sim === 'main')) { const i = seq.findIndex(x => x.idea); seq.splice(i, 0, { h: L.simTitle || 'Try it first', level: 'basic', html: '', sim: 'main' }); }
    (L.seminar && L.seminar.debates || []).forEach(d => seq.push({ h: d.title, level: 'advanced', html: (d.text ? `<p>${d.text}</p>` : '') + (d.positions || []).map(([w, t]) => `<p><b>${w}.</b> ${t}</p>`).join('') + (d.take ? `<p>${d.take}</p>` : '') }));
    { const di = seq.findIndex(x => x.doit); if (di >= 0) seq.push(seq.splice(di, 1)[0]); else if (D) seq.push({ h: D.title, level: 'core', html: '', doit: true }); }
    const tags = { basic: 'Foundations', core: 'Core', advanced: 'Going further' };
    let simN = 0;
    const secHtml = (x, n) => {
      const id = 'sec-' + n;
      const head = `<h2><span class="secno">${L.id}.${n}</span> ${x.idea ? L.ideaTitle : x.h}</h2>`;
      const tag = `<p class="lvtag lv-${x.idea ? 'core' : (x.level || 'core')}">${tags[x.idea ? 'core' : (x.level || 'core')]}</p>`;
      let body = x.idea ? L.idea : (x.html || '');
      if (x.sim === 'main') { simN++; body += `<figure class="sim" id="mainsim"><figcaption>Simulation ${L.id}.${String.fromCharCode(96 + simN)} · ${esc(L.lab.title || x.simTitle || 'Learn by doing')}</figcaption>
<p style="font-weight:500;margin:0 0 4px">Before you start, predict: ${L.predict.q}</p>
<div class="choices" id="pred">${L.predict.options.map((o, i) => `<button data-i="${i}" aria-pressed="false">${o}</button>`).join('')}</div>
<div class="lab locked" id="lab" aria-hidden="true"></div>
<p class="fb" id="fb" aria-live="polite" aria-atomic="true">Make your prediction to unlock the simulation.</p></figure>`; }
      else if (x.sim) { simN++; body += `<figure class="sim"><figcaption>Simulation ${L.id}.${String.fromCharCode(96 + simN)} · ${esc(x.sim.title || '')}</figcaption><div class="xsim" data-n="${n}"></div><p class="fb xfb" style="display:none"></p></figure>`; }
      if (x.doit) body += `<div class="exercise"><p class="exk">Exercise ${L.id} · Apply it to the Raíces scale (or your own measure)</p>${D.intro || ''}<div id="doit"></div></div>`;
      if (x.after) body += x.after;
      return `<section id="${id}">${tag}${head}${body}</section>`;
    };
    const R = L.seminar && L.seminar.readings;
    document.body.insertAdjacentHTML('afterbegin', `
<header class="lhead"><div class="prog"><i id="progbar"></i></div><div class="bar"><span>Chapter ${L.id}</span><span id="pct">0% complete</span></div></header>
<div class="band" id="top"><div class="band-in"><p class="kicker">Part ${L.level + 1} · ${LN[L.level] || ''}</p><h1><span style="opacity:.8">${L.id}</span> ${esc(L.title)}</h1><p class="topic">${L.question}</p></div></div>
<main class="book">
${L.goals ? `<div class="goalbox"><p class="exk">In this chapter you will</p><ul>${L.goals.map(g => `<li>${g}</li>`).join('')}</ul><p class="small mute" style="margin:6px 0 0">Sections are marked <span class="lvtag lv-basic">Foundations</span> <span class="lvtag lv-core">Core</span> <span class="lvtag lv-advanced">Going further</span> so you can move from first principles to advanced understanding.</p></div>` : ''}
<section id="opening"><p class="lvtag lv-basic">Opening case</p>${L.intro}<p class="small mute">People, schools, items and data in this book are invented for teaching.</p></section>
${seq.map((x, i) => secHtml(x, i + 1)).join('\n')}
${L.summary ? `<section id="summary"><h2>Chapter summary</h2><ul class="sumlist">${L.summary.map(t => `<li>${t}</li>`).join('')}</ul></section>` : ''}
${L.terms ? `<section id="terms"><h2>Key terms</h2><dl class="gloss">${L.terms.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></section>` : ''}
${L.practice ? `<section id="practice"><h2>Practice simulation</h2><p>Each round draws a new scenario. Decide, then read why. Aim for a streak of five.</p>
<div class="card"><div id="pq"></div><div class="btns"><button id="pnext">Next scenario</button></div>
<div class="stats"><div class="stat"><span>Current streak</span><b id="pstreak">0</b></div><div class="stat"><span>Solved</span><b id="psolved">0</b></div></div></div></section>` : ''}
<section id="quiz-sec"><h2>Review questions</h2><div id="qs"></div>
<p id="score" class="fb" aria-live="polite" aria-atomic="true"></p></section>
${L.defend ? `<section id="defend"><h2>Questions to think with</h2><p>Answer each in your own words first, then compare with a sample answer.</p>${L.defend.map((d, i) => `<div class="q"><p>${i + 1}. ${d.q}</p><details class="exp"><summary>Show a sample answer</summary><div class="why" style="margin:0 0 8px">${d.a}</div></details></div>`).join('')}</section>` : ''}
<section id="explain-sec"><h2>Write to learn</h2>
<p>Explain the main idea of this chapter in your own words, as if teaching a classmate. Then, if you like, copy it with a feedback prompt into a Claude chat.</p>
<label for="explain" class="small mute">Your explanation (saved in this browser)</label>
<textarea id="explain" style="width:100%;min-height:140px;font:16px/1.5 Inter,sans-serif;border:1.5px solid var(--line);border-radius:12px;padding:12px;background:var(--bg);color:var(--ink)"></textarea>
<div class="btns"><button id="copyex">Copy with feedback prompt</button></div>
<p class="small mute" id="exmsg" aria-live="polite"></p></section>
<section id="reading"><h2>Further reading</h2><p>${L.read}</p>${R ? `<ul class="refs">${R.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
${L.next ? `<p>Next chapter: <a href="${L.next[1]}">${L.next[0]}</a></p>` : ''}
<p><a href="../notebook.html">Open your measurement notebook →</a></p>
<button id="restart">Reset this chapter</button></section>
</main>`);

    const secs = [['top', 'Opening case']].concat(seq.map((x, i) => ['sec-' + (i + 1), `${L.id}.${i + 1} ${x.idea ? L.ideaTitle : x.h}`]), L.summary ? [['summary', 'Summary']] : [], L.terms ? [['terms', 'Key terms']] : [], L.practice ? [['practice', 'Practice simulation']] : [], [['quiz-sec', 'Review questions']], L.defend ? [['defend', 'Questions to think with']] : [], [['explain-sec', 'Write to learn']], [['reading', 'Further reading']]);
    const sh = document.createElement('script'); sh.src = '../assets/shell.js'; sh.onload = () => window.Shell({ prefix: '../', current: L.id, title: `${L.id} ${L.title}`, sections: secs }); document.head.appendChild(sh);
    const $ = id => document.getElementById(id), lab = $('lab'), fb = $('fb');
    const prog = () => { const tot = 2 + L.quiz.length, done = (st.pick !== null) + st.lab + st.ans.filter(a => a !== null).length, p = Math.round(done / tot * 100); $('pct').textContent = p + '% complete'; $('progbar').style.width = p + '%'; if (p === 100) celebrate(); };
    let celebrated = st.pick !== null && st.lab && st.ans.every(a => a !== null);
    function celebrate() {
      if (celebrated) return; celebrated = true;
      const box = document.createElement('div'); box.className = 'done-banner'; box.setAttribute('role', 'status');
      box.innerHTML = `Chapter ${L.id} complete.${L.next ? ` <a href="${L.next[1]}">Next: ${L.next[0]} →</a>` : ''}`;
      $('score').after(box);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cols = ['#0f8f7e', '#e8643c', '#7a5af0', '#2f6fe0', '#f4a261'];
      for (let i = 0; i < 70; i++) { const c = document.createElement('i'); c.className = 'confetti'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length]; c.style.animationDelay = Math.random() * 0.6 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 3200); }
    }
    const labDone = () => { if (!st.lab) { st.lab = true; save(); prog(); fb.innerHTML = `<b>Simulation complete.</b> ${L.predict.reveal}`; } };

    // ---------- predict + main simulation ----------
    let labBuilt = false;
    const unlock = () => {
      lab.classList.remove('locked'); lab.removeAttribute('aria-hidden');
      if (!labBuilt) { labBuilt = true; LABS[L.lab.type](lab, L.lab, st.labState, labDone, save); }
      const right = st.pick === L.predict.answer;
      fb.innerHTML = st.lab ? `<b>Simulation complete.</b> ${L.predict.reveal}` : `${right ? 'Good instinct.' : 'Hold that thought.'} ${L.predict.go}`;
    };
    $('pred').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      st.pick = +b.dataset.i; save(); prog();
      $('pred').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); unlock();
    }));
    if (st.pick !== null) { $('pred').querySelector(`[data-i="${st.pick}"]`).setAttribute('aria-pressed', 'true'); unlock(); }

    // ---------- additional simulations inside sections ----------
    document.querySelectorAll('.xsim').forEach(el => {
      const n = +el.dataset.n, x = seq[n - 1], c = x.sim, k = 'x' + n;
      st.extra[k] = st.extra[k] || {};
      const out = el.parentNode.querySelector('.xfb');
      LABS[c.type](el, c, st.extra[k], () => { if (c.done) { out.style.display = 'block'; out.innerHTML = c.done; } }, save);
    });

    // ---------- exercise ----------
    if (D) buildDoit($('doit'), D, L.id);

    // ---------- practice ----------
    if (L.practice) {
      let order = shuffle(L.practice.map((_, i) => i)), pos = 0;
      const show = () => {
        const p = L.practice[order[pos % order.length]]; pos++;
        const box = $('pq'); box.innerHTML = `<div class="q"><p>${p.q}</p><div class="opts">${p.o.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><div class="why" aria-live="polite"></div></div>`;
        let answered = false;
        box.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
          if (answered) return; answered = true; const i = +b.dataset.i, ok = i === p.a;
          b.classList.add(ok ? 'right' : 'wrong'); if (!ok) box.querySelector(`[data-i="${p.a}"]`).classList.add('right');
          box.querySelector('.why').innerHTML = (ok ? '<b>Yes.</b> ' : '<b>Not quite.</b> ') + p.w;
          st.streak = ok ? st.streak + 1 : 0; if (ok) st.solved++; save(); $('pstreak').textContent = st.streak; $('psolved').textContent = st.solved;
        });
      };
      $('pstreak').textContent = st.streak; $('psolved').textContent = st.solved;
      $('pnext').onclick = show; show();
    }

    // ---------- review questions ----------
    const qs = $('qs');
    L.quiz.forEach((q, qi) => {
      const d = document.createElement('div'); d.className = 'q';
      d.innerHTML = `<p>${qi + 1}. ${q.q}</p><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`;
      const paint = i => { d.querySelectorAll('button').forEach(b => b.classList.remove('right', 'wrong')); const b = d.querySelector(`[data-i="${i}"]`); b.classList.add(i === q.a ? 'right' : 'wrong'); d.querySelector('.why').innerHTML = (i === q.a ? '<b>Correct.</b> ' : '<b>Not quite.</b> ') + q.w; };
      d.querySelectorAll('button').forEach(b => b.onclick = () => { const i = +b.dataset.i; st.ans[qi] = i; save(); paint(i); score(); prog(); });
      if (st.ans[qi] !== null) paint(st.ans[qi]);
      qs.appendChild(d);
    });
    const score = () => { const n = st.ans.filter(a => a !== null).length, r = st.ans.filter((a, i) => a === L.quiz[i].a).length; $('score').textContent = n ? `${r} of ${L.quiz.length} correct${n < L.quiz.length ? ` (${n} answered)` : ''}.` : ''; };
    score();

    // ---------- write to learn ----------
    const ex = $('explain'), exKey = 'explain-' + L.id;
    ex.value = NB.val(exKey);
    ex.oninput = () => NB.set(exKey, ex.value, `Write to learn: ${L.title}`, L.id);
    $('copyex').onclick = () => {
      const txt = `I'm learning psychometrics. Here is my explanation of "${L.title}". Please critique it like a patient psychometrics professor: what is accurate, what is missing or confused, and one question that would test whether I really understand it. Don't rewrite it for me.\n\n${ex.value}`;
      navigator.clipboard.writeText(txt).then(() => $('exmsg').textContent = 'Copied. Paste it into a Claude chat.', () => $('exmsg').textContent = 'Copy failed. Select the text and copy it manually.');
    };
    $('restart').onclick = () => { if (confirm('Reset your predictions, simulations and review answers for this chapter? Your notebook entries stay.')) { localStorage.removeItem(key); location.reload(); } };
    prog();
  };

  // ---------- Do it: auto-saved fields + live preview ----------
  function fill(tpl) {
    const f = NB.fields();
    return tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => { const v = (f[k] || '').trim(); return v ? esc(v).replace(/\n/g, '<br>') : `<span class="miss">[${k}]</span>`; });
  }
  function buildDoit(el, D, lessonId) {
    D.fields.forEach(f => {
      const w = document.createElement('div'); w.className = 'fld';
      const id = 'f-' + f.key;
      let input;
      if (f.options) input = `<select id="${id}"><option value="">— choose —</option>${f.options.map(o => `<option>${esc(o)}</option>`).join('')}</select>`;
      else if (f.short) input = `<input type="text" id="${id}" placeholder="${esc(f.placeholder || '')}">`;
      else input = `<textarea id="${id}" placeholder="${esc(f.placeholder || '')}" style="${f.rows ? `min-height:${f.rows * 27}px` : ''}"></textarea>`;
      w.innerHTML = `<label for="${id}">${f.label}<span class="saved" id="s-${f.key}">saved</span></label>${f.hint ? `<p class="hint">${f.hint}</p>` : ''}${input}`;
      el.appendChild(w);
      const inp = w.querySelector('#' + id); inp.value = NB.val(f.key);
      let t; const on = () => { NB.set(f.key, inp.value, f.label.replace(/<[^>]+>/g, ''), lessonId); const s = document.getElementById('s-' + f.key); s.classList.add('on'); clearTimeout(t); t = setTimeout(() => s.classList.remove('on'), 900); upd(); };
      inp.addEventListener('input', on); inp.addEventListener('change', on);
    });
    let prev;
    if (D.template) { const l = document.createElement('p'); l.className = 'small mute'; l.style.margin = '14px 0 0'; l.textContent = D.previewLabel || 'Live preview (this goes in your notebook)'; el.appendChild(l); prev = document.createElement('div'); prev.className = 'preview'; el.appendChild(prev); }
    if (D.model) { const d = document.createElement('details'); d.className = 'exp model'; d.innerHTML = `<summary>${D.modelLabel || 'Compare with a worked example'}</summary><div class="why">${D.model}</div>`; el.appendChild(d); }
    if (D.task) { const p = document.createElement('p'); p.className = 'task'; p.style.marginTop = '14px'; p.innerHTML = `<b>Your turn:</b> ${D.task}`; el.appendChild(p); }
    function upd() { if (prev) prev.innerHTML = fill(D.template); }
    upd();
  }

  // ---------- lab types ----------
  const LABS = {};
  LABS.sort = (el, c, S, done, save) => {
    el.innerHTML = (c.intro ? `<p style="margin:14px 0 4px">${c.intro}</p>` : '') + c.items.map((it, i) => `<div class="sort-row"><div>${it.t}</div><select aria-label="Category for item ${i + 1}"><option value="">— choose —</option>${c.buckets.map(b => `<option>${esc(b)}</option>`).join('')}</select><div class="why"></div></div>`).join('') + `<div class="btns"><button class="primary" type="button">Check my answers</button></div><p class="fb" style="display:none"></p>`;
    const rows = [...el.querySelectorAll('.sort-row')], out = el.querySelector('p.fb');
    S.v = S.v || [];
    rows.forEach((r, i) => { const s = r.querySelector('select'); if (S.v[i]) s.value = S.v[i]; s.onchange = () => { S.v[i] = s.value; save(); }; });
    el.querySelector('button.primary').onclick = () => {
      let right = 0;
      rows.forEach((row, i) => { const it = c.items[i], v = row.querySelector('select').value; row.classList.remove('r', 'w'); if (!v) return; const ok = v === it.b; if (ok) right++; row.classList.add(ok ? 'r' : 'w'); row.querySelector('.why').innerHTML = (ok ? '✓ ' : `✗ Best fit: <b>${esc(it.b)}</b>. `) + (it.why || ''); });
      out.style.display = 'block'; out.innerHTML = `${right} of ${c.items.length} correct.${right === c.items.length ? ' Nicely done.' : ' Read the explanations, then try again.'}`;
      if (right === c.items.length) done();
    };
  };
  LABS.scenarios = (el, c, S, done, save) => {
    S.got = S.got || [];
    c.items.forEach((s, si) => {
      const box = document.createElement('div'); box.className = 'scen';
      box.innerHTML = `<p style="font-weight:500;margin:0 0 8px">${si + 1}. ${s.q}</p><div class="opts">${s.o.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><div class="why" aria-live="polite"></div>`;
      box.querySelectorAll('button').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, ok = i === s.a;
        box.querySelectorAll('button').forEach(x => x.classList.remove('wrong')); b.classList.add(ok ? 'right' : 'wrong');
        box.querySelector('.why').innerHTML = (ok ? '<b>Yes.</b> ' : '<b>Not quite.</b> ') + s.w[i];
        if (ok && !S.got.includes(si)) { S.got.push(si); save(); } if (S.got.length === c.items.length) done();
      });
      el.appendChild(box);
    });
  };
  LABS.slider = (el, c, S, done, save) => {
    S.seen = S.seen || [];
    el.innerHTML = `${c.intro ? `<p style="margin:14px 0 4px">${c.intro}</p>` : ''}<div class="ctl"><label for="stance">${c.label || 'Position'}</label><input id="stance" type="range" min="0" max="${c.stops.length - 1}" step="1" value="${S.v || 0}"></div><div class="ticks">${c.stops.map(s => `<span>${esc(s.short)}</span>`).join('')}</div><div class="stance" aria-live="polite"></div>`;
    const r = el.querySelector('input'), out = el.querySelector('.stance');
    const upd = () => { const i = +r.value, s = c.stops[i]; S.v = i; if (!S.seen.includes(i)) S.seen.push(i); save(); out.innerHTML = `<b>${esc(s.name)}</b><br>${s.text}`; if (S.seen.length === c.stops.length) done(); };
    r.oninput = upd; upd();
  };
  LABS.reveal = (el, c, S, done, save) => { // write first, then compare
    el.innerHTML = `<p style="margin:14px 0 6px">${c.prompt}</p>${c.material || ''}<div class="fld"><textarea id="rv" placeholder="${esc(c.placeholder || '')}" style="min-height:${c.rows ? c.rows * 27 : 140}px"></textarea></div><div class="btns"><button class="primary" type="button">Compare with an expert version</button></div><div class="why" id="rvout"></div>`;
    const ta = el.querySelector('#rv'); ta.value = NB.val(c.key);
    ta.oninput = () => NB.set(c.key, ta.value, c.label, c.lesson);
    el.querySelector('button.primary').onclick = () => {
      if (ta.value.trim().length < (c.min || 40)) { el.querySelector('#rvout').innerHTML = '<p class="mute">Write a little more before comparing; the comparison is the point.</p>'; return; }
      el.querySelector('#rvout').innerHTML = `<div class="card" style="margin-top:10px">${c.expert}</div>`; done();
    };
  };
  // Branching interview simulator: your question shapes what the participant says
  // =====================================================================
  // Psychometric simulations
  // =====================================================================
  const RNG = s => { let x = Math.floor(s) % 2147483647; if (x <= 0) x += 2147483646; return () => (x = x * 16807 % 2147483647) / 2147483647; };
  const gauss = r => { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); };
  const Phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  const dnorm = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const vr = a => { const m = mean(a); return a.reduce((s, v) => s + (v - m) * (v - m), 0) / (a.length - 1); };
  const sdv = a => Math.sqrt(vr(a));
  const cor = (a, b) => { const ma = mean(a), mb = mean(b); let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < a.length; i++) { const x = a[i] - ma, y = b[i] - mb; sab += x * y; saa += x * x; sbb += y * y; } return saa && sbb ? sab / Math.sqrt(saa * sbb) : 0; };
  const fx = (v, d = 2) => (isFinite(v) ? v.toFixed(d) : '–');
  const fr = (v, d = 2) => (isFinite(v) ? v.toFixed(d).replace(/^(-?)0\./, '$1.') : '–'); // APA: no leading zero for values bounded by 1
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const eig = A0 => { // Jacobi eigenvalues of a symmetric matrix
    const n = A0.length, A = A0.map(r => r.slice());
    for (let sweep = 0; sweep < 80; sweep++) {
      let off = 0; for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p][q] * A[p][q];
      if (off < 1e-12) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-14) continue;
        const th = (A[q][q] - A[p][p]) / (2 * A[p][q]), t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1)), cs = 1 / Math.sqrt(t * t + 1), sn = t * cs;
        for (let k = 0; k < n; k++) { const kp = A[k][p], kq = A[k][q]; A[k][p] = cs * kp - sn * kq; A[k][q] = sn * kp + cs * kq; }
        for (let k = 0; k < n; k++) { const pk = A[p][k], qk = A[q][k]; A[p][k] = cs * pk - sn * qk; A[q][k] = sn * pk + cs * qk; }
      }
    }
    return A.map((r, i) => r[i]).sort((a, b) => b - a);
  };
  const corMat = cols => cols.map((a, i) => cols.map((b, j) => (i === j ? 1 : cor(a, b))));
  window.PM.stats = { RNG, gauss, Phi, mean, vr, cor, eig };

  // A small SVG plotting helper shared by the simulations
  const PLOT = o => {
    const W = o.W || 640, H = o.H || 260, L = 50, R = 16, T = 14, B = 42;
    const X = v => L + (v - o.x[0]) / (o.x[1] - o.x[0]) * (W - L - R);
    const Y = v => H - B - (clamp(v, o.y[0], o.y[1]) - o.y[0]) / (o.y[1] - o.y[0]) * (H - T - B);
    const tk = (a, n) => Array.from({ length: n + 1 }, (_, i) => a[0] + (a[1] - a[0]) * i / n);
    let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'Chart')}" style="width:100%;height:auto;display:block;margin:8px 0">`;
    (o.bands || []).forEach(b => { s += `<rect x="${X(b.x0)}" y="${T}" width="${Math.max(0, X(b.x1) - X(b.x0))}" height="${H - T - B}" fill="${b.col}" opacity="${b.op || .15}"/>`; if (b.lab) s += `<text x="${(X(b.x0) + X(b.x1)) / 2}" y="${T + 13}" font-size="11.5" text-anchor="middle" fill="${b.col}" font-weight="600">${b.lab}</text>`; });
    tk(o.x, o.xn || 8).forEach(v => { s += `<line x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${H - B}" stroke="currentColor" opacity=".08"/><text x="${X(v)}" y="${H - B + 16}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".7">${o.xf ? o.xf(v) : +v.toFixed(2)}</text>`; });
    tk(o.y, o.yn || 4).forEach(v => { s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" opacity=".08"/><text x="${L - 6}" y="${Y(v) + 4}" font-size="11" text-anchor="end" fill="currentColor" opacity=".7">${o.yf ? o.yf(v) : +v.toFixed(2)}</text>`; });
    s += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="currentColor" opacity=".35"/><line x1="${L}" x2="${L}" y1="${T}" y2="${H - B}" stroke="currentColor" opacity=".35"/>`;
    if (o.xl) s += `<text x="${(L + W - R) / 2}" y="${H - 6}" font-size="12" text-anchor="middle" fill="currentColor" opacity=".8">${o.xl}</text>`;
    if (o.yl) s += `<text transform="translate(13 ${(T + H - B) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="currentColor" opacity=".8">${o.yl}</text>`;
    (o.series || []).forEach(se => {
      const pts = se.pts.filter(p => isFinite(p[1]));
      if (!pts.length) return;
      if (se.area) { s += `<path d="M${X(pts[0][0])},${Y(o.y[0])} ${pts.map(p => `L${X(p[0])},${Y(p[1])}`).join(' ')} L${X(pts[pts.length - 1][0])},${Y(o.y[0])}Z" fill="${se.col}" opacity="${se.op || .25}"/>`; }
      if (!se.noline) s += `<polyline fill="none" stroke="${se.col}" stroke-width="${se.w || 2.5}" ${se.dash ? 'stroke-dasharray="6 5"' : ''} points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}"/>`;
    });
    (o.vlines || []).forEach(v => { s += `<line x1="${X(v.x)}" x2="${X(v.x)}" y1="${T}" y2="${H - B}" stroke="${v.col || 'currentColor'}" stroke-width="2" ${v.dash ? 'stroke-dasharray="4 4"' : ''}/>${v.lab ? `<text x="${X(v.x) + 4}" y="${T + 12}" font-size="11.5" fill="${v.col || 'currentColor'}">${v.lab}</text>` : ''}`; });
    (o.hlines || []).forEach(v => { s += `<line x1="${L}" x2="${W - R}" y1="${Y(v.y)}" y2="${Y(v.y)}" stroke="${v.col || 'currentColor'}" stroke-width="1.5" ${v.dash ? 'stroke-dasharray="4 4"' : ''} opacity=".7"/>${v.lab ? `<text x="${W - R - 4}" y="${Y(v.y) - 5}" font-size="11.5" text-anchor="end" fill="${v.col || 'currentColor'}">${v.lab}</text>` : ''}`; });
    (o.dots || []).forEach(d => { s += `<circle cx="${X(d[0]).toFixed(1)}" cy="${Y(d[1]).toFixed(1)}" r="${d[3] || 3}" fill="${d[2] || 'var(--lv)'}" opacity="${d[4] || .55}"/>`; });
    (o.labels || []).forEach(t => { s += `<text x="${X(t.x)}" y="${Y(t.y)}" font-size="12" fill="${t.col || 'currentColor'}" text-anchor="${t.anchor || 'start'}" font-weight="600">${t.t}</text>`; });
    return s + '</svg>';
  };
  const legend = items => `<p class="small mute" style="margin:0 0 6px">${items.map(([col, t, dash]) => `<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px"><i style="display:inline-block;width:18px;height:0;border-top:3px ${dash ? 'dashed' : 'solid'} ${col}"></i>${t}</span>`).join('')}</p>`;
  const slider = (id, label, min, max, step, val) => `<div class="ctl"><label for="${id}">${label}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"><b id="${id}-v"></b></div>`;
  const stat = (lab, val) => `<div class="stat"><span>${lab}</span><b>${val}</b></div>`;
  const intro = c => (c.intro ? `<p style="margin:12px 0 6px">${c.intro}</p>` : '');
  const tip = (el, html, show = true) => { const w = el.querySelector('.simnote'); if (w) { w.style.display = show ? 'block' : 'none'; w.innerHTML = html; } };
  const cssPM = `.simnote{display:none;background:color-mix(in srgb,var(--lv) 9%,var(--bg));border-radius:12px;padding:10px 14px;margin:8px 0;font-size:15px}
table.it{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}table.it th,table.it td{padding:6px 6px;border-bottom:1px solid var(--line);text-align:right}table.it th:first-child,table.it td:first-child{text-align:left}table.it th{font-size:12px;color:var(--mute);font-weight:600}
table.it tr.pick td{background:color-mix(in srgb,var(--lv) 10%,transparent)}table.it tr.off td{opacity:.4}table.it td.flag{color:var(--bad);font-weight:600}
table.it select{min-height:34px;font-size:13px;padding:0 4px;border-radius:8px}table.it input[type=checkbox]{width:20px;height:20px;accent-color:var(--lv)}
.itwrap{overflow-x:auto;border:1px solid var(--line);border-radius:12px;padding:4px 8px;background:var(--bg)}
.numin{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:8px 0}.numin label{font-size:13px;color:var(--mute);display:block}.numin input{width:100%;min-height:44px;font:16px Inter,sans-serif;border:1.5px solid var(--line);border-radius:10px;padding:0 10px;background:var(--bg);color:var(--ink)}
.ktab{display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;align-items:center;max-width:420px;margin:8px 0;font-size:14px}.ktab input{width:100%;min-height:44px;font:16px Inter,sans-serif;border:1.5px solid var(--line);border-radius:10px;padding:0 10px;background:var(--bg);color:var(--ink);text-align:center}.ktab span{color:var(--mute);font-size:13px;text-align:center}
.bank{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;margin:8px 0}.bank label{display:flex;gap:8px;align-items:center;border:1.5px solid var(--line);border-radius:10px;padding:6px 10px;font-size:13.5px;cursor:pointer;min-height:44px}.bank label.on{border-color:var(--lv);background:color-mix(in srgb,var(--lv) 10%,transparent)}.bank input{accent-color:var(--lv);width:18px;height:18px}
.book pre.r{background:#15171c;color:#e6e8ee;border-radius:14px;padding:14px 16px;font:13.5px/1.55 "JetBrains Mono",monospace;overflow-x:auto;margin:0 0 6px}.book pre.r .cm{color:#8b93a7}
.book p.rcap{font-size:13px;color:var(--mute);margin:0 0 1rem}
.book .out{font-size:12.5px}
.callout{border-radius:14px;padding:12px 16px;margin:0 0 1rem;background:var(--soft);border-left:4px solid var(--lv)}.callout p:last-child{margin:0}
.callout .exk{margin-bottom:4px}`;
  { const st = document.createElement('style'); st.textContent = cssPM; document.head.appendChild(st); }
  const bindSliders = (el, defs, onchg) => defs.forEach(([id, fmt]) => { const i = el.querySelector('#' + id), v = el.querySelector('#' + id + '-v'); const upd = () => { v.textContent = fmt ? fmt(+i.value) : i.value; }; upd(); i.addEventListener('input', () => { upd(); onchg(id, +i.value); }); });

  // ---------- 1. Classical test theory: X = T + E ----------
  LABS.ctt = (el, c, S, done, save) => {
    S.seen = S.seen || []; let rel = S.rel || .7, seed = 3, mode = 'tx';
    el.innerHTML = `${intro(c)}${slider('ctt-r', 'Reliability (ρ<sub>XX′</sub>)', .1, .99, .01, rel)}
<div class="choices" id="ctt-m"><button data-m="tx" aria-pressed="true">True vs observed</button><button data-m="rt" aria-pressed="false">Test vs retest</button></div>
<div id="ctt-plot"></div><div class="stats" id="ctt-s"></div><div class="btns"><button type="button" id="ctt-new">Draw a new group of 400 students</button></div><div class="simnote"></div>`;
    const draw = () => {
      const r = RNG(seed), N = 400, T = [], X = [], X2 = [], sdT = 10, sdE = sdT * Math.sqrt((1 - rel) / rel);
      for (let i = 0; i < N; i++) { const t = 50 + sdT * gauss(r); T.push(t); X.push(t + sdE * gauss(r)); X2.push(t + sdE * gauss(r)); }
      const rtx = cor(T, X), rr = cor(X, X2), sem = sdv(X) * Math.sqrt(1 - rel);
      const idx = X.map((v, i) => i).sort((a, b) => X[b] - X[a]).slice(0, 25), top1 = mean(idx.map(i => X[i])), top2 = mean(idx.map(i => X2[i]));
      const pts = mode === 'tx' ? T.map((t, i) => [t, X[i], idx.includes(i) ? '#c2185b' : 'var(--lv)']) : X.map((x, i) => [x, X2[i], idx.includes(i) ? '#c2185b' : 'var(--lv)']);
      el.querySelector('#ctt-plot').innerHTML = PLOT({ x: [0, 100], y: [0, 100], xn: 5, yn: 5, H: 300, label: 'Scatterplot', xl: mode === 'tx' ? 'True score (T)' : 'Observed score, time 1', yl: mode === 'tx' ? 'Observed score (X = T + E)' : 'Observed score, time 2', dots: pts.map(p => [p[0], p[1], p[2], 3]), series: [{ pts: [[0, 0], [100, 100]], col: 'currentColor', w: 1, dash: 1 }] }) + `<p class="small mute" style="margin:0">Pink dots: the 25 highest scorers (top 6%) on the first testing. Dashed line: perfect agreement.</p>`;
      el.querySelector('#ctt-s').innerHTML = stat('SD true', fx(sdv(T), 1)) + stat('SD error', fx(sdE, 1)) + stat('SD observed', fx(sdv(X), 1)) + stat(mode === 'tx' ? 'r(T, X)²' : 'r test–retest', fr(mode === 'tx' ? rtx * rtx : rr)) + stat('SEM', fx(sem, 1));
      if (!S.seen.includes(mode + (rel < .6 ? 'lo' : rel > .9 ? 'hi' : 'mid'))) { S.seen.push(mode + (rel < .6 ? 'lo' : rel > .9 ? 'hi' : 'mid')); save(); }
      tip(el, mode === 'tx' ? `You set reliability to ${fr(rel)}: in the population, ${Math.round(rel * 100)}% of observed-score variance is true-score variance. In this sample of 400 it is ${fx(sdv(T) ** 2, 0)} of ${fx(sdv(X) ** 2, 0)} (${fr(sdv(T) ** 2 / sdv(X) ** 2)}), and the squared correlation between true and observed scores is ${fr(rtx * rtx)}. Both estimate the same ratio, with sampling error.` : `The two testings correlate ${fr(rr)}, close to the reliability you set (${fr(rel)}): a parallel retest estimates reliability. The 25 top scorers averaged ${fx(top1, 1)} the first time and ${fx(top2, 1)} the second: <b>regression toward the mean</b>, because part of their high first score was lucky error.`);
      const lo = S.seen.some(s => s.endsWith('lo')), hi = S.seen.some(s => s.endsWith('hi')), rt = S.seen.some(s => s.startsWith('rt'));
      if (lo && hi && rt) done();
    };
    bindSliders(el, [['ctt-r', v => fr(v)]], (id, v) => { rel = v; S.rel = v; save(); draw(); });
    el.querySelectorAll('#ctt-m button').forEach(b => b.onclick = () => { mode = b.dataset.m; el.querySelectorAll('#ctt-m button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    el.querySelector('#ctt-new').onclick = () => { seed += 17; draw(); };
    draw();
  };

  // ---------- 2. Item analysis for an achievement test ----------
  LABS.itemstats = (el, c, S, done, save) => {
    const r = RNG(c.seed || 11), N = c.n || 120, K = c.items.length, opts = ['A', 'B', 'C', 'D'];
    const resp = []; // resp[s][i] = chosen option
    for (let s = 0; s < N; s++) {
      const th = gauss(r), row = [];
      c.items.forEach(it => {
        const P = (it.c == null ? .2 : it.c) + (1 - (it.c == null ? .2 : it.c)) / (1 + Math.exp(-(it.a || 1) * 1.7 * (th - it.b)));
        const right = it.trueKey || it.key;
        if (r() < P) { row.push(right); return; }
        const others = opts.filter(o => o !== right), w = others.map(o => (it.w && it.w[o] != null ? it.w[o] : 1) * (it.hi === o ? Math.exp((it.hiS || 1.4) * th) : 1));
        let u = r() * w.reduce((a, b) => a + b, 0), k = 0; while (u > w[k]) { u -= w[k]; k++; } row.push(others[Math.min(k, 2)]);
      });
      resp.push(row);
    }
    S.inc = S.inc || c.items.map(() => true); S.dec = S.dec || c.items.map(() => ''); S.viewed = S.viewed || []; let pick = S.pick == null ? 0 : S.pick;
    const decs = ['Keep', 'Revise distractors', 'Check the key', 'Revise or drop'];
    el.innerHTML = `${intro(c)}<div class="itwrap"><table class="it" id="it-t"></table></div><div class="stats" id="it-s"></div><h4 style="margin:14px 0 4px" id="it-h"></h4><div class="itwrap"><table class="it" id="it-d"></table></div><p class="small mute" style="margin:6px 0 0">Upper and lower groups are the top and bottom 27% of students on total score. An option's r is its point-biserial correlation with the rest of the test: the keyed answer should be positive, every distractor negative.</p><div class="btns"><button class="primary" type="button" id="it-chk">Check my decisions</button></div><div class="simnote"></div>`;
    const calc = () => {
      const score = resp.map(row => row.map((o, i) => +(o === c.items[i].key)));
      const tot = score.map(row => row.reduce((a, v, i) => a + (S.inc[i] ? v : 0), 0));
      const ord = tot.map((v, i) => i).sort((a, b) => tot[a] - tot[b]), g = Math.round(N * .27), low = ord.slice(0, g), up = ord.slice(N - g);
      const st = c.items.map((it, i) => { const col = score.map(row => row[i]), rest = tot.map((t, s) => t - (S.inc[i] ? col[s] : 0)); const p = mean(col); return { p, D: mean(up.map(s => col[s])) - mean(low.map(s => col[s])), rpb: cor(col, rest), up, low, rest }; });
      const k = S.inc.filter(Boolean).length, pq = st.reduce((a, s, i) => a + (S.inc[i] ? s.p * (1 - s.p) : 0), 0), varT = tot.reduce((a, v) => a + (v - mean(tot)) ** 2, 0) / N;
      return { st, tot, kr20: k > 1 ? k / (k - 1) * (1 - pq / varT) : NaN, k, m: mean(tot), sd: Math.sqrt(varT) };
    };
    const render = () => {
      const R = calc();
      el.querySelector('#it-t').innerHTML = `<tr><th>Item</th><th>Use</th><th>Key</th><th>p</th><th>D</th><th>r<sub>pb</sub></th><th>Your decision</th></tr>` + c.items.map((it, i) => { const s = R.st[i]; return `<tr class="${i === pick ? 'pick' : ''} ${S.inc[i] ? '' : 'off'}" data-i="${i}" style="cursor:pointer"><td><b>${i + 1}</b></td><td><input type="checkbox" data-inc="${i}" ${S.inc[i] ? 'checked' : ''} aria-label="Include item ${i + 1}"></td><td>${it.key}</td><td class="${s.p < .25 || s.p > .92 ? 'flag' : ''}">${fr(s.p)}</td><td class="${s.D < .2 ? 'flag' : ''}">${fr(s.D)}</td><td class="${s.rpb < .2 ? 'flag' : ''}">${fr(s.rpb)}</td><td><select data-dec="${i}" aria-label="Decision for item ${i + 1}"><option value="">—</option>${decs.map(d => `<option ${S.dec[i] === d ? 'selected' : ''}>${d}</option>`).join('')}</select></td></tr>`; }).join('');
      el.querySelector('#it-s').innerHTML = stat('Items used', R.k) + stat('Mean total', fx(R.m, 1)) + stat('SD total', fx(R.sd, 2)) + stat('KR-20', fr(R.kr20));
      const it = c.items[pick], s = R.st[pick];
      el.querySelector('#it-h').innerHTML = `Distractor analysis · item ${pick + 1}${it.stem ? `: <span style="font-weight:400">${it.stem}</span>` : ''}`;
      el.querySelector('#it-d').innerHTML = `<tr><th>Option</th><th>Upper 27%</th><th>Lower 27%</th><th>All</th><th>r with rest</th></tr>` + opts.map(o => { const ch = resp.map(row => +(row[pick] === o)); const rr = cor(ch, s.rest); const bad = o === it.key ? rr < .1 : rr > 0; if (!ch.some(Boolean)) return `<tr><td>${o}${it.opts ? ` <span class="mute">${it.opts[opts.indexOf(o)]}</span>` : ''}</td><td>.00</td><td>.00</td><td>.00</td><td class="flag">nobody chose it</td></tr>`; return `<tr><td>${o}${o === it.key ? ' (key)' : ''}${it.opts ? ` <span class="mute">${it.opts[opts.indexOf(o)]}</span>` : ''}</td><td>${fr(mean(s.up.map(i => ch[i])))}</td><td>${fr(mean(s.low.map(i => ch[i])))}</td><td>${fr(mean(ch))}</td><td class="${bad ? 'flag' : ''}">${fr(rr)}</td></tr>`; }).join('');
      el.querySelectorAll('#it-t tr[data-i]').forEach(tr => tr.onclick = e => { if (e.target.closest('input,select')) return; pick = +tr.dataset.i; S.pick = pick; if (!S.viewed.includes(pick)) S.viewed.push(pick); save(); render(); });
      el.querySelectorAll('[data-inc]').forEach(b => b.onchange = () => { S.inc[+b.dataset.inc] = b.checked; save(); render(); });
      el.querySelectorAll('[data-dec]').forEach(sl => sl.onchange = () => { S.dec[+sl.dataset.dec] = sl.value; save(); });
    };
    el.querySelector('#it-chk').onclick = () => {
      const res = c.items.map((it, i) => ({ ok: S.dec[i] === it.dec, i, it }));
      const n = res.filter(x => x.ok).length;
      tip(el, `<b>${n} of ${K} decisions match the analysis.</b><ul style="margin:6px 0 0;padding-left:1.2em">${res.map(x => `<li>${x.ok ? '✓' : '✗'} Item ${x.i + 1} → <b>${x.it.dec}</b>. ${x.it.why}</li>`).join('')}</ul>`);
      if (n >= K - 1) done();
    };
    render();
  };

  // ---------- 3. Item analysis for a Likert-type scale ----------
  LABS.likert = (el, c, S, done, save) => {
    const r = RNG(c.seed || 21), N = c.n || 300, K = c.items.length, cuts = [-1.25, -.4, .45, 1.3];
    const data = c.items.map(() => []);
    for (let s = 0; s < N; s++) { const th = gauss(r), th2 = .15 * th + .99 * gauss(r); c.items.forEach((it, i) => { const l = it.load, z = (it.other ? l * th2 : (it.neg ? -l : l) * th) + Math.sqrt(1 - l * l) * gauss(r) + (it.shift || 0); data[i].push(1 + cuts.filter(t => z > t).length); }); }
    S.rev = S.rev || c.items.map(() => false); S.inc = S.inc || c.items.map(() => true);
    el.innerHTML = `${intro(c)}<div class="itwrap"><table class="it" id="lk-t"></table></div><div class="stats" id="lk-s"></div><div class="simnote"></div>`;
    const alphaOf = cols => { const k = cols.length; if (k < 2) return NaN; const tot = cols[0].map((_, s) => cols.reduce((a, col) => a + col[s], 0)); return k / (k - 1) * (1 - cols.reduce((a, col) => a + vr(col), 0) / vr(tot)); };
    const render = () => {
      const cols = data.map((col, i) => (S.rev[i] ? col.map(v => 6 - v) : col));
      const use = cols.map((col, i) => i).filter(i => S.inc[i]), A = alphaOf(use.map(i => cols[i]));
      const tot = cols[0].map((_, s) => use.reduce((a, i) => a + cols[i][s], 0));
      let sr = 0, nr = 0; use.forEach((i, a) => use.forEach((j, b) => { if (b > a) { sr += cor(cols[i], cols[j]); nr++; } }));
      el.querySelector('#lk-t').innerHTML = `<tr><th>Item</th><th>Use</th><th>Reverse</th><th>M</th><th>SD</th><th>r<sub>it(c)</sub></th><th>α if deleted</th></tr>` + c.items.map((it, i) => {
        const citc = S.inc[i] ? cor(cols[i], tot.map((t, s) => t - cols[i][s])) : cor(cols[i], tot), aid = S.inc[i] ? alphaOf(use.filter(j => j !== i).map(j => cols[j])) : NaN;
        return `<tr class="${S.inc[i] ? '' : 'off'}"><td><b>${i + 1}.</b> ${it.t}</td><td><input type="checkbox" data-inc="${i}" ${S.inc[i] ? 'checked' : ''} aria-label="Include item ${i + 1}"></td><td><input type="checkbox" data-rev="${i}" ${S.rev[i] ? 'checked' : ''} aria-label="Reverse-score item ${i + 1}"></td><td>${fx(mean(cols[i]))}</td><td>${fx(sdv(cols[i]))}</td><td class="${citc < .3 ? 'flag' : ''}">${fr(citc)}</td><td class="${aid > A + .005 ? 'flag' : ''}">${S.inc[i] ? fr(aid) : '–'}</td></tr>`; }).join('');
      el.querySelector('#lk-s').innerHTML = stat('Items used', use.length) + stat('Mean inter-item r', fr(sr / nr)) + stat('Coefficient α', fr(A));
      el.querySelectorAll('[data-inc]').forEach(b => b.onchange = () => { S.inc[+b.dataset.inc] = b.checked; save(); render(); });
      el.querySelectorAll('[data-rev]').forEach(b => b.onchange = () => { S.rev[+b.dataset.rev] = b.checked; save(); render(); });
      const negOk = c.items.every((it, i) => !it.neg || (S.rev[i] && S.inc[i])), badOut = c.items.every((it, i) => !it.drop || !S.inc[i]), wrongRev = c.items.some((it, i) => !it.neg && S.rev[i]);
      if (negOk && badOut && !wrongRev) { tip(el, `<b>Clean scale.</b> α = ${fr(A)}. ${c.done || ''}`); done(); }
      else if (wrongRev) tip(el, 'One item you reversed is positively worded. Reversing it makes its corrected item-total correlation negative: undo that one.');
      else if (!negOk) tip(el, 'Look for negative corrected item-total correlations. They usually mean a negatively worded item that has not been reverse-scored yet.');
      else tip(el, 'Reverse-scoring is fixed. Now look at items with low corrected item-total correlations whose removal would <i>raise</i> α (shown in red). Read their wording: do they belong to this construct?');
    };
    render();
  };

  // ---------- 4. Alpha, test length and inter-item correlation ----------
  LABS.alpha = (el, c, S, done, save) => {
    let k = S.k || 6, rb = S.rb == null ? .3 : S.rb; S.got = S.got || {};
    el.innerHTML = `${intro(c)}${slider('al-k', 'Number of items (k)', 2, 40, 1, k)}${slider('al-r', 'Mean inter-item r', 0, .8, .01, rb)}<div id="al-p"></div><div class="stats" id="al-s"></div><div class="simnote"></div>`;
    const A = (kk, r) => kk * r / (1 + (kk - 1) * r);
    const draw = () => {
      const a = A(k, rb);
      el.querySelector('#al-p').innerHTML = legend([['var(--lv)', 'α for your mean inter-item r'], ['#888', 'α if mean r = .15', 1], ['#0f8f7e', 'α if mean r = .50', 1]]) + PLOT({ x: [1, 40], y: [0, 1], xn: 13, yn: 5, xf: v => Math.round(v), label: 'Alpha by test length', xl: 'Number of items', yl: 'Standardized α', series: [{ pts: Array.from({ length: 40 }, (_, i) => [i + 1, A(i + 1, .15)]), col: '#888', w: 1.5, dash: 1 }, { pts: Array.from({ length: 40 }, (_, i) => [i + 1, A(i + 1, .5)]), col: '#0f8f7e', w: 1.5, dash: 1 }, { pts: Array.from({ length: 40 }, (_, i) => [i + 1, A(i + 1, rb)]), col: 'var(--lv)' }], hlines: [{ y: .7, lab: '.70', dash: 1 }, { y: .9, lab: '.90', dash: 1 }], dots: [[k, a, 'var(--lv)', 7, 1]] });
      el.querySelector('#al-s').innerHTML = stat('k', k) + stat('Mean r', fr(rb)) + stat('Standardized α', fr(a)) + stat('Items to reach .90', rb > 0 ? Math.ceil(.9 * (1 - rb) / (rb * (1 - .9))) : '∞');
      if (a >= .9 && rb <= .2) S.got.long = 1; if (k <= 4 && rb >= .5) S.got.short = 1; save();
      tip(el, S.got.long && S.got.short ? `<b>That's the lesson.</b> A long test of weakly related items and a short test of strongly related items can reach the same α. α depends on test length as well as on how strongly the items hang together, so a high α is not proof that the items measure one thing.` : 'Challenge: reach α ≥ .90 with a mean inter-item r of .20 or less. Then make a short test (4 items or fewer) with α above .70.');
      if (S.got.long && S.got.short) done();
    };
    bindSliders(el, [['al-k'], ['al-r', v => fr(v)]], (id, v) => { if (id === 'al-k') k = v; else rb = v; S.k = k; S.rb = rb; save(); draw(); });
    draw();
  };

  // ---------- 5. Standard error of measurement and score bands ----------
  LABS.sem = (el, c, S, done, save) => {
    let x = S.x || 74, rel = S.rel || .9, conf = S.conf || 95; S.seen = S.seen || [];
    const M = c.mean || 100, SD = c.sd || 15, cut = c.cut;
    el.innerHTML = `${intro(c)}${slider('se-x', 'Observed score', M - 3 * SD, M + 3 * SD, 1, x)}${slider('se-r', 'Reliability', .5, .99, .01, rel)}
<div class="choices" id="se-c">${[68, 90, 95].map(v => `<button data-c="${v}" aria-pressed="${v === conf}">${v}% band</button>`).join('')}</div><div id="se-p"></div><div class="stats" id="se-s"></div><div class="simnote"></div>`;
    const zc = { 68: 1, 90: 1.645, 95: 1.96 };
    const draw = () => {
      const sem = SD * Math.sqrt(1 - rel), z = zc[conf], lo = x - z * sem, hi = x + z * sem, that = M + rel * (x - M), see = SD * Math.sqrt(rel * (1 - rel)), lo2 = that - z * see, hi2 = that + z * see;
      const crosses = cut != null && lo < cut && hi > cut;
      el.querySelector('#se-p').innerHTML = legend([['var(--lv)', 'Band around the observed score'], ['#0f8f7e', 'Band around the estimated true score', 1]]) + PLOT({ x: [M - 3.5 * SD, M + 3.5 * SD], y: [0, 1], yn: 1, yf: () => '', xn: 7, xf: v => Math.round(v), H: 150, label: 'Score band', xl: 'Score scale (mean ' + M + ', SD ' + SD + ')', series: [{ pts: [[lo, .62], [hi, .62]], col: 'var(--lv)', w: 12 }, { pts: [[lo2, .3], [hi2, .3]], col: '#0f8f7e', w: 8, dash: 1 }], dots: [[x, .62, 'var(--ink)', 6, 1], [that, .3, 'var(--ink)', 5, 1]], vlines: cut != null ? [{ x: cut, col: '#c2185b', lab: c.cutLab || 'cut score', dash: 1 }] : [] });
      el.querySelector('#se-s').innerHTML = stat('SEM', fx(sem, 1)) + stat(conf + '% band', `${Math.round(lo)}–${Math.round(hi)}`) + stat('Estimated true score', fx(that, 1)) + stat('Band around it', `${Math.round(lo2)}–${Math.round(hi2)}`);
      const key = rel < .8 ? 'lo' : rel >= .95 ? 'hi' : 'mid'; if (!S.seen.includes(key)) S.seen.push(key); if (crosses) S.cross = 1; save();
      tip(el, `SEM = SD × √(1 − ρ) = ${SD} × √(1 − ${fr(rel)}) = ${fx(sem, 2)}. ${crosses ? `<b>The band straddles the ${c.cutLab || 'cut score'} of ${cut}:</b> the test cannot tell you with ${conf}% confidence which side of the line this student is on.` : cut != null ? `The band sits entirely on one side of the ${c.cutLab || 'cut score'} (${cut}).` : ''} The estimated true score is pulled toward the mean (${M}) because the test is not perfectly reliable.`);
      if (S.seen.includes('lo') && S.seen.includes('hi') && (cut == null || S.cross)) done();
    };
    bindSliders(el, [['se-x'], ['se-r', v => fr(v)]], (id, v) => { if (id === 'se-x') x = v; else rel = v; S.x = x; S.rel = rel; save(); draw(); });
    el.querySelectorAll('#se-c button').forEach(b => b.onclick = () => { conf = +b.dataset.c; S.conf = conf; el.querySelectorAll('#se-c button').forEach(q => q.setAttribute('aria-pressed', q === b)); save(); draw(); });
    draw();
  };

  // ---------- 6. Score converter on the normal curve ----------
  LABS.norms = (el, c, S, done, save) => {
    S.vals = S.vals || []; let M = c.mean || 30, SD = c.sd || 6, raw = S.raw == null ? (c.raw || 38) : S.raw;
    el.innerHTML = `${intro(c)}<div class="numin"><div><label for="nm-m">Norm-group mean</label><input id="nm-m" type="number" step="0.1" value="${M}"></div><div><label for="nm-s">Norm-group SD</label><input id="nm-s" type="number" step="0.1" min="0.1" value="${SD}"></div><div><label for="nm-x">Raw score</label><input id="nm-x" type="number" step="1" value="${raw}"></div></div><div id="nm-p"></div><div class="stats" id="nm-s"></div><div class="simnote"></div>`;
    const draw = () => {
      if (!(SD > 0)) return;
      const z = (raw - M) / SD, pr = Phi(z) * 100, st = clamp(Math.round(2 * z + 5), 1, 9);
      const pts = Array.from({ length: 161 }, (_, i) => { const zz = -4 + i * .05; return [zz, dnorm(zz)]; });
      el.querySelector('#nm-p').innerHTML = PLOT({ x: [-4, 4], y: [0, .42], yn: 2, yf: () => '', xn: 8, xf: v => `${v > 0 ? '+' : ''}${v}`, H: 210, label: 'Normal curve', xl: 'z score (T score: 20 30 40 50 60 70 80)', series: [{ pts: pts.filter(p => p[0] <= clamp(z, -4, 4)), col: 'var(--lv)', area: 1, noline: 1, op: .35 }, { pts, col: 'currentColor', w: 2 }], vlines: [{ x: clamp(z, -4, 4), col: 'var(--lv)', lab: `z = ${fx(z)}` }] });
      el.querySelector('#nm-s').innerHTML = stat('z', fx(z)) + stat('Percentile rank', pr < 1 ? '<1' : pr > 99 ? '>99' : Math.round(pr)) + stat('T (50, 10)', Math.round(50 + 10 * z)) + stat('Standard score (100, 15)', Math.round(100 + 15 * z)) + stat('Scaled score (10, 3)', Math.round(10 + 3 * z)) + stat('Stanine', st) + stat('NCE', fx(50 + 21.06 * z, 0));
      if (!S.vals.includes(raw)) { S.vals.push(raw); save(); }
      tip(el, `A raw score of ${raw} is ${fx(Math.abs(z))} SD ${z >= 0 ? 'above' : 'below'} the norm-group mean, so about ${Math.round(pr)}% of the norm group scored lower. Every other score here is a re-expression of that same z. Notice how percentile ranks bunch together near the middle and spread out in the tails: a 5-point raw-score change moves the percentile far more near the mean than at the extremes.`, S.vals.length >= 2);
      if (S.vals.length >= 4) done();
    };
    ['nm-m', 'nm-s', 'nm-x'].forEach(id => el.querySelector('#' + id).addEventListener('input', () => { M = +el.querySelector('#nm-m').value; SD = +el.querySelector('#nm-s').value; raw = +el.querySelector('#nm-x').value; S.raw = raw; save(); draw(); }));
    draw();
  };

  // ---------- 7. Inter-rater agreement: percent agreement vs Cohen's kappa ----------
  LABS.kappa = (el, c, S, done, save) => {
    let t = S.t || [20, 5, 5, 20]; S.tried = S.tried || [];
    const presets = c.presets || [['Balanced', [20, 5, 5, 20]], ['Rare behavior', [2, 3, 3, 92]], ['Chance raters', [25, 25, 25, 25]], ['Biased rater', [10, 30, 0, 60]]];
    el.innerHTML = `${intro(c)}<div class="choices" id="kp-p">${presets.map((p, i) => `<button data-i="${i}">${p[0]}</button>`).join('')}</div>
<div class="ktab"><span></span><span>Rater 2: ${c.yes || 'Yes'}</span><span>Rater 2: ${c.no || 'No'}</span><span>Rater 1: ${c.yes || 'Yes'}</span><input id="k0" type="number" min="0"><input id="k1" type="number" min="0"><span>Rater 1: ${c.no || 'No'}</span><input id="k2" type="number" min="0"><input id="k3" type="number" min="0"></div><div class="stats" id="kp-s"></div><div class="simnote"></div>`;
    const draw = () => {
      [0, 1, 2, 3].forEach(i => { el.querySelector('#k' + i).value = t[i]; });
      const [a, b, cc, d] = t, n = a + b + cc + d; if (!n) return;
      const po = (a + d) / n, pe = ((a + b) * (a + cc) + (cc + d) * (b + d)) / (n * n), k = pe < 1 ? (po - pe) / (1 - pe) : NaN;
      el.querySelector('#kp-s').innerHTML = stat('Observed agreement', Math.round(po * 100) + '%') + stat('Chance agreement', Math.round(pe * 100) + '%') + stat("Cohen's κ", fr(k));
      tip(el, `κ = (p<sub>o</sub> − p<sub>e</sub>) / (1 − p<sub>e</sub>) = (${fr(po)} − ${fr(pe)}) / (1 − ${fr(pe)}) = ${fr(k)}. ${po > .85 && k < .5 ? '<b>High raw agreement, low κ.</b> When one category is very common, two raters agree a lot by chance alone, so percent agreement flatters them.' : k < .2 ? 'κ near zero means the raters agree no more than chance would predict.' : ''}`);
      if (S.tried.length >= 2) done();
    };
    el.querySelectorAll('#kp-p button').forEach(b => b.onclick = () => { t = presets[+b.dataset.i][1].slice(); S.t = t; if (!S.tried.includes(+b.dataset.i)) S.tried.push(+b.dataset.i); save(); draw(); });
    [0, 1, 2, 3].forEach(i => el.querySelector('#k' + i).addEventListener('change', e => { t[i] = Math.max(0, Math.round(+e.target.value || 0)); S.t = t; save(); draw(); }));
    draw();
  };

  // ---------- 8. Item response theory: item characteristic and information curves ----------
  LABS.irt = (el, c, S, done, save) => {
    let a = S.a || 1, b = S.b == null ? 0 : S.b, g = S.g || 0, model = S.model || '2PL'; S.moved = S.moved || {};
    el.innerHTML = `${intro(c)}<div class="choices" id="ir-m">${['1PL', '2PL', '3PL'].map(m => `<button data-m="${m}" aria-pressed="${m === model}">${m}</button>`).join('')}</div>
${slider('ir-a', 'Discrimination a', .2, 2.5, .05, a)}${slider('ir-b', 'Difficulty b', -3, 3, .1, b)}${slider('ir-g', 'Guessing c', 0, .35, .01, g)}
${legend([['var(--lv)', 'Your item'], ['#888', 'Reference item (a = 1, b = 0)', 1]])}<div id="ir-p"></div><p class="small mute" style="margin:2px 0 0">Item information</p><div id="ir-i"></div><div class="stats" id="ir-s"></div><div class="simnote"></div>`;
    const P = (th, a, b, g) => g + (1 - g) / (1 + Math.exp(-a * (th - b)));
    const I = (th, a, b, g) => { const p = P(th, a, b, g); return a * a * ((p - g) ** 2 / ((1 - g) ** 2)) * ((1 - p) / p); };
    const lock = () => { const ea = el.querySelector('#ir-a'), eg = el.querySelector('#ir-g'); ea.disabled = model === '1PL'; eg.disabled = model !== '3PL'; if (model === '1PL') { a = 1; ea.value = 1; } if (model !== '3PL') { g = 0; eg.value = 0; } el.querySelector('#ir-a-v').textContent = fx(a); el.querySelector('#ir-g-v').textContent = fr(g); };
    const draw = () => {
      const th = Array.from({ length: 161 }, (_, i) => -4 + i * .05);
      el.querySelector('#ir-p').innerHTML = PLOT({ x: [-4, 4], y: [0, 1], yn: 4, label: 'Item characteristic curve', xl: 'Latent trait θ', yl: 'P(correct or endorse)', series: [{ pts: th.map(t => [t, P(t, 1, 0, 0)]), col: '#888', w: 1.5, dash: 1 }, { pts: th.map(t => [t, P(t, a, b, g)]), col: 'var(--lv)' }], vlines: [{ x: b, col: 'var(--lv)', dash: 1, lab: 'b' }], hlines: g > 0 ? [{ y: g, lab: 'c (lower asymptote)', dash: 1 }] : [] });
      const inf = th.map(t => I(t, a, b, g)), mx = Math.max(...inf, .25), peak = th[inf.indexOf(Math.max(...inf))];
      el.querySelector('#ir-i').innerHTML = PLOT({ x: [-4, 4], y: [0, Math.max(1.6, mx * 1.1)], yn: 2, H: 150, label: 'Item information', xl: 'θ', series: [{ pts: th.map(t => [t, I(t, 1, 0, 0)]), col: '#888', w: 1.5, dash: 1 }, { pts: th.map(t => [t, I(t, a, b, g)]), col: 'var(--lv)', area: 1, op: .15 }] });
      el.querySelector('#ir-s').innerHTML = stat('P(θ = b)', fr(P(b, a, b, g))) + stat('P(θ = 0)', fr(P(0, a, b, g))) + stat('Max information', fx(Math.max(...inf))) + stat('Most precise at θ =', fx(peak, 1));
      tip(el, `${model === '1PL' ? 'In the 1PL (Rasch) model every item has the same slope, so items differ only in difficulty and the curves never cross.' : model === '2PL' ? 'The slope a is discrimination: steeper curves separate people just below b from people just above it, and carry more information near b.' : 'With guessing, even very low-θ examinees have probability c of answering correctly, and the item gives less information, peaking a little above b.'} Information is highest where the curve is steepest: this item measures most precisely for people with θ near ${fx(peak, 1)}.`);
      if (S.moved.a && S.moved.b && S.moved.g) done();
    };
    bindSliders(el, [['ir-a', v => fx(v)], ['ir-b', v => fx(v, 1)], ['ir-g', v => fr(v)]], (id, v) => { if (id === 'ir-a') a = v; if (id === 'ir-b') b = v; if (id === 'ir-g') g = v; S.moved[id.slice(3)] = 1; Object.assign(S, { a, b, g }); save(); draw(); });
    el.querySelectorAll('#ir-m button').forEach(bt => bt.onclick = () => { model = bt.dataset.m; S.model = model; el.querySelectorAll('#ir-m button').forEach(x => x.setAttribute('aria-pressed', x === bt)); lock(); save(); draw(); });
    lock(); draw();
  };

  // ---------- 9. Test information: assemble a short form from an item bank ----------
  LABS.tif = (el, c, S, done, save) => {
    S.on = S.on || c.bank.map(() => false);
    el.innerHTML = `${intro(c)}<div class="bank" id="tf-b">${c.bank.map((it, i) => `<label data-i="${i}"><input type="checkbox" data-i="${i}">${it.id || 'Item ' + (i + 1)} <span class="mute">a ${fx(it.a, 1)}, b ${fx(it.b, 1)}</span></label>`).join('')}</div>${legend([['var(--lv)', 'Test information'], ['#c2185b', 'Standard error of θ', 1]])}<div id="tf-p"></div><div class="stats" id="tf-s"></div><div class="simnote"></div>`;
    const P = (t, it) => 1 / (1 + Math.exp(-it.a * (t - it.b)));
    const draw = () => {
      const sel = c.bank.filter((_, i) => S.on[i]), th = Array.from({ length: 161 }, (_, i) => -4 + i * .05);
      const info = t => sel.reduce((s, it) => { const p = P(t, it); return s + it.a * it.a * p * (1 - p); }, 0);
      const inf = th.map(info), mx = Math.max(4, ...inf) * 1.1, at = info(c.target);
      el.querySelector('#tf-p').innerHTML = PLOT({ x: [-4, 4], y: [0, mx], yn: 4, label: 'Test information', xl: 'θ', yl: 'Information', series: [{ pts: th.map((t, i) => [t, inf[i]]), col: 'var(--lv)', area: 1, op: .15 }, { pts: th.map((t, i) => [t, inf[i] > 0 ? Math.min(mx, 1 / Math.sqrt(inf[i])) : mx]), col: '#c2185b', dash: 1, w: 2 }], vlines: [{ x: c.target, col: 'var(--ink)', dash: 1, lab: c.targetLab || 'decision point' }] });
      el.querySelector('#tf-s').innerHTML = stat('Items chosen', `${sel.length} / ${c.max}`) + stat(`Information at θ = ${c.target}`, fx(at)) + stat('SE(θ) there', at > 0 ? fx(1 / Math.sqrt(at)) : '∞') + stat('Reliability-like value', at > 0 ? fr(1 - 1 / (1 + at)) : '–');
      el.querySelectorAll('#tf-b label').forEach(l => l.classList.toggle('on', S.on[+l.dataset.i]));
      const ok = sel.length <= c.max && at >= c.need;
      tip(el, ok ? `<b>Goal met.</b> ${sel.length} items give information ${fx(at)} at θ = ${c.target} (SE ${fx(1 / Math.sqrt(at))}). ${c.done || ''}` : sel.length > c.max ? `Too many items: you may use at most ${c.max}.` : `Goal: information of at least ${c.need} at θ = ${c.target} using no more than ${c.max} items. Which items are most informative there?`);
      if (ok) done();
    };
    el.querySelectorAll('#tf-b input').forEach(b => { b.checked = S.on[+b.dataset.i]; b.onchange = () => { S.on[+b.dataset.i] = b.checked; save(); draw(); }; });
    draw();
  };

  // ---------- 10. How many factors? Scree plot with parallel analysis ----------
  LABS.factor = (el, c, S, done, save) => {
    let lam = S.lam || .6, phi = S.phi == null ? .3 : S.phi, n = S.n || 300, nf = c.factors || 2, seed = 5; S.right = S.right || [];
    const p = c.p || 10;
    el.innerHTML = `${intro(c)}${slider('fa-l', 'Loading size λ', .3, .85, .05, lam)}${slider('fa-f', 'Factor correlation φ', 0, .9, .05, phi)}${slider('fa-n', 'Sample size n', 60, 1000, 20, n)}
${legend([['var(--lv)', 'Eigenvalues of your data'], ['#c2185b', 'Parallel analysis (mean of 20 random data sets)', 1], ['#888', 'Kaiser rule: eigenvalue = 1', 1]])}<div id="fa-p"></div>
<p style="font-weight:500;margin:6px 0">How many factors would you retain?</p><div class="choices" id="fa-a">${[1, 2, 3, 4].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div><div class="simnote"></div>`;
    let pa = null, ev = null;
    const compute = () => {
      const r = RNG(seed), cols = Array.from({ length: p }, () => []), per = Math.ceil(p / nf);
      for (let s = 0; s < n; s++) { const z1 = gauss(r), f = [z1]; for (let k = 1; k < nf; k++) f.push(phi * z1 + Math.sqrt(1 - phi * phi) * gauss(r)); for (let j = 0; j < p; j++) cols[j].push(lam * f[Math.min(nf - 1, Math.floor(j / per))] + Math.sqrt(1 - lam * lam) * gauss(r)); }
      ev = eig(corMat(cols));
      const acc = Array(p).fill(0), r2 = RNG(seed + 999);
      for (let rep = 0; rep < 20; rep++) { const cc = Array.from({ length: p }, () => Array.from({ length: n }, () => gauss(r2))); eig(corMat(cc)).forEach((v, i) => acc[i] += v / 20); }
      pa = acc;
    };
    const draw = () => {
      el.querySelector('#fa-p').innerHTML = PLOT({ x: [1, p], y: [0, Math.max(4, ev[0] * 1.1)], xn: p - 1, xf: v => Math.round(v), yn: 4, label: 'Scree plot', xl: 'Factor number', yl: 'Eigenvalue', series: [{ pts: pa.map((v, i) => [i + 1, v]), col: '#c2185b', dash: 1, w: 2 }, { pts: ev.map((v, i) => [i + 1, v]), col: 'var(--lv)' }], hlines: [{ y: 1, col: '#888', dash: 1 }], dots: ev.map((v, i) => [i + 1, v, 'var(--lv)', 5, 1]) });
    };
    const answer = () => { let k = 0; while (k < p && ev[k] > pa[k]) k++; return k; };
    const all = () => { compute(); draw(); el.querySelectorAll('#fa-a button').forEach(b => b.setAttribute('aria-pressed', 'false')); tip(el, '', false); };
    bindSliders(el, [['fa-l', v => fr(v)], ['fa-f', v => fr(v)], ['fa-n']], (id, v) => { if (id === 'fa-l') lam = v; if (id === 'fa-f') phi = v; if (id === 'fa-n') n = v; Object.assign(S, { lam, phi, n }); save(); clearTimeout(S._t); S._t = setTimeout(all, 120); });
    el.querySelectorAll('#fa-a button').forEach(b => b.onclick = () => {
      const k = +b.dataset.k, ans = answer(), kaiser = ev.filter(v => v > 1).length;
      el.querySelectorAll('#fa-a button').forEach(x => x.setAttribute('aria-pressed', x === b));
      if (k === ans) { const key = phi >= .6 ? 'hiphi' : n <= 150 ? 'smalln' : 'base'; if (!S.right.includes(key)) S.right.push(key); save(); }
      tip(el, `${k === ans ? '<b>Agreed.</b>' : '<b>Parallel analysis says ' + ans + '.</b>'} ${ans} eigenvalue${ans === 1 ? '' : 's'} sit${ans === 1 ? 's' : ''} above the line from random data; the Kaiser rule would keep ${kaiser}. The data were generated from ${nf} factors with loadings of ${fr(lam)} and a factor correlation of ${fr(phi)}. ${phi >= .6 ? 'When factors correlate strongly, the second eigenvalue shrinks and the factors can look like one.' : n <= 150 ? 'With small samples, random eigenvalues spread out, so the first random eigenvalue is well above 1: the Kaiser rule over-extracts.' : 'Now try a strong factor correlation, or a small sample.'}`);
      if (S.right.length >= 2) done();
    });
    all();
  };

  // ---------- 11. Cut scores: sensitivity, specificity and predictive value ----------
  LABS.cut = (el, c, S, done, save) => {
    let d = S.d || 1.5, cut = S.cut == null ? 1 : S.cut, br = S.br || .2; S.seen = S.seen || {};
    el.innerHTML = `${intro(c)}${slider('ct-d', 'Separation of groups (d)', .3, 3, .1, d)}${slider('ct-c', 'Cut score (z, comparison group)', -2, 4, .05, cut)}${slider('ct-b', 'Base rate (% who truly ' + (c.cond || 'have the condition') + ')', .01, .5, .01, br)}
${legend([['#2f6fe0', c.neg || 'Students without the condition'], ['#c2185b', c.pos || 'Students with the condition']])}<div id="ct-p"></div><div class="stats" id="ct-s"></div><div class="simnote"></div>`;
    const draw = () => {
      const sens = 1 - Phi(cut - d), spec = Phi(cut), ppv = sens * br / (sens * br + (1 - spec) * (1 - br)), npv = spec * (1 - br) / (spec * (1 - br) + (1 - sens) * br);
      const zs = Array.from({ length: 181 }, (_, i) => -4 + i * (d + 8) / 180);
      const top = Math.max((1 - br) * dnorm(0), br * dnorm(0)) * 1.1;
      el.querySelector('#ct-p').innerHTML = PLOT({ x: [-4, 4 + d], y: [0, top], yn: 1, yf: () => '', xn: 8, xf: v => fx(v, 1), H: 220, label: 'Score distributions', xl: 'Screening score (z units of the comparison group); areas proportional to group size', series: [{ pts: zs.filter(z => z >= cut).map(z => [z, (1 - br) * dnorm(z)]), col: '#2f6fe0', area: 1, noline: 1, op: .35 }, { pts: zs.filter(z => z >= cut).map(z => [z, br * dnorm(z - d)]), col: '#c2185b', area: 1, noline: 1, op: .35 }, { pts: zs.map(z => [z, (1 - br) * dnorm(z)]), col: '#2f6fe0' }, { pts: zs.map(z => [z, br * dnorm(z - d)]), col: '#c2185b' }], vlines: [{ x: cut, lab: 'flagged →' }] });
      el.querySelector('#ct-s').innerHTML = stat('Sensitivity', fr(sens)) + stat('Specificity', fr(spec)) + stat('PPV', fr(ppv)) + stat('NPV', fr(npv));
      if (br <= .06) S.seen.low = 1; if (br >= .3) S.seen.high = 1; save();
      tip(el, `Of every 1,000 students screened, about ${Math.round(1000 * br * sens)} with the condition are flagged and ${Math.round(1000 * br * (1 - sens))} are missed; ${Math.round(1000 * (1 - br) * (1 - spec))} without it are flagged too. So only ${Math.round(ppv * 100)}% of flagged students truly ${c.cond || 'have the condition'} (positive predictive value). ${br <= .06 ? '<b>With a low base rate, most positives are false positives even when sensitivity and specificity look good.</b>' : 'Try a base rate of 5% or less.'}`);
      if (S.seen.low && S.seen.high) done();
    };
    bindSliders(el, [['ct-d', v => fx(v, 1)], ['ct-c', v => fx(v)], ['ct-b', v => Math.round(v * 100) + '%']], (id, v) => { if (id === 'ct-d') d = v; if (id === 'ct-c') cut = v; if (id === 'ct-b') br = v; Object.assign(S, { d, cut, br }); save(); draw(); });
    draw();
  };

  // ---------- 12. Differential item functioning ----------
  LABS.dif = (el, c, S, done, save) => {
    let db = S.db || 0, af = S.af || 1.2; S.seen = S.seen || {};
    const ar = 1.2, br = 0;
    el.innerHTML = `${intro(c)}${slider('df-b', 'Difficulty shift for focal group', -1.5, 1.5, .05, db)}${slider('df-a', 'Discrimination for focal group', .3, 2.5, .05, af)}
${legend([['#2f6fe0', c.ref || 'Reference group'], ['#c2185b', c.foc || 'Focal group']])}<div id="df-p"></div><div class="stats" id="df-s"></div><div class="simnote"></div>`;
    const P = (t, a, b) => 1 / (1 + Math.exp(-a * (t - b)));
    const draw = () => {
      const th = Array.from({ length: 161 }, (_, i) => -4 + i * .05);
      let area = 0, signed = 0; th.forEach(t => { const dd = P(t, ar, br) - P(t, af, br + db); area += Math.abs(dd) * .05 * dnorm(t) / .3989; signed += dd * .05 * dnorm(t) / .3989; });
      el.querySelector('#df-p').innerHTML = PLOT({ x: [-4, 4], y: [0, 1], yn: 4, label: 'Two groups', xl: 'θ (same trait level in both groups)', yl: 'P(endorse)', series: [{ pts: th.map(t => [t, P(t, ar, br)]), col: '#2f6fe0' }, { pts: th.map(t => [t, P(t, af, br + db)]), col: '#c2185b' }] });
      const type = Math.abs(db) < .1 && Math.abs(af - ar) < .1 ? 'none' : Math.abs(af - ar) < .1 ? 'uniform' : 'nonuniform';
      S.seen[type] = 1; save();
      el.querySelector('#df-s').innerHTML = stat('DIF type', type === 'none' ? 'None' : type === 'uniform' ? 'Uniform' : 'Non-uniform') + stat('Unsigned area (weighted)', fx(area)) + stat('Signed area', fx(signed));
      tip(el, type === 'none' ? 'The curves coincide: students with the same trait level have the same chance of endorsing the item regardless of group. No DIF.' : type === 'uniform' ? `<b>Uniform DIF.</b> At every trait level, the ${db > 0 ? (c.foc || 'focal group') : (c.ref || 'reference group')} is less likely to endorse the item. Group differences on this item are not explained by the trait.` : `<b>Non-uniform DIF.</b> The curves cross: the item favors one group at low θ and the other at high θ. The signed area can be near zero while the unsigned area is not, so the two kinds of DIF need different checks.`);
      if (S.seen.uniform && S.seen.nonuniform) done();
    };
    bindSliders(el, [['df-b', v => fx(v)], ['df-a', v => fx(v)]], (id, v) => { if (id === 'df-b') db = v; else af = v; Object.assign(S, { db, af }); save(); draw(); });
    draw();
  };

  // ---------- 13. Generalizability theory: G study and D study ----------
  LABS.gstudy = (el, c, S, done, save) => {
    const v = S.v || Object.assign({ p: 4, r: .3, i: .8, pr: .4, pi: 1.6, e: 2.5 }, c.v || {}); let nr = S.nr || 1, ni = S.ni || 2; S.seen = S.seen || [];
    const lab = { p: 'Students (p)', r: 'Raters (r)', i: 'Tasks (i)', pr: 'Student × rater', pi: 'Student × task', e: 'Residual' };
    el.innerHTML = `${intro(c)}<p class="small mute" style="margin:6px 0 0">Variance components from a G study (you can adjust them):</p>${Object.keys(lab).map(k => slider('g-' + k, lab[k], 0, 6, .1, v[k])).join('')}<p class="small mute" style="margin:10px 0 0">Decision (D) study: how many raters and tasks will you use?</p>${slider('g-nr', 'Raters', 1, 6, 1, nr)}${slider('g-ni', 'Tasks', 1, 10, 1, ni)}
${legend([['var(--lv)', 'G coefficient (relative)'], ['#0f8f7e', 'Φ (absolute)', 1]])}<div id="g-p"></div><div class="stats" id="g-s"></div><div class="simnote"></div>`;
    const G = (nr, ni) => v.p / (v.p + v.pr / nr + v.pi / ni + v.e / (nr * ni));
    const Ph = (nr, ni) => v.p / (v.p + (v.r + v.pr) / nr + (v.i + v.pi) / ni + v.e / (nr * ni));
    const draw = () => {
      const xs = Array.from({ length: 10 }, (_, i) => i + 1);
      el.querySelector('#g-p').innerHTML = PLOT({ x: [1, 10], y: [0, 1], xn: 9, xf: v => Math.round(v), yn: 5, label: 'D study', xl: `Number of tasks (with ${nr} rater${nr > 1 ? 's' : ''})`, yl: 'Coefficient', series: [{ pts: xs.map(k => [k, G(nr, k)]), col: 'var(--lv)' }, { pts: xs.map(k => [k, Ph(nr, k)]), col: '#0f8f7e', dash: 1 }], hlines: [{ y: .8, lab: '.80', dash: 1 }], dots: [[ni, G(nr, ni), 'var(--lv)', 7, 1]] });
      const tot = Object.values(v).reduce((a, b) => a + b, 0);
      el.querySelector('#g-s').innerHTML = stat('Student variance share', Math.round(v.p / tot * 100) + '%') + stat('G (relative)', fr(G(nr, ni))) + stat('Φ (absolute)', fr(Ph(nr, ni))) + stat('Ratings per student', nr * ni);
      const key = `${nr}-${ni}`; if (!S.seen.includes(key)) S.seen.push(key); save();
      const big = v.pi > v.pr ? 'tasks' : 'raters';
      tip(el, `The student × ${big === 'tasks' ? 'task' : 'rater'} component is the larger interaction, so adding <b>${big}</b> buys more dependability than adding ${big === 'tasks' ? 'raters' : 'tasks'}. G ignores rater and task main effects (fine for ranking students); Φ includes them (needed when you compare scores to a fixed cut).`, S.seen.length > 1);
      if (S.seen.length >= 4 && G(nr, ni) >= .8) done();
    };
    bindSliders(el, Object.keys(lab).map(k => ['g-' + k, x => fx(x, 1)]).concat([['g-nr'], ['g-ni']]), (id, x) => { const k = id.slice(2); if (k === 'nr') nr = x; else if (k === 'ni') ni = x; else v[k] = x; S.v = v; S.nr = nr; S.ni = ni; save(); draw(); });
    draw();
  };

  // ---------- 14. Content validity ratio (Lawshe) ----------
  LABS.cvr = (el, c, S, done, save) => {
    S.k = S.k || {}; const N = c.experts;
    const crit = (() => { const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }; for (let ne = Math.ceil(N / 2); ne <= N; ne++) { let pv = 0; for (let x = ne; x <= N; x++) pv += C(N, x) / Math.pow(2, N); if (pv < .05) return (ne - N / 2) / (N / 2); } return 1; })(); // exact binomial, one-tailed .05 (Ayre & Scally, 2014)
    el.innerHTML = `${intro(c)}<div class="itwrap"><table class="it" id="cv-t"></table></div><div class="stats" id="cv-s"></div><div class="btns"><button class="primary" type="button" id="cv-chk">Check my decisions</button></div><div class="simnote"></div>`;
    const render = () => {
      el.querySelector('#cv-t').innerHTML = `<tr><th>Item</th><th>"Essential"</th><th>CVR</th><th>I-CVI</th><th>Keep?</th></tr>` + c.items.map((it, i) => { const cv = (it.ess - N / 2) / (N / 2), icvi = it.rel / N; return `<tr><td>${i + 1}. ${it.t}</td><td>${it.ess} / ${N}</td><td class="${cv < crit ? 'flag' : ''}">${fx(cv)}</td><td class="${icvi < .78 ? 'flag' : ''}">${fr(icvi)}</td><td><select data-k="${i}" aria-label="Keep item ${i + 1}?"><option value="">—</option><option ${S.k[i] === 'Keep' ? 'selected' : ''}>Keep</option><option ${S.k[i] === 'Revise' ? 'selected' : ''}>Revise</option><option ${S.k[i] === 'Drop' ? 'selected' : ''}>Drop</option></select></td></tr>`; }).join('');
      const scvi = mean(c.items.map(it => it.rel / N));
      el.querySelector('#cv-s').innerHTML = stat('Experts', N) + stat('Critical CVR (Ayre & Scally)', fx(crit)) + stat('S-CVI/Ave', fr(scvi));
      el.querySelectorAll('[data-k]').forEach(s => s.onchange = () => { S.k[+s.dataset.k] = s.value; save(); });
    };
    el.querySelector('#cv-chk').onclick = () => { const res = c.items.map((it, i) => S.k[i] === it.dec); const n = res.filter(Boolean).length; tip(el, `<b>${n} of ${c.items.length} match.</b><ul style="margin:6px 0 0;padding-left:1.2em">${c.items.map((it, i) => `<li>${res[i] ? '✓' : '✗'} Item ${i + 1} → <b>${it.dec}</b>. ${it.why}</li>`).join('')}</ul>`); if (n >= c.items.length - 1) done(); };
    render();
  };

  // ---------- 15. Validity coefficient, restriction of range and attenuation ----------
  LABS.range = (el, c, S, done, save) => {
    let rho = S.rho || .5, sel = S.sel == null ? 0 : S.sel, rx = S.rx || .8, ry = S.ry || .7, seed = 9; S.seen = S.seen || {};
    el.innerHTML = `${intro(c)}${slider('rg-r', 'True-score correlation', 0, .9, .01, rho)}${slider('rg-x', 'Reliability of the predictor', .4, 1, .01, rx)}${slider('rg-y', 'Reliability of the criterion', .4, 1, .01, ry)}${slider('rg-s', 'Keep only the top % on the predictor', 0, 90, 5, sel)}<div id="rg-p"></div><div class="stats" id="rg-s"></div><div class="simnote"></div>`;
    const draw = () => {
      const r = RNG(seed), N = 400, X = [], Y = [];
      for (let i = 0; i < N; i++) { const tx = gauss(r), ty = rho * tx + Math.sqrt(1 - rho * rho) * gauss(r); X.push(tx * Math.sqrt(rx) + Math.sqrt(1 - rx) * gauss(r)); Y.push(ty * Math.sqrt(ry) + Math.sqrt(1 - ry) * gauss(r)); }
      const thr = X.slice().sort((a, b) => a - b)[Math.floor(N * sel / 100)] ?? -99, keep = X.map((x, i) => i).filter(i => X[i] >= thr);
      const robs = cor(X, Y), rsel = cor(keep.map(i => X[i]), keep.map(i => Y[i])), corr = robs / Math.sqrt(rx * ry);
      el.querySelector('#rg-p').innerHTML = PLOT({ x: [-3.5, 3.5], y: [-3.5, 3.5], xn: 7, yn: 7, H: 300, label: 'Predictor and criterion', xl: c.xl || 'Predictor (observed)', yl: c.yl || 'Criterion (observed)', dots: X.map((x, i) => [x, Y[i], x >= thr ? 'var(--lv)' : '#999', 3, x >= thr ? .6 : .25]), vlines: sel ? [{ x: thr, dash: 1, lab: 'selected →' }] : [] });
      el.querySelector('#rg-s').innerHTML = stat('Observed r (everyone)', fr(robs)) + stat('Observed r (selected only)', sel ? fr(rsel) : '–') + stat('Corrected for attenuation', fr(Math.min(1, corr))) + stat('Ceiling: √(ρ<sub>xx</sub>ρ<sub>yy</sub>)', fr(Math.sqrt(rx * ry)));
      if (sel >= 50) S.seen.sel = 1; if (rx < .7 || ry < .7) S.seen.att = 1; save();
      tip(el, `Unreliability lowers the observed validity coefficient: it can be no larger than √(${fr(rx)} × ${fr(ry)}) = ${fr(Math.sqrt(rx * ry))} times the true correlation. ${sel ? `Keeping only the top ${100 - sel}% on the predictor shrinks the correlation to ${fr(rsel)}, which is why validity studies run on already-selected groups (admitted students, students already referred) underestimate validity.` : 'Now restrict the range: keep only the top half on the predictor.'}`);
      if (S.seen.sel && S.seen.att) done();
    };
    bindSliders(el, [['rg-r', v => fr(v)], ['rg-x', v => fr(v)], ['rg-y', v => fr(v)], ['rg-s', v => v ? `top ${100 - v}%` : 'everyone']], (id, v) => { if (id === 'rg-r') rho = v; if (id === 'rg-x') rx = v; if (id === 'rg-y') ry = v; if (id === 'rg-s') sel = v; Object.assign(S, { rho, rx, ry, sel }); save(); draw(); });
    draw();
  };

  // ---------- 17. Graded response model: category response curves for a 5-point item ----------
  LABS.grm = (el, c, S, done, save) => {
    let a = S.a || c.a || 1.5, b = S.b || (c.b || [-1.5, -0.4, 0.8, 1.7]).slice(); S.moved = S.moved || {};
    const cats = c.cats || ['1 Strongly disagree', '2 Disagree', '3 Neutral', '4 Agree', '5 Strongly agree'];
    const cols = ['#c2185b', '#e8643c', '#b7791f', '#0f8f7e', '#2f6fe0'];
    el.innerHTML = `${intro(c)}${slider('gr-a', 'Discrimination a', .3, 3, .05, a)}${b.map((v, k) => slider('gr-b' + k, `Threshold b${k + 1}`, -3, 3, .05, v)).join('')}
${legend(cats.map((t, k) => [cols[k], t]))}<div id="gr-p"></div><p class="small mute" style="margin:2px 0 0">Expected item score and item information</p><div id="gr-e"></div><div class="stats" id="gr-s"></div><div class="simnote"></div>`;
    const Ps = (t, k) => (k === 0 ? 1 : k > b.length ? 0 : 1 / (1 + Math.exp(-a * (t - b[k - 1]))));
    const draw = () => {
      const th = Array.from({ length: 161 }, (_, i) => -4 + i * .05);
      const pc = th.map(t => cats.map((_, k) => Ps(t, k) - Ps(t, k + 1)));
      const exp = th.map((t, i) => pc[i].reduce((s, p, k) => s + p * (k + 1), 0));
      const inf = th.map((t, i) => { let s = 0; for (let k = 0; k < cats.length; k++) { const p1 = Ps(t, k), p2 = Ps(t, k + 1), d1 = a * p1 * (1 - p1), d2 = a * p2 * (1 - p2), p = p1 - p2; if (p > 1e-9) s += (d1 - d2) ** 2 / p; } return s; });
      el.querySelector('#gr-p').innerHTML = PLOT({ x: [-4, 4], y: [0, 1], yn: 4, label: 'Category response curves', xl: 'Latent trait θ', yl: 'P(choosing category)', series: cats.map((_, k) => ({ pts: th.map((t, i) => [t, pc[i][k]]), col: cols[k] })), vlines: b.map((v, k) => ({ x: v, dash: 1, col: '#888', lab: 'b' + (k + 1) })) });
      const mi = Math.max(...inf);
      el.querySelector('#gr-e').innerHTML = PLOT({ x: [-4, 4], y: [0, Math.max(5, mi * 1.15)], yn: 5, H: 170, label: 'Expected score and information', xl: 'θ', series: [{ pts: th.map((t, i) => [t, exp[i]]), col: 'var(--ink)', w: 2 }, { pts: th.map((t, i) => [t, inf[i]]), col: 'var(--lv)', area: 1, op: .15, dash: 1 }] });
      const ordered = b.every((v, k) => k === 0 || v > b[k - 1]);
      const narrow = b.some((v, k) => k > 0 && v - b[k - 1] < .3);
      el.querySelector('#gr-s').innerHTML = stat('Thresholds ordered?', ordered ? 'Yes' : 'No') + stat('Max information', fx(mi)) + stat('Range covered', `${fx(b[0], 1)} to ${fx(b[b.length - 1], 1)}`);
      tip(el, `${!ordered ? '<b>In the graded response model thresholds must be ordered</b>, so estimation would never return this pattern; in a partial credit model, disordered thresholds signal a category that is never the most likely choice (often a confusing "Neutral").' : narrow ? '<b>Two thresholds are close together:</b> the category between them is almost never the most likely response. Respondents may not distinguish it from its neighbours; consider fewer or relabeled options.' : 'Each category is most likely in its own band of θ. Thresholds spread across θ make the item informative over a wide range.'} Raising <i>a</i> sharpens the curves and lifts information; moving the thresholds moves where the item measures well.`);
      if (S.moved.a && S.moved.b) done();
    };
    bindSliders(el, [['gr-a', v => fx(v)]].concat(b.map((_, k) => ['gr-b' + k, v => fx(v)])), (id, v) => { if (id === 'gr-a') { a = v; S.moved.a = 1; } else { b[+id.slice(4)] = v; S.moved.b = 1; } S.a = a; S.b = b; save(); draw(); });
    draw();
  };

  // ---------- 16. Confirmatory factor analysis: reading fit and model comparison ----------
  LABS.cfa = (el, c, S, done, save) => {
    S.seen = S.seen || [];
    el.innerHTML = `${intro(c)}<div class="choices" id="cf-m">${c.models.map((m, i) => `<button data-i="${i}" aria-pressed="false">${m.name}</button>`).join('')}</div><div id="cf-o"></div><div class="simnote"></div>`;
    const good = (k, v) => ({ cfi: v >= .95 ? 'good' : v >= .90 ? 'ok' : 'bad', tli: v >= .95 ? 'good' : v >= .90 ? 'ok' : 'bad', rmsea: v <= .06 ? 'good' : v <= .08 ? 'ok' : 'bad', srmr: v <= .08 ? 'good' : 'bad' }[k]);
    const show = i => {
      const m = c.models[i]; if (!S.seen.includes(i)) S.seen.push(i); save();
      const col = q => (q === 'good' ? 'var(--g)' : q === 'ok' ? '#b7791f' : 'var(--bad)');
      el.querySelector('#cf-o').innerHTML = `<div class="stats">${stat('χ² (df)', `${fx(m.chisq, 1)} (${m.df})`)}${['cfi', 'tli', 'rmsea', 'srmr'].map(k => `<div class="stat"><span>${k.toUpperCase()}</span><b style="color:${col(good(k, m[k]))}">${fr(m[k], 3)}</b></div>`).join('')}${stat('AIC', fx(m.aic, 0))}</div>${m.diagram || ''}<p>${m.note}</p>`;
      el.querySelectorAll('#cf-m button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
      if (S.seen.length === c.models.length) { tip(el, c.done); done(); }
    };
    el.querySelectorAll('#cf-m button').forEach(b => b.onclick = () => show(+b.dataset.i));
  };
})();
