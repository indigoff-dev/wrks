// Shared chrome (header, footer, menu, sample request) for the WRKS concept.
const IMG = "https://wrks.design/images/";
const SITE = "https://wrks.design/";
const LOGO_WHITE = IMG + "Group-162.webp";

const CATEGORIES = [
  ["Shades", "shades.html"],
  ["Drapes", "drapes.html"],
  ["Acoustic", "acoustic.html"],
  ["Upholstery", "upholstery.html"],
  ["Flooring", "flooring.html"],
  ["Furniture", "furniture.html"],
  ["Facades", "facades.html"],
  ["Finishes", "finishes.html"],
];
const BRANDS = [
  ["Indigoff", "https://indigoff.com/"],
  ["SunX", "https://sunxrollershades.com/"],
  ["XCenturion", "https://xcenturion.design/"],
  ["Helm", "https://www.helmflooring.com/"],
  ["Hassman", "https://hassmanfurniture.com/"],
  ["Montauk", "https://montaukfabrics.com/"],
  ["Freidenberg", "https://freidenbergbauxit.com/"],
];
const ADDRESS_USA = "6 industrial way w<br>Suite C<br>Eatontown NJ 07724";
const ADDRESS_MX = "Hipólito Taine 709<br>Chapultepec Morales<br>Polanco, Miguel Hidalgo<br>11560, CDMX";
// Footer product list in the order and wording of wrks.design.
const FOOTER_PRODUCTS = [
  ["Shades", "shades.html"], ["Drapery", "drapes.html"], ["Upholstery", "upholstery.html"],
  ["Acoustic", "acoustic.html"], ["Flooring", "flooring.html"], ["Furniture", "furniture.html"],
  ["Facades", "facades.html"], ["Finishes", "finishes.html"],
];
const SOCIALS = [["Instagram", "https://www.instagram.com/wrks__/"], ["LinkedIn", "https://www.linkedin.com/company/grupo-wrks"]];
const PHONE = "908-489-7323";
const PHONE_LINK = "tel:+19084897323";
// Each home version links its own sections; other pages link to the main home.
const PAGE = location.pathname.split("/").pop() || "index.html";
const HOME = /^index(-v\d)?\.html$/.test(PAGE) ? PAGE : "index.html";

const $ = (selector, root = document) => root.querySelector(selector);

// Browser storage can be unavailable, so samples also live in memory.
const STORE_KEY = "wrks-concept-samples";
let samples = [];
try { samples = JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { samples = []; }

function saveSamples() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(samples)); } catch { /* memory only */ }
  document.querySelectorAll("[data-sample-count]").forEach((el) => { el.textContent = samples.length; });
  renderSampleList();
  document.dispatchEvent(new CustomEvent("samples-changed"));
}

function hasSample(id) { return samples.some((s) => s.id === id); }

function toggleSample(item) {
  samples = hasSample(item.id)
    ? samples.filter((s) => s.id !== item.id)
    : [...samples, { id: item.id, name: item.name, group: item.group, img: item.img }];
  saveSamples();
}

function escapeHtml(value) {
  const el = document.createElement("div");
  el.textContent = value;
  return el.innerHTML;
}

function renderChrome() {
  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#main">Skip to content</a>
    <header class="header" id="header">
      <a class="logo" href="${HOME}" aria-label="WRKS Americas, home"><img src="${LOGO_WHITE}" alt="WRKS Americas" width="124" height="41"></a>
      <nav class="nav" aria-label="Primary">
        <a class="nav-link hide-md" href="${HOME}#collections">Products</a>
        <a class="nav-link hide-md" href="${HOME}#portfolio">Our Brands</a>
        <a class="nav-link hide-md" href="downloads.html">Resources</a>
        <button class="nav-link nav-strong" type="button" data-open="samples"><span>Free samples (<span data-sample-count>${samples.length}</span>)</span></button>
        <button class="nav-link" type="button" data-open="menu" aria-label="Open menu"><span class="hide-sm">Menu</span><span class="burger" aria-hidden="true"></span></button>
      </nav>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
      <div class="footer-top">
        <div class="footer-brand">
          <a href="${HOME}" aria-label="WRKS Americas, home"><img class="footer-logo" src="${LOGO_WHITE}" alt="WRKS Americas" width="150" height="50"></a>
          <p class="footer-tagline">Innovating in materials for the future</p>
        </div>
        <div class="footer-aside">
          <nav aria-label="Socials"><h2>Socials</h2><ul class="footer-socials">${SOCIALS.map(([n, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${n} ↗</a></li>`).join("")}</ul></nav>
          <a class="arrow-link" href="downloads.html">Downloads and Resources</a>
        </div>
      </div>
      <div class="footer-grid">
        <nav aria-label="Our Brands"><h2>Our Brands</h2><ul><li><a href="${HOME}">WRKS</a></li>${BRANDS.map(([n, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${n}</a></li>`).join("")}</ul></nav>
        <nav aria-label="Products"><h2>Products</h2><ul>${FOOTER_PRODUCTS.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul></nav>
        <div class="footer-contact"><h2>Contact Us</h2>
          <div class="footer-offices">
            <div>
              <span class="footer-office">USA</span>
              <address>${ADDRESS_USA}</address>
              <ul class="footer-direct">
                <li><a href="${PHONE_LINK}">${PHONE}</a></li>
                <li><a href="mailto:info@wrks.design">info@wrks.design</a></li>
              </ul>
            </div>
            <div>
              <span class="footer-office">México</span>
              <address>${ADDRESS_MX}</address>
              <span class="footer-office footer-office-sub">Monterrey NL</span>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footnote">Design concept for review. This is not the official WRKS website, and nothing entered here is sent. Alternative homes: <a href="index-v1.html">V1</a> · <a href="index-v2.html">V2</a></p>
      </div>
    </footer>

    <dialog class="menu" id="menu" aria-label="Menu"><div class="menu-inner">
      <div class="menu-top">
        <img src="${LOGO_WHITE}" alt="" width="110" height="36">
        <button class="close" type="button" data-close aria-label="Close menu">×</button>
      </div>
      <div class="menu-grid">
        <ul class="menu-list">${CATEGORIES.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul>
        <div class="menu-side">
          <div><span class="eyebrow">Our Brands</span><ul>${BRANDS.map(([n, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${n}</a></li>`).join("")}</ul></div>
          <div><span class="eyebrow">Contact Us</span><ul><li><a href="${PHONE_LINK}">${PHONE}</a></li><li><a href="mailto:info@wrks.design">info@wrks.design</a></li></ul></div>
        </div>
      </div>
    </div></dialog>

    <dialog class="drawer" id="samples" aria-labelledby="samples-title"><div class="drawer-inner">
      <div class="drawer-top"><h2 class="drawer-title" id="samples-title">Need free samples?</h2><button class="close" type="button" data-close aria-label="Close sample request">×</button></div>
      <div id="sample-items"></div>
      <div id="sample-form-wrap"></div>
    </div></dialog>`);

  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-open]");
    if (opener) {
      if (opener.dataset.open === "samples") renderSampleForm();
      $("#" + opener.dataset.open).showModal();
      return;
    }
    if (event.target.closest("[data-close]")) { event.target.closest("dialog").close(); return; }
    if (event.target.matches("dialog")) event.target.close();
  });

  // Dialogs return focus to their opener; show that ring only for keyboard users.
  let usedPointer = false;
  document.addEventListener("pointerdown", () => { usedPointer = true; });
  document.addEventListener("keydown", () => { usedPointer = false; });
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => { if (usedPointer) document.activeElement?.blur(); });
  });

  const header = $("#header");
  const updateHeader = () => header.classList.toggle("is-solid", window.scrollY > 40);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  renderSampleList();
}

function renderSampleList() {
  const box = $("#sample-items");
  if (!box) return;
  box.innerHTML = samples.length
    ? `<ul class="sample-list">${samples.map((s) => `<li>
        <img src="${IMG}${s.img}" alt="" loading="lazy">
        <span><span class="card-name">${escapeHtml(s.name)}</span><small>${escapeHtml(s.group)}</small></span>
        <button type="button" data-remove="${s.id}" aria-label="Remove ${escapeHtml(s.name)}">×</button>
      </li>`).join("")}</ul>`
    : "";
  box.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      samples = samples.filter((s) => s.id !== btn.dataset.remove);
      saveSamples();
    });
  });
}

function renderSampleForm() {
  $("#sample-form-wrap").innerHTML = `
    <form class="form" id="sample-form">
      <div class="field"><label for="f-name">Full Name<span class="req">*</span></label><input id="f-name" name="name" required autocomplete="name"></div>
      <div class="field"><label for="f-city">City<span class="req">*</span></label><input id="f-city" name="city" required autocomplete="address-level2"></div>
      <div class="field third"><label for="f-email">Email<span class="req">*</span></label><input id="f-email" name="email" type="email" required autocomplete="email"></div>
      <div class="field third"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="f-notes">Tell Us About Your Project</label><textarea id="f-notes" name="notes"></textarea></div>
      <button class="btn btn-ink" type="submit">Submit</button>
    </form>`;
  $("#sample-form").addEventListener("submit", (event) => {
    event.preventDefault();
    $("#sample-form-wrap").innerHTML = `<div class="success" role="status"><strong>Thank you! Your submission has been received!</strong></div>`;
  });
}

renderChrome();
