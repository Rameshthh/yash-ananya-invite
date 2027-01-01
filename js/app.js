(() => {
  const C = INVITE, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const framed = (() => { try { return self !== top; } catch { return true; } })();
  history.scrollRestoration = "manual"; scrollTo(0, 0);

  // ---------- words ----------
  $("#door-title").textContent = C.door.title;
  $("#door-names").textContent = `${C.groom} & ${C.bride}`;
  $("#door-hint").textContent = C.door.hint;
  const to = new URLSearchParams(location.search).get("to"); // …/?to=Sharma Family
  if (to) { $("#dear").textContent = "Dear " + to.slice(0, 60); $("#dear").hidden = false; }

  const logo = `<img class="logo" src="assets/logo.webp" width="1000" height="1000" alt="${esc(C.hashtag)}">`;
  $("#invite").innerHTML = `${logo}
    <p class="deva top" lang="hi">${C.blessing}</p>
    <p class="deva shlok" lang="sa">${C.shlok.join("<br>")}</p>
    <p class="it">${esc(C.heavenly)}</p><p class="elders">${esc(C.grandparents)}</p>
    <p class="hosts">${esc(C.hosts)}</p><p class="it">${esc(C.request)}</p>
    <p class="name">${C.groom}</p><p>${esc(C.groomLine)}</p>
    <p class="with">with</p><p class="name">${C.bride}</p><p>${esc(C.brideLine)}</p>`;

  const S = C.saveTheDate;
  $("#date").innerHTML = `<h2>${S.title}</h2>
    <div class="scratch" id="scratch"><p class="it">${S.weekday}</p><p class="d script">${S.day}</p><p class="m">${S.month}</p>
      <canvas id="foil" tabindex="0" role="button" aria-label="${S.foil} to reveal the date"></canvas></div>
    <div class="count" id="count" aria-hidden="true"></div>`;

  const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const gcal = (e, p) => "https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Asia/Kolkata&text=" +
    encodeURIComponent(`${p.name || e.title}: ${C.groom} & ${C.bride}`) + `&dates=${p.start}/${p.end}&location=` + encodeURIComponent(p.map);
  const link = (href, t, cls = "") => `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(t)}</a>`;
  $("#events").innerHTML = C.events.map(e => `<section class="event ${e.scene}" id="${e.id}"><div class="in">
    <h2>${esc(e.title)}</h2><div class="art"><img src="assets/${e.art}.webp" alt="${esc(e.alt)}" width="1199" height="1312" loading="lazy"></div><div class="body">
    <div class="text">${e.text.map(t => `<p>${esc(t)}</p>`).join("")}</div>
    ${e.parts.map(p => `<div class="part">${p.name ? `<h3>${esc(p.name)}</h3>` : ""}
      <div class="when"><span>${p.weekday}</span><div>${p.month}<b>${p.day}</b></div><span>${p.time}</span></div>
      <p class="venue">${esc(p.venue)}</p><p>${esc(p.area)}</p>${p.after ? `<p class="after">${esc(p.after)}</p>` : ""}
      ${e.programme ? `<ul class="programme">${e.programme.map(([t, n, s]) => `<li><span>${t}</span><div>${n}${s ? `<small>${s}</small>` : ""}</div></li>`).join("")}</ul>` : ""}
      <div class="links">${link(maps(p.map), p.mapLabel || "Directions", "main")}${e.second ? link(maps(e.second.map), e.second.label, "main") : ""}
        ${link(gcal(e, p), "Google Calendar")}${framed ? "" : `<a class="btn" href="assets/cal/${p.ics}.ics">Apple / Outlook</a>`}</div>
    </div>`).join("")}</div></div></section>`).join("");

  const wa = n => `https://wa.me/91${n}?text=` + encodeURIComponent(`RSVP for the wedding of ${C.groom} & ${C.bride}: `);
  $("#families").innerHTML = `<h2>${C.compliments.title}</h2>${C.compliments.families.map(f => `<p class="fam">${f}</p>`).join("")}
    <p class="firms">${C.compliments.firms.map(esc).join("<br>")}</p>
    <div class="rsvp"><h2>${C.rsvp.title}</h2>${C.rsvp.phones.map(n => `<div class="phone"><strong>${n.slice(0, 5)} ${n.slice(5)}</strong>
      <a class="btn main" href="tel:+91${n}" aria-label="Call ${n}">Call</a>${link(wa(n), "WhatsApp")}</div>`).join("<br>")}</div>`;
  $("#closing").innerHTML = `<div class="lines">${C.closing.map(l => `<p class="it">${l}</p>`).join("")}</div>
    <p class="name">${C.groom}</p><p class="with">with</p><p class="name">${C.bride}</p>${logo}
    <button class="btn main" id="share" type="button">Share the invitation</button><div id="song-box" hidden></div>`;

  $("#share").onclick = async ev => {
    const url = location.href.split(/[?#]/)[0], b = ev.currentTarget;
    try { if (navigator.share) return await navigator.share({ title: document.title, text: `You’re invited to the wedding of ${C.groom} & ${C.bride}`, url }); }
    catch (e) { if (e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(url); b.textContent = "Link copied"; } catch { b.textContent = url; }
  };

  // ---------- music ----------
  // The song plays from YouTube's own player, from the chosen second.
  // If YouTube can't play here, the soft tune in assets/music.mp3 plays instead.
  const tune = $("#song"), mb = $("#music"), box2 = $("#song-box"), G = C.song;
  let yt = null, ready = false, playing = false, opened = false, useTune = false, timer = 0, resume = false;
  const sync = () => { const on = playing || (!tune.paused && !tune.muted); mb.classList.toggle("on", on); mb.setAttribute("aria-label", on ? "Pause music" : "Play music"); };
  tune.onplay = tune.onpause = tune.onvolumechange = sync;
  const startTune = () => { if (playing) return; useTune = true; tune.muted = false; tune.play().catch(() => {}); };
  const stopTune = () => { useTune = false; tune.pause(); };
  const startSong = () => { if (ready) yt.playVideo(); };
  const noSong = () => { ready = false; playing = false; box2.hidden = true; if (opened) startTune(); };
  window.onYouTubeIframeAPIReady = () => {
    box2.innerHTML = `<div class="player"><div id="yt"></div></div>`; box2.hidden = false;
    yt = new YT.Player("yt", { videoId: G.youtube, width: "100%", height: "100%",
      playerVars: { start: G.start, playsinline: 1, rel: 0 },
      events: {
        onReady: () => { ready = true; if (opened && !useTune) startSong(); },
        onError: noSong,
        onStateChange: e => {
          playing = e.data === YT.PlayerState.PLAYING;
          if (playing) { clearTimeout(timer); stopTune(); }
          if (e.data === YT.PlayerState.ENDED) { yt.seekTo(G.start, true); yt.playVideo(); }
          sync(); } } }); };
  const api = document.createElement("script"); api.src = "https://www.youtube.com/iframe_api"; document.head.append(api);
  const startMusic = () => { opened = true; mb.hidden = false;
    tune.muted = true; tune.play().catch(() => {}); // unlocked by this tap, silent unless needed
    startSong(); timer = setTimeout(startTune, 6000); };
  mb.onclick = () => { clearTimeout(timer);
    if (playing) yt.pauseVideo();
    else if (useTune && !tune.paused) tune.pause();
    else if (ready) { stopTune(); startSong(); }
    else startTune(); };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { resume = playing ? "song" : useTune && !tune.paused ? "tune" : ""; if (playing) yt.pauseVideo(); tune.pause(); }
    else if (resume === "song") startSong(); else if (resume === "tune") startTune(); });

  // ---------- petals ----------
  const cv = $("#petals"), cx = cv.getContext("2d"); let ps = [], raf = 0;
  const shower = n => { if (still) return; const r = Math.min(devicePixelRatio, 2); cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0);
    for (let i = 0; i < n; i++) ps.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .9, s: 6 + Math.random() * 8, v: 1.3 + Math.random() * 1.8, a: Math.random() * 6, w: .01 + Math.random() * .03, c: ["#e9a7ad", "#f6c9c6", "#c65f78", "#f3b9b4"][i % 4] });
    if (!raf) raf = requestAnimationFrame(fall); };
  const fall = () => { cx.clearRect(0, 0, innerWidth, innerHeight); ps = ps.filter(p => p.y < innerHeight + 20);
    for (const p of ps) { p.y += p.v; p.a += p.w; p.x += Math.sin(p.a * 2) * .8; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, .45 + .5 * Math.abs(Math.sin(p.a * 1.7))); cx.fillStyle = p.c;
      cx.beginPath(); cx.moveTo(0, -p.s); cx.bezierCurveTo(p.s, -p.s, p.s, p.s * .7, 0, p.s); cx.bezierCurveTo(-p.s, p.s * .7, -p.s, -p.s, 0, -p.s); cx.fill(); cx.restore(); }
    raf = ps.length ? requestAnimationFrame(fall) : 0; };

  // ---------- door ----------
  $("#door").onclick = () => { if ($("#door-screen").classList.contains("open")) return;
    $("#door-screen").classList.add("open"); document.body.classList.remove("locked"); $("#main").inert = false; $("#door").tabIndex = -1;
    startMusic(); setTimeout(() => shower(30), 900); };

  // ---------- scratch card ----------
  const foil = $("#foil"), fx = foil.getContext("2d", { willReadFrequently: true }), card = $("#scratch"); let down = false, last = null, done = false, moves = 0;
  const paint = () => { const w = foil.clientWidth, h = foil.clientHeight; if (!w || done) return; foil.width = w * 2; foil.height = h * 2; fx.scale(2, 2);
    const g = fx.createLinearGradient(0, 0, w, h); [[0, "#a8742a"], [.3, "#f0d08c"], [.5, "#cf9d48"], [.72, "#f5dca2"], [1, "#a06c24"]].forEach(s => g.addColorStop(...s));
    fx.fillStyle = g; fx.fillRect(0, 0, w, h); fx.strokeStyle = "#fff3cf"; fx.lineWidth = 1.2; fx.strokeRect(10, 10, w - 20, h - 20);
    fx.fillStyle = "#5c1220"; fx.font = `40px "Great Vibes", cursive`; fx.textAlign = "center"; fx.textBaseline = "middle"; fx.fillText(S.foil, w / 2, h / 2); };
  const reveal = () => { if (done) return; done = true; card.classList.add("done"); $("#count").classList.add("on"); $("#count").removeAttribute("aria-hidden"); foil.tabIndex = -1; foil.setAttribute("aria-hidden", "true"); shower(24); };
  const rub = e => { if (!down || done) return; const b = foil.getBoundingClientRect(), p = [e.clientX - b.left, e.clientY - b.top];
    fx.globalCompositeOperation = "destination-out"; fx.lineWidth = 40; fx.lineCap = "round"; fx.beginPath(); fx.moveTo(...(last || p)); fx.lineTo(p[0] + .1, p[1]); fx.stroke(); last = p;
    if (++moves % 8 === 0) { const d = fx.getImageData(0, 0, foil.width, foil.height).data; let c = 0, n = 0; for (let i = 3; i < d.length; i += 400) { n++; if (d[i] < 40) c++; } if (c / n > .42) reveal(); } };
  foil.onpointerdown = e => { down = true; last = null; foil.setPointerCapture(e.pointerId); rub(e); };
  foil.onpointermove = rub; foil.onpointerup = foil.onpointercancel = () => { down = false; };
  foil.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); reveal(); } };
  paint(); document.fonts.load('40px "Great Vibes"').then(() => { if (!moves) paint(); }).catch(() => {});
  let W = innerWidth; addEventListener("resize", () => { if (innerWidth !== W) { W = innerWidth; if (!moves) paint(); } });

  const at = new Date(S.countTo).getTime(), box = $("#count");
  const tick = () => { const s = Math.floor((at - Date.now()) / 1000);
    if (s <= 0) { box.innerHTML = `<p class="script" style="font-size:44px">${s > -36000 ? S.today : S.married}</p>`; return; }
    box.innerHTML = [[Math.floor(s / 86400), "days"], [Math.floor(s / 3600) % 24, "hours"], [Math.floor(s / 60) % 60, "minutes"], [s % 60, "seconds"]].map(([n, l]) => `<div><b>${String(n).padStart(2, "0")}</b><span>${l}</span></div>`).join(""); };
  tick(); setInterval(tick, 1000);
})();
