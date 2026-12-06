(() => {
  const posts = [
    {
      id: "request-flow",
      number: 1,
      createdAt: "2026-12-05T15:00:00-03:00",
      category: "FUNDAMENTOS",
      title: "O caminho de uma requisição não é uma linha mágica",
      paragraphs: [
        "Quando abro uma página, o navegador envia um pedido. Esse pedido pode passar por um balanceador, chegar a uma instância da aplicação e buscar dados em um cache ou no banco.",
        "O desenho é simplificado de propósito: cada etapa existe para resolver um problema, e cada nova peça também traz custo e perguntas sobre falhas."
      ],
      takeaway: "A aplicação pode escalar horizontalmente, mas as dependências compartilhadas ainda podem limitar o sistema.",
      tags: ["#systemdesign", "#requisicoes", "#arquitetura"],
      visual: "request",
      likes: 8,
    },
    {
      id: "cache-tradeoff",
      number: 2,
      createdAt: "2026-12-05T13:15:00-03:00",
      category: "IDEIA PARA REVISAR",
      title: "Cache é velocidade em troca de uma nova responsabilidade",
      paragraphs: [
        "Se um dado é lido muitas vezes e muda pouco, manter uma cópia temporária mais perto da aplicação pode poupar leituras no banco e diminuir o tempo de resposta.",
        "Mas agora existe uma pergunta importante: quando essa cópia expira ou deixa de representar o dado atual?"
      ],
      takeaway: "Antes de adicionar cache, defina o que pode ficar desatualizado e por quanto tempo.",
      tags: ["#cache", "#latencia", "#tradeoffs"],
      visual: "cache",
      likes: 5,
    },
    {
      id: "horizontal-scale",
      number: 3,
      createdAt: "2026-12-05T10:30:00-03:00",
      category: "PERGUNTA DE DESIGN",
      title: "Adicionar servidores ajuda — até a próxima dependência",
      paragraphs: [
        "Com mais instâncias da aplicação, o sistema pode atender mais requisições em paralelo. Um balanceador ajuda a distribuir esse trabalho.",
        "Só que todas as instâncias ainda podem depender do mesmo banco, da mesma API externa ou de uma fila. A capacidade não cresce automaticamente em todas as camadas."
      ],
      takeaway: "Ao pensar em escala, procure o gargalo seguinte em vez de olhar só para os servidores de aplicação.",
      tags: ["#escalabilidade", "#balanceamento", "#gargalos"],
      visual: "scale",
      likes: 3,
    },
  ];

  const feed = document.querySelector("#feed-list");
  const count = document.querySelector("#feed-count");
  const sidebarCount = document.querySelector("#sidebar-post-count");
  const sortControl = document.querySelector("#sort-order");
  const themeToggle = document.querySelector("#theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric" });

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createVisual(type) {
    const visual = element("div", `post-visual visual-${type}`);
    visual.setAttribute("aria-hidden", "true");

    if (type === "request") {
      visual.append(element("span", "visual-caption", "UMA REQUISIÇÃO, VÁRIAS ETAPAS"));
      const flow = element("div", "request-flow");
      ["Cliente", "Balanceador", "Aplicação", "Cache", "Banco"].forEach((label, index) => {
        if (index) flow.append(element("span", "flow-arrow", "→"));
        const node = element("span", `flow-node flow-node-${index + 1}`, label);
        flow.append(node);
      });
      visual.append(flow);
      visual.append(element("span", "visual-footnote", "O caminho de volta também faz parte do fluxo."));
    }

    if (type === "cache") {
      visual.append(element("span", "visual-caption", "CONSULTA AO CACHE"));
      const cacheScene = element("div", "cache-scene");
      cacheScene.append(element("span", "cache-query", "A aplicação precisa de um dado"));
      const paths = element("div", "cache-paths");
      paths.append(element("span", "cache-path cache-hit", "●  HIT · resposta encontrada"));
      paths.append(element("span", "cache-path cache-miss", "○  MISS · consultar a origem"));
      cacheScene.append(paths);
      visual.append(cacheScene);
      visual.append(element("span", "visual-footnote", "O cache é opcional; a política de atualização também é parte do design."));
    }

    if (type === "scale") {
      visual.append(element("span", "visual-caption", "ESCALA HORIZONTAL · VISÃO SIMPLIFICADA"));
      const scaleScene = element("div", "scale-scene");
      scaleScene.append(element("span", "scale-client", "TRÁFEGO"));
      scaleScene.append(element("span", "scale-arrow", "→"));
      scaleScene.append(element("span", "scale-balancer", "BALANCEADOR"));
      scaleScene.append(element("span", "scale-arrow", "→"));
      const replicas = element("div", "scale-replicas");
      replicas.append(element("span", "replica", "APP 01"), element("span", "replica", "APP 02"), element("span", "replica", "APP 03"));
      scaleScene.append(replicas);
      scaleScene.append(element("span", "scale-shared-arrow", "↓"));
      scaleScene.append(element("span", "scale-database", "BANCO COMPARTILHADO"));
      visual.append(scaleScene);
      visual.append(element("span", "visual-footnote", "Mais instâncias não removem os limites das dependências compartilhadas."));
    }

    return visual;
  }

  function createPost(post, position) {
    const article = element("article", "post-card");
    article.id = `post-${post.id}`;
    article.style.setProperty("--post-index", String(position));
    article.dataset.createdAt = post.createdAt;

    const header = element("header", "post-header");
    header.append(element("span", "avatar", "MP"));
    const author = element("div", "author-info");
    const authorName = element("div", "author-name");
    authorName.append(element("strong", "", "Murilo Paula"), element("span", "author-badge", "· estudante"));
    author.append(authorName, element("span", "author-subtitle", "Aprendendo System Design"));
    header.append(author);
    const postMeta = element("div", "post-menu");
    const time = element("time", "post-date", dateFormatter.format(new Date(post.createdAt)));
    time.dateTime = post.createdAt;
    postMeta.append(time, element("span", "post-number", `#${String(post.number).padStart(2, "0")}`));
    header.append(postMeta);
    article.append(header);

    const content = element("div", "post-content");
    content.append(element("span", "post-category", post.category));
    content.append(element("h3", "post-title", post.title));
    post.paragraphs.forEach((paragraph) => content.append(element("p", "post-paragraph", paragraph)));
    const takeaway = element("div", "post-takeaway");
    takeaway.append(element("span", "takeaway-mark", "↳"), element("p", "", post.takeaway));
    content.append(takeaway, createVisual(post.visual));
    const tags = element("div", "post-tags");
    post.tags.forEach((tag) => tags.append(element("span", "post-tag", tag)));
    content.append(tags);
    article.append(content);

    const actions = element("footer", "post-actions");
    const likeButton = element("button", `post-action like-action${post.liked ? " is-liked" : ""}`);
    likeButton.type = "button";
    likeButton.setAttribute("aria-pressed", String(Boolean(post.liked)));
    likeButton.append(element("span", "action-icon", post.liked ? "♥" : "♡"), element("span", "like-label", post.liked ? "Gostei" : "Aplaudir"));
    const likes = element("span", "like-count", String(post.likes));
    likeButton.append(likes);
    likeButton.addEventListener("click", () => {
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      likeButton.classList.toggle("is-liked", post.liked);
      likeButton.setAttribute("aria-pressed", String(post.liked));
      likeButton.querySelector(".action-icon").textContent = post.liked ? "♥" : "♡";
      likeButton.querySelector(".like-label").textContent = post.liked ? "Gostei" : "Aplaudir";
      likes.textContent = String(post.likes);
    });
    const commentButton = element("button", "post-action comment-action");
    commentButton.type = "button";
    commentButton.disabled = true;
    commentButton.setAttribute("aria-label", "Comentários não disponíveis neste caderno pessoal");
    commentButton.append(element("span", "action-icon", "↩"), element("span", "", "Comentar"));
    const shareLabel = element("span", "post-action share-action");
    shareLabel.append(element("span", "action-icon", "↗"), element("span", "", "Nota de estudo"));
    actions.append(likeButton, commentButton, shareLabel);
    article.append(actions);
    return article;
  }

  function renderPosts() {
    const orderedPosts = [...posts].sort((a, b) => {
      const difference = new Date(a.createdAt) - new Date(b.createdAt);
      return sortControl.value === "oldest" ? difference : -difference;
    });

    const fragment = document.createDocumentFragment();
    orderedPosts.forEach((post, index) => fragment.append(createPost(post, index)));
    feed.replaceChildren(fragment);
    const total = orderedPosts.length;
    count.textContent = `${total} publicações de estudo`;
    sidebarCount.textContent = String(total).padStart(2, "0");
  }

  function applyTheme(theme, persist = false) {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = theme;
    const label = isLight ? "Ativar tema escuro" : "Ativar tema claro";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    themeToggle.querySelector(".theme-icon").textContent = isLight ? "☾" : "☼";
    themeToggle.querySelector(".theme-label").textContent = isLight ? "Tema escuro" : "Tema claro";
    if (themeMeta) themeMeta.content = isLight ? "#f3f5ef" : "#101510";

    if (persist) {
      try {
        localStorage.setItem("system-design:theme:v1", theme);
      } catch {
        // O tema continua alternando, mesmo quando o navegador bloqueia armazenamento.
      }
    }
  }

  sortControl.addEventListener("change", renderPosts);
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme, true);
  });

  renderPosts();
  applyTheme(document.documentElement.dataset.theme || "dark");
})();
