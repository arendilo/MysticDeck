// Main Application Orchestrator for MysticDeck
// Universal Execution Script (Compatible with file:// double click & http://)

const LANG_STORAGE_KEY = "mysticdeck_lang";

let currentLang = "en";
let currentDrawnCard = null;
let hasDrawnCard = false;
let generatedCustomerCode = null;
let selectedReadingPackage = "3 Cards (Rp 10.000)";

// DOM ELEMENTS
let btnDrawCard, cardDisplayArea, tarotCardInner, cardImage, cardTitle, cardSummary, orientationBadge;
let reflectCareer, reflectRelationship, reflectWellbeing;
let btnPrivateReadingCTA, waModal, displayCustomerCode, btnCopyCode, btnCloseWAModal, btnConfirmWA;
let langButtons, flyCatBtn;

function t(key) {
  return window.MysticI18N ? window.MysticI18N.t(key, currentLang) : key;
}

document.addEventListener("DOMContentLoaded", () => {
  initDOMReferences();
  initLanguage();
  initEventListeners();
  setupPackageSelectors();
});

function initDOMReferences() {
  btnDrawCard = document.getElementById("btnDrawCard");
  cardDisplayArea = document.getElementById("cardDisplayArea");
  tarotCardInner = document.getElementById("tarotCardInner");
  cardImage = document.getElementById("cardImage");
  cardTitle = document.getElementById("cardTitle");
  cardSummary = document.getElementById("cardSummary");
  orientationBadge = document.getElementById("orientationBadge");

  reflectCareer = document.getElementById("reflectCareer");
  reflectRelationship = document.getElementById("reflectRelationship");
  reflectWellbeing = document.getElementById("reflectWellbeing");

  btnPrivateReadingCTA = document.getElementById("btnPrivateReadingCTA");
  waModal = document.getElementById("waModal");
  displayCustomerCode = document.getElementById("displayCustomerCode");
  btnCopyCode = document.getElementById("btnCopyCode");
  btnCloseWAModal = document.getElementById("btnCloseWAModal");
  btnConfirmWA = document.getElementById("btnConfirmWA");

  langButtons = document.querySelectorAll(".lang-btn");
  flyCatBtn = document.getElementById("flyCat");
}

function initLanguage() {
  let savedLang = "en";
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "id" || stored === "en") savedLang = stored;
  } catch (e) {
    // Ignore storage access errors in restricted environments
  }
  applyLanguage(savedLang, false);
}

function applyLanguage(lang, save = true) {
  currentLang = lang === "id" ? "id" : "en";
  if (save) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (e) {
      // Ignore storage write errors
    }
  }

  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    el.innerHTML = t(key);
  });

  if (langButtons) {
    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  if (flyCatBtn) {
    flyCatBtn.setAttribute("aria-label", t("flyCatLabel"));
  }

  updateDrawButtonLabel();

  if (currentDrawnCard) {
    renderCardTextOnly(currentDrawnCard);
  }
}

function updateDrawButtonLabel(isLoading = false) {
  if (!btnDrawCard) return;
  if (isLoading) {
    btnDrawCard.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${t("btnDrawing")}</span>`;
  } else if (hasDrawnCard) {
    btnDrawCard.innerHTML = `<i class="fa-solid fa-rotate"></i> <span>${t("btnRedraw")}</span>`;
  } else {
    btnDrawCard.innerHTML = `<i class="fa-solid fa-hand-sparkles"></i> <span>${t("btnDraw")}</span>`;
  }
}

function initEventListeners() {
  if (btnDrawCard) btnDrawCard.addEventListener("click", handleDrawCard);

  if (btnPrivateReadingCTA) btnPrivateReadingCTA.addEventListener("click", openWhatsAppModal);
  if (btnCloseWAModal) btnCloseWAModal.addEventListener("click", () => waModal.classList.add("hidden"));
  if (btnConfirmWA) btnConfirmWA.addEventListener("click", executeWARedirect);
  if (btnCopyCode) btnCopyCode.addEventListener("click", copyCustomerCodeToClipboard);

  if (langButtons) {
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang !== currentLang) {
          applyLanguage(btn.dataset.lang, true);
        }
      });
    });
  }
}

async function handleDrawCard() {
  if (!window.ArcanaTarotApi) return;
  btnDrawCard.disabled = true;
  btnDrawCard.classList.add("opacity-60", "cursor-not-allowed");
  updateDrawButtonLabel(true);

  try {
    const result = await window.ArcanaTarotApi.fetchDailyTarotCard(currentLang);
    if (result && result.card) {
      currentDrawnCard = result.card;
      hasDrawnCard = true;
      renderDrawnCard(result.card);
    }
  } catch (err) {
    alert(t("drawError") + err.message);
  } finally {
    btnDrawCard.disabled = false;
    btnDrawCard.classList.remove("opacity-60", "cursor-not-allowed");
    updateDrawButtonLabel(false);
  }
}

function renderCardTextOnly(card) {
  let localized = card;
  if (window.ArcanaTarotApi && window.ArcanaTarotApi.getLocalizedCardContent) {
    localized = window.ArcanaTarotApi.getLocalizedCardContent(
      card.name_short,
      card.name,
      card.isReversed,
      currentLang,
      card.fallbackSummary || ""
    );
  }

  if (card.isReversed) {
    orientationBadge.className = "inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#3a2358] text-[#ffd66b] border border-[#cdb8e3]/40";
    orientationBadge.innerHTML = `<i class="fa-solid fa-rotate-left mr-1.5"></i> ${localized.orientationLabel}`;
  } else {
    orientationBadge.className = "inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#1d1628] text-[#ffd66b] border border-[#ffd66b]/40";
    orientationBadge.innerHTML = `<i class="fa-solid fa-sun mr-1.5"></i> ${localized.orientationLabel}`;
  }

  cardTitle.textContent = localized.name;
  cardSummary.textContent = `"${localized.summary}"`;

  reflectCareer.textContent = localized.reflection.career;
  reflectRelationship.textContent = localized.reflection.relationship;
  reflectWellbeing.textContent = localized.reflection.wellbeing;
}

function renderDrawnCard(card) {
  cardDisplayArea.classList.remove("hidden");
  tarotCardInner.classList.remove("flipped");

  if (cardImage) {
    cardImage.onerror = function() {
      this.onerror = null;
      if (card.svgFallback) {
        this.src = card.svgFallback;
      } else if (window.ArcanaTarotApi && window.ArcanaTarotApi.generateTarotCardSVG) {
        this.src = window.ArcanaTarotApi.generateTarotCardSVG(card.name, card.isReversed);
      }
    };
    cardImage.src = card.image;
    if (card.isReversed) {
      cardImage.classList.add("reversed");
    } else {
      cardImage.classList.remove("reversed");
    }
  }

  renderCardTextOnly(card);

  setTimeout(() => {
    tarotCardInner.classList.add("flipped");
  }, 300);

  cardDisplayArea.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupPackageSelectors() {
  const pkgCards = document.querySelectorAll(".pricelist-card");
  pkgCards.forEach((card) => {
    card.addEventListener("click", () => {
      pkgCards.forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      selectedReadingPackage = card.dataset.pkg || "3 Cards (Rp 10.000)";
    });
  });
}

function openWhatsAppModal() {
  if (!window.ArcanaWhatsApp) return;
  generatedCustomerCode = window.ArcanaWhatsApp.generateCustomerCode();
  displayCustomerCode.textContent = generatedCustomerCode;

  const pkgDisplay = document.getElementById("displaySelectedPackage");
  if (pkgDisplay) {
    pkgDisplay.textContent = selectedReadingPackage;
  }

  waModal.classList.remove("hidden");
}

function executeWARedirect() {
  if (!window.ArcanaWhatsApp) return;
  const cardName = currentDrawnCard ? currentDrawnCard.name : "";
  const url = window.ArcanaWhatsApp.buildWhatsAppUrl(generatedCustomerCode, selectedReadingPackage, cardName, "6281288467698");
  window.open(url, "_blank", "noopener,noreferrer");
  waModal.classList.add("hidden");
}

function copyCustomerCodeToClipboard() {
  if (generatedCustomerCode) {
    navigator.clipboard.writeText(generatedCustomerCode);
    btnCopyCode.innerHTML = `<i class="fa-solid fa-check text-[#ffd66b]"></i> ${t("waCopied")}`;
    setTimeout(() => {
      btnCopyCode.innerHTML = `<i class="fa-regular fa-copy mr-1"></i> ${t("waCopy")}`;
    }, 2000);
  }
}
