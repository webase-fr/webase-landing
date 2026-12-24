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
let cur = 0;
const slides = all(".jewel");
all(".folio button").forEach(
  (b, i) =>
    (b.onclick = () => {
      cur = (cur + (i ? 1 : -1) + slides.length) % slides.length;
      slides.forEach((s, j) => (s.hidden = j !== cur));
      $(".folio span").textContent = "0" + (cur + 1);
    }),
);
