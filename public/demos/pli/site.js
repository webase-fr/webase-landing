const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
function menu(show) {
  $("header").classList.toggle("open", show);
  $(".menu").setAttribute("aria-expanded", show);
  $(".menu").textContent = show ? "Fermer" : "Menu";
}
$(".menu").onclick = () => menu(!$("header").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
all("input[type=date]").forEach((x) => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  x.min = d.toISOString().slice(0, 10);
});
all("form").forEach((f) => {
  f.oninput = () => {
    f.querySelector("output").textContent = "";
  };
  f.onsubmit = (e) => {
    e.preventDefault();
    const o = f.querySelector("output");
    o.textContent = f.dataset.message + " Démonstration locale, aucune donnée transmise.";
    o.scrollIntoView({ block: "nearest" });
  };
});
all(".tabs button").forEach(
  (b) =>
    (b.onclick = () => {
      all(".tabs button").forEach((t) => t.setAttribute("aria-pressed", t === b));
      all("[data-category]").forEach(
        (p) => (p.hidden = b.dataset.filter !== "*" && p.dataset.category !== b.dataset.filter),
      );
    }),
);
const tracks = ["Nappe solaire", "Contre-jour", "Après minuit"],
  artists = ["Lio Venn", "Mica Nord", "Juno Plage"];
const audio = $("audio"),
  seek = $(".seek"),
  play = $(".play");
let active = 0;
function clock(t) {
  return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
}
function sync() {
  const going = !audio.paused;
  document.body.classList.toggle("playing", going);
  play.setAttribute("aria-label", going ? "Pause" : "Lecture");
  all("[data-track]").forEach((x) => {
    x.querySelector("span").textContent = going && active === +x.dataset.track ? "Pause" : "Écouter";
    x.classList.toggle("active", going && active === +x.dataset.track);
  });
}
function listen(i) {
  if (active !== i) {
    active = i;
    audio.src = "assets/extrait" + i + ".mp3";
    $(".now b").textContent = tracks[i];
    $(".now span").textContent = artists[i];
    $(".thumb").src = "assets/pochette" + i + ".svg";
  } else if (!audio.paused) {
    audio.pause();
    return;
  }
  audio.play().catch(() => {
    $(".now span").textContent = "Lecture indisponible";
  });
}
all("[data-track]").forEach((x) => (x.onclick = () => listen(Number(x.dataset.track))));
audio.onplay = audio.onpause = sync;
audio.ontimeupdate = () => {
  seek.value = (audio.currentTime / (audio.duration || 1)) * 1000;
  $(".elapsed").textContent = clock(audio.currentTime);
};
audio.onloadedmetadata = () => ($(".total").textContent = clock(audio.duration));
seek.oninput = () => {
  if (audio.duration) audio.currentTime = (seek.value * audio.duration) / 1000;
};
play.onclick = () => listen(active);
$(".prev").onclick = () => listen((active + 2) % 3);
$(".next").onclick = () => listen((active + 1) % 3);
$(".mute").onclick = () => {
  audio.muted = !audio.muted;
  $(".mute").setAttribute("aria-pressed", audio.muted);
};
