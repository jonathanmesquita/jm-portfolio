/*
 * Case studies: Problem → decisions → result, in English and Portuguese.
 *
 * Every fact here comes from the project's own repository (README,
 * .claude/memory/decisions.md, tests). Numbers are counted, not estimated:
 * re-count them when the project changes.
 */

export const caseStudies = {
  arriba: {
    en: {
      summary:
        "Support work kept hitting the same walls: a bank file rejected without saying where, a CSV that “looked fine”, a query nobody could safely try. Arriba turns each of those into a small tool that runs in the browser.",
      problem: [
        "In IT support, most tickets about files and integrations come down to a few questions: which field in this fixed-width bank file is wrong? Is this CSV malformed, or is its content wrong? What would this SQL return?",
        "The usual answers were manual: counting positions in a text editor, opening files in a spreadsheet that silently changes them, or asking someone with database access. Slow, error-prone, and some of those files carry personal data that should not be uploaded anywhere."
      ],
      decisions: [
        {
          title: "File processing stays in the browser",
          body: "The file validators parse CNAB and CSV locally, without uploading them to a server. Features that need external services, such as DNS lookups or AI, have a separate workflow."
        },
        {
          title: "No framework, no build step",
          body: "Plain HTML, CSS and ES modules. The tools are forms plus local processing; a framework would add a build to break and state to manage. The trade-off: no compiler, so `node --check` runs on every file in CI."
        },
        {
          title: "One engine for every bank",
          body: "The difference between banks is a table, not an algorithm. A generic fixed-width engine reads and generates files; each bank is a config file. The engine assumes no record length, so a 600-position layout reuses it too."
        },
        {
          title: "Two questions, two modules",
          body: "The CSV validator keeps “is the file well formed?” (a real RFC 4180 parser) apart from “is the content right?” (rules). Splitting on `;` would break any quoted address with a semicolon in it — a common case, not an edge case."
        },
        {
          title: "Measure contrast, don't eyeball it",
          body: "A script opens every page in both themes and measures the contrast of what is actually painted. It found what screenshots hid: the brand orange gave 4.27 as text on sand (needs 4.5), and fixed white on it failed in 23 buttons in dark mode. The fix was a palette rule: every accent has a fill colour and a separate text colour."
        }
      ],
      result: [
        "Public tools for CNAB 240/400, CSV, SQL, test data, web editing, SOAP simulation and networking, live at arriba.jm.dev.br.",
        "339 automated logic tests passed on December 22, 2026, alongside a successful contrast check.",
        "16 architecture decisions written down as ADRs, each with the alternative that was rejected.",
        "A private Node.js API for the few features that need a server, behind HttpOnly cookie login — no secret in the public site."
      ],
      next: "Turn the most-used validators into a documented API, and move the AI chat for visitors to the server so the provider key never lives in a browser."
    },
    pt: {
      summary:
        "O suporte batia sempre nas mesmas paredes: arquivo bancário recusado sem dizer onde, CSV que “parecia certo”, consulta que ninguém podia testar com segurança. A Arriba transforma cada uma delas numa ferramenta pequena que roda no navegador.",
      problem: [
        "No suporte de TI, boa parte dos chamados sobre arquivos e integrações se resume a poucas perguntas: qual campo deste arquivo bancário de posição fixa está errado? Este CSV está mal formado ou é o conteúdo que está errado? O que esta consulta SQL devolveria?",
        "As respostas eram manuais: contar posições num editor de texto, abrir o arquivo numa planilha que o altera sem avisar, ou pedir para quem tem acesso ao banco. Lento, sujeito a erro — e alguns desses arquivos têm dado pessoal que não deveria ser enviado para lugar nenhum."
      ],
      decisions: [
        {
          title: "O processamento de arquivos fica no navegador",
          body: "Os validadores processam CNAB e CSV localmente, sem enviar os arquivos a um servidor. Funcionalidades que dependem de serviços externos, como consultas DNS ou IA, têm um fluxo separado."
        },
        {
          title: "Sem framework e sem build",
          body: "HTML, CSS e ES modules puros. As ferramentas são formulário mais processamento local; um framework traria um build para quebrar e estado para gerenciar. O preço: não há compilador, então `node --check` roda em todo arquivo no CI."
        },
        {
          title: "Um motor para todos os bancos",
          body: "A diferença entre bancos é tabela, não algoritmo. Um motor genérico de posição fixa lê e gera os arquivos; cada banco é um arquivo de configuração. O motor não assume o tamanho do registro, e por isso um layout de 600 posições também o reaproveita."
        },
        {
          title: "Duas perguntas, dois módulos",
          body: "O validador de CSV separa “o arquivo está bem formado?” (um parser RFC 4180 de verdade) de “o conteúdo está certo?” (as regras). Separar por `;` quebraria qualquer endereço entre aspas com ponto e vírgula — caso comum, não exceção."
        },
        {
          title: "Medir o contraste, não olhar",
          body: "Um script abre cada página nos dois temas e mede o contraste do que está de fato pintado. Ele achou o que a captura de tela escondia: o laranja da marca dava 4,27 como texto sobre a areia (o mínimo é 4,5), e o branco fixo em cima dele reprovava em 23 botões no tema escuro. A correção virou regra de paleta: todo acento tem uma cor de preenchimento e outra de texto."
        }
      ],
      result: [
        "Ferramentas públicas de CNAB 240/400, CSV, SQL, massa de testes, edição web, simulação SOAP e rede, no ar em arriba.jm.dev.br.",
        "339 testes automatizados de lógica passaram em 22/12/2026, além da conferência de contraste.",
        "16 decisões de arquitetura registradas como ADRs, cada uma com a alternativa que foi rejeitada.",
        "Uma API privada em Node.js para o pouco que precisa de servidor, com login por cookie HttpOnly — nenhum segredo no site público."
      ],
      next: "Transformar os validadores mais usados numa API documentada e levar o chat com IA dos visitantes para o servidor, para a chave do provedor nunca morar no navegador."
    }
  },

  "mfj-erp": {
    en: {
      summary:
        "A small meal-prep kitchen was running on WhatsApp threads, notebooks and loose spreadsheets. MFJ ERP puts the day on one screen: what to cook, what to deliver and what is still to be paid, plus a menu customers can order from.",
      problem: [
        "MFJ cooks home-style meals for a residential complex and its neighbourhood. Orders arrived as chat messages, the monthly menu was rebuilt by hand, and nobody could say at a glance how many portions to cook, what to buy or who had already paid.",
        "The constraints were real ones: a team with little time and different roles, customer data covered by Brazil's LGPD, and a budget close to zero for hosting."
      ],
      decisions: [
        {
          title: "One Worker, no server to maintain",
          body: "A single Cloudflare Worker serves the public menu, the management area and the API. Data lives in D1 (SQLite) and files in a private R2 bucket, so there is no machine to patch and the hosting cost stays near zero."
        },
        {
          title: "Business rules as pure functions",
          body: "Recipe costing, stock deduction, lot expiry, cash flow, time per order stage and the monthly report are plain modules with no UI or database inside. They are unit tested on their own, and the screens only call them."
        },
        {
          title: "The server decides, not the screen",
          body: "Role permissions (Admin, Front desk, Kitchen) are checked by the API, not just hidden in the menu. Online orders take their price from the database, never from the browser, and are rate-limited per IP."
        },
        {
          title: "Changes leave a trail",
          body: "Moving an order forward is one tap. Editing or cancelling one asks for a reason and a confirmation, and the order history keeps who did it and when. With personal logins, the name comes from the session and cannot be picked."
        },
        {
          title: "Built for the people using it",
          body: "Plain Portuguese, animated help on every screen, a go-live checklist that points at what is missing, a team manual, and an installable app for the kitchen phone."
        }
      ],
      result: [
        "In daily use at mfj.jm.dev.br: public menu with online ordering, and a private management area.",
        "Order flow from Received to Delivered with time-in-stage alerts, a prefilled WhatsApp message per stage, and a monthly report with average time per stage, on-time rate and cancellations by reason.",
        "Automated business-rule checks passed; the browser suite (Playwright) reported 40 passed and 27 skipped on December 15, 2026. The CI also checks types, lint and the production build.",
        "Automatic daily backups to private storage, with a documented restore script."
      ],
      next: "Integrated invoicing once the tax setup is settled with the accountant, and online payment at checkout."
    },
    pt: {
      summary:
        "Uma marmitaria caseira funcionava com conversas de WhatsApp, cadernos e planilhas soltas. O MFJ ERP põe o dia numa tela só: o que produzir, o que entregar e o que falta receber, mais um cardápio em que o cliente já faz o pedido.",
      problem: [
        "A MFJ faz comida caseira para um condomínio e a vizinhança. Os pedidos chegavam por mensagem, o cardápio do mês era montado à mão, e ninguém sabia de relance quantas porções produzir, o que comprar ou quem já tinha pago.",
        "As restrições eram reais: uma equipe com pouco tempo e funções diferentes, dados de clientes protegidos pela LGPD e orçamento de hospedagem perto de zero."
      ],
      decisions: [
        {
          title: "Um Worker, nenhum servidor para manter",
          body: "Um único Cloudflare Worker entrega o cardápio público, a gestão e a API. Os dados ficam no D1 (SQLite) e os arquivos num bucket R2 privado: não há máquina para atualizar e o custo de hospedagem fica perto de zero."
        },
        {
          title: "Regras de negócio em funções puras",
          body: "Custo da ficha técnica, baixa de estoque, validade por lote, fluxo de caixa, tempo por etapa do pedido e o relatório do mês são módulos sem tela e sem banco dentro. Têm testes próprios, e as telas só os chamam."
        },
        {
          title: "Quem decide é o servidor, não a tela",
          body: "As permissões por papel (Administração, Atendimento, Cozinha) são conferidas na API, não só escondidas no menu. O pedido pelo site pega o preço do banco, nunca do navegador, e tem limite de envios por IP."
        },
        {
          title: "Mudança deixa rastro",
          body: "Avançar um pedido é um toque. Alterar ou cancelar pede motivo e confirmação, e o histórico guarda quem fez e quando. Com acesso pessoal, o nome vem da sessão e não dá para escolher outro."
        },
        {
          title: "Feito para quem usa",
          body: "Português simples, ajuda animada em cada tela, um checklist de “antes de usar” que aponta o que falta, manual da equipe e app instalável no celular da cozinha."
        }
      ],
      result: [
        "Em uso diário em mfj.jm.dev.br: cardápio público com pedido pelo site e uma área de gestão privada.",
        "Fluxo de pedidos do Recebido ao Entregue com alerta de tempo por etapa, mensagem pronta no WhatsApp a cada etapa e relatório do mês com tempo médio por etapa, entregas no horário e cancelamentos por motivo.",
        "Os testes automatizados das regras de negócio passaram; a suíte de navegador (Playwright) registrou 40 aprovados e 27 não executados em 15/12/2026. O CI também verifica tipos, lint e build de produção.",
        "Backup automático diário em armazenamento privado, com script de restauração documentado."
      ],
      next: "Emissão de nota fiscal integrada, depois de definido o enquadramento com o contador, e pagamento online no pedido pelo site."
    }
  },

  "arriba-jump": {
    en: {
      summary:
        "A course challenge — make a character jump over pipes — that I kept building until it became my own game: original character, six São Paulo scenes, five playable colleagues and an ending on the beach.",
      problem: [
        "The starting point was a guided exercise: one sprite, one obstacle, one CSS animation. It taught the basics, but it was someone else's game, and it fell apart on small screens because of fixed widths and heights.",
        "The goal I set: a complete game I could hand to friends from work — no engine, no framework, playable on a phone — and a codebase I could keep extending without it turning into one giant file."
      ],
      decisions: [
        {
          title: "Canvas, not DOM animation",
          body: "Moving from CSS animations to a canvas game loop gave control over timing, collision and drawing order, and made the game behave the same at any screen size."
        },
        {
          title: "One module per responsibility",
          body: "About 3,000 lines of JavaScript split into 16 modules: input, physics, obstacles, collision, scenes, characters, leaderboard, audio, game loop. Adding a scene or an obstacle is one image plus one line in a list."
        },
        {
          title: "Tunable numbers live in one file",
          body: "Jump strength, speed, lives and the number of obstacles to win sit in `config.js`. Balancing the game is editing numbers, not hunting through logic."
        },
        {
          title: "No backend for the leaderboard",
          body: "The Hall of Fame is stored in the browser, with monthly, all-time and best-run rankings. To move it between computers, it exports and imports a plain text file — a real need solved without a server or accounts."
        },
        {
          title: "Lighter art, same look",
          body: "Artwork is converted from PNG to WebP by a small Python tool kept in the repo, so new art goes through the same step every time."
        }
      ],
      result: [
        "Live at arriba-jump.jm.dev.br, playable with keyboard, mouse or touch.",
        "Campaign and endless modes, optional rising difficulty, three lives with invulnerability frames.",
        "Five playable characters, each with its own animations and ending, plus a hidden unlock.",
        "Interface in Portuguese, English, Spanish and French; sound effects generated in code."
      ],
      next: "An online leaderboard behind the Arriba API, and automated tests for the collision and scoring rules."
    },
    pt: {
      summary:
        "Um desafio de curso — fazer um personagem pular canos — que continuei construindo até virar um jogo meu: personagem original, seis cenários de São Paulo, cinco colegas jogáveis e um final na praia.",
      problem: [
        "O ponto de partida foi um exercício guiado: um sprite, um obstáculo, uma animação em CSS. Ensinou o básico, mas era o jogo de outra pessoa — e quebrava em tela pequena por causa de largura e altura fixas.",
        "A meta que defini: um jogo completo para entregar aos colegas de trabalho — sem engine, sem framework, jogável no celular — e um código que eu pudesse continuar ampliando sem virar um arquivo gigante."
      ],
      decisions: [
        {
          title: "Canvas, não animação de DOM",
          body: "Trocar as animações de CSS por um laço de jogo em canvas deu controle sobre tempo, colisão e ordem de desenho, e fez o jogo se comportar igual em qualquer tamanho de tela."
        },
        {
          title: "Um módulo por responsabilidade",
          body: "Cerca de 3.000 linhas de JavaScript em 16 módulos: entrada, física, obstáculos, colisão, cenários, personagens, placar, áudio, laço do jogo. Acrescentar cenário ou obstáculo é uma imagem e uma linha numa lista."
        },
        {
          title: "Os números ajustáveis moram num arquivo só",
          body: "Força do pulo, velocidade, vidas e quantos obstáculos para vencer ficam em `config.js`. Equilibrar o jogo é mudar número, não caçar lógica."
        },
        {
          title: "Placar sem backend",
          body: "O Hall da Fama fica no navegador, com classificação do mês, de todos os tempos e de recordes. Para levar de um computador a outro, ele exporta e importa um arquivo de texto — uma necessidade real resolvida sem servidor nem conta."
        },
        {
          title: "Arte mais leve, mesma aparência",
          body: "As artes são convertidas de PNG para WebP por uma ferramenta pequena em Python que fica no repositório, para toda arte nova passar pelo mesmo passo."
        }
      ],
      result: [
        "No ar em arriba-jump.jm.dev.br, jogável com teclado, mouse ou toque.",
        "Modos Campanha e Infinito, dificuldade crescente opcional, três vidas com tempo de invulnerabilidade.",
        "Cinco personagens jogáveis, cada um com animações e final próprios, e um desbloqueio secreto.",
        "Interface em português, inglês, espanhol e francês; efeitos sonoros gerados por código."
      ],
      next: "Um placar online pela Arriba API e testes automatizados das regras de colisão e pontuação."
    }
  },

  "nutri-jm": {
    "en": {
      "summary": "Nutri JM is an offline-first nutrition journal. It brings meal planning, macro tracking and a shopping list into one installable app, without an account or a server receiving those records.",
      "problem": [
        "I wanted to log meals and consult a Brazilian food database on my phone, even with a spotty connection. Spreadsheets made it hard to keep portions, totals and shopping lists in sync."
      ],
      "decisions": [
        {
          "title": "Keep the journal on the device",
          "body": "Records are stored in the browser. A service worker caches the app after the first visit. The app does not encrypt its local storage or backups, so the export should be treated as a private file."
        },
        {
          "title": "Separate the math from the screens",
          "body": "Calculations and validation are plain JavaScript modules that can be tested without a browser. Food search uses the Brazilian TACO table and leaves missing values unknown rather than guessing."
        },
        {
          "title": "Validate before restoring",
          "body": "A JSON backup is checked before it replaces local records. Automated browser tests cover narrow viewports, accessibility checks and loading offline."
        }
      ],
      "result": [
        "An installable web app built with HTML, CSS and JavaScript, without a runtime framework. Version 1.0.0 is published on GitHub; 96 automated logic tests passed and offline reopening was verified on Chromium and an iPhone.",
        "Meal planning, food search, daily macro totals, body measurements and a shopping list available together."
      ],
      "next": "Keep testing backup export and restore across browsers with fictitious data."
    },
    "pt": {
      "summary": "O Nutri JM reúne planejamento de refeições, acompanhamento de macros e lista de compras em um app instalável que funciona offline, sem conta e sem enviar esses registros a um servidor.",
      "problem": [
        "Eu queria registrar refeições e consultar uma tabela brasileira de alimentos pelo celular, mesmo com uma conexão instável. Na planilha, porções, totais e lista de compras ficavam separados."
      ],
      "decisions": [
        {
          "title": "Manter o diário no aparelho",
          "body": "Os registros ficam no navegador. Um service worker guarda os arquivos do app após o primeiro acesso. O app não criptografa o armazenamento local nem os backups, então a exportação deve ser tratada como um arquivo privado."
        },
        {
          "title": "Separar os cálculos das telas",
          "body": "Os cálculos e a validação ficam em módulos JavaScript que podem ser testados sem navegador. A busca usa a tabela brasileira TACO e não inventa valores nutricionais ausentes."
        },
        {
          "title": "Validar antes de restaurar",
          "body": "O backup em JSON é conferido antes de substituir os registros locais. Testes automatizados no navegador verificam telas estreitas, acessibilidade e abertura offline."
        }
      ],
      "result": [
        "App web instalável, feito com HTML, CSS e JavaScript, sem framework em execução. A versão 1.0.0 foi publicada no GitHub; 96 testes automatizados de lógica passaram e a reabertura offline foi validada no Chromium e no iPhone.",
        "Planejamento de refeições, busca de alimentos, totais de macros, medidas corporais e lista de compras no mesmo lugar."
      ],
      "next": "Continuar testando a exportação e a restauração de backups entre navegadores com dados fictícios."
    }
  },

  "focus-jm": {
    "en": {
      "summary": "Focus JM is a deliberately small Pomodoro timer built to work in a browser tab or as a Notion embed. Its main engineering challenge is keeping the clock correct when the browser slows down background timers.",
      "problem": [
        "A focus timer needs to count elapsed time reliably, including when the user switches tabs or opens it inside a Notion page. Simply subtracting one second on every callback would let those delays accumulate."
      ],
      "decisions": [
        {
          "title": "Use a deadline, not a tick counter",
          "body": "The timer stores the timestamp at which the current phase ends, then calculates the time remaining from the clock. Missed phase transitions are processed against their original deadlines when the tab becomes active again."
        },
        {
          "title": "Separate time logic from the interface",
          "body": "The timer is a pure JavaScript module with an injected current timestamp. The UI handles controls, announcements and storage; the logic can be tested without a browser or a real 25-minute wait."
        },
        {
          "title": "Keep the embed small and private",
          "body": "No login, backend or runtime dependencies. The daily completion count uses localStorage, with a fallback if storage is unavailable. The content security policy restricts resources to the same site while intentionally allowing framing for Notion."
        }
      ],
      "result": [
        "The v1.0.0 release includes automatic 25-minute focus and 5-minute break phases, start, pause, reset and a daily completion count.",
        "12 automated unit tests cover elapsed time, pause and resume, phase transitions, recovery from an hour in a background tab, formatting and daily counter validation."
      ],
      "next": "Keep the fixed 25/5 scope until real use identifies a worthwhile improvement; verify the Notion embed and keyboard interaction when browsers change."
    },
    "pt": {
      "summary": "O Focus JM é um timer Pomodoro propositalmente pequeno, feito para rodar numa aba do navegador ou incorporado ao Notion. O principal desafio técnico é manter a contagem correta quando o navegador desacelera os timers em segundo plano.",
      "problem": [
        "Um timer de foco precisa contar o tempo decorrido com precisão, inclusive quando a pessoa muda de aba ou abre o app dentro de uma página do Notion. Apenas descontar um segundo a cada chamada faria os atrasos se acumularem."
      ],
      "decisions": [
        {
          "title": "Usar a hora final, não contar tiques",
          "body": "O timer guarda a hora em que a fase atual termina e calcula o restante a partir do relógio. As transições perdidas são processadas com base nas horas finais originais quando a aba volta a ficar ativa."
        },
        {
          "title": "Separar a lógica de tempo da interface",
          "body": "A regra do timer fica num módulo JavaScript puro que recebe a hora atual como parâmetro. A interface cuida dos controles, avisos e armazenamento; a lógica pode ser testada sem navegador e sem esperar 25 minutos."
        },
        {
          "title": "Manter o embed pequeno e privado",
          "body": "Sem login, backend ou dependências de execução. O contador diário usa localStorage e o timer continua funcionando se o armazenamento estiver indisponível. A política de segurança restringe recursos à própria origem e permite o enquadramento propositalmente para o Notion."
        }
      ],
      "result": [
        "A versão v1.0.0 inclui fases automáticas de 25 minutos de foco e 5 de pausa, início, pausa, reinício e contador diário de ciclos concluídos.",
        "12 testes unitários automatizados cobrem tempo decorrido, pausa e retomada, transições de fase, recuperação de uma hora em segundo plano, formatação e validação do contador diário."
      ],
      "next": "Manter o escopo fixo de 25/5 até que o uso real justifique uma melhoria; verificar o embed do Notion e a navegação por teclado conforme os navegadores evoluem."
    }
  }
};
