import { formatCPF } from "../gateway/juntoSeFazMock.js";

const FIELD_ERROR_IDS = {
  buyerName: "error-buyer-name",
  buyerEmail: "error-buyer-email",
  buyerDocument: "error-buyer-document",
};

const FIELD_INPUT_IDS = {
  buyerName: "buyer-name",
  buyerEmail: "buyer-email",
  buyerDocument: "buyer-document",
};

export function bindCpfMask(inputEl) {
  inputEl.addEventListener("input", () => {
    inputEl.value = formatCPF(inputEl.value);
  });
}

export function clearFormErrors() {
  Object.keys(FIELD_ERROR_IDS).forEach((field) => {
    const errEl = document.getElementById(FIELD_ERROR_IDS[field]);
    const inputEl = document.getElementById(FIELD_INPUT_IDS[field]);
    if (errEl) errEl.textContent = "";
    if (inputEl) inputEl.classList.remove("invalid");
  });
}

export function renderFormErrors(errors) {
  clearFormErrors();
  Object.entries(errors).forEach(([field, message]) => {
    const errEl = document.getElementById(FIELD_ERROR_IDS[field]);
    const inputEl = document.getElementById(FIELD_INPUT_IDS[field]);
    if (errEl) errEl.textContent = message;
    if (inputEl) inputEl.classList.add("invalid");
  });
}

export function readFormValues(formEl) {
  const formData = new FormData(formEl);
  return {
    buyerName: String(formData.get("buyerName") ?? ""),
    buyerEmail: String(formData.get("buyerEmail") ?? ""),
    buyerDocument: String(formData.get("buyerDocument") ?? ""),
    paymentMethod: String(formData.get("paymentMethod") ?? "pix"),
    scenario: String(formData.get("scenario") ?? "approved"),
  };
}