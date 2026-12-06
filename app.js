(() => {
  const steps = [
    {
      kicker: "01 — ORIGEM",
      tag: "CLIENTE",
      title: "Tudo começa no cliente.",
      description: "Uma pessoa abre a página. O navegador prepara uma requisição HTTP para buscar os dados — por exemplo, a lista de produtos de uma loja.",
      insight: "<strong>Repare:</strong> o cliente não precisa saber onde os servidores estão. Ele só precisa conhecer o endereço do serviço.",
      node: "client",
    },
    {
      kicker: "02 — ENTRADA",
      tag: "BALANCEADOR",
      title: "Uma porta para muitas instâncias.",
      description: "A requisição chega ao balanceador de carga. Ele escolhe uma instância saudável da aplicação para atendê-la, em vez de deixar todo o tráfego cair em um único servidor.",
      insight: "<strong>Trade-off:</strong> o balanceador ajuda a distribuir carga, mas também precisa estar disponível e bem configurado.",
      node: "router",
    },
    {
      kicker: "03 — PROCESSAMENTO",
      tag: "APLICAÇÃO",
      title: "A aplicação entende o pedido.",
      description: "O servidor verifica a requisição, aplica as regras do produto e decide quais dados precisa buscar. A lógica da aplicação não precisa morar em uma única máquina.",
      insight: "<strong>Escala horizontal:</strong> adicionar instâncias pode aumentar a capacidade — desde que as outras dependências acompanhem.",
      node: "app",
    },
    {
      kicker: "04 — LEITURA RÁPIDA",
      tag: "CACHE",
      title: "Antes do banco, vale conferir o atalho.",
      description: "Para dados que podem ser reutilizados, a aplicação pode consultar um cache. Se a resposta estiver lá, evita uma ida ao banco; se não, segue para buscar a fonte original.",
      insight: "<strong>O custo:</strong> cache pode reduzir latência, mas exige uma estratégia para expiração e atualização dos dados.",
      node: "cache",
    },
    {
      kicker: "05 — FONTE DOS DADOS",
      tag: "BANCO DE DADOS",
      title: "Quando precisa, consulta a fonte.",
      description: "Sem um resultado válido no cache, a aplicação consulta o banco de dados. O resultado pode ser usado para responder ao cliente e, dependendo da estratégia, alimentar o cache.",
      insight: "<strong>Ponto de atenção:</strong> um banco compartilhado pode se tornar gargalo mesmo com muitos servidores de aplicação.",
      node: "database",
    },
    {
      kicker: "06 — RESPOSTA",
      tag: "IDA E VOLTA",
      title: "A resposta faz o caminho de volta.",
      description: "A aplicação transforma o resultado em uma resposta HTTP. O balanceador encaminha essa resposta ao cliente e o navegador atualiza a tela.",
      insight: "<strong>A pergunta de design:</strong> o que acontece com a experiência da pessoa se qualquer etapa falhar ou demorar demais?",
      node: "response",
    },
  ];

  const elements = {
    counter: document.querySelector("#step-counter"),
    kicker: document.querySelector("#step-kicker"),
    tag: document.querySelector("#step-tag"),
    title: document.querySelector("#step-title"),
    description: document.querySelector("#step-description"),
    insight: document.querySelector("#step-insight"),
    fill: document.querySelector("#progress-fill"),
    progress: document.querySelector(".progress-track"),
    previous: document.querySelector("#previous-step"),
    next: document.querySelector("#next-step"),
    play: document.querySelector("#play-steps"),
    playLabel: document.querySelector("#play-label"),
    playIcon: document.querySelector(".play-icon"),
    nodes: [...document.querySelectorAll("[data-node]")],
    edges: [...document.querySelectorAll("[data-edge]")],
    diagram: document.querySelector("#diagram"),
  };

  let currentStep = 0;
  let playback = null;

  function updateDiagram(step) {
    const activeNode = steps[step].node;
    const activeNodeIndex = elements.nodes.findIndex((node) => node.dataset.node === activeNode);
    elements.nodes.forEach((node, index) => {
      const isActive = node.dataset.node === activeNode;
      node.classList.toggle("is-current", isActive);
      node.classList.toggle("is-passed", activeNode !== "response" && index < activeNodeIndex);
      if (isActive) node.setAttribute("aria-current", "step");
      else node.removeAttribute("aria-current");
    });

    elements.edges.forEach((edge, index) => {
      const isPassed = activeNode === "response" || index < activeNodeIndex;
      edge.classList.toggle("is-passed", isPassed);
      edge.classList.toggle("is-current", activeNode !== "response" && index === activeNodeIndex);
    });
    elements.diagram.classList.toggle("is-returning", activeNode === "response");
  }

  function renderStep(index) {
    currentStep = Math.max(0, Math.min(index, steps.length - 1));
    const step = steps[currentStep];

    elements.counter.innerHTML = `${String(currentStep + 1).padStart(2, "0")} <span>/ ${String(steps.length).padStart(2, "0")}</span>`;
    elements.kicker.textContent = step.kicker;
    elements.tag.textContent = step.tag;
    elements.title.textContent = step.title;
    elements.description.textContent = step.description;
    elements.insight.innerHTML = step.insight;
    elements.fill.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
    elements.progress.setAttribute("aria-valuenow", String(currentStep + 1));
    elements.previous.disabled = currentStep === 0;
    elements.next.disabled = currentStep === steps.length - 1;
    updateDiagram(currentStep);

    if (currentStep === steps.length - 1) stopPlayback();
  }

  function stopPlayback() {
    if (playback) window.clearInterval(playback);
    playback = null;
    elements.play.setAttribute("aria-pressed", "false");
    elements.playLabel.textContent = "Reproduzir";
    elements.playIcon.textContent = "▶";
  }

  function startPlayback() {
    if (currentStep === steps.length - 1) renderStep(0);
    elements.play.setAttribute("aria-pressed", "true");
    elements.playLabel.textContent = "Pausar";
    elements.playIcon.textContent = "Ⅱ";
    playback = window.setInterval(() => renderStep(currentStep + 1), 3600);
  }

  elements.previous.addEventListener("click", () => renderStep(currentStep - 1));
  elements.next.addEventListener("click", () => renderStep(currentStep + 1));
  elements.play.addEventListener("click", () => (playback ? stopPlayback() : startPlayback()));
  elements.nodes.forEach((node) => node.addEventListener("click", () => {
    stopPlayback();
    renderStep(Number(node.dataset.step));
  }));

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(event.target.tagName)) return;
    if (event.key === "ArrowRight") renderStep(currentStep + 1);
    if (event.key === "ArrowLeft") renderStep(currentStep - 1);
  });

  renderStep(0);
})();
