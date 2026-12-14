const grid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const typeFilter = document.querySelector("#type-filter");
const filterForm = document.querySelector("#filter-form");
const statusMessage = document.querySelector("#status-message");
const emptyState = document.querySelector("#empty-state");
const errorState = document.querySelector("#error-state");
const listingCount = document.querySelector("#listing-count");
const resultsSummary = document.querySelector("#results-summary");
const dialog = document.querySelector("#details-dialog");

let internships = [];

function showStatus(message = "") {
  statusMessage.textContent = message;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

async function loadInternships() {
  showStatus("Loading internship data…");
  grid.replaceChildren();
  emptyState.hidden = true;
  errorState.hidden = true;

  try {
    const response = await fetch("data/internships.json");
    if (!response.ok) throw new Error(`Data request failed (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Internship data must be a JSON array.");

    internships = data;
    const domains = [...new Set(internships.map((item) => item.domain).filter(Boolean))].sort();
    domainFilter.innerHTML = '<option value="all">All domains</option>';
    domains.forEach((domain) => {
      const option = document.createElement("option");
      option.value = domain;
      option.textContent = domain;
      domainFilter.append(option);
    });
    showStatus("");
    renderInternships();
  } catch (error) {
    console.error("Unable to load internship data:", error);
    internships = [];
    listingCount.textContent = "Data unavailable";
    resultsSummary.textContent = "Internship listings could not be loaded.";
    showStatus("");
    errorState.hidden = false;
  }
}

function getFilteredInternships() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedDomain = domainFilter.value;
  const selectedType = typeFilter.value;

  return internships.filter((item) => {
    const searchableText = [
      item.title, item.company, item.domain, item.description,
      ...(Array.isArray(item.skills) ? item.skills : [])
    ].join(" ").toLowerCase();

    const matchesSearch = !query || searchableText.includes(query);
    const matchesDomain = selectedDomain === "all" || item.domain === selectedDomain;
    const matchesType = selectedType === "all" || item.type === selectedType;
    return matchesSearch && matchesDomain && matchesType;
  });
}

function createCard(item) {
  const article = document.createElement("article");
  article.className = "internship-card";
  const initial = (item.company || "I").trim().charAt(0).toUpperCase();
  article.innerHTML = `
    <div class="card-top">
      <div class="company-avatar" aria-hidden="true">${escapeHTML(initial)}</div>
      <span class="work-badge">${escapeHTML(item.type || "Not specified")}</span>
    </div>
    <p class="card-domain">${escapeHTML(item.domain || "General")}</p>
    <h3>${escapeHTML(item.title || "Untitled internship")}</h3>
    <p class="company-name">${escapeHTML(item.company || "Company not listed")}</p>
    <p class="card-description">${escapeHTML(item.description || "No description provided.")}</p>
    <div class="card-footer">
      <span class="card-duration">${escapeHTML(item.duration || "Duration not listed")} · ${escapeHTML(item.location || "Location not listed")}</span>
      <button class="button button-primary details-button" type="button">View details</button>
    </div>`;
  article.querySelector(".details-button").addEventListener("click", () => openDetails(item));
  return article;
}

function renderInternships() {
  const results = getFilteredInternships();
  grid.replaceChildren();
  emptyState.hidden = results.length !== 0;
  errorState.hidden = true;
  listingCount.textContent = `${results.length} ${results.length === 1 ? "opportunity" : "opportunities"}`;
  resultsSummary.textContent = `Showing ${results.length} of ${internships.length} opportunities`;

  const fragment = document.createDocumentFragment();
  results.forEach((item) => fragment.append(createCard(item)));
  grid.append(fragment);
}

function openDetails(item) {
  document.querySelector("#dialog-title").textContent = item.title || "Internship details";
  document.querySelector("#dialog-company").textContent = `${item.company || "Company not listed"} · ${item.location || "Location not listed"}`;
  const tags = document.querySelector("#dialog-tags");
  tags.replaceChildren();
  [item.domain, item.type, item.duration, item.level].filter(Boolean).forEach((value) => {
    const tag = document.createElement("span");
    tag.textContent = value;
    tags.append(tag);
  });
  document.querySelector("#dialog-description").textContent = item.description || "No description provided.";
  const skillsList = document.querySelector("#dialog-skills");
  skillsList.replaceChildren();
  (Array.isArray(item.skills) ? item.skills : []).forEach((skill) => {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsList.append(li);
  });
  if (typeof dialog.showModal === "function") dialog.showModal();
}

searchInput.addEventListener("input", renderInternships);
domainFilter.addEventListener("change", renderInternships);
typeFilter.addEventListener("change", renderInternships);

filterForm.addEventListener("reset", () => {
  window.setTimeout(renderInternships, 0);
});
document.querySelector("#clear-empty").addEventListener("click", () => {
  filterForm.reset();
  searchInput.value = "";
  domainFilter.value = "all";
  typeFilter.value = "all";
  renderInternships();
});
document.querySelector("#retry-button").addEventListener("click", loadInternships);
document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

loadInternships();
