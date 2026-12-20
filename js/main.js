/* Fonctionnement de la page : langue, filtre et galerie.
   Les données sont dans creations.js et les textes dans translations.js. */

const DM = "https://ig.me/m/najat.craft";
const grid = document.getElementById("grid");
const chips = document.getElementById("chips");
const shown = {};          // photo affichée pour chaque création
let lang = "fr";
let filter = "all";

const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function card(it) {
  const t = T[lang], x = it[lang], i = shown[it.id] || 0;
  const dots = it.imgs.length > 1
    ? `<div class="dots">${it.imgs.map((_, k) =>
        `<button type="button" data-id="${it.id}" data-k="${k}" aria-pressed="${k === i}" aria-label="${esc(t.photo)} ${k + 1}"></button>`).join("")}</div>`
    : "";
  const swatches = it.colors.map(c => `<i style="background:${COLORS[c].hex}" title="${esc(COLORS[c][lang])}"></i>`).join("");
  const names = it.colors.map(c => esc(COLORS[c][lang])).join(" · ");
  return `<article class="card">
    <div class="ph"><img src="${it.imgs[i]}" alt="${esc(x.n)}" loading="lazy">${it.retouch ? `<span class="note">${esc(t.retouch)}</span>` : ""}${dots}</div>
    <div class="body">
      <h3>${esc(x.n)}</h3>
      <p>${esc(x.d)}</p>
      <div class="sw">${swatches}<span>${names}</span></div>
      <div class="row"><span class="price">${esc(t.price)}</span><a class="btn main" href="${DM}">${esc(t.order)}</a></div>
    </div>
  </article>`;
}

function ideaCard() {
  const t = T[lang];
  return `<div class="card idea">
    <div class="plus">+</div>
    <h3>${esc(t.ideaT)}</h3>
    <p>${esc(t.ideaD)}</p>
    <a class="btn ghost" href="${DM}">${esc(t.ideaB)}</a>
  </div>`;
}

function draw() {
  const list = ITEMS.filter(it => filter === "all" || it.cat === filter);
  grid.innerHTML = list.map(card).join("") + (filter === "all" ? ideaCard() : "");
  document.getElementById("colors").innerHTML =
    COLORS.map(c => `<div><i style="background:${c.hex}"></i>${esc(c[lang])}</div>`).join("");
}

function setLang(l) {
  lang = l;
  const t = T[l];
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(el => { const v = t[el.dataset.t]; if (v) el.textContent = v; });
  document.querySelectorAll("[data-alt]").forEach(el => { const v = t[el.dataset.alt]; if (v) el.alt = v; });
  try { localStorage.setItem("najat-lang", l); } catch (e) {}
  draw();
}

document.getElementById("lang").addEventListener("click", () => setLang(lang === "fr" ? "ar" : "fr"));

chips.addEventListener("click", e => {
  const b = e.target.closest("button[data-f]");
  if (!b) return;
  filter = b.dataset.f;
  chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  draw();
});

grid.addEventListener("click", e => {
  const b = e.target.closest(".dots button");
  if (!b) return;
  shown[b.dataset.id] = +b.dataset.k;
  draw();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Langue au démarrage : celle choisie la dernière fois, sinon celle du téléphone.
let saved = null;
try { saved = localStorage.getItem("najat-lang"); } catch (e) {}
const start = saved || ((navigator.language || "").startsWith("ar") ? "ar" : "fr");
setLang(start === "ar" ? "ar" : "fr");
