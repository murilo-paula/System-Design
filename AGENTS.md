# AGENTS.md — contexto do projeto

## Objetivo

Este repositório é o caderno visual de Murilo para acompanhar um curso de **System Design**. A ideia é transformar o que está sendo estudado em explicações curtas, diagramas interativos e anotações revisáveis — não em um curso completo nem em uma referência definitiva de arquitetura.

O tema inicial da página é **o caminho de uma requisição de leitura em uma aplicação web**: navegador/cliente → balanceador → aplicação → cache → banco de dados → resposta. É um exemplo didático; sistemas reais variam. O estudante ainda está aprendendo, então não apresente hipóteses como se fossem conteúdo confirmado do curso.

## Direção de conteúdo e visual

- Escreva em português brasileiro, com linguagem direta e progressiva.
- Prefira um exemplo concreto, um diagrama passo a passo, chamadas curtas e perguntas que ajudem a refletir sobre trade-offs.
- Quando um tema novo for solicitado, pergunte ou confirme qual aula/conceito está em estudo se isso mudar materialmente a precisão da explicação. Não invente o currículo do curso.
- Diferencie fatos gerais, simplificações do diagrama e anotações pessoais ainda a validar.
- Use animações discretas para explicar fluxo e estado, não só para decoração. Respeite `prefers-reduced-motion`.
- Preserve legibilidade, navegação por teclado, foco visível, HTML semântico e layout responsivo.

## Stack e estrutura

- Site estático em HTML, CSS e JavaScript puro; sem backend, build ou dependências de runtime.
- `index.html`: página única e conteúdo semântico.
- `styles.css`: tokens, layout, responsividade e animações.
- `app.js`: dados e interação do diagrama/etapas.
- `README.md`: apresentação, execução local, estrutura e limites do material.
- Sem frameworks ou bibliotecas novas sem pedido explícito.
- Textos visíveis em PT-BR; mantenha nomes de arquivos, classes e variáveis coerentes com o código existente.

## Como editar

- Mantenha o conteúdo fácil de ampliar conforme novas aulas forem estudadas.
- Não transforme um rascunho de estudo em afirmação de produção sem explicar as premissas.
- Ao alterar o fluxo, atualize o diagrama, a lista de etapas, os controles acessíveis e a documentação juntos.
- Evite inserir conteúdo dinâmico não confiável com `innerHTML`. No `app.js`, o trecho de insight é conteúdo estático escrito no próprio arquivo; mantenha essa restrição ou use `textContent`/nós DOM se ele passar a vir de fonte externa.
- Preserve funcionamento quando JavaScript estiver desativado, deixando a estrutura e a mensagem essenciais compreensíveis sempre que possível.

## Rodar e validar

Na pasta do projeto:

```bash
python3 -m http.server 4173
```

Abra <http://localhost:4173>. Também é possível abrir `index.html` diretamente.

Validação básica sem dependências:

```bash
node --check app.js
```

Após mudanças, confira o fluxo de etapas no navegador, os botões anterior/próxima/reproduzir, os atalhos de teclado, foco por teclado, redução de movimento e larguras mobile e desktop.

## Git e publicação

- Repositório esperado: `https://github.com/murilo-paula/System-Design.git`.
- Não troque nem altere remotos de outros projetos para publicar este caderno.
- Não faça push, commit ou publicação sem pedido explícito.
