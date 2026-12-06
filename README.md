# System Design — caderno social

Um feed pessoal de estudos para registrar o que estou aprendendo sobre **System Design**. A interface combina a organização de um perfil profissional com a leitura rápida de uma timeline: cada conceito aparece como uma publicação curta, acompanhada por uma animação ou diagrama simples.

> As publicações iniciais são exemplos didáticos baseados nos conceitos que já estavam no projeto. Elas não representam necessariamente a ordem ou as palavras exatas do curso. Revise as notas conforme o estudo avançar.

## O que tem na página

- Perfil de estudante e feed de publicações em uma interface inspirada em redes sociais de texto.
- Publicações iniciais sobre caminho de uma requisição, cache e escala horizontal.
- Pequeno visual animado específico para cada nota.
- Ordenação por **mais recentes** ou **mais antigas**.
- Alternância entre tema escuro e claro, seguindo a preferência do sistema na primeira visita e salvando a escolha no navegador.
- Ação local de aplauso para experimentar a interação. A contagem não é sincronizada nem persistida; comentários são apenas visuais e ficam desativados.
- Layout responsivo no estilo de uma timeline social, com navegação lateral, feed central e painel de temas.
- Interface em preto e branco nos dois temas; cores aparecem somente nos diagramas e nas animações dos posts.
- Navegação por teclado e suporte a `prefers-reduced-motion`.

Não há backend, conta de usuário, publicação remota ou sincronização entre dispositivos. É um caderno estático para estudo.

## Como adicionar um novo aprendizado

As publicações ficam no array `posts` de `app.js`. Copie um objeto existente e ajuste:

- `id`: identificador único em kebab-case;
- `number`: número da nota;
- `createdAt`: data e hora ISO com fuso horário;
- `category`, `title`, `paragraphs` e `takeaway`: texto do post;
- `tags`: lista de hashtags;
- `visual`: `request`, `cache` ou `scale` (cada tipo tem uma animação própria em `createVisual`);
- `likes`: contagem demonstrativa inicial.

Para criar um novo tipo de diagrama, acrescente o desenho em `createVisual` no `app.js` e os estilos correspondentes em `styles.css`. O feed ordena os posts pelo campo `createdAt`.

## Tema visual

- A estrutura da rede social usa somente preto, branco e tons de cinza; as cores ficam restritas aos diagramas e animações das publicações.
- Os tokens de cores e superfícies ficam no início de `styles.css`.
- O tema ativo está em `data-theme` no elemento `<html>`.
- A preferência manual é salva em `localStorage["system-design:theme:v1"]`.
- Sem preferência salva, a página usa a preferência de cor do sistema operacional.

## Executar localmente

Não é necessário instalar dependências nem compilar. Na pasta do projeto:

```bash
python3 -m http.server 4173
```

Acesse <http://localhost:4173>. Também é possível abrir `index.html` diretamente no navegador.

Valide a sintaxe do JavaScript com:

```bash
node --check app.js
```

## Estrutura

```text
System-Design/
├── index.html   # Estrutura do perfil, feed e painéis laterais
├── styles.css   # Tokens, temas, layout responsivo e animações
├── app.js       # Conteúdo das publicações, ordenação e interações
├── AGENTS.md    # Contexto e orientações para continuar o projeto
└── README.md    # Documentação e instruções
```

## Repositório

[`murilo-paula/System-Design`](https://github.com/murilo-paula/System-Design) é o repositório planejado para este caderno. Preserve o remoto próprio deste projeto; não altere remotos de outros repositórios.
