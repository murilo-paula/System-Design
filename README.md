# System-Design — caderno de estudos

Uma página pessoal onde eu registro o que estou aprendendo sobre **System Design** durante o curso.

## A ideia do site

O site não é uma rede social de verdade: é **o meu diário público de estudos**, com a leitura rápida de uma timeline. O fluxo é simples e é o coração do projeto:

1. **Eu digo o que estou estudando** — por exemplo: "hoje vi cache write-through e write-behind".
2. **A IA adiciona um post novo** na página, em HTML, no padrão definido em `AGENTS.md`.
3. **Abro a página** e a nova nota aparece no topo do feed, com texto, assuntos e (quando ajuda) uma animação curta explicando o conceito.

O feed começa vazio e **as notas vão entrando conforme eu for aprendendo** — cada aula ou conceito novo estudado vira uma nota.

Não há backend, banco de dados, login, contadores reais nem JavaScript: cada post é um bloco de HTML escrito à mão dentro de `index.html`, e o estilo vem de `style.css`. Quando quiser publicar, é só subir os arquivos — qualquer hospedagem estática serve.

## O que tem na página

- Timeline única com **notas minhas**, que vão sendo adicionadas conforme eu avanço no curso (cada nota é assinada por mim; não há usuários fictícios).
- Conta exibida como **"Eu"** (`@eu`) — um nome coringa que simula a sessão de quem entrou na página.
- Notas datadas pela **data do estudo** (`05/12`), sem contagem regressiva de "há quanto tempo".
- **Animações em CSS** dentro das notas: fluxo de requisição, gráfico de latência, anel de disponibilidade e prévia em construção.
- Barra lateral com marca e navegação; painel direito com **trilha de estudos**, **destaques** e **assuntos**.
- **Sem botão de publicar**: não há caixa de escrita nem ação de postar na interface — o post entra pela conversa, editando o HTML. A página serve para ler.
- Tema claro/escuro automático pela preferência do sistema, em preto, branco e cinza.
- Responsivo: três colunas em telas largas, menu só com ícones em médias, painéis abaixo do feed e barra inferior no celular.
- Acessível: HTML semântico, `time` com `datetime`, rótulos em botões de ícone, foco visível e link "Pular para o conteúdo".
- Movimento respeita `prefers-reduced-motion`.

## Como um novo post entra

Peça em linguagem natural, por exemplo: *"Adicione um post sobre banco de dados legíveis e réplicas"*. A IA edita `index.html`:

- monta um `<article class="post">` (o modelo está no `AGENTS.md`) e o coloca no topo de `<section class="posts">`;
- usa `id="nota-N"` com N único, autor **Murilo Paula**, data do estudo em `<time datetime="AAAA-MM-DD">DD/MM</time>` e tags de assunto;
- escreve o texto em português, com um conceito central, um contexto e um trade-off;
- escolhe uma das animações já prontas (`viz--flow`, `viz--bars`, `viz--gauge`, `viz--shimmer`) ou cria uma nova em `style.css`.

As regras completas de conteúdo, visual e validação estão em [`AGENTS.md`](AGENTS.md).

## Estrutura

```text
System-Design/
├── index.html   # Timeline: barra lateral, feed de notas e painéis
├── style.css    # Tokens, componentes, animações e pontos de quebra
├── README.md    # Ideia do site e instruções gerais
└── AGENTS.md    # Contexto e orientações para a IA continuar o projeto
```

> `app.js` e `styles.css` são restos de uma versão anterior com JavaScript; não são referenciados pela página atual e podem ser removidos.

## Executar localmente

Não há build nem dependências. Na pasta do projeto:

```bash
python3 -m http.server 4173
```

Acesse <http://localhost:4173>. Também é possível abrir `index.html` direto no navegador.

Conferências rápidas depois de editar:

```bash
grep -c '<script' index.html   # deve retornar 0
git diff --check               # sem lixo de espaços/indentação
```

## Repositório

[`murilo-paula/System-Design`](https://github.com/murilo-paula/System-Design) é o repositório deste caderno. Preserve o remoto próprio do projeto e não altere remotos de outros repositórios. Commit e push só quando eu pedir.
