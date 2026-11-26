// Statistik Indonesia — router + interactions.
// Hash routes: #/ (overview), #/population, #/economy, #/prices, #/employment,
// #/poverty, #/regions, #/about. All controls are wired here after each render.

import { VIEWS, NAV } from "./views.js";
import { PROVINCES } from "./data.js";

const app = document.getElementById("app");

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  return VIEWS[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  app.innerHTML = VIEWS[route]();
  document.querySelectorAll(".nav-link").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + route);
    if (a.getAttribute("href") === "#" + route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.getElementById("nav-toggle").setAttribute("aria-expanded", "false");
  document.getElementById("nav").classList.remove("open");
  window.scrollTo(0, 0);
  wirePage(route);
}

// ----- Economy: US$/Rp toggle -----
function wireUnitToggle() {
  const btns = document.querySelectorAll(".unit-btn");
  if (!btns.length) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    const usd = b.dataset.unit === "usd";
    document.querySelectorAll(".chart-usd").forEach((el) => { el.hidden = !usd; });
    document.querySelectorAll(".chart-idr").forEach((el) => { el.hidden = usd; });
  }));
}

// ----- Regions: search, sort, compare -----
function wireRegions() {
  const search = document.getElementById("prov-search");
  const table = document.getElementById("prov-table");
  if (!table) return;
  const tbody = table.querySelector("tbody");
  const count = document.getElementById("prov-count");
  const compareBox = document.getElementById("compare-box");
  const byName = Object.fromEntries(PROVINCES.map((p) => [p.name, p]));
  let sortKey = "pop", sortDir = -1;

  function updateCount() {
    const visible = [...tbody.rows].filter((r) => r.style.display !== "none").length;
    count.textContent = `${visible} province${visible === 1 ? "" : "s"} shown`;
  }
  function updateCompare() {
    const checked = [...document.querySelectorAll(".compare-check:checked")].map((c) => c.value);
    if (!checked.length) {
      compareBox.innerHTML = `<p class="muted">No provinces selected yet — tick the boxes in the table.</p>`;
      return;
    }
    const cards = checked.map((name) => {
      const p = byName[name];
      return `<div class="compare-card"><strong>${p.name}</strong><span>Population 2024: ${p.pop.toFixed(1)}M</span><span>HDI: ${p.hdi.toFixed(2)}</span></div>`;
    }).join("");
    const maxPop = Math.max(...checked.map((n) => byName[n].pop));
    const bars = checked.map((name) => {
      const p = byName[name];
      const pct = Math.max(3, (p.pop / maxPop) * 100);
      return `<div class="hbar-row"><span class="hbar-label">${p.name}</span><span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:#0b2a4a"></span></span><span class="hbar-value">${p.pop.toFixed(1)}M</span></div>`;
    }).join("");
    compareBox.innerHTML = `<div class="compare-cards">${cards}</div><p class="muted">Population compared (largest = 100%)</p>${bars}`;
  }

  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    [...tbody.rows].forEach((r) => {
      r.style.display = r.dataset.name.includes(q) ? "" : "none";
    });
    updateCount();
  });

  table.querySelectorAll("th[data-sort]").forEach((th) => th.addEventListener("click", () => {
    const key = th.dataset.sort;
    if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
    const rows = [...tbody.rows];
    rows.sort((a, b) => {
      const i = { name: 0, pop: 1, hdi: 2 }[key];
      const av = a.cells[i].textContent, bv = b.cells[i].textContent;
      const cmp = key === "name" ? av.localeCompare(bv) : parseFloat(av) - parseFloat(bv);
      return cmp * sortDir;
    });
    rows.forEach((r) => tbody.appendChild(r));
    table.querySelectorAll("th[data-sort]").forEach((t) => t.classList.remove("sorted-asc", "sorted-desc"));
    th.classList.add(sortDir === 1 ? "sorted-asc" : "sorted-desc");
  }));

  tbody.addEventListener("change", (e) => {
    if (!e.target.classList.contains("compare-check")) return;
    const checked = document.querySelectorAll(".compare-check:checked");
    if (checked.length > 3) {
      e.target.checked = false;
      compareBox.querySelector(".compare-limit")?.remove();
      compareBox.insertAdjacentHTML("beforeend", `<p class="compare-limit">Compare up to 3 provinces — un-tick one to add another.</p>`);
      return;
    }
    updateCompare();
  });
}

function wirePage(route) {
  wireUnitToggle();
  if (route === "/regions") wireRegions();
}

// ----- Nav toggle (mobile) -----
document.getElementById("nav-toggle").addEventListener("click", () => {
  const nav = document.getElementById("nav");
  const open = nav.classList.toggle("open");
  document.getElementById("nav-toggle").setAttribute("aria-expanded", String(open));
});
document.getElementById("nav").addEventListener("click", (e) => {
  if (e.target.classList.contains("nav-link")) document.getElementById("nav").classList.remove("open");
});

window.addEventListener("hashchange", render);
render();
