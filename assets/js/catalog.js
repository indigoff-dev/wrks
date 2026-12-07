// Shared collection page behavior for every product page.
// Each page's data file defines CATALOG = { items, collections, ... } before this script loads.
//
// Item kinds:
//   swatch  { img, room? }      colors with an optional room photo; can be added to samples
//   large   { img, large: true } big swatch images (upholstery, slabs); can be added to samples
//   photo   { photo, title? }   project or product images; the detail offers a sample request
const {
  items: CATALOG_ITEMS,
  collections: COLLECTIONS,
  groupNotes: GROUP_NOTES = {},
  groupIntros: GROUP_INTROS = {},
  noTone: NO_TONE = [],
  detailNote = () => "",
  countWords = ["material", "materials"],
  palette = null,
} = CATALOG;
const TONES = ["All", "Light", "Dark"];
const hasTones = CATALOG_ITEMS.some((i) => i.tone);

const state = { collection: "All", tone: "All", query: "" };
const results = $("#results");
const detail = $("#detail");
const plural = (n) => `${n} ${n === 1 ? countWords[0] : countWords[1]}`;

$("#colls").innerHTML = COLLECTIONS.map((name) => {
  const total = name === "All" ? CATALOG_ITEMS.length : CATALOG_ITEMS.filter((i) => i.collection === name).length;
  return `<button class="coll" type="button" data-collection="${name}" aria-pressed="${name === "All"}"><span>${name}</span><span>${total}</span></button>`;
}).join("");
if (hasTones) {
  $("#tones").innerHTML = TONES.map((name) =>
    `<button class="tone" type="button" data-tone="${name}" aria-pressed="${name === "All"}">${name}</button>`
  ).join("");
}
// Pages without searchable names leave the search out of their markup.
const search = $("#q");

const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function visibleItems() {
  const query = normalize(state.query.trim());
  return CATALOG_ITEMS.filter((item) =>
    (state.collection === "All" || item.collection === state.collection) &&
    (state.tone === "All" || item.tone === state.tone) &&
    (!query || normalize(`${item.name} ${item.group}`).includes(query))
  );
}

function addButton(item) {
  const added = hasSample(item.id);
  return `<button class="add" type="button" data-add="${item.id}" aria-pressed="${added}" aria-label="${added ? "Remove" : "Add"} ${item.group} ${item.name} ${added ? "from" : "to"} samples">${added ? "✓ Added" : "+ Add sample"}</button>`;
}

function cardHtml(item) {
  if (item.photo) {
    return `<article class="card${item.cutout ? " is-cutout" : ""}">
      <button class="card-open" type="button" data-detail="${item.id}" aria-label="View ${item.title || item.group} ${item.title ? "" : item.name}"><img src="${IMG}${item.photo}" alt="" loading="lazy"></button>
      <span class="card-name">${item.name}</span>
    </article>`;
  }
  const media = item.room
    ? `<img src="${IMG}${item.room}" alt="" loading="lazy"><img class="card-chip" src="${IMG}${item.img}" alt="" loading="lazy">`
    : `<img src="${IMG}${item.img}" alt="" loading="lazy">`;
  return `<article class="card">
    <button class="card-open" type="button" data-detail="${item.id}" aria-label="View ${item.group} ${item.name}">${media}</button>
    <span class="card-name">${item.name}</span>
    ${addButton(item)}
  </article>`;
}

function gridType(item) {
  if (item.cutout) return "grid-cutouts";
  if (item.room || item.photo) return "grid-rooms";
  if (item.large) return "grid-large";
  return "grid-swatches";
}

function render() {
  const items = visibleItems();
  $("#count").textContent = plural(items.length);
  if (hasTones) $("#tone-box").hidden = NO_TONE.includes(state.collection);
  if (!items.length) {
    results.innerHTML = `<p class="empty">No ${countWords[1]} match this search. Try another word or clear the filters.</p>`;
    return;
  }
  const groups = [...new Set(items.map((i) => i.group))];
  results.innerHTML = groups.map((group) => {
    const members = items.filter((i) => i.group === group);
    const note = GROUP_NOTES[group] || plural(members.length);
    const intro = GROUP_INTROS[group] ? `<p class="group-intro">${GROUP_INTROS[group]}</p>` : "";
    return `<section class="group">
      <div class="group-head"><h2>${group}</h2><span>${note}</span></div>
      ${intro}
      <div class="grid ${gridType(members[0])}">${members.map(cardHtml).join("")}</div>
    </section>`;
  }).join("");
}

// Opens the sample request with the chosen item already noted.
function requestFor(item) {
  detail.close();
  renderSampleForm();
  $("#f-notes").value = [item.collection, item.title || item.group].filter((v, i, a) => a.indexOf(v) === i).join(" · ");
  $("#samples").showModal();
}

function openDetail(item) {
  const isPhoto = Boolean(item.photo);
  const media = item.photo || item.room || item.img;
  const mediaClass = item.cutout ? " is-cutout" : (item.photo || item.room || item.large) ? "" : " is-swatch";
  const maxWidth = item.maxWidth ? ` style="max-width:${item.maxWidth}px"` : "";
  const eyebrow = isPhoto ? item.collection : item.group;
  const title = isPhoto ? (item.title || item.group) : item.name;
  const note = detailNote(item);
  const swatches = palette && item.palette
    ? `<div class="detail-palette"><span class="eyebrow">Colors</span><div>${palette.map((f) => `<img src="${IMG}${f}" alt="" loading="lazy">`).join("")}</div></div>`
    : "";
  const action = isPhoto
    ? `<button class="btn btn-white" type="button" id="detail-request">Contact us for free samples</button>`
    : `<button class="btn btn-white" type="button" id="detail-add">${hasSample(item.id) ? "Remove sample" : "Add sample"}</button>`;
  $("#detail-content").innerHTML = `<div class="detail-grid">
    <div class="detail-media${mediaClass}"><img src="${IMG}${media}" alt="${eyebrow} ${title}"${maxWidth}></div>
    <div class="detail-body">
      <button class="close" type="button" data-close aria-label="Close details">×</button>
      ${item.room ? `<img class="detail-swatch" src="${IMG}${item.img}" alt="">` : ""}
      <div><span class="eyebrow">${eyebrow}</span><h2 id="detail-name">${title}</h2>${note ? `<p class="muted-dark" style="margin-top:12px">${note}</p>` : ""}</div>
      <dl class="detail-specs"><div><dt>Collection</dt><dd>${isPhoto ? item.collection : item.group}</dd></div></dl>
      ${swatches}
      <div class="detail-actions">
        ${action}
        <a class="arrow-link" href="downloads.html">Downloads and Resources</a>
      </div>
    </div>
  </div>`;
  if (isPhoto) $("#detail-request").addEventListener("click", () => requestFor(item));
  else $("#detail-add").addEventListener("click", () => { toggleSample(item); detail.close(); });
  detail.showModal();
}

document.addEventListener("click", (event) => {
  const coll = event.target.closest("[data-collection]");
  if (coll) {
    state.collection = coll.dataset.collection;
    document.querySelectorAll("[data-collection]").forEach((c) => c.setAttribute("aria-pressed", c === coll));
    if (NO_TONE.includes(state.collection)) {
      state.tone = "All";
      document.querySelectorAll("[data-tone]").forEach((t) => t.setAttribute("aria-pressed", t.dataset.tone === "All"));
    }
    render();
    return;
  }
  const tone = event.target.closest("[data-tone]");
  if (tone) {
    state.tone = tone.dataset.tone;
    document.querySelectorAll("[data-tone]").forEach((t) => t.setAttribute("aria-pressed", t === tone));
    render();
    return;
  }
  const add = event.target.closest("[data-add]");
  if (add) { toggleSample(CATALOG_ITEMS.find((i) => i.id === add.dataset.add)); return; }
  const open = event.target.closest("[data-detail]");
  if (open) openDetail(CATALOG_ITEMS.find((i) => i.id === open.dataset.detail));
});

if (search) search.addEventListener("input", (event) => { state.query = event.target.value; render(); });
document.addEventListener("samples-changed", render);
render();
