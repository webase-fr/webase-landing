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
const day = $("input[type=date]");
if (day)
  day.oninput = () =>
    day.setCustomValidity(
      day.value && [0, 1].includes(day.valueAsDate.getUTCDay())
        ? "La trattoria ouvre du mardi au samedi."
        : "",
    );
