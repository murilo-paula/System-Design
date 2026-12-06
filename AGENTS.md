# AGENTS.md — contexto do projeto

## A ideia do site

Este repositório é o **caderno pessoal de estudos de System Design do Murilo**. A página é uma timeline estática onde só existe o autor: sem usuários fictícios, sem perfis de terceiros, sem interações reais.

**O feed começa vazio e enche conforme o estudo avança**: os posts são colocados de acordo com o que o Murilo for aprendendo. Não invente notas — se ele não disse que estudou um tema, não crie a nota.

Duas convenções fixas de identidade:

- **Conta de quem entra**: o perfil da barra lateral mostra **"Eu"** (`@eu`, iniciais `EU`). É um nome coringa que simula a sessão do visitante — não troque por um nome de pessoa.
- **Autoria dos posts**: todas as notas são assinadas por **Murilo Paula** (`@murilo_paula`, avatar `MP`). É o dono do caderno; os posts são dele, mesmo a conta exibida sendo "Eu".

**Data das notas**: a linha de meta mostra a **data fixa do estudo**, no formato `DD/MM` (ex.: `05/12`), e nunca tempo relativo ("2h", "ontem", "3d"). O `<time datetime="...">` recebe a data ISO correspondente (`2026-12-05`), sem hora.

O fluxo que sustenta o projeto:

1. **Murilo diz o que está estudando** (por mensagem: o tema da aula, o conceito, o que ele entendeu).
2. **A IA modifica a página** adicionando um post novo em `index.html`, no modelo abaixo.
3. **Murilo abre a página** e vê a nota nova no topo do feed.

**A página não tem botão de publicar**: não existe caixa de composição nem ação de postar na interface — o post entra mesmo é pela conversa, editando o HTML. A interface só serve para ler.

Ou seja: a página é editada por nós dois — eu escrevo o conteúdo, você escreve o HTML. Não existe painel, formulário funcional nem armazenamento.

## Fluxo para adicionar um post

1. Leia `index.html`. Se ainda houver o parágrafo `.posts__empty` (estado vazio), remova-o ao inserir a primeira nota.
2. Insira o novo `<article class="post">` **no topo** de `<section class="posts" id="recentes">` (mais recente primeiro), a partir do modelo:

```html
<article class="post" id="nota-1">
  <header class="post__head">
    <span class="avatar" aria-hidden="true">MP</span>
    <span class="post__id">
      <strong>Murilo Paula</strong>
      <span>@murilo_paula · <time datetime="2026-12-05">05/12</time></span>
    </span>
    <button class="post__more" type="button" aria-label="Mais opções desta nota">···</button>
  </header>

  <p class="post__text">Um conceito central, um contexto concreto e um trade-off ou implicação.</p>

  <div class="post__tags" aria-label="Assuntos">
    <a class="tag" href="#tags">#assunto1</a>
    <a class="tag" href="#tags">#assunto2</a>
  </div>

  <footer class="post__actions" role="group" aria-label="Ações desta nota">
    <button class="action" type="button" aria-label="Responder, 0 respostas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg><span>0</span></button>
    <button class="action" type="button" aria-label="Repassar, 0 repasses"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m17 1 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4m14-2v2a4 4 0 0 1-4 4H3"/></svg><span>0</span></button>
    <button class="action" type="button" aria-label="Curtir, 0 curtidas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg><span>0</span></button>
    <button class="action" type="button" aria-label="Salvar nota"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4.5L6 21z"/></svg></button>
    <button class="action" type="button" aria-label="Compartilhar nota"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M13 13v7h14v-7"/></svg></button>
  </footer>
</article>
```

3. Ajuste:
   - `id="nota-N"` com o próximo número livre (confira os ids já usados);
   - autor **Murilo Paula** / `@murilo_paula` / avatar `MP` — a conta lateral continua sendo "Eu", nunca mude a autoria para um nome novo;
   - `<time datetime="AAAA-MM-DD">DD/MM</time>` com a **data em que o tema foi estudado** — sem "há quanto tempo";
   - texto em PT-BR: um conceito central, um contexto concreto e um trade-off ou implicação;
   - `post__tags` com 2 chips de assunto que apontem para `#tags`;
   - contagens da barra de ações coerentes com o texto (`aria-label` deve repetir o número visível).
4. Se o conceito se beneficiar de visual, insira um bloco `.viz` antes do rodapé de ações, reutilizando uma animação existente — `viz--flow`, `viz--bars`, `viz--gauge`, `viz--shimmer` — ou criando uma nova na seção 7 de `style.css` com `@keyframes` curto. Cada `viz` precisa de `role="img"` e `aria-label` descrevendo o que ela mostra.
5. Se a nota mudar o acompanhamento, atualize também o painel **Trilha de estudos**, **Em destaque** (remova o `.panel__empty` quando a primeira nota entrar) ou **Assuntos**.
6. Confira se ainda não há `<script>` e se nenhum link interno quebrou.

Se faltar informação para explicar o conceito com precisão, **pergunte antes de escrever**. Não apresente conteúdo de aula como fato estudado sem ter sido o Murilo quem informou.

## Direção de conteúdo e visual

- Textos visíveis em **português brasileiro**; nomes de classes, variáveis e arquivos em **inglês**, no padrão BEM (`.tweet__text` nunca, `.post__text` sim).
- Paleta **estritamente acromática**: branco, preto e cinza nos dois temas. Nenhuma cor de destaque em botões, links, tags ou cartões.
- Tokens de cor, tipografia (13/15/17/20/31px) e espaçamento (múltiplos de 4px) no `:root` de `style.css`; tema escuro só via `@media (prefers-color-scheme: dark)`.
- **Sem JavaScript**, sem fontes nem imagens externas, sem frameworks. Os únicos arquivos da página são `index.html` e `style.css`.
- Animações discretas, entre 1,8s e 4s, servindo ao conceito — e sempre desativadas em `prefers-reduced-motion`.
- Alvos de toque ≥40px, foco visível de 2px, HTML semântico e `overflow-wrap: anywhere` nos blocos de texto.
- Coluna central com no máximo 600px. Pontos de quebra: >1280px três colunas; 1000–1280px menu só com ícones; ≤999px painéis descem abaixo do feed; ≤699px largura total com barra inferior.

## Estrutura

- `index.html` — barra lateral, feed (estado vazio enquanto não houver notas) e painéis direitos; âncoras `#home`, `#main-content`, `#recentes`, `#estudos`, `#destaques`, `#tags`, `#perfil`.
- `style.css` — seções numeradas: tokens, base, utilidades, estrutura, cabeçalho, notas, animações, painel direito, pontos de quebra, movimento reduzido.
- `README.md` — a ideia do site e como rodar.
- `AGENTS.md` — este arquivo, incluindo o modelo de nota.
- `app.js` e `styles.css` são de uma versão antiga com JavaScript e **não** são referenciados; não use como base e não reaproveite.

## Validação antes de entregar

```bash
grep -c '<script' index.html     # 0
grep -o 'href="#[^"]*"' index.html | sort -u   # conferir contra os ids existentes
git diff --check
```

Abra a página e verifique os dois temas, o redimensionamento (4 larguras), a navegação por Tab e o movimento reduzido.

## Git e publicação

- Repositório: `https://github.com/murilo-paula/System-Design.git`.
- Não troque nem altere remotos de outros projetos.
- **Não faça commit nem push sem pedido explícito** do Murilo.
