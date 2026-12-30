# LAB7HITS — Dark Beat Store & Checkout Front-end

Interface web responsiva e checkout **100% client-side** desenvolvido para o licenciamento de beats musicais da **LAB7HITS**, como entrega do desafio técnico para a vaga de **Desenvolvedor Front-end Júnior**.

---

## 1. Objetivo

Demonstrar a experiência completa de checkout diretamente no navegador — seleção de produto/licença, validação de formulário, máscara de CPF, estados de carregamento e feedbacks visuais claros de retorno — **sem desenvolver back-end próprio** e **sem expor credenciais privadas no client-side**.

---

## 2. Tecnologias e Arquitetura

- **HTML5 semântico** (acessibilidade com `aria-live`, `role="radiogroup"`, `role="status"` e `role="alert"`).
- **CSS3 modular** com Design Tokens (`styles/tokens.css`) em paleta dark e layout responsivo (`styles/main.css`).
- **JavaScript (ES Modules)** sem dependências externas ou etapas de build complexas.
- **Node.js Assert (`node:assert/strict`)** para testes unitários simples de validação e formatação.

### Estrutura de pastas

```text
lab7hits-checkout-frontend/
├── .env.example
├── .gitignore
├── README.md
├── index.html
├── styles/
│   ├── tokens.css
│   └── main.css
├── scripts/
│   ├── data/
│   │   └── beats.js
│   ├── gateway/
│   │   └── juntoSeFazMock.js
│   ├── ui/
│   │   ├── checkoutForm.js
│   │   └── statusView.js
│   └── app.js
└── tests/
    └── checkout.test.mjs

```

---

## 3. Como Executar Localmente

Como o projeto utiliza **ES Modules** (`type="module"`), é necessário servi-lo via HTTP local (não apenas abrindo o arquivo diretamente com duplo clique).

### Opção 1 — Python (recomendado)

Na raiz do projeto, execute:

```bash
python -m http.server 5500

```

Depois acesse no navegador: `http://localhost:5500`

### Opção 2 — VS Code Live Server

Abra a pasta no VS Code, clique com o botão direito em `index.html` e selecione **Open with Live Server**.

---

## 4. Variáveis de Ambiente (`.env.example`)

O arquivo `.env.example` documenta apenas parâmetros **públicos/não-secretos** para referência:

```env
# Exemplo de parâmetros públicos (NÃO colocar API keys ou Bearer tokens aqui)
VITE_GATEWAY_PROVIDER=juntosefaz
VITE_GATEWAY_MODE=sandbox_mock
VITE_PUBLIC_CHECKOUT_LABEL=LAB7HITS Sandbox

```

> **Segurança:** nenhuma API Key, client secret ou token administrativo está presente neste repositório ou no código executado no navegador.

---

## 5. Integração de Pagamentos e Limitação Server-side

* **Gateway selecionado:** Juntos Se Faz (referência de *staging*).
* **Limitação identificada:** a autenticação documentada para o gateway Juntos Se Faz utiliza credencial privada (`Authorization: Bearer <API_KEY>`), operação que deve ocorrer exclusivamente em ambiente **server-side**.
* **Solução adotada (Sandbox Mock transparente):** respeitando a regra de não construir back-end próprio e não expor chaves no navegador, o módulo `scripts/gateway/juntoSeFazMock.js` simula o ciclo de pagamento de forma **explicitamente identificada como mock** (`sandbox_mock`, `isRealApproval: false`), sem simular uma aprovação real.
* **Fluxo e estados suportados na interface:**
1. `loading` — Processando solicitação.
2. `initiated` — Pagamento iniciado (exibe referência PIX fictícia).
3. `approved` — Fluxo concluído em Sandbox Mock.
4. `canceled` — Sessão cancelada ou expirada.
5. `failed` — Falha simulada na autorização.



---

## 6. Testes Automatizados

Com o Node.js instalado, execute na raiz do projeto:

```bash
node --test tests/checkout.test.mjs

```

Os testes validam a máscara de CPF (`formatCPF`) e as regras de validação de entrada (`validateCheckoutInput`) para cenários válidos e inválidos.

---

## 7. Uso de Inteligência Artificial

* **Ferramenta utilizada:** Gemini (assistente de IA).
* **Etapas e finalidade:** apoio na definição da arquitetura modular client-side, rascunho inicial do HTML/CSS dark responsivo, criação dos módulos de simulação (`juntoSeFazMock.js`), testes unitários e estruturação deste `README.md`.
* **Revisão e validação:** todo o código foi revisado, ajustado localmente, executado via servidor HTTP (`python -m http.server 5500`) e testado manualmente no navegador em todos os cenários de erro, validação e estados de pagamento.

---

## 8. Convenção de Commits

O histórico do repositório segue o padrão **Conventional Commits** (`feat:`, `fix:`, `test:`, `docs:`).

```

```