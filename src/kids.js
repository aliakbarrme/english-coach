/* ================= Kids: Tia the parrot, Today path + daily gift, Play / Read / Stickers tabs, parent lock + parent corner,
   play time and breaks, letter songs, colour hunt (camera stays on the phone) ================= */
const TIA = {
 hi: "Hello, friend! Let's play and learn!",
 morning: "Good morning! Let's learn something new!",
 evening: "Good evening! One more little game?",
 today: "Here is your adventure for today!",
 giftReady: "You did it! Open your gift!",
 gotFriend: "Yay! You got a new friend!",
 giftTomorrow: "Come back tomorrow for a new gift!",
 great: "Great job!",
 readTurn: "Your turn! Tap the mic and read the word.",
 readGood: "Great reading!",
 readAlmost: "Almost! Listen, and try again.",
 play: "What do you want to play?",
 read: "Let's read together!",
 stickers: "Look at all your stickers!",
 breakTime: "Time for a little break! Let's stretch. Arms up high!",
 back: "Welcome back!",
 timeUp: "That's all for today. See you tomorrow!",
 sing: "Let's sing!",
 huntStart: "Let's go on a colour hunt!",
 huntNoCam: "I can't see the camera. Ask a grown-up to help.",
};
const HUNT = [["red", "Red", "#e53935", "🍎"], ["blue", "Blue", "#1e88e5", "🫐"], ["green", "Green", "#43a047", "🥦"], ["yellow", "Yellow", "#fdd835", "🍌"]];
const huntFind = c => `Find something ${c}!`, huntYay = c => `${c}! Great job!`;
const songLine = c => `${c.toUpperCase()}, ${c.toUpperCase()}, what do you say?`;
/* voice clips the build makes for everything Tia and the kids' games say */
function KIDS_TEXTS() {
 const out = Object.values(TIA);
 HUNT.forEach(([, n]) => out.push(huntFind(n.toLowerCase()), huntYay(n)));
 "abcdefghijklmnopqrstuvwxyz".split("").forEach(c => out.push(songLine(c)));
 return out;
}
/* ---------- Tia the parrot ---------- */
function tiaHTML(line, bn = "", opts = {}) {
 return `<div class="tia ${opts.cls || ""}"><button class="tia-bird" data-act="tiaSay" data-t="${esc(line)}" aria-label="Tia says: ${esc(line)}"><span class="tia-em">🦜</span></button>
  <div class="tia-bubble"><b>${esc(line)}</b>${bn ? `<span class="bn">${esc(bn)}</span>` : ""}</div></div>`;
}
function tiaSay(line) { try { TTS.say(line); } catch (e) {} const b = document.querySelector(".tia-bird"); if (b) { b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop"); } }
const KS = () => { S.kid = S.kid || {}; const k = S.kid; k.gifts = k.gifts || []; k.today = k.today || {}; k.mins = k.mins || {}; return k; };

/* ---------- festival banner (Bangladesh and the year's big days) ---------- */
const FEST = [["12-14", "12-18", "🎉", "Happy Victory Day!", "বিজয় দিবসের শুভেচ্ছা", "#0b7a3e", "#d6283a"], ["12-31", "01-02", "🎆", "Happy New Year!", "নতুন বছরের শুভেচ্ছা", "#3b2a8f", "#f2b632"],
 ["02-19", "02-22", "🌸", "Mother Language Day", "২১ ফেব্রুয়ারি · মাতৃভাষা দিবস", "#7a1f3d", "#e8782a"], ["03-25", "03-27", "🎉", "Happy Independence Day!", "স্বাধীনতা দিবসের শুভেচ্ছা", "#0b7a3e", "#d6283a"],
 ["04-13", "04-15", "🎊", "Shubho Noboborsho!", "শুভ নববর্ষ", "#d6283a", "#f2b632"],
 ["2027-03-09", "2027-03-12", "🌙", "Eid Mubarak!", "ঈদ মোবারক", "#0d5c55", "#f2b632"], ["2027-05-15", "2027-05-18", "🌙", "Eid Mubarak!", "ঈদ মোবারক", "#0d5c55", "#f2b632"],
 ["2028-02-25", "2028-02-28", "🌙", "Eid Mubarak!", "ঈদ মোবারক", "#0d5c55", "#f2b632"], ["2028-05-03", "2028-05-06", "🌙", "Eid Mubarak!", "ঈদ মোবারক", "#0d5c55", "#f2b632"]];
function festNow() {
 const d = today(), md = d.slice(5);
 return FEST.find(([a, b]) => a.length > 5 ? d >= a && d <= b : a <= b ? md >= a && md <= b : md >= a || md <= b) || null;
}
function festHTML() { const f = festNow(); if (!f) return ""; return `<div class="fest" style="--a:${f[5]};--b:${f[6]}"><span class="fest-em">${f[2]}</span><div><b>${esc(f[3])}</b><span class="bn">${esc(f[4])}</span></div><span class="fest-em r">${f[2]}</span></div>`; }

/* ---------- Today: four small steps; three of them open the daily gift ---------- */
const TODAY_STEPS = [["letter", "Letter of the day", "আজকের অক্ষর", "🔤"], ["read", "Read words", "শব্দ পড়ো", "📖"], ["lesson", "Word lesson", "নতুন শব্দ", "🧩"], ["story", "Story time", "গল্পের সময়", "📚"]];
function todayState() { const k = KS(); if (k.today.d !== today()) k.today = { d: today(), s: {} }; return k.today; }
function markToday(step) {
 if (typeof isKid !== "function" || !isKid()) return;
 const t = todayState(); if (t.s[step]) return; t.s[step] = Date.now(); Store.save();
 const n = Object.keys(t.s).length; if (n === 3 && !t.gift) setTimeout(() => { try { toast("🎁 উপহার তৈরি! Today-তে গিয়ে খোলো"); } catch (e) {} }, 900);
}
const GIFTS = ["🦊", "🐼", "🐨", "🦄", "🐢", "🦋", "🐙", "🦕", "🐳", "🦉", "🐝", "🐸", "🦁", "🐯", "🐰", "🐧", "🦒", "🐘", "🦩", "🐬", "🐞", "🦔", "🐿️", "🦜", "🐠", "🦖", "🐻", "🐮", "🐷", "🐵"];
function todayNextLesson() { try { return nodeStates("kids").find(n => n.st === "cur" || n.st === "open") || null; } catch (e) { return null; } }
function todayNextStory() { try { return allUnits().filter(u => u.track === "kids" && u.story).find(u => { const n = nodeStates("kids").find(x => x.key === u.id + ":story"); return n && n.st !== "lock" && !S.storyDone[u.id]?.read; }) || null; } catch (e) { return null; } }
function kidTodayHTML() {
 const t = todayState(), done = Object.keys(t.s).length, h = new Date().getHours();
 const greet = h < 12 ? TIA.morning : h >= 17 ? TIA.evening : TIA.hi;
 const gift = t.gift ? `<div class="gift opened"><span class="gift-em">${t.gift}</span><div><b>Today's friend: ${t.gift}</b><span class="bn">কাল আবার নতুন উপহার!</span></div></div>`
  : done >= 3 ? `<button class="gift ready" data-act="openGift"><span class="gift-em">🎁</span><div><b>Open your gift!</b><span class="bn">চাপ দাও, দেখো কে এসেছে!</span></div></button>`
  : `<div class="gift"><span class="gift-em lock">🎁</span><div><b>${3 - done} more to open the gift</b><span class="bn">আর ${["০", "১", "২", "৩"][3 - done]}টা কাজ করলেই উপহার</span></div></div>`;
 return `${festHTML()}<div class="kt-hero">${tiaHTML(greet, `হাই ${myName()}! চলো খেলি আর শিখি`, { cls: "big" })}</div>
  <section class="kt"><div class="kt-head"><h2>Today's adventure</h2><span class="kt-count">${done}/4</span></div>
   <div class="kt-steps">${TODAY_STEPS.map(([id, en, bn, em], i) => `<button class="kt-step ${t.s[id] ? "done" : ""}" data-act="todayGo" data-v="${id}" style="--i:${i}"><span class="kt-em">${t.s[id] ? "✅" : em}</span><b>${en}</b><span class="bn">${bn}</span></button>`).join("")}</div>
   ${gift}</section>
  <div class="kt-explore"><button class="kt-x abc" data-act="palsOpen"><span>🔤</span><b>ABC · Letter Friends</b><span class="bn">সব অক্ষর</span></button><button class="kt-x path" data-act="kidPath"><span>🗺️</span><b>Word lessons</b><span class="bn">সব লেসন নিচে</span></button></div>
  <h2 class="kt-pathh" id="kid-path">Word lessons <span class="bn">শব্দের লেসন</span></h2>`;
}

/* ---------- Play tab ---------- */
function kidPlayHTML() {
 const due = dueItems(), learned = Object.keys(S.srs).length;
 const games = [["kidPop", "🫧", "Letter Pop", "অক্ষরের বুদবুদ"], ["palsTownGo", "🏘️", "Word Town", "শব্দের শহর"], ["huntOpen", "🎨", "Colour Hunt", "রং খুঁজো"], ["songOpen", "🎵", "Letter Songs", "অক্ষরের গান"]];
 return `<div class="kp-head">${tiaHTML(TIA.play, "কী খেলবে আজ?")}</div>
  <div class="kp-games">${games.map(([a, em, n, bn], i) => `<button class="kp-game g${i}" data-act="${a}"><span class="kp-em">${em}</span><b>${n}</b><span class="bn">${bn}</span></button>`).join("")}</div>
  <h3 class="kp-h">Picture cards <span class="bn">ছবির কার্ড</span></h3>
  <div class="playgrid">${cardUnits("kids").map(u => `<button class="playcard ${u.deck ? "newdeck" : ""}" data-act="openCards" data-u="${esc(u.id)}">${u.deck ? `<span class="nd-tag">NEW</span>` : ""}<span class="pem">${u.lessons[0].items[0][2]}</span><b>${esc(u.title)}</b><span class="tiny bn muted">${esc(u.bn)}</span></button>`).join("")}</div>
  <div class="card"><div class="row between"><div><span class="eyebrow">রিভিশন</span><h3>${due.length}টা শব্দ আবার দেখো</h3></div><button class="btn" data-act="practiceDue" ${learned ? "" : "disabled"}>Play</button></div></div>`;
}

/* ---------- Read tab ---------- */
function kidReadHTML() {
 const units = allUnits().filter(u => u.track === "kids" && u.story), ns = nodeStates("kids");
 return `<div class="kp-head">${tiaHTML(TIA.read, "চলো একসাথে পড়ি!")}</div>
  <div class="kr-top"><button class="kr-big rd" data-act="kidReadWords"><span>🔤</span><b>Read words</b><span class="bn">c + at = cat</span></button>${typeof bookCTA === "function" ? bookCTA() : ""}</div>
  <h3 class="kp-h">Stories <span class="bn">গল্প · শোনো, শব্দে চাপ দাও</span></h3>
  <div class="kr-stories">${units.map((u, i) => { const n = ns.find(x => x.key === u.id + ":story"), lock = n && n.st === "lock", rd = S.storyDone[u.id]?.read;
   return `<button class="kr-story ${lock ? "lock" : ""} ${rd ? "read" : ""}" data-act="${lock ? "lockedInfo" : "openStory"}" data-id="${esc(u.id)}" data-t="${esc(u.title)}" style="--i:${i}"><span class="kr-em">${lock ? "🔒" : u.lessons[0].items[0][2]}</span><b>${esc(u.story.title)}</b><span class="tiny">${rd ? "⭐ read" : lock ? esc(u.title) + " শেষ করলে খুলবে" : "Tap to read"}</span></button>`; }).join("")}</div>`;
}

/* ---------- Stickers tab: one collection ---------- */
function kidStickersHTML() {
 const k = KS(), own = new Set(k.gifts.map(g => g.e)), st = S.stickers || [];
 return `<div class="kp-head">${tiaHTML(TIA.stickers, "তোমার সব স্টিকার এক জায়গায়")}</div>
  <h3 class="kp-h">My friends <span class="bn">রোজকার উপহার · ${own.size}/${GIFTS.length}</span></h3>
  <div class="ks-friends">${GIFTS.map(e => `<span class="ks-f ${own.has(e) ? "on" : ""}">${own.has(e) ? e : "?"}</span>`).join("")}</div>
  <h3 class="kp-h">Lesson stickers <span class="bn">লেসন শেষ করে পাওয়া</span></h3>
  ${st.length ? `<div class="stickers">${st.map(x => `<span>${x}</span>`).join("")}</div>` : `<p class="small muted bn">লেসন শেষ করলে নতুন স্টিকার পাবে!</p>`}
  ${typeof lpStickerSections === "function" ? `<div class="ks-pals">${lpStickerSections()}</div>` : ""}`;
}

/* ---------- parent lock: a sum only a grown-up can do ---------- */
const PG = { a: 0, b: 0, v: "", then: null, msg: "" };
function layer(html) { let d = document.getElementById("kidlayer"); if (!d) { d = document.createElement("div"); d.id = "kidlayer"; document.body.appendChild(d); } d.innerHTML = emojify(html); d.hidden = !html; }
function parentOK() { return APP.parentOK && Date.now() - APP.parentOK < 10 * 60 * 1000; }
function parentGate(then) {
 if (parentOK()) { then(); return; }
 PG.a = 3 + Math.floor(Math.random() * 7); PG.b = 4 + Math.floor(Math.random() * 6); PG.v = ""; PG.then = then; PG.msg = ""; drawGate();
}
function drawGate() {
 const W = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
 layer(`<div class="kl-back"><div class="kl-card gate" role="dialog" aria-label="For grown-ups">
  <h2>For grown-ups</h2><p class="small muted bn">এটা বড়দের জন্য। উত্তর লিখে খোলো।</p>
  <p class="pg-q">What is <b>${W[PG.a]}</b> times <b>${W[PG.b]}</b>?</p>
  <div class="pg-v">${PG.v || "&nbsp;"}</div>${PG.msg ? `<p class="pg-msg">${esc(PG.msg)}</p>` : ""}
  <div class="pg-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "OK"].map(k => `<button class="pg-k ${k === "OK" ? "ok" : ""}" data-act="pgKey" data-k="${k}">${k}</button>`).join("")}</div>
  <button class="linkbtn" data-act="pgClose">Cancel</button></div></div>`);
}

/* ---------- play time: minutes per day, daily limit, breaks ---------- */
let kidLastBreak = Date.now(), kidSaveTick = 0;
function kidTick() {
 if (document.visibilityState !== "visible" || typeof PID === "undefined" || !PID || typeof isKid !== "function" || !isKid() || APP.picker || APP.welcome || APP.onb) return;
 const k = KS(), d = today(); k.mins[d] = Math.round(((k.mins[d] || 0) + .25) * 100) / 100;
 Object.keys(k.mins).sort().slice(0, -35).forEach(x => delete k.mins[x]);
 if (++kidSaveTick % 4 === 0) Store.save();
 if (document.getElementById("kidlayer") && !document.getElementById("kidlayer").hidden) return;
 const lim = (k.limit || 0) + ((k.extra && k.extra.d === d) ? k.extra.m : 0);
 if (k.limit && k.mins[d] >= lim && !parentOK()) { showTimeUp(); return; }
 const every = k.breakEvery == null ? 20 : k.breakEvery;
 if (every && Date.now() - kidLastBreak > every * 60 * 1000) { kidLastBreak = Date.now(); showBreak(); }
}
if (typeof document !== "undefined") setInterval(kidTick, 15000);
function showBreak() {
 try { TTS.stop(); } catch (e) {}
 layer(`<div class="kl-back"><div class="kl-card brk">${tiaHTML(TIA.breakTime, "একটু বিরতি! হাত উপরে তুলে আড়মোড়া ভাঙো 🙆")}
  <div class="brk-moves"><span>🙆</span><span>🤸</span><span>💧</span></div><p class="small bn">একটু পানি খাও, চোখ বন্ধ করে ৫ গোনো।</p>
  <button class="btn good wide" data-act="breakDone">I'm back! ✅</button></div></div>`);
 setTimeout(() => tiaSay(TIA.breakTime), 300);
}
function showTimeUp() {
 try { TTS.stop(); } catch (e) {}
 layer(`<div class="kl-back"><div class="kl-card brk">${tiaHTML(TIA.timeUp, "আজকের খেলা শেষ! কাল আবার দেখা হবে 👋")}
  <div class="brk-moves"><span>🌙</span><span>🦜</span><span>⭐</span></div>
  <button class="btn good wide" data-act="timeUpOk">Bye bye! 👋</button><button class="linkbtn" data-act="timeUpMore">Grown-up: 10 more minutes</button></div></div>`);
 setTimeout(() => tiaSay(TIA.timeUp), 300);
}

/* ---------- parent corner (inside Me, after the lock) ---------- */
function parentCornerHTML() {
 const k = KS(), days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return dstr(d); });
 const mins = days.map(d => Math.round(k.mins[d] || 0)), max = Math.max(10, ...mins), tot = mins.reduce((a, b) => a + b, 0);
 const P = typeof LPST === "function" ? LPST() : { l: {}, w: {} }, letters = LP_LETTERS.filter(c => P.l[c]), writ = LP_LETTERS.filter(c => P.w[c]);
 const words = typeof RDST === "function" ? Object.keys(RDST().w || {}).length : 0, rdl = typeof RD_L !== "undefined" ? RD_L.filter(L => rdStars(L)).length : 0;
 const lessons = Object.keys(S.done || {}).filter(x => { try { return unitById(x.split(":")[0])?.track === "kids"; } catch (e) { return false; } }).length, stories = Object.values(S.storyDone || {}).filter(x => x.read).length;
 const nextL = LP_LETTERS.filter(c => !P.l[c]).slice(0, 3).map(c => c.toUpperCase()).join(", ");
 const lim = k.limit || 0, brk = k.breakEvery == null ? 20 : k.breakEvery;
 const opt = (v, cur, act, lbl) => `<button class="chip ${v === cur ? "on" : ""}" data-act="${act}" data-v="${v}">${lbl}</button>`;
 return `<div class="card pc"><div class="row between"><h3>Parent corner</h3><button class="btn sm ghost" data-act="parentDone">Back to ${esc(myName())}</button></div>
  <p class="small muted bn">${esc(myName())}-এর এই সপ্তাহের খবর আর খেলার সময়ের নিয়ম।</p>
  <span class="eyebrow">This week · মোট ${tot} মিনিট</span>
  <div class="pc-bars">${days.map((d, i) => `<div class="pc-bar"><i style="height:${Math.round(mins[i] / max * 100)}%"></i><b>${mins[i]}</b><span>${["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][new Date(d + "T12:00").getDay()]}</span></div>`).join("")}</div>
  <div class="pc-grid"><div><b>${letters.length}/26</b><span>letters met · অক্ষর</span></div><div><b>${writ.length}</b><span>letters written</span></div><div><b>${words}</b><span>words read · শব্দ</span></div>
   <div><b>${rdl}</b><span>reading lessons</span></div><div><b>${lessons}</b><span>word lessons</span></div><div><b>${stories}</b><span>stories</span></div></div>
  ${nextL ? `<p class="small"><b>Practise next:</b> letters ${esc(nextL)}${typeof rdNextL === "function" ? ` · reading “${esc(rdLabel(rdNextL()))}”` : ""}</p>` : ""}
  <span class="eyebrow">Daily play time · দিনে কত মিনিট</span><div class="row wrap">${[0, 15, 20, 30, 45, 60].map(v => opt(v, lim, "setLimit", v ? v + " min" : "No limit")).join("")}</div>
  <span class="eyebrow">Break reminder · বিরতির কথা মনে করানো</span><div class="row wrap">${[0, 10, 15, 20, 30].map(v => opt(v, brk, "setBreak", v ? "every " + v + " min" : "Off")).join("")}</div>
  <p class="tiny muted bn">সময় শেষ হলে Tia বিদায় বলবে। চাইলে আপনি ১০ মিনিট বাড়াতে পারবেন।</p></div>`;
}

/* ---------- letter songs: a beat under the app's own letter sounds ---------- */
const BEAT = { on: false, t: 0, id: 0 };
function beatStart() {
 const c = SND.ac(); if (!c || BEAT.on) return; BEAT.on = true; const my = ++BEAT.id, spb = 60 / 100; let next = c.currentTime + .05, n = 0;
 const kick = t => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + .18); g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .25); };
 const tick = t => { const b = c.createBuffer(1, 1200, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 5000; g.gain.value = .05; s.buffer = b; s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); };
 const clap = t => { const b = c.createBuffer(1, 3000, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / 500); const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1500; g.gain.value = .12; s.buffer = b; s.connect(f); f.connect(g); g.connect(c.destination); s.start(t); };
 const loop = () => { if (!BEAT.on || my !== BEAT.id) return; while (next < c.currentTime + .3) { if (n % 4 === 0 || n % 4 === 2) kick(next); if (n % 4 === 1 || n % 4 === 3) clap(next); tick(next); tick(next + spb / 2); next += spb; n++; } setTimeout(loop, 80); };
 loop();
}
function beatStop() { BEAT.on = false; BEAT.id++; }
function songPlay(c) {
 const A = APP.song; if (!A) return; A.c = c; A.playing = true; render(); beatStart();
 const line = [songLine(c), LSOUND[c], LSOUND[c], LSOUND[c], LP_IS(c)];
 TTS.play([...line, ...line], 1, i => { if (APP.song && APP.song.c === c) { APP.song.beat = i; const el = document.querySelector(".song-char"); if (el) { el.classList.remove("bop"); void el.offsetWidth; el.classList.add("bop"); } } })
  .then(() => { beatStop(); if (APP.song && APP.song.c === c) { APP.song.playing = false; render(); SND.play("done"); } });
}
function viewSong() {
 const A = APP.song, c = A.c;
 return `<main class="view palsview lp-run song"><div class="lp-top"><button class="icon-btn" data-act="songClose" aria-label="Back">${IC.back}</button><b>🎵 Letter Songs</b><span></span></div>
  ${tiaHTML(TIA.sing, "অক্ষরে চাপ দাও, গান শোনো আর নাচো!")}
  <div class="song-stage ${A.playing ? "on" : ""}"><span class="song-char">${lpChar(c, A.playing ? "open" : "", true)}</span><b class="song-line">${esc(songLine(c))}</b></div>
  <div class="row center lp-ctl">${A.playing ? `<button class="btn ghost" data-act="songStop">⏹ Stop</button>` : `<button class="btn good" data-act="songGo" data-c="${c}">▶ Sing ${c.toUpperCase()}</button>`}</div>
  <div class="song-abc">${LP_LETTERS.map(x => `<button class="song-l ${x === c ? "on" : ""}" style="--c:${lpCol(x)}" data-act="songGo" data-c="${x}">${x.toUpperCase()}${x}</button>`).join("")}</div></main>`;
}

/* ---------- colour hunt: the camera picture is read on the phone and never saved or sent ---------- */
const HU = { stream: null, raf: 0, hold: 0, cv: null };
function huntStop() { cancelAnimationFrame(HU.raf); if (HU.stream) HU.stream.getTracks().forEach(t => t.stop()); HU.stream = null; HU.hold = 0; }
async function huntCam() {
 const A = APP.hunt; if (!A) return;
 try {
  HU.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
  const v = document.getElementById("hunt-v"); if (!v || !APP.hunt) { huntStop(); return; }
  v.srcObject = HU.stream; await v.play().catch(() => {}); A.cam = true; A.err = ""; huntLoop();
 } catch (e) { A.cam = false; A.err = "nocam"; render(); lpSay(TIA.huntNoCam); }
}
function rgb2hsv(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0;
 if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, mx ? d / mx : 0, mx]; }
function huntMatch(id, h, s, v) {
 if (s < .38 || v < .22) return false;
 return id === "red" ? (h < 14 || h > 340) : id === "yellow" ? (h >= 42 && h <= 68 && v > .45) : id === "green" ? (h >= 80 && h <= 165) : id === "blue" ? (h >= 190 && h <= 250) : false;
}
function huntLoop() {
 const A = APP.hunt, v = document.getElementById("hunt-v"); if (!A || !v || !HU.stream) return;
 if (v.videoWidth && !A.won) {
  const cv = HU.cv || (HU.cv = document.createElement("canvas")); cv.width = 24; cv.height = 24; const g = cv.getContext("2d", { willReadFrequently: true });
  const sz = Math.min(v.videoWidth, v.videoHeight) * .22; g.drawImage(v, (v.videoWidth - sz) / 2, (v.videoHeight - sz) / 2, sz, sz, 0, 0, 24, 24);
  const d = g.getImageData(0, 0, 24, 24).data; let r = 0, gg = 0, b = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; } const n = d.length / 4;
  const [h, s, val] = rgb2hsv(r / n, gg / n, b / n), ok = huntMatch(HUNT[A.i][0], h, s, val);
  HU.hold = ok ? HU.hold + 1 : Math.max(0, HU.hold - 2);
  const ring = document.querySelector(".hunt-ring"); if (ring) ring.style.setProperty("--p", Math.min(1, HU.hold / 14).toFixed(2));
  if (HU.hold >= 14) { A.won = true; HU.hold = 0; SND.play("done"); confetti(50); lpSay(huntYay(HUNT[A.i][1])); A.score = (A.score || 0) + 1; render(); }
 }
 HU.raf = requestAnimationFrame(huntLoop);
}
function viewHunt() {
 const A = APP.hunt, c = HUNT[A.i];
 return `<main class="view palsview lp-run hunt"><div class="lp-top"><button class="icon-btn" data-act="huntClose" aria-label="Back">${IC.back}</button><b>🎨 Colour Hunt</b><span class="lp-stars">⭐ <b>${A.score || 0}</b></span></div>
  <div class="hunt-ask" style="--c:${c[2]}"><span class="hunt-dot"></span><b>Find something ${c[1].toLowerCase()}!</b><span class="hunt-ex">${c[3]}</span></div>
  <div class="hunt-cam">${A.err ? `<div class="hunt-err">${tiaHTML(TIA.huntNoCam, "ক্যামেরা চালু হয়নি। বড় কাউকে বলো Allow চাপতে।")}<button class="btn" data-act="huntRetry">Try again</button></div>`
   : `<video id="hunt-v" playsinline muted></video><span class="hunt-ring" style="--c:${c[2]}"></span>${A.won ? `<div class="hunt-win"><span>${c[3]}</span><b>${c[1]}!</b></div>` : ""}`}</div>
  <p class="tiny muted bn center">ক্যামেরার ছবি এই ফোনেই থাকে, কোথাও যায় না বা সেভ হয় না।</p>
  <div class="row center lp-ctl">${A.won ? `<button class="btn good" data-act="huntNext">Next colour ➜</button>` : `<button class="btn ghost" data-act="huntSay">🔊 Again</button><button class="linkbtn" data-act="huntNext">Skip</button>`}</div></main>`;
}

/* ---------- read-along: the word being read lights up (timed by its share of the sentence's letters) ---------- */
let kidFollowRaf = 0;
function kidFollow(i) {
 cancelAnimationFrame(kidFollowRaf);
 document.querySelectorAll(".kidstory .kw.hl").forEach(x => x.classList.remove("hl"));
 if (i == null || i < 0 || !document.querySelector(".kidstory")) return;
 const tick = () => {
  const sent = document.querySelectorAll(".kidstory .sent")[i]; if (!sent) return;
  const ws = [...sent.querySelectorAll(".kw")], a = TTS.el, on = document.documentElement.classList.contains("is-speaking");
  if (!on || !ws.length) { ws.forEach(x => x.classList.remove("hl")); return; }
  if (a && a.duration && isFinite(a.duration)) {
   const lens = ws.map(w => w.textContent.length + 1), tot = lens.reduce((p, q) => p + q, 0), f = a.currentTime / a.duration * tot;
   let c = 0, k = 0; for (; k < lens.length; k++) { c += lens[k]; if (c >= f) break; }
   k = Math.min(k, ws.length - 1); ws.forEach((w, j) => w.classList.toggle("hl", j === k));
  }
  kidFollowRaf = requestAnimationFrame(tick);
 };
 kidFollowRaf = requestAnimationFrame(tick);
}

/* ---------- actions ---------- */
const KIDS_ACT = {
 tiaSay(el) { tiaSay(el.dataset.t); },
 kidWord(el) { TTS.stop(); kidFollow(-1); document.querySelectorAll(".kidstory .kw.hl").forEach(x => x.classList.remove("hl")); el.classList.add("hl"); const w = el.dataset.w; if (w) TTS.say(w); setTimeout(() => el.classList.remove("hl"), 900); },
 songFor(el) { TTS.stop(); APP.song = { c: el.dataset.c, playing: false }; render(); window.scrollTo(0, 0); setTimeout(() => songPlay(el.dataset.c), 200); },
 todayGo(el) {
  const v = el.dataset.v;
  if (v === "letter") { ACT.palsOpen(); setTimeout(() => ACT.palsGo({ dataset: { c: lpNext() } }), 60); return; }
  if (v === "read") { ACT.palsOpen(); setTimeout(() => { ACT.palsRead(); const L = rdNextL(); if (L && rdOpen(L)) setTimeout(() => ACT.rdOpen({ dataset: { k: L.key } }), 60); }, 60); return; }
  if (v === "lesson") { const n = todayNextLesson(); if (n) ACT.startLesson({ dataset: { key: n.key } }); else toast("সব লেসন শেষ! 🎉"); return; }
  if (v === "story") { const u = todayNextStory(); if (u) ACT.openStory({ dataset: { id: u.id } }); else { APP.tab = "stories"; render(); } }
 },
 openGift() {
  const t = todayState(); if (t.gift || Object.keys(t.s).length < 3) return;
  const k = KS(), own = new Set(k.gifts.map(g => g.e)), pool = GIFTS.filter(e => !own.has(e)), e = (pool.length ? pool : GIFTS)[Math.floor(Math.random() * (pool.length || GIFTS.length))];
  t.gift = e; k.gifts.push({ e, d: today() }); Store.save();
  layer(`<div class="kl-back"><div class="kl-card giftbox"><div class="gb-box"><span class="gb-lid">🎁</span><span class="gb-friend">${e}</span></div><h2>New friend!</h2><p class="bn">নতুন বন্ধু তোমার স্টিকার বইয়ে চলে গেছে!</p><button class="btn good wide" data-act="giftClose">Yay! 🎉</button></div></div>`);
  SND.play("done"); setTimeout(() => { confetti(90); tiaSay(TIA.gotFriend); }, 650);
 },
 giftClose() { layer(""); render(); },
 kidPath() { const p = document.getElementById("kid-path"); if (p) p.scrollIntoView({ behavior: "smooth", block: "start" }); },
 palsTownGo() { ACT.palsOpen(); setTimeout(() => ACT.palsTown(), 60); },
 kidPop() { ACT.palsOpen(); setTimeout(() => ACT.palsPop(), 60); },
 kidReadWords() { ACT.palsOpen(); setTimeout(() => ACT.palsRead(), 60); },
 parentGate(el) { const to = el.dataset.then || "me"; parentGate(() => { APP.tab = to; APP.story = null; render(); window.scrollTo(0, 0); }); },
 pgKey(el) { const k = el.dataset.k; if (k === "⌫") PG.v = PG.v.slice(0, -1); else if (k === "OK") { if (+PG.v === PG.a * PG.b) { APP.parentOK = Date.now(); layer(""); const f = PG.then; PG.then = null; f && f(); return; } PG.v = ""; PG.msg = "Not quite. Try again."; } else if (PG.v.length < 3) PG.v += k; drawGate(); },
 pgClose() { PG.then = null; layer(""); },
 parentDone() { APP.parentOK = 0; APP.tab = "learn"; render(); window.scrollTo(0, 0); },
 setLimit(el) { KS().limit = +el.dataset.v; Store.save(); render(); },
 setBreak(el) { KS().breakEvery = +el.dataset.v; kidLastBreak = Date.now(); Store.save(); render(); },
 breakDone() { kidLastBreak = Date.now(); layer(""); tiaSay(TIA.back); },
 timeUpOk() { layer(""); APP.pals = null; APP.song = null; if (APP.hunt) { huntStop(); APP.hunt = null; } APP.picker = true; render(); },
 timeUpMore() { parentGate(() => { const k = KS(); k.extra = { d: today(), m: ((k.extra && k.extra.d === today()) ? k.extra.m : 0) + 10 }; Store.save(); layer(""); }); },
 songOpen() { APP.song = { c: lpNext(), playing: false }; render(); window.scrollTo(0, 0); setTimeout(() => lpSay(TIA.sing), 300); },
 songGo(el) { TTS.stop(); beatStop(); songPlay(el.dataset.c); },
 songStop() { TTS.stop(); beatStop(); if (APP.song) APP.song.playing = false; render(); },
 songClose() { TTS.stop(); beatStop(); APP.song = null; render(); },
 huntOpen() { APP.hunt = { i: 0, score: 0, won: false, cam: false, err: "" }; render(); window.scrollTo(0, 0); setTimeout(() => { lpPlay([TIA.huntStart, huntFind(HUNT[0][1].toLowerCase())]); huntCam(); }, 250); },
 huntNext() { const A = APP.hunt; if (!A) return; A.i = (A.i + 1) % HUNT.length; A.won = false; HU.hold = 0; render(); const v = document.getElementById("hunt-v"); if (v && HU.stream) { v.srcObject = HU.stream; v.play().catch(() => {}); } lpSay(huntFind(HUNT[A.i][1].toLowerCase())); },
 huntSay() { const A = APP.hunt; if (A) lpSay(huntFind(HUNT[A.i][1].toLowerCase())); },
 huntRetry() { const A = APP.hunt; if (!A) return; A.err = ""; render(); huntCam(); },
 huntClose() { huntStop(); APP.hunt = null; TTS.stop(); render(); },
};
