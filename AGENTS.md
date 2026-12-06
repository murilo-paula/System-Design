# AGENTS.md — contexto do projeto

## Objetivo

Este repositório é o caderno público de Murilo para acompanhar um curso de **System Design**. A interface simula um feed de rede social de texto, combinando perfil, timeline e publicações curtas. Cada novo aprendizado deve ser registrado como um novo post com texto, uma animação/diagrama que ajude a explicar o conceito e perguntas para revisão.

As publicações atuais são exemplos iniciais sobre caminho de requisição, cache e escala horizontal. São introduções didáticas, não uma arquitetura universal nem a transcrição confirmada de uma aula. Não apresente hipóteses como se fossem conteúdo estudado sem validação do usuário.

## Direção de conteúdo e visual

- Escreva em português brasileiro, com linguagem direta e progressiva.
- Dê a cada post um conceito central, contexto concreto, implicação ou trade-off e uma animação curta.
- Quando um tema novo for solicitado, pergunte ou confirme qual aula/conceito está em estudo se isso mudar materialmente a precisão da explicação.
- Deixe claro quando diagramas simplificam cenários reais.
- Mantenha a interface como uma timeline social de texto: navegação lateral, feed central, widgets auxiliares e posts padronizados com autor, data, número, categoria, texto, hashtags e ações de demonstração.
- Ofereça ordenação crescente (mais antigas) e decrescente (mais recentes).
- A paleta da interface deve ser estritamente acromática: branco, preto e tons de cinza nos temas claro e escuro. Não use cores de destaque em botões, navegação, links, tags ou cartões.
- Cores podem ser usadas nos diagramas e nas animações de cada post para comunicar o conceito visual.
- Preserve os temas claro/escuro, a preferência persistida, legibilidade, navegação por teclado, foco visível, HTML semântico e layout responsivo.
- Use animações discretas para reforçar o conceito e respeite `prefers-reduced-motion`.

## Stack e estrutura

- Site estático em HTML, CSS e JavaScript puro; sem backend, build ou dependências de runtime.
- `index.html`: estrutura do perfil e do feed.
- `app.js`: array de publicações, geração do feed, ordenação, aplausos e alternância de tema.
- `styles.css`: tokens, temas, layout responsivo e animações dos posts.
- `README.md`: apresentação, execução local e instruções para adicionar publicações.
- Sem frameworks ou bibliotecas novas sem pedido explícito.
- Textos visíveis em PT-BR; mantenha nomes de arquivos, classes e variáveis coerentes com o código existente.

## Como adicionar conteúdo com segurança

- Adicione os dados no array `posts` de `app.js`; mantenha `id` único, `number` e `createdAt` ISO com fuso horário corretos.
- A ordenação depende de `createdAt`; não calcule a posição visual usando a ordem fixa do array.
- Use os métodos DOM e `textContent` para texto dinâmico. Não interpolar conteúdo de post em `innerHTML`.
- Para um novo visual, acrescente um tipo em `createVisual` e seus estilos em `styles.css`; mantenha significado compreensível também no texto do post.
- Atualize README se mudar o esquema dos dados ou as interações.
- A ação de aplauso é apenas local à sessão; comentários desativados não devem parecer funcionalidade persistente.

## Tema e acessibilidade

- Tokens de tema ficam no começo de `styles.css`, em `:root` e `:root[data-theme="light"]`.
- A seleção salva em `localStorage["system-design:theme:v1"]`; se o armazenamento falhar, alternar o tema ainda deve funcionar na página atual.
- Preserve o tema do sistema como preferência inicial quando não existir escolha salva.
- Toda ação deve ser um botão/link acessível com foco visível; elementos decorativos dos diagramas ficam fora da árvore de acessibilidade quando seu significado já está descrito em texto.
- Teste larguras mobile e desktop, temas claro e escuro, ordenação, aplausos, teclado e movimento reduzido.

## Rodar e validar

Na pasta do projeto:

```bash
python3 -m http.server 4173
```

Abra <http://localhost:4173>.

Validação básica sem dependências:

```bash
node --check app.js
```

## Git e publicação

- Repositório esperado: `https://github.com/murilo-paula/System-Design.git`.
- Não troque nem altere remotos de outros projetos para publicar este caderno.
- Não faça push, commit ou publicação sem pedido explícito.
