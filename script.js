const S = window.SITE || {};
document.querySelectorAll("[data-fill]").forEach(e => { if (S[e.dataset.fill]) e.textContent = S[e.dataset.fill]; });
document.querySelectorAll("[data-link]").forEach(e => { if (S[e.dataset.link]) { e.href = S[e.dataset.link]; e.target = "_blank"; e.rel = "noopener"; } });
document.getElementById("yr").textContent = new Date().getFullYear();

const head = ["Name", "Email", "Phone", "City"];
const messy = [
  ["  anna  LOPEZ ", "ANNA.LOPEZ@gmail.com ", "(555) 301 4478", "austin  tx"],
  ["Mark O'Neil", "mark.oneil@gmailcom", "555.220.9981", "Denver, CO"],
  ["sara kim", "Sara.Kim@Outlook.com", "5559047712", "SEATTLE WA"],
  ["Anna Lopez", "anna.lopez@gmail.com", "555-301-4478", "Austin, TX"],
  ["dev PATEL", "dev@patel-co.com", "+1 555 118 6023", "boston ma"]
];
const clean = [
  ["Anna Lopez", "anna.lopez@gmail.com", "555-301-4478", "Austin, TX"],
  ["Mark O'Neil", "mark.oneil@gmail.com", "555-220-9981", "Denver, CO"],
  ["Sara Kim", "sara.kim@outlook.com", "555-904-7712", "Seattle, WA"],
  ["Dev Patel", "dev@patel-co.com", "555-118-6023", "Boston, MA"]
];
const map = [0, 1, 2, 0, 3];
const table = document.getElementById("sheet"), btn = document.getElementById("toggle"), status = document.getElementById("status");
let cleaned = false;

function cell(tr, text, cls) { const td = document.createElement("td"); td.textContent = text; if (cls) td.className = cls; tr.appendChild(td); }
function render() {
  table.textContent = "";
  const h = table.insertRow(); const c0 = document.createElement("th"); h.appendChild(c0);
  head.forEach((t, i) => { const th = document.createElement("th"); th.textContent = String.fromCharCode(65 + i) + "  " + t; h.appendChild(th); });
  let problems = 0;
  const data = cleaned ? clean : messy;
  data.forEach((row, r) => {
    const tr = table.insertRow(); const n = document.createElement("td"); n.className = "rn"; n.textContent = r + 1; tr.appendChild(n);
    const dup = !cleaned && r === 3; if (dup) problems++;
    row.forEach((v, c) => {
      let cls = cleaned ? "ok" : "";
      if (dup) cls = "dup";
      else if (!cleaned && v !== clean[map[r]][c]) { cls = "bad"; problems++; }
      cell(tr, v, cls);
    });
  });
  status.textContent = cleaned ? "Clean: 4 unique rows, 0 problems" : "Messy: 5 rows, " + problems + " problems";
  btn.textContent = cleaned ? "Show the original" : "Clean it up";
  btn.setAttribute("aria-pressed", cleaned);
}
btn.addEventListener("click", () => { cleaned = !cleaned; render(); });
render();

const themeBtn = document.getElementById("theme");
function setThemeLabel() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  setThemeLabel();
});
setThemeLabel();
