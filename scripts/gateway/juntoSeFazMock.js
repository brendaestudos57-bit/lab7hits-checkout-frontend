/**
 * Simulador client-side explicitamente identificado para o desafio Front-end Júnior.
 *
 * Limitação documentada: o gateway Juntos Se Faz utiliza autenticação server-side
 * (Bearer API Key). Por segurança, credenciais privadas não podem ser expostas no navegador.
 */

const ALLOWED_SCENARIOS = new Set(["approved", "initiated", "canceled", "failed"]);

export function onlyDigits(value) {
  return String(value ?? "").replace(/\D/g, "");
}

export function formatCPF(value) {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function validateCheckoutInput(input) {
  const errors = {};
  const name = String(input.buyerName ?? "").trim();
  const email = String(input.buyerEmail ?? "").trim();
  const cpfDigits = onlyDigits(input.buyerDocument);

  if (name.length < 3) {
    errors.buyerName = "Informe seu nome completo (mínimo 3 caracteres).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.buyerEmail = "Informe um e-mail válido para entrega da licença.";
  }

  if (cpfDigits.length !== 11) {
    errors.buyerDocument = "Informe um CPF válido com 11 dígitos.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function createClientSidePaymentSession(order) {
  const scenario = ALLOWED_SCENARIOS.has(order.scenario) ? order.scenario : "initiated";
  await wait(900);

  const transactionId = `mock_jsf_${Date.now().toString(36)}`;

  if (scenario === "failed") {
    return {
      provider: "juntosefaz",
      mode: "sandbox_mock",
      isRealApproval: false,
      status: "failed",
      transactionId,
      message: "Simulação de falha na autorização do pagamento (nenhuma cobrança real foi feita).",
    };
  }

  if (scenario === "canceled") {
    return {
      provider: "juntosefaz",
      mode: "sandbox_mock",
      isRealApproval: false,
      status: "canceled",
      transactionId,
      message: "Sessão de pagamento cancelada ou expirada no modo Sandbox Mock.",
    };
  }

  if (scenario === "initiated") {
    return {
      provider: "juntosefaz",
      mode: "sandbox_mock",
      isRealApproval: false,
      status: "initiated",
      transactionId,
      pixReference: `PIX-MOCK-${transactionId.slice(-6).toUpperCase()}`,
      message:
        "Pagamento iniciado em Sandbox Mock. A confirmação real exigiria backend com chave privada do gateway.",
    };
  }

  return {
    provider: "juntosefaz",
    mode: "sandbox_mock",
    isRealApproval: false,
    status: "approved",
    transactionId,
    message:
      "Fluxo concluído em Sandbox Mock (simulação visual; sem aprovação real de gateway no browser).",
  };
}