import { BEATS, LICENSES, formatBRL } from "./data/beats.js";
import {
  createClientSidePaymentSession,
  validateCheckoutInput,
} from "./gateway/juntoSeFazMock.js";
import {
  bindCpfMask,
  clearFormErrors,
  readFormValues,
  renderFormErrors,
} from "./ui/checkoutForm.js";
import { renderLoadingStatus, renderPaymentResult } from "./ui/statusView.js";

const state = {
  selectedBeatId: BEATS[0].id,
  selectedLicenseId: LICENSES[0].id,
};

const beatsListEl = document.getElementById("beats-list");
const licenseOptionsEl = document.getElementById("license-options");
const orderSummaryEl = document.getElementById("order-summary");
const formEl = document.getElementById("checkout-form");
const submitBtnEl = document.getElementById("submit-btn");
const statusContainerEl = document.getElementById("status-container");
const cpfInputEl = document.getElementById("buyer-document");

function getSelectedOrder() {
  const beat = BEATS.find((item) => item.id === state.selectedBeatId) ?? BEATS[0];
  const license = LICENSES.find((item) => item.id === state.selectedLicenseId) ?? LICENSES[0];
  return {
    beat,
    license,
    totalCents: beat.basePriceCents * license.multiplier,
  };
}

function renderBeats() {
  beatsListEl.innerHTML = "";
  BEATS.forEach((beat) => {
    const isSelected = beat.id === state.selectedBeatId;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `beat-card${isSelected ? " selected" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(isSelected));
    btn.innerHTML = `
      <div>
        <strong>${beat.title}</strong>
        <p class="beat-meta">${beat.tag} · ${beat.bpm} BPM · ${beat.key}</p>
      </div>
      <span class="beat-price">${formatBRL(beat.basePriceCents)}</span>
    `;
    btn.addEventListener("click", () => {
      state.selectedBeatId = beat.id;
      renderAll();
    });
    beatsListEl.appendChild(btn);
  });
}

function renderLicenses() {
  licenseOptionsEl.innerHTML = "";
  const { beat } = getSelectedOrder();
  LICENSES.forEach((license) => {
    const isSelected = license.id === state.selectedLicenseId;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `license-card${isSelected ? " selected" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(isSelected));
    btn.innerHTML = `
      <p class="license-name">${license.name} · ${formatBRL(beat.basePriceCents * license.multiplier)}</p>
      <p class="license-detail">${license.detail}</p>
    `;
    btn.addEventListener("click", () => {
      state.selectedLicenseId = license.id;
      renderAll();
    });
    licenseOptionsEl.appendChild(btn);
  });
}

function renderSummary() {
  const { beat, license, totalCents } = getSelectedOrder();
  orderSummaryEl.innerHTML = `
    <div>
      <p class="summary-title">${beat.title}</p>
      <p class="summary-subtitle">Licença: ${license.name} · ${beat.bpm} BPM</p>
    </div>
    <p class="summary-total">${formatBRL(totalCents)}</p>
  `;
}

function renderAll() {
  renderBeats();
  renderLicenses();
  renderSummary();
}

async function handleSubmit(event) {
  event.preventDefault();
  clearFormErrors();

  const values = readFormValues(formEl);
  const validation = validateCheckoutInput(values);
  if (!validation.valid) {
    renderFormErrors(validation.errors);
    return;
  }

  const order = getSelectedOrder();
  submitBtnEl.disabled = true;
  submitBtnEl.textContent = "Processando...";
  renderLoadingStatus(statusContainerEl);

  try {
    const result = await createClientSidePaymentSession({
      beatId: order.beat.id,
      beatTitle: order.beat.title,
      licenseId: order.license.id,
      amountCents: order.totalCents,
      ...values,
    });
    renderPaymentResult(statusContainerEl, result);
  } finally {
    submitBtnEl.disabled = false;
    submitBtnEl.textContent = "Iniciar pagamento";
  }
}

bindCpfMask(cpfInputEl);
formEl.addEventListener("submit", handleSubmit);
renderAll();