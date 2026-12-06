# System Design — notas em movimento

Um caderno visual, em português, para documentar o aprendizado de **System Design** ao longo de um curso. A página transforma um conceito em uma explicação curta e interativa, com diagrama animado, etapas navegáveis e perguntas para revisão.

> **Tema inicial:** o caminho de uma requisição de leitura em uma aplicação web. É um modelo didático para começar a conversa, não uma arquitetura universal nem um registro literal do conteúdo de uma aula específica.

## O que a página demonstra

- O cliente envia uma requisição HTTP.
- Um balanceador pode direcionar o pedido a uma instância de aplicação.
- A aplicação executa a lógica e pode consultar um cache antes do banco de dados.
- A resposta retorna ao cliente.
- Cada escolha traz perguntas sobre escala, latência, disponibilidade, cache e gargalos.

O diagrama simplifica o cenário de propósito. DNS, rede, autenticação, filas, réplicas, falhas, consistência e muitos outros detalhes não estão representados nesta primeira versão. A presença de cache também não significa que toda aplicação precise dele: a decisão depende do problema e dos requisitos.

## Interações

- **Próxima / Anterior:** percorre a explicação passo a passo.
- **Selecionar um componente:** abre a etapa correspondente no diagrama.
- **Reproduzir / Pausar:** apresenta as etapas em sequência.
- **Setas esquerda e direita:** navegam as etapas quando o foco não está em um controle interativo.
- **Movimento reduzido:** a página respeita a preferência de acessibilidade do sistema operacional.

## Como executar

Não há instalação, build ou dependências. Na pasta do projeto, rode um servidor estático:

```bash
python3 -m http.server 4173
```

Abra <http://localhost:4173>. Também é possível abrir `index.html` diretamente no navegador.

Para verificar a sintaxe do JavaScript:

```bash
node --check app.js
```

## Estrutura

```text
System-Design/
├── index.html   # Página e conteúdo semântico
├── styles.css   # Identidade visual, layout e animações responsivas
├── app.js       # Etapas, progresso e controles do diagrama
├── AGENTS.md    # Contexto e orientações para continuar o projeto
└── README.md    # Apresentação e instruções
```

## Como continuar o caderno

Ao estudar um novo tópico, acrescente uma página ou seção com:

1. O conceito e o contexto da aula, sem presumir conteúdo que não foi informado.
2. Um exemplo concreto e um diagrama que esclareça o fluxo.
3. As vantagens, os custos e as premissas das decisões apresentadas.
4. Perguntas para revisão e uma indicação do que ainda precisa ser confirmado.
5. Uma interação acessível e uma alternativa compreensível sem animação.

O arquivo `AGENTS.md` guarda o contexto do projeto e as convenções para esse trabalho.

## Repositório

O repositório GitHub planejado para este projeto é [`murilo-paula/System-Design`](https://github.com/murilo-paula/System-Design). Este projeto deve manter seu remoto próprio; não use ou altere o remoto de `CursosWeb`.
