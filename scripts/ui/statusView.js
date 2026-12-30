const STATE_LABELS = {
  loading: {
    css: "status-loading",
    title: "Processando solicitação...",
  },
  initiated: {
    css: "status-initiated",
    title: "Pagamento iniciado (Aguardando confirmação)",
  },
  approved: {
    css: "status-success",
    title: "Fluxo concluído (Sandbox Mock)",
  },
  canceled: {
    css: "status-canceled",
    title: "Pagamento cancelado / expirado",
  },
  failed: {
    css: "status-failed",
    title: "Falha no pagamento",
  },
};

export function renderLoadingStatus(containerEl) {
  const meta = STATE_LABELS.loading;
  containerEl.className = `status-container ${meta.css}`;
  containerEl.innerHTML = `
    <p class="status-title">${meta.title}</p>
    <p class="status-desc">
      Simulando comunicação com o gateway Juntos Se Faz em modo Sandbox Mock.
    </p>
  `;
}

export function renderPaymentResult(containerEl, result) {
  const meta = STATE_LABELS[result.status] ?? STATE_LABELS.failed;
  containerEl.className = `status-container ${meta.css}`;

  const pixLine = result.pixReference
    ? `<p class="status-meta">Ref. PIX (mock): ${result.pixReference}</p>`
    : "";

  containerEl.innerHTML = `
    <p class="status-title">${meta.title}</p>
    <p class="status-desc">${result.message}</p>
    <p class="status-meta">ID da transação: ${result.transactionId} · modo: ${result.mode}</p>
    ${pixLine}
  `;
}