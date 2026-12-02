/* Revisão aprofundada 01, 30/11/2026. Textos originais, referências por lição; exemplos e metas didáticos, sem teste no jogo. */
const deepSources={
  "official": [
    "Guia oficial de introdução",
    "https://www.ageofempires.com/news/quickstart-guide-age-of-empires-iv/"
  ],
  "patch": [
    "Patch 17.0.12260 (03/11/2026)",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/"
  ],
  "keys": [
    "Suporte oficial: atalhos remapeáveis",
    "https://support.ageofempires.com/hc/en-us/articles/7473968190356-Fully-Remappable-Keys"
  ],
  "economy": [
    "Layla Coach: produção de aldeões e economia (17.0)",
    "https://laylacoach.com/learn/start/villager-production"
  ],
  "build": [
    "Layla Coach: leitura e adaptação de build orders (17.0)",
    "https://www.laylacoach.com/learn/start/build-order-basics"
  ],
  "english": [
    "Página oficial dos Ingleses",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/english/"
  ],
  "englishGuide": [
    "Layla Coach: guia inglês, 13/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-english"
  ],
  "counter": [
    "Layla Coach: dano, armadura e counters (17.0)",
    "https://www.laylacoach.com/learn/mechanics/unit-counters-explained"
  ],
  "army": [
    "Layla Coach: controle do exército e melhorias",
    "https://www.laylacoach.com/learn/mechanics/army-control"
  ],
  "reading": [
    "Layla Coach: leitura de composição inimiga",
    "https://www.laylacoach.com/learn/mechanics/reading-enemy-army"
  ],
  "data": [
    "AoE4 World: documentação dos dados e unidades",
    "https://data.aoe4world.com/"
  ]
};
const deepLessons=[
  {
    "title": "Seu primeiro minuto: aprender a controlar o jogo",
    "objective": "Sair do tutorial sabendo iniciar uma partida terrestre convencional de Ingleses sem depender de alguém no Discord.",
    "essential": [
      "Centro urbano (TC): fabrica trabalhadores. Mantenha a fila ativa.",
      "Aldeões: coletam recursos e constroem. Explorador (scout): encontra ovelhas, recursos e inimigos.",
      "Aprenda a selecionar, emitir ordens e voltar ao TC antes de pensar em combate."
    ],
    "sections": [
      [
        "1. Configure o ambiente",
        "Crie uma partida personalizada contra IA fácil, com uma civilização conhecida, mapa terrestre e recursos iniciais padrão. Não escolha modo nômade, início em era avançada ou recursos abundantes para o primeiro exercício: essas configurações mudam a lógica da abertura. Jogue em teclado e mouse, se disponível. O tutorial Mission Zero ensina ações básicas; os desafios Arte da Guerra oferecem exercícios separados de economia e combate. [official]"
      ],
      [
        "2. Entenda o que está vendo",
        "A barra de recursos mostra o estoque disponível, não sua renda por minuto. O indicador populacional mostra quantas vagas você ocupa e o limite atual. A fila do edifício selecionado indica o que está sendo produzido; a fila não significa que uma unidade já existe. O minimapa mostra a posição relativa das bases, unidades e regiões exploradas. Uma área já explorada pode continuar encoberta pela névoa de guerra: você conhece o terreno, mas não necessariamente o exército presente ali."
      ],
      [
        "3. Aprenda a comandar",
        "Selecione um aldeão com clique esquerdo; clique direito em uma ovelha, árvore, mina ou posição para ordenar a ação apropriada. Arraste uma caixa para selecionar várias unidades; evite selecionar o explorador junto com trabalhadores ao atribuir tarefas. Para construir, selecione um aldeão, escolha o edifício no menu de construção e indique posição válida. Confira se ele realmente começou a construir; depois devolva-o à coleta. Teste também o comando parar, a seleção de aldeões ociosos e o abrigo em edifícios capazes de guarnecer unidades."
      ],
      [
        "4. Quatro recursos, quatro problemas",
        "Alimento mantém aldeões e muitas unidades militares. Madeira financia casas, campos de coleta e diversos edifícios e soldados. Ouro habilita avanços, tecnologias e tropas mais caras. Pedra costuma financiar expansões e fortificações. Isso não significa que todos devam coletar os quatro recursos desde o início: se seu plano não requer pedra, os mineiros nessa tarefa podem estar atrasando alimento ou madeira. O recurso certo é aquele necessário ao próximo investimento."
      ],
      [
        "5. Da primeira era à vitória",
        "Na Idade das Trevas, estabeleça a economia e explore. Na Feudal, abre-se a possibilidade de composições militares mais completas; Castelos amplia tecnologias e tropas, e Imperial oferece opções finais de melhorias e cerco. O avanço geralmente exige pagar recursos e concluir um marco, com variações por civilização. Nas regras convencionais, destruição de marcos, controle dos locais sagrados e maravilha são caminhos de vitória; confira quais estão habilitados na sala. Uma era mais alta não é uma vitória por si só. [official]"
      ],
      [
        "6. O primeiro minuto, sem pressa",
        "No início, selecione o TC e enfileire um aldeão. Envie os trabalhadores às ovelhas próximas; construa uma casa antes de atingir o limite. Dê ao explorador uma rota curta e confira o TC novamente. Você não precisa olhar o explorador enquanto ele percorre todo o caminho. Quando a casa terminar, devolva o construtor à coleta. Se um aldeão ficar parado, resolva a ociosidade antes de abrir outro menu. A meta é estabelecer uma rotina, não bater recorde."
      ]
    ],
    "table": {
      "headers": [
        "Sinal na interface",
        "Interpretação",
        "Ação"
      ],
      "rows": [
        [
          "População no limite",
          "Fila pode ficar bloqueada",
          "Construir infraestrutura populacional"
        ],
        [
          "TC sem fila",
          "Crescimento econômico parado",
          "Verificar alimento e produzir"
        ],
        [
          "Aldeão ocioso",
          "Renda perdida",
          "Reatribuir tarefa"
        ],
        [
          "Recurso longe do depósito",
          "Mais tempo de caminhada",
          "Avaliar campo de coleta próximo"
        ],
        [
          "Névoa sobre a base inimiga",
          "Informação desatualizada",
          "Explorar novamente com segurança"
        ]
      ]
    },
    "mission": [
      "Complete o tutorial se nunca jogou.",
      "Inicie uma partida e execute o primeiro minuto três vezes, sem preocupação com vitória.",
      "Na terceira tentativa, jogue até 3:00. Verifique se há fila ativa, população disponível, explorador em movimento e trabalhadores com tarefas."
    ],
    "criterion": "Conseguir explicar o que cada elemento da interface representa e iniciar a partida sem consultar o tutorial. O objetivo não é terminar a Feudal.",
    "quiz": [
      {
        "q": "Você seleciona seis aldeões para alimento, mas depois de construir a casa percebe que um está parado. O scout está encontrando ovelhas. Qual correção é mais direta?",
        "a": [
          "Enviar o trabalhador ocioso de volta à coleta e deixar o scout continuar.",
          "Cancelar a rota do scout para levar todos os aldeões ao ouro.",
          "Construir outra casa imediatamente."
        ],
        "correct": 0,
        "why": [
          "Correto. Resolva a perda de renda sem interromper uma tarefa útil.",
          "O problema não é a rota do scout nem a distribuição inteira da economia.",
          "Outra casa pode ser útil depois; não resolve o aldeão parado."
        ]
      },
      {
        "q": "Você explorou a base rival há três minutos. Não vê tropas no minimapa. O que pode concluir?",
        "a": [
          "O inimigo ainda não possui exército.",
          "O terreno é conhecido, mas a posição atual das tropas exige nova observação.",
          "Pode enviar todo o exército sem manter defesa."
        ],
        "correct": 1,
        "why": [
          "A ausência de visão atual não é prova de ausência de tropas.",
          "Correto. Névoa de guerra diferencia exploração de visão atual.",
          "A falta de informação aumenta, não reduz, o risco."
        ]
      }
    ],
    "refs": [
      "official",
      "keys",
      "patch"
    ]
  },
  {
    "title": "Economia: o fluxo que financia a guerra",
    "objective": "Entender por que trabalhadores, filas, distribuição e segurança econômica decidem partidas mesmo sem uma batalha.",
    "essential": [
      "Produza trabalhadores de forma contínua no começo; não deixe o TC parado por esquecimento.",
      "Distribua aldeões conforme o próximo gasto, não por proporção fixa.",
      "Diferencie recurso reservado para um objetivo de recurso parado sem plano."
    ],
    "sections": [
      [
        "1. Estoque não é renda",
        "Imagine dois jogadores com 500 de alimento. Um coleta 300 por minuto e gasta 250; o outro coleta 80 e gasta 250. Ambos têm estoque igual agora, mas o segundo ficará sem alimento. A economia é um fluxo: entradas sustentam as saídas. Se gastar apenas quando houver estoque, você reage tarde; se dimensionar a renda conforme as filas, consegue produzir continuamente. Use essa lógica para toda decisão de alocação."
      ],
      [
        "2. A conta mais importante",
        "Na referência genérica, um aldeão custa 50 de alimento e leva 20 segundos. Três aldeões por minuto exigem 150 de alimento/minuto apenas para manter um TC ativo. Existem exceções de civilização e melhorias. Se iniciar com seis aldeões e não houver interrupção nem mortes, o modelo produz 15 novos em cinco minutos, totalizando 21. Se o TC ficar ocioso por 60 segundos nesse intervalo, perde três ciclos completos e termina com 18. O prejuízo não se limita a três unidades: esses trabalhadores deixam de gerar renda ao longo da partida. [economy]"
      ],
      [
        "3. Quanto coletar de cada recurso?",
        "Não existe número mágico. Suponha uma taxa líquida hipotética de 40 recursos por aldeão/minuto: quatro coletores de alimento geram cerca de 160, suficiente no papel para um TC, mas sem margem relevante para tropas. Oito geram 320, permitindo aproximadamente 170 adicionais por minuto depois do TC. Se houver deslocamento ou trabalhadores construindo, a renda real cai. A taxa de 40 é usada para treinar raciocínio, não uma medição universal. Ao observar um déficit, ajuste a quantidade de trabalhadores ou o consumo; não simplesmente faça outro edifício que também ficará sem recursos."
      ],
      [
        "4. A geografia da coleta",
        "Aldeões carregam recursos até um depósito; o deslocamento, o congestionamento e o tempo de construir diminuem o fluxo. Posicione campos de madeira e mineração de maneira a reduzir a caminhada, mas considere o custo de reconstruir. Se um recurso estiver ameaçado, às vezes perder eficiência em uma fonte segura é preferível a manter coletores produtivos sob ataque. O scout deve encontrar a próxima fonte antes de a atual acabar. Faça ovelhas perto do TC e evite caçar animais distantes sem entender como proteger os trabalhadores."
      ],
      [
        "5. Reserve com propósito",
        "Acumular 400 alimento e 200 ouro para a Feudal é um plano válido. Acumular 600 madeira sem necessidade enquanto quartéis ficam parados por falta de alimento é um gargalo. Antes de gastar toda a reserva em tropas, pergunte se há uma ameaça imediata ou se o recurso está financiando um investimento que você consegue concluir em segurança. Melhorias econômicas só retornam ao longo do tempo: se você tem poucos trabalhadores afetados ou enfrenta um ataque, sua prioridade pode ser defesa."
      ],
      [
        "6. Um segundo TC é uma aposta",
        "A referência genérica de investimento em TC adicional é 400 madeira e 300 pedra, com exceções. Ele aumenta a capacidade de produzir trabalhadores, não cria renda instantaneamente. Manter dois TCs exige cerca de 300 alimento/minuto só para trabalhadores sob o ciclo genérico, além de casas e proteção. Se investir 700 recursos enquanto o rival treina soldados, poderá ter menos defesa justamente quando precisa dela. A amortização matemática ignora ameaças, deslocamento de construtores e a diferença entre madeira, pedra e alimento. Use o laboratório econômico para ver a curva e o scouting para decidir se a aposta é segura. [economy]"
      ],
      [
        "7. Diagnostique em ordem",
        "Se uma fila parou: confira população, estoque do recurso exigido, existência de trabalhadores naquele recurso e segurança da coleta. Se a renda está sobrando: identifique se faltam edifícios, população, uma decisão militar ou se é uma reserva planejada. Se estiver perdendo trabalhadores, não compense apenas aumentando a produção: resolva a ameaça. Uma única correção causal costuma valer mais do que reorganizar toda a base."
      ]
    ],
    "table": {
      "headers": [
        "Minuto",
        "TC ativo desde o início",
        "Com 60 s acumulados de ociosidade"
      ],
      "rows": [
        [
          "2",
          "12",
          "9"
        ],
        [
          "5",
          "21",
          "18"
        ],
        [
          "8",
          "30",
          "27"
        ],
        [
          "10",
          "36",
          "33"
        ]
      ]
    },
    "tableNote": "Modelo de seis aldeões iniciais, ciclo de 20 s, sem perdas, bônus ou população bloqueada. Coluna de ociosidade supõe que os 60 s já ocorreram até o minuto 2.",
    "mission": [
      "Jogue até 10:00 com Ingleses e anote aldeões vivos aos minutos 5 e 10.",
      "No replay, conte momentos em que o TC ficou parado e identifique a causa de cada um.",
      "Repita duas vezes; na segunda corrija apenas a maior causa, na terceira mantenha essa correção durante uma pequena incursão."
    ],
    "criterion": "Reduzir a ociosidade em relação à tentativa inicial e conseguir explicar cada desvio do modelo, incluindo mortes ou bloqueios. Não exigir 36 aldeões quando a abertura real inclui outra condição.",
    "quiz": [
      {
        "q": "Seu TC precisa de 150 alimento/min. Você coleta 160 e quer adicionar tropas que consomem 120/min. Com coleta hipotética de 40 por aldeão/min, qual ajuste mínimo cobre a demanda no modelo?",
        "a": [
          "Adicionar dois coletores de alimento.",
          "Adicionar três coletores de alimento.",
          "Construir um segundo TC sem realocar ninguém."
        ],
        "correct": 1,
        "why": [
          "160 + 80 = 240; ainda faltam 30 para 270.",
          "Correto: 160 + 120 = 280, uma margem de 10 no modelo.",
          "O segundo TC aumentaria a demanda de alimento."
        ]
      },
      {
        "q": "Você tem madeira e pedra para um segundo TC. O scout vê duas estruturas militares e um ataque em formação. Qual escolha é melhor fundamentada?",
        "a": [
          "Construir o TC para garantir retorno futuro, independentemente da posição.",
          "Avaliar se a defesa existente suporta o ataque; se não, adiar ou reposicionar a expansão.",
          "Abandonar para sempre toda expansão."
        ],
        "correct": 1,
        "why": [
          "O retorno demora e o ataque pode destruir a expansão.",
          "Correto. É uma decisão condicional baseada na ameaça imediata.",
          "Sobreviver pode permitir expandir mais tarde."
        ]
      }
    ],
    "refs": [
      "economy",
      "build",
      "data",
      "patch"
    ]
  },
  {
    "title": "Atalhos e atenção: jogar em ciclos",
    "objective": "Executar macro e micro sem ficar preso a um único ponto da tela.",
    "essential": [
      "Configure quatro comandos: selecionar TC, treinar aldeão, localizar ociosos e selecionar grupos.",
      "Separe scout, linha de frente e retaguarda em grupos diferentes.",
      "Enquanto uma unidade caminha ou uma fila trabalha, volte sua atenção ao restante da partida."
    ],
    "sections": [
      [
        "1. O recurso invisível",
        "Você tem alimento, madeira, ouro, pedra e um quinto recurso: atenção. Enquanto observa três cavaleiros atravessarem o mapa, pode estar deixando o TC parar, um coletor morrer e uma casa faltar. O objetivo de uma tecla de atalho não é impressionar com ações por minuto; é reduzir a demora entre uma decisão e sua execução. Poucas ações úteis executadas no momento certo são melhores do que muitas ações redundantes."
      ],
      [
        "2. Configure antes de competir",
        "Abra as opções de controles e localize os comandos de seleção do centro urbano, aldeões ociosos, seleção de edifícios militares, grupos de controle, produção de aldeão e ataque-movimento. Os atalhos de PC podem ser remapeados; consulte o menu do jogo para sua configuração e idioma. Não confie numa lista antiga ou copie a configuração inteira de um profissional. Teste se há conflito entre teclas e escolha posições que sua mão alcance sem olhar. [keys]"
      ],
      [
        "3. Um arranjo de treino",
        "Como sugestão pessoal, use grupo 1 para linha de frente, 2 para arqueiros, 3 para cavalaria e 4 para scout. O comando para atribuir grupo e o de selecionar grupo devem ser conferidos nas opções. Evite adicionar aldeões ao grupo militar sem perceber. Para um primeiro exercício, nem sequer precisa dos grupos 1 a 3: pratique TC e scout. Após conseguir alternar os dois sem hesitar, acrescente grupos de combate."
      ],
      [
        "4. Ciclo de macro em dez segundos",
        "Não é um cronômetro obrigatório. Use como lembrete: TC ativo? População disponível? Trabalhador ocioso? Recurso faltando? Scout viu algo relevante? Exército ameaçado? Se não há urgência, resolva a primeira deficiência e retorne ao ciclo. Se aparecer combate ou incursão, interrompa o ciclo para a ameaça e depois volte a ele. Durante caminhada do exército, é possível revisar a base; durante um combate perigoso, não troque de tela por hábito cego."
      ],
      [
        "5. Ataque-movimento, foco e retirada",
        "Uma ordem de movimento prioriza deslocamento; ataque-movimento permite engajar alvos no caminho. Uma ordem de ataque direto pode fazer unidades perseguirem um alvo, expondo-as. Use foco de ataque para eliminar uma unidade valiosa quando isso não espalhar a formação; para recuar, dê ordem clara de movimento em direção segura. Confira a unidade selecionada antes de comandar. Treine também a diferença entre selecionar todos os militares e selecionar somente o grupo que realmente deve recuar."
      ],
      [
        "6. Treine alternância, não velocidade",
        "Faça cinco minutos de treino sem adversário pressionando: scout em movimento, TC ativo, uma casa quando necessária. Depois adicione uma pequena força militar e repita. Se perceber que olhar a luta faz perder aldeões, treine o ciclo com uma batalha pequena, recue se necessário e restaure a produção. Não aumente a dificuldade enquanto ainda perde o controle da seleção. A métrica é quantidade de erros evitados, não ações por minuto."
      ],
      [
        "7. Proteção durante o combate",
        "Antes de avançar, dê um destino inicial para reforços em lugar seguro. Se possível, mantenha produção militar acessível por atalhos. Em vez de olhar o combate continuamente, observe o momento em que inimigos ameaçam sua retaguarda e execute a manobra. Uma vez que o grupo esteja recuando para um local seguro, volte ao TC. Revise o replay e encontre a primeira vez em que abandonou completamente a economia por causa da luta."
      ]
    ],
    "table": {
      "headers": [
        "Comando a configurar",
        "Para que serve",
        "Teste"
      ],
      "rows": [
        [
          "Selecionar TC",
          "Acessar fila rapidamente",
          "Treinar aldeão sem navegar na câmera"
        ],
        [
          "Selecionar ocioso",
          "Restaurar coleta",
          "Localizar e reatribuir trabalhador"
        ],
        [
          "Grupo de controle",
          "Separar funções",
          "Mover scout sem mover exército"
        ],
        [
          "Ataque-movimento",
          "Engajar ao avançar",
          "Comparar com ordem simples"
        ],
        [
          "Selecionar produção",
          "Treinar reforços",
          "Criar unidade sem visitar edifício"
        ]
      ]
    },
    "mission": [
      "Abra as configurações e anote suas teclas de TC, ociosos, grupos e produção.",
      "Faça duas sessões de cinco minutos de TC + scout. Na segunda inclua construção de casas.",
      "Em uma terceira tentativa, separe duas classes militares em grupos e mova uma sem deslocar a outra."
    ],
    "criterion": "Conseguir emitir cinco ordens alternadas de economia e exploração sem procurar botões, e manter controle independente de dois grupos militares.",
    "quiz": [
      {
        "q": "Seus arqueiros estão caminhando e nada os ameaça. Seu TC está sem fila. Qual comportamento é melhor?",
        "a": [
          "Acompanhar toda a caminhada com a câmera até chegar.",
          "Selecionar TC, reiniciar a produção e retornar ao exército antes do contato.",
          "Selecionar todos os militares para aumentar a velocidade."
        ],
        "correct": 1,
        "why": [
          "A caminhada segura oferece uma janela para macro.",
          "Correto. Use o tempo morto do exército para manter a economia.",
          "Selecionar mais unidades não aumenta velocidade nem resolve a fila."
        ]
      },
      {
        "q": "Durante uma batalha, seus lanceiros e arqueiros estão no mesmo grupo. A cavalaria ameaça o flanco. O que o agrupamento separado permitiria?",
        "a": [
          "Mover os arqueiros para trás e manter a linha de lanças entre eles e a cavalaria.",
          "Dar ataque direto com todos contra o cavaleiro mais distante.",
          "Fazer as unidades ganharem dano adicional automaticamente."
        ],
        "correct": 0,
        "why": [
          "Correto. Controle independente permite manter a proteção.",
          "Uma perseguição pode desmontar a formação.",
          "Grupos não concedem bônus de atributo."
        ]
      }
    ],
    "refs": [
      "keys",
      "army",
      "official"
    ]
  },
  {
    "title": "Abertura inglesa: da intenção à primeira pressão",
    "objective": "Aprender uma abertura de arcos longos adaptável e entender o motivo de cada investimento.",
    "essential": [
      "O objetivo inicial é chegar à Feudal com economia ativa e produzir um pequeno exército protegido.",
      "Use o Salão do Conselho para arcos longos; quartel e lanceiros entram conforme a ameaça.",
      "Não confunda tempo-alvo de uma build com obrigação de atacar independentemente do scouting."
    ],
    "sections": [
      [
        "1. Escolha o plano, não apenas a civilização",
        "Ingleses são uma boa escola porque possuem uma economia alimentar acessível e ferramentas de defesa e ataque à distância. O Salão do Conselho acelera a produção de unidades de arquearia e, no 17.1, reduz em 10% o custo das unidades disponíveis nele; [auditPatch] a abertura aqui usa arcos longos. A alternativa Abadia dos Reis permite outro tipo de jogo, que não será misturado neste primeiro treino. Uma build order é uma sequência econômica para obter um resultado, e não uma lista rígida que ignora o rival. [english]"
      ],
      [
        "2. O investimento da Feudal",
        "Para a rota padrão inglesa, a Feudal exige 400 de alimento e 200 de ouro. Não gaste toda a renda em tropas antes disso, a menos que precise sobreviver. Reserve a primeira casa e o campo de mineração. O alimento precisa pagar a fila do TC e o avanço; o ouro é coletado para cumprir o requisito. Assim que iniciar o marco, você precisa preparar a economia que financiará a próxima fase, especialmente madeira para arcos longos, casas e quartel. [build]"
      ],
      [
        "3. Abra em eventos, não em segundos",
        "Comece com os seis trabalhadores nas ovelhas, um deles responsável por construir a casa em momento seguro e retornar. Coloque um aldeão na fila. Envie os dois primeiros novos ao ouro e construa campo de mineração; os próximos reforçam alimento. Quando atingir 400/200, use cerca de quatro trabalhadores para construir o Salão do Conselho. Direcione novos aldeões à madeira e ajuste os mineradores se o ouro não for necessário de imediato. Este é um roteiro didático adaptado de uma abertura comunitária; o teste exato ainda precisa ser feito dentro do jogo."
      ],
      [
        "4. Seus primeiros soldados",
        "Arco longo é uma unidade de alcance elevado que custa, como referência fora de descontos específicos de produção, 40 alimento e 50 madeira. Cinco arcos custam 200 alimento e 250 madeira. Dois lanceiros genéricos de 60 alimento e 20 madeira custam 120 alimento e 40 madeira. Logo o pacote sem desconto soma 320 alimento e 290 madeira. No 17.1, cinco arcos no Salão com desconto de 10% custam nominalmente 180 alimento e 225 madeira; somando dois lanceiros de quartel, o pacote passa a 300 alimento e 265 madeira. [auditPatch] Confira a fila real e reserve casas, edifícios e melhorias à parte. Este cálculo mostra por que mandar todos os novos trabalhadores ao ouro durante a transição pode sabotar sua primeira pressão. [englishGuide] [reading]"
      ],
      [
        "5. Qual é um bom tempo?",
        "Guias comunitários de referência relatam aberturas padrão com início de construção do marco aproximadamente entre 2:10 e 2:35 e Feudal aproximadamente entre 3:40 e 4:22; a abertura inglesa de arcos longos mira perto de 4:00. Para um iniciante, primeiro consiga concluir o marco sem parar deliberadamente o TC por um recorde de tempo. Compare suas próprias três últimas tentativas em mapa semelhante. Se chegou tarde, investigue ovelhas, distância da mina, trabalhadores ociosos e distribuição. A chegada rápida não significa que seu exército já esteja pronto. [build] [englishGuide]"
      ],
      [
        "6. A primeira saída depende do scout",
        "Se houver estábulo ou cavaleiros, prepare lanceiros antes de expor arcos longos; se houver infantaria blindada, não acumule arqueiros automaticamente. Se o adversário coleta muita pedra, investigue a expansão. Se não há alvo seguro, fique fora do alcance do TC e busque informação. Arcos longos atacam coletores vulneráveis, mas são lentos e podem perder a retirada se a cavalaria chegar pelo flanco. Sua primeira missão não é destruir a base: é chegar, ameaçar e sair com força preservada."
      ],
      [
        "7. O minuto oito é uma decisão",
        "Você causou dano e o rival mal consegue repor tropas? Reforce a pressão se puder fazê-lo sem sacrificar a economia. Encontrou fortificação e blindados? Pare de investir na composição que perdeu eficiência; prepare alternativa de unidades ou avanço a Castelos se seguro. O rival ataca sua base? Recolha coletores ameaçados e preserve o caminho de retirada. A abertura termina quando as decisões passam a depender do estado real da partida, não quando um cronômetro toca."
      ]
    ],
    "table": {
      "headers": [
        "Marco de execução",
        "Objetivo",
        "Se atrasar"
      ],
      "rows": [
        [
          "Início",
          "TC ativo, ovelhas e scout",
          "Corrigir seleção e fila"
        ],
        [
          "Primeiros aldeões",
          "Ouro e alimento para o marco",
          "Conferir mineração e distância"
        ],
        [
          "400 F / 200 G",
          "Iniciar marco Feudal",
          "Verificar renda e ociosidade"
        ],
        [
          "Transição",
          "Madeira, quartel e população",
          "Corrigir gargalo de madeira"
        ],
        [
          "Feudal",
          "Primeiros arcos e defesa",
          "Adaptar unidades ao scout"
        ],
        [
          "Primeira pressão",
          "Ameaçar alvo exposto e retirar",
          "Não atacar sem rota segura"
        ]
      ]
    },
    "mission": [
      "Use o treinador de abertura em três partidas terrestres contra IA fácil, reiniciando aos sete minutos.",
      "Registre tempo de início do marco, conclusão da Feudal, primeiro arco e primeiro lanceiro quando necessário.",
      "Faça duas tentativas adicionais contra IA que pressione; abandone a saída se houver ameaça sem resposta."
    ],
    "criterion": "Três aberturas consecutivas com distribuição coerente, população disponível, TC ativo a maior parte do tempo e capacidade de explicar uma adaptação. Tempos de fontes são referência, não exigência.",
    "quiz": [
      {
        "q": "Você terminou o Salão do Conselho, mas tem 320 de ouro e 10 de madeira. O TC funciona. Quer produzir arcos longos. Qual é o diagnóstico?",
        "a": [
          "O marco está errado e deve ser reconstruído.",
          "A renda está desalinhada com o custo das tropas; transfira parte dos mineradores à madeira.",
          "Precisa aumentar ainda mais o ouro para produzir arcos."
        ],
        "correct": 1,
        "why": [
          "O marco permite a produção pretendida; o problema é o fluxo de recursos.",
          "Correto. A madeira é um gargalo da composição escolhida.",
          "Arcos longos não exigem ouro no custo-base."
        ]
      },
      {
        "q": "Você tem cinco arcos longos, nenhum lanceiro e viu cavaleiros inimigos saindo de um estábulo. O rival parece ter pouca defesa no ouro. O que fazer?",
        "a": [
          "Atacar o ouro imediatamente e torcer para os cavaleiros não voltarem.",
          "Fazer defesa anticavalaria e reavaliar o alvo antes de comprometer arcos longos.",
          "Cancelar todos os arcos e nunca mais usar unidades à distância."
        ],
        "correct": 1,
        "why": [
          "O alvo pode ser bom, mas o risco de interceptação é alto.",
          "Correto. Preserve a composição e adapte sua proteção.",
          "Uma mudança de escolta pode bastar; não é necessário descartar a estratégia."
        ]
      }
    ],
    "refs": [
      "english",
      "englishGuide",
      "build",
      "reading",
      "patch"
    ]
  },
  {
    "title": "Combate: counters, armadura e controle",
    "objective": "Escolher a composição adequada e movimentá-la para obter trocas favoráveis, sem depender de decorar todas as unidades.",
    "essential": [
      "Identifique o tipo de unidade: montada, leve à distância, infantaria leve ou blindada.",
      "Lanceiros contra cavalaria; arqueiros contra infantaria leve; cavalaria leve contra arqueiros; besteiros contra pesados.",
      "Escolha a batalha pelo valor e posicionamento, não apenas pela contagem."
    ],
    "sections": [
      [
        "1. O que um counter realmente significa",
        "Counter é uma resposta vantajosa, não uma vitória automática. Algumas unidades têm bônus de dano contra classes específicas. Outras obtêm vantagem por alcance, mobilidade ou armadura. Um lanceiro é uma ameaça para um cavaleiro porque o bônus afeta unidades montadas; isso não garante que um único lanceiro vença qualquer cavaleiro em qualquer situação. Verifique as classes e melhorias na ficha da unidade. [counter]"
      ],
      [
        "2. Armadura e dano por golpe",
        "Em um exemplo didático, suponha ataque de 6 e armadura à distância de 3: o dano simples antes de outras regras seria 3 por golpe. Contra alvo sem armadura, seriam 6. Assim, aumentar o número de arqueiros pode não resolver eficientemente uma ameaça blindada; uma unidade com bônus contra pesados pode ser melhor. Não confunda dano por golpe com DPS (dano por segundo): cadência, alcance, tempo de aproximação e quantidade de unidades atacando mudam o resultado. Este exemplo ignora dano mínimo, habilidades, resistências especiais e outros modificadores."
      ],
      [
        "3. Compare recursos, não cabeças",
        "Referências genéricas de custo: lanceiro 60 alimento + 20 madeira, arqueiro 30 alimento + 50 madeira, cavaleiro pesado 140 alimento + 100 ouro, besteiro 80 alimento + 40 ouro. Dez lanceiros custam 800 recursos e três cavaleiros custam 720, mas os recursos não são intercambiáveis e velocidade/armadura são diferentes. Não conclua vencedor apenas com a soma. O exemplo ensina a reconhecer que perder um cavaleiro pode equivaler economicamente a perder várias unidades baratas. Confirme os custos da sua civilização e os descontos. [reading]"
      ],
      [
        "4. Faça uma força de duas funções",
        "Lanceiros protegem arqueiros de cavalaria. Arqueiros removem infantaria leve que ameaça a linha de frente. Cavalaria leve pode contornar a luta e atingir arqueiros isolados, mas se o inimigo tiver lanças, precisa buscar outra rota. Besteiros precisam de proteção contra tropas que fecham distância. Ao invés de adicionar um terceiro tipo por hábito, pergunte qual ameaça a composição atual não resolve e escolha a unidade que preenche a lacuna."
      ],
      [
        "5. Controle a geometria da luta",
        "Coloque a linha de frente entre a ameaça e a retaguarda; não deixe arqueiros caminhar na frente dos lanceiros. Use grupos de controle separados para recuar a retaguarda sem mover toda a proteção. Um gargalo pode impedir que cavalaria alcance todos os arqueiros, mas também pode prender seu próprio exército diante de dano em área. Se observar manganelas, espalhe a formação e preserve uma rota de retirada. Os diagramas deste site são esquemáticos, não uma previsão de colisão ou alcance."
      ],
      [
        "6. Microgerenciamento que importa",
        "Evite perseguição longa de um alvo móvel; enquanto seus soldados correm, deixam de proteger os coletores ou de causar dano útil. Concentre fogo quando eliminar uma unidade cara impedir que ela continue atacando, mas observe excesso de tiros em alvos quase mortos. Mova arqueiros entre ataques somente quando isso cria espaço; ordens excessivas podem impedir o disparo. Recuar cedo com tropas vivas é uma forma de preservar poder para um segundo confronto."
      ],
      [
        "7. Melhorias e fim da luta",
        "Antes de atacar, compare idade e melhorias de veterano/elite. Uma melhoria relevante pode alterar trocas próximas, mas não elimina um counter estrutural. Ao terminar, não comemore olhando o cadáver do exército inimigo: reponha perdas, confira os trabalhadores e explore a próxima posição. Se perder uma batalha, evite enviar uma unidade por vez para morrer; reúna reforços em local defendido. A meta de toda luta é conquistar uma vantagem estratégica, não maximizar o número de abates."
      ]
    ],
    "table": {
      "headers": [
        "Ameaça observada",
        "Resposta inicial",
        "Cuidado"
      ],
      "rows": [
        [
          "Cavalaria pesada",
          "Lanceiros; besteiros quando disponíveis",
          "Proteger flancos e coletores"
        ],
        [
          "Arqueiros e apoio leve",
          "Cavalaria leve; cerco adequado depois",
          "Investigar lanças antes de flanquear"
        ],
        [
          "Lanceiros",
          "Arqueiros",
          "Não carregar contra lanças"
        ],
        [
          "Homens de armas / blindados",
          "Besteiros ou counter especializado",
          "Feudal pode exigir recuo ou transição"
        ],
        [
          "Grupos de unidades à distância",
          "Manganelas quando disponíveis",
          "Proteger o próprio cerco"
        ]
      ]
    },
    "mission": [
      "Faça o desafio de combate básico da Arte da Guerra.",
      "Jogue uma partida com dois grupos (lanceiros e arcos longos). Em três encontros, posicione as lanças entre ameaça montada e arqueiros.",
      "Revise um confronto perdido: registre classes, custo aproximado, melhorias, posição, perdas e momento em que poderia recuar."
    ],
    "criterion": "Reconhecer quatro counters fundamentais sem consultar a tabela e preservar a retaguarda em uma luta de treino. Explicar a diferença entre vantagem de composição e vitória garantida.",
    "quiz": [
      {
        "q": "Seu adversário mistura cavaleiros e arqueiros. Você tem arcos longos e começou a produzir apenas lanceiros. O que precisa avaliar?",
        "a": [
          "Aumentar lanceiros indefinidamente, porque cavaleiros são a única ameaça.",
          "Manter anticavalaria e usar alcance ou outra resposta para impedir os arqueiros de eliminar suas lanças.",
          "Retirar todos os lanceiros e usar somente arcos longos."
        ],
        "correct": 1,
        "why": [
          "Arqueiros inimigos podem eliminar suas lanças e liberar os cavaleiros.",
          "Correto. A composição adversária possui dois papéis e exige resposta combinada.",
          "Isso expõe os arcos à cavalaria."
        ]
      },
      {
        "q": "Em um confronto, você tem mais unidades, mas o inimigo possui armadura e melhorias superiores. Seus arqueiros causam pouco dano. Qual ação é melhor?",
        "a": [
          "Atacar, porque quantidade garante vitória.",
          "Pesquisar qualquer melhoria e atacar imediatamente, mesmo sem mudar composição.",
          "Recuar se possível, identificar os blindados e preparar counters ou uma posição favorável."
        ],
        "correct": 2,
        "why": [
          "Quantidade não mede dano efetivo nem valor do exército.",
          "Uma melhoria pode ajudar, mas não garante superar blindagem ou desvantagem de composição.",
          "Correto. Preserve recursos e resolva a causa da ineficiência."
        ]
      }
    ],
    "refs": [
      "counter",
      "reading",
      "army",
      "data",
      "patch"
    ]
  }
];

/* Revisão aprofundada 02: lições 6–10, 30/11/2026. */
Object.assign(deepSources,{
  "scouting": [
    "Layla Coach: guia de scouting (patch 17.0)",
    "https://www.laylacoach.com/learn/start/scouting-guide"
  ],
  "raids": [
    "Layla Coach: defesa contra incursões",
    "https://www.laylacoach.com/learn/mechanics/defending-raids"
  ],
  "landmarks": [
    "Layla Coach: marcos e custos de avanço",
    "https://www.laylacoach.com/learn/mechanics/landmarks-guide"
  ],
  "relics": [
    "Layla Coach: relíquias e exceções por civilização",
    "https://www.laylacoach.com/learn/mechanics/relics-guide"
  ],
  "sacred": [
    "Layla Coach: locais sagrados",
    "https://www.laylacoach.com/learn/mechanics/sacred-sites"
  ],
  "siege": [
    "Layla Coach: unidades de cerco",
    "https://www.laylacoach.com/learn/mechanics/siege-guide"
  ],
  "siegedef": [
    "Layla Coach: defesa contra cerco",
    "https://www.laylacoach.com/learn/mechanics/defending-siege-pushes"
  ],
  "englishUnits": [
    "AoE4 World: unidades inglesas",
    "https://www.aoe4world.com/explorer/civs/english/units"
  ],
  "ram": [
    "AoE4 World: ariete",
    "https://www.aoe4world.com/explorer/units/battering-ram"
  ],
  "monastery": [
    "AoE4 World: mosteiro inglês",
    "https://www.aoe4world.com/explorer/civs/english/buildings/monastery"
  ],
  "dominion": [
    "World's Edge: introdução de Dominion (patch histórico 10.0.576)",
    "https://www.ageofempires.com/news/age-of-empires-iv-season-seven-update-10-0-576/"
  ],
  "rules": [
    "Suporte oficial: condições de vitória configuráveis",
    "https://support.ageofempires.com/hc/en-us/articles/4421721200532-Editing-a-Win-Condition"
  ]
});
deepLessons.push(...[
  {
    "title": "Scouting: transforme visão em decisões",
    "objective": "Descobrir o plano rival cedo o suficiente para preparar uma resposta, sem confundir sinais com certezas.",
    "essential": [
      "Procure ovelhas e recursos próximos; depois investigue marco, produção e coleta adversária.",
      "Toda observação precisa gerar uma hipótese, uma ação ou uma nova pergunta.",
      "Atualize a informação antes de atacar, expandir ou investir em outra era."
    ],
    "sections": [
      [
        "1. O que seu explorador realmente compra",
        "Scouting é inteligência, não turismo. Se você só descobre a cavalaria quando ela atinge os aldeões, ainda terá de construir o quartel, produzir lanceiros e deslocá-los. Informação antecipada cria tempo de preparação. Um scout vivo permite repetir observações; perdê-lo por tentar atravessar um TC elimina essa vantagem. A primeira regra é obter visão útil pelo menor risco possível. Um caminho ao redor da base costuma revelar mais do que uma entrada direta pelo centro."
      ],
      [
        "2. A primeira rota",
        "Explore a vizinhança do seu TC para trazer ovelhas e identificar madeira, ouro e alternativas de alimento. Faça circuitos que terminem perto da sua base para descarregar ovelhas quando necessário. Depois procure a posição inimiga pelo mapa, evitando defender uma rota fixa que ignore a geração real. Em aberturas terrestres convencionais, investigar o rival por volta do terceiro minuto é um ponto de partida útil, não uma obrigação universal. Se já há pressão na primeira era, a prioridade muda imediatamente. [scouting] [build]"
      ],
      [
        "3. Observe quatro categorias",
        "Primeiro: qual marco ou ala está em construção? Segundo: há quartel, estábulo ou arquearia, e onde? Terceiro: quantos trabalhadores parecem estar em madeira, ouro ou pedra? Quarto: quais recursos ficam fora da cobertura defensiva e quais rotas chegam até eles? Não tente memorizar uma contagem exata com precisão falsa. Anote mentalmente o que altera sua próxima decisão. Um estábulo revela capacidade de produção, mas não confirma que existem unidades prontas."
      ],
      [
        "4. Diferencie fato, hipótese e resposta",
        "Exemplo: você viu vários aldeões na pedra de um Abássida. Fato: coleta de pedra. Hipótese: possível centro urbano adicional. Alternativas: fortificações ou investimento específico. Próxima observação: madeira, local de construção, quantidade de tropas. Resposta provisória: preparar pressão pequena e manter visão, sem apostar todos os recursos em um ataque. Se aparecer um segundo TC, a hipótese passa a ser confirmada; ainda é preciso avaliar cobertura e escolta antes de atacar."
      ],
      [
        "5. Leia o marco junto da produção",
        "Uma Escola de Cavalaria francesa sinaliza forte possibilidade de cavaleiros precoces; um Salão do Conselho inglês facilita pressão de arquearia. Um marco econômico sugere investimento de retorno futuro, mas não impede que o jogador produza tropas convencionais. Observe a primeira unidade que sai de cada estrutura e procure mudanças de composição após o contato. Mongóis com construções militares próximas ao Ovoo exigem atenção para pressão inicial e produção especial. Essas pistas indicam possibilidades, não scripts inevitáveis. [landmarks] [reading]"
      ],
      [
        "6. O relógio da decisão",
        "Suponha que você veja cavalaria aproximando-se de uma mina e estime 35 segundos até o contato. Se ainda precisa construir quartel e treinar lanceiros, a resposta talvez não chegue antes dos montados. Recolha os mineiros ameaçados ou realoque-os enquanto prepara defesa. O exemplo não usa um tempo real de construção: ensina a comparar o prazo da ameaça com seu prazo de resposta. Antes de iniciar Castelos ou segundo TC, faça outra passagem do scout e verifique se o investimento cabe nessa janela."
      ],
      [
        "7. Informação do próprio território",
        "Scouting não termina na base rival. Localize minas externas, passagens, relíquias, locais sagrados e rotas de incursão. Posicione visão onde um ataque apareceria primeiro, não apenas onde houve combate anterior. Se precisar escolher entre conhecer uma construção irrelevante e descobrir a próxima ameaça à economia, prefira a segunda. No replay, compare o que era visível no momento da decisão com o que só descobriu depois. Não julgue uma decisão usando informação que você não possuía."
      ]
    ],
    "table": {
      "headers": [
        "Observação",
        "Hipótese inicial",
        "O que fazer agora"
      ],
      "rows": [
        [
          "Pedra + madeira, pouca força visível",
          "Expansão possível",
          "Procurar construção; preparar pressão segura"
        ],
        [
          "Estábulo ou marco de cavalaria",
          "Incursão montada possível",
          "Antecipar proteção local com lanças"
        ],
        [
          "Duas estruturas militares e tropas saindo",
          "Pressão de Feudal provável",
          "Adiar investimento vulnerável; identificar tipos"
        ],
        [
          "Ouro intenso, poucas tropas visíveis",
          "Avanço ou tropas caras",
          "Investigar marco e filas visíveis indiretamente"
        ],
        [
          "Mercado e comerciantes em rota",
          "Investimento em comércio",
          "Localizar trajeto, escolta e acesso"
        ],
        [
          "Marco avançado em construção",
          "Possível janela temporária",
          "Avaliar força disponível e alvo, sem atacar cegamente"
        ]
      ]
    },
    "mission": [
      "Jogue três aberturas terrestres: contra Franceses, Abássidas e Mongóis, se disponíveis.",
      "Anote três observações com minuto, hipótese e resposta provisória. Faça nova passagem antes do minuto 7.",
      "No replay, confira se a hipótese era verdadeira, se havia outra explicação e quanto tempo teria para reagir."
    ],
    "criterion": "Identificar o primeiro plano provável, confirmar pelo menos uma hipótese e mudar uma decisão com base na visão, mantendo o scout vivo sempre que viável.",
    "quiz": [
      {
        "q": "Você vê seis aldeões na pedra e uma arquearia inimiga. Ainda não viu um segundo TC. Seu exército é pequeno. Qual plano é mais defensável?",
        "a": [
          "Concluir que é boom e investir tudo em arietes.",
          "Registrar expansão como hipótese, localizar o investimento e manter força que possa defender ou pressionar.",
          "Assumir que a arquearia exclui qualquer expansão e avançar de era sem nova visão."
        ],
        "correct": 1,
        "why": [
          "A pedra não confirma expansão e arietes podem ser investimento prematuro.",
          "Correto. A decisão é reversível e a informação pode ser confirmada.",
          "Produção e expansão podem coexistir."
        ]
      },
      {
        "q": "No minuto 5 você viu apenas arqueiros. No minuto 8 pretende enviar cavalaria contra eles, mas não voltou a explorar. O que melhora a decisão?",
        "a": [
          "Confirmar se surgiram lanceiros e procurar rota de flanco antes de comprometer a força.",
          "Fazer a cavalaria avançar imediatamente, porque arqueiros continuam sendo a única informação disponível.",
          "Desistir da cavalaria e produzir somente lanceiros."
        ],
        "correct": 0,
        "why": [
          "Correto. A composição pode ter mudado, e o custo de uma nova observação é baixo.",
          "Uma observação antiga pode levar a uma carga em lanceiros.",
          "Não há evidência suficiente para abandonar a composição."
        ]
      }
    ],
    "refs": [
      "scouting",
      "build",
      "landmarks",
      "reading",
      "patch"
    ]
  },
  {
    "title": "Pressão econômica: vencer sem entregar o exército",
    "objective": "Executar incursões, avaliar o dano causado e converter uma janela de poder em vantagem sustentável.",
    "essential": [
      "Ataque trabalhadores, coleta e investimentos vulneráveis, não necessariamente o edifício mais valioso.",
      "Mantenha uma saída e reserve proteção contra contra-ataques.",
      "Depois de causar dano, escolha entre reforçar, mudar de alvo, expandir ou avançar."
    ],
    "sections": [
      [
        "1. Ataque é investimento",
        "Seu exército custa recursos, população, tempo de produção e atenção. Para justificar esse investimento, procure eliminar trabalhadores, interromper coleta, impedir expansão, controlar posição ou forçar gastos defensivos. Não precisa destruir o TC para vencer uma troca. Se a pressão impede mineração de ouro e o rival precisava desse ouro para avançar, você pode comprar tempo mesmo sem eliminar ninguém. O objetivo é provocar um efeito útil enquanto preserva capacidade de repetir a ação."
      ],
      [
        "2. Selecione o alvo",
        "No scout, marque a linha de ouro, madeira e alimento externo. Compare exposição, distância de retirada e proteção por lanceiros ou torres. Um coletor isolado pode valer mais do que vários agrupados sob defesa, porque o custo de alcançá-lo é menor. Uma nova construção pode ser alvo se ainda estiver vulnerável, mas não force ataque a trabalhadores dentro de uma zona coberta. Se o alvo se torna protegido, mudar de direção obriga o inimigo a redistribuir defesa."
      ],
      [
        "3. Meça o dano que não aparece no placar",
        "Exemplo hipotético: seis mineiros interrompem coleta por 25 segundos. A 40 recursos líquidos por trabalhador/minuto, o atraso direto seria aproximadamente 100 de ouro: 6 × 40 × 25/60. Se perder também um aldeão, o rival perde a renda futura dele e precisa financiar a reposição. Não some automaticamente o custo de reposição ao valor econômico total se estiver comparando modelos diferentes. A taxa é didática, e o ouro perdido de verdade depende do que os aldeões fizeram durante a fuga. Um ataque que perde três tropas caras para provocar apenas essa interrupção pode ser ruim."
      ],
      [
        "4. Use a força certa para o objetivo",
        "Arcos longos ingleses são úteis para ameaçar de longe, mas sua retirada depende de proteção. Lanceiros não devem perseguir unidades rápidas; sua função é impedir que montados atinjam a retaguarda. Cavaleiros franceses e Sipahis otomanos são exemplos de ferramentas móveis, porém não têm o mesmo perfil de custo ou combate. Não use cavalaria leve como substituto automático de cavalaria pesada. Se a escolta inimiga for composta de lanceiros, prepare apoio que possa removê-los ou simplesmente escolha outro alvo. [englishUnits] [raids]"
      ],
      [
        "5. Quando vale construir arietes",
        "Cerco é um compromisso. Se você já tem superioridade militar, pode investir em arietes para derrubar edifícios que impedem progresso. A infantaria pode construí-los em campo quando tiver a habilitação correspondente; confira sua civilização e o patch. O ariete não resolve uma luta que sua escolta já está perdendo. Se o rival tem unidades capazes de destruí-lo e você não consegue afastá-las, pressione recursos ou preserve seu investimento para uma transição. [ram] [siege]"
      ],
      [
        "6. Pressão em dois lugares",
        "Não exige duas forças grandes. Ameaçar com um grupo móvel enquanto o grupo principal permanece em posição segura pode revelar a distribuição da defesa rival. Para iniciante, execute as ações sequencialmente primeiro: ameaça, retirada, troca de alvo. Só simultaneidade quando conseguir manter TC e produção. Antes de mandar unidades para a segunda rota, confirme que a primeira não depende delas para sobreviver."
      ],
      [
        "7. Encerre a incursão com uma decisão",
        "Pergunte: o rival perdeu acesso a um recurso? Eu tenho força suficiente para permanecer? Minha economia continua funcionando? Se sim, reforce ou estabeleça posição. Se o rival reuniu counters, recue e mude composição. Se ele investiu fortemente em defesa e está isolado, use o espaço para disputar recursos, relíquias ou crescer. No replay, conte perdas próprias e inimigas, ociosidade provocada e a posição alcançada; não conte apenas abates."
      ]
    ],
    "table": {
      "headers": [
        "Situação",
        "Objetivo mais útil",
        "Sinal para sair"
      ],
      "rows": [
        [
          "Ouro externo sem cobertura",
          "Atrasar mineração",
          "Defesa chegando pelo caminho de retirada"
        ],
        [
          "TC em construção",
          "Impedir ou atrasar expansão",
          "TC concluído e guarnecido, escolta superior"
        ],
        [
          "Arqueiros sem lanças",
          "Ameaçar retaguarda com montados",
          "Lanceiros ou terreno bloqueiam a carga"
        ],
        [
          "Rival fortificado",
          "Confinar e controlar recursos externos",
          "Cerco ameaçado ou falta de reforços"
        ],
        [
          "Contra-incursão em sua base",
          "Reduzir pressão e proteger coleta",
          "Sua economia perde mais que a do rival"
        ]
      ]
    },
    "mission": [
      "Escolha Ingleses e produza um grupo pequeno de arcos longos e proteção adequada.",
      "Faça duas incursões, com retirada deliberada após ameaçar coletores. Entre elas, confira TC, população e nova visão.",
      "No replay, estime trabalhadores deslocados e tempo ocioso, conte perdas e decida se a troca valeu a pena."
    ],
    "criterion": "Realizar duas pressões preservando a maior parte da força e conseguir justificar a retirada ou continuação com fatos observados.",
    "quiz": [
      {
        "q": "Você forçou oito aldeões a parar de minerar. A cavalaria rival chega, e seus lanceiros são poucos. O TC inimigo ainda não foi danificado. Qual decisão aproveita melhor a vantagem?",
        "a": [
          "Permanecer até destruir o TC, porque o ataque ainda não teve resultado.",
          "Recuar pela rota segura, repor proteção e considerar outro alvo.",
          "Dividir todos os arcos em unidades isoladas para procurar aldeões."
        ],
        "correct": 1,
        "why": [
          "A coleta interrompida já foi resultado; permanecer pode transformar lucro em perda.",
          "Correto. Preserve a força e mantenha a pressão futura.",
          "A divisão expõe ainda mais a retaguarda à cavalaria."
        ]
      },
      {
        "q": "O rival completou um segundo TC cercado de tropas. Você tem recursos para um ariete, mas perde a batalha aberta. O que fazer?",
        "a": [
          "Construir ariete agora, mesmo sem escolta capaz de protegê-lo.",
          "Atacar coletores sob o TC com tudo.",
          "Controlar recursos externos, investigar a composição e investir em resposta militar ou crescimento seguro."
        ],
        "correct": 2,
        "why": [
          "O cerco depende de escolta e pode virar perda adicional.",
          "A defesa combinada torna a troca desfavorável.",
          "Correto. A expansão protegida não obriga um ataque frontal."
        ]
      }
    ],
    "refs": [
      "englishUnits",
      "raids",
      "reading",
      "ram",
      "siege"
    ]
  },
  {
    "title": "Defesa: sobreviva à primeira agressão e retome o controle",
    "objective": "Reagir a ataques com ações em ordem de prioridade, preservando a economia e preparando uma resposta específica.",
    "essential": [
      "Identifique a ameaça e proteja apenas trabalhadores que estão em perigo.",
      "Faça counters antes de investimentos que não ajudam na emergência.",
      "Quando o ataque acabar, restaure coleta, filas e visão antes de contra-atacar."
    ],
    "sections": [
      [
        "1. Defesa começa antes do alerta",
        "Uma base defensável tem visão nas aproximações, ovelhas próximas do TC, depósitos razoavelmente protegidos e rotas alternativas de coleta. Não precisa cercar o mapa inteiro. Uma muralha curta pode direcionar movimento inimigo para uma passagem observada, mas não substitui soldados quando o inimigo consegue rompê-la. Reserve alimento e madeira para reação se o scout indicar agressão. O custo de preparar dois ou três lanceiros pode ser menor que perder vários trabalhadores, mas tropas desnecessárias também atrasam outros objetivos."
      ],
      [
        "2. Os primeiros dez segundos de uma ameaça",
        "Use o minimapa e localize o ataque. Confirme o tipo de unidade e os trabalhadores expostos. Ordene abrigo em estrutura apropriada ou retirada para local seguro; não mande todos os aldeões parar automaticamente. Posicione tropas existentes entre ameaça e alvo. Se tiver dúvida sobre a direção da cavalaria, não mova toda defesa para um lado sem olhar as outras entradas. Depois confira população, recursos e fila militar. Esses dez segundos são uma prioridade didática, não um tempo garantido."
      ],
      [
        "3. Contra incursões montadas",
        "Lanceiros são proteção local; não precisam derrotar toda a cavalaria para tornar uma mina cara de atacar. Posicione-os na rota provável de carga e mantenha arqueiros atrás se o rival também tem apoio leve. Se a cavalaria recua, não persiga com toda a infantaria até perder a cobertura. Uma segunda entrada pode estar ameaçada. Contra Mangudai e outras unidades móveis à distância, examine a possibilidade de usar unidades à distância e negar o acesso aos trabalhadores em vez de perseguir com lanças. [raids]"
      ],
      [
        "4. Contra torre avançada",
        "Scout identifica construtor e escolta. Se a torre ainda está incompleta e existe superioridade local, interromper a construção pode evitar o problema. Se não tem força suficiente, retire os coletores antes que fiquem presos. Procure uma segunda mina ou outro trecho de floresta. Adie o avanço de era se perdeu acesso ao recurso necessário, ou ajuste a distribuição. Só volte para remover a torre quando houver resposta suficiente: o objetivo não é recuperar cada pedaço de terreno imediatamente, mas impedir que a pressão paralise toda a base."
      ],
      [
        "5. Contra arietes e cerco",
        "Descubra se a ameaça é o próprio cerco ou as tropas que o escoltam. Arietes ameaçam construções; unidades corpo a corpo podem destruí-los quando conseguem alcançá-los com segurança. Aldeões podem contribuir em circunstâncias favoráveis, mas sacrificá-los contra a escolta pode ser desastroso. Contra manganelas, evite concentrar toda a retaguarda em área pequena e organize ataque ao cerco quando houver acesso. Não assuma que o counter de cerco de uma versão antiga ainda funciona igual. [siegedef] [siege]"
      ],
      [
        "6. A conta do abrigo",
        "Se dez aldeões ficam abrigados por 30 segundos e sua coleta hipotética é 40/min, a renda não coletada é de 200 recursos. Se apenas três estavam ameaçados, abrigar sete adicionais pode custar 140 recursos de renda que poderia continuar. Não significa deixar aldeões em risco para economizar: significa escolher abrigo seletivo e retomar a tarefa assim que seguro. Mantenha o restante da produção operando durante a defesa."
      ],
      [
        "7. A recuperação vale tanto quanto a batalha",
        "Depois que o inimigo recuar, confira os trabalhadores abrigados, reatribua ociosos, restabeleça o TC, reconstrua depósitos se necessário e identifique a próxima ameaça. Evite enviar reforços um por vez enquanto o exército rival ainda controla a área. Reúna força em posição segura. Só contra-ataque se tiver informação e se o deslocamento não reabrir a vulnerabilidade anterior. No replay, procure o instante em que a defesa deveria ter começado, não apenas a primeira morte."
      ]
    ],
    "table": {
      "headers": [
        "Ameaça",
        "Ação imediata",
        "Estabilização"
      ],
      "rows": [
        [
          "Cavaleiros no ouro",
          "Retirar mineiros e interpor lanças",
          "Distribuir proteção; verificar segunda entrada"
        ],
        [
          "Mangudai em movimento",
          "Proteger coleta; evitar perseguição lenta",
          "Usar alcance e visão local"
        ],
        [
          "Torre em construção",
          "Avaliar interrupção segura",
          "Realocar coleta e preparar remoção"
        ],
        [
          "Ariete com escolta",
          "Proteger trabalhadores e identificar escolta",
          "Concentrar counters; atacar cerco quando acessível"
        ],
        [
          "Exército perdido",
          "Reunir reforços em segurança",
          "Corrigir composição e recuperar visão"
        ],
        [
          "Ataque em dois lados",
          "Priorizar trabalhadores em risco",
          "Defesa local, comunicação se houver aliado"
        ]
      ]
    },
    "mission": [
      "Jogue contra Franceses ou Mongóis e permita que a IA organize pressão sem abandonar sua economia deliberadamente.",
      "Ao primeiro alerta, execute identificação, retirada seletiva, produção de counter e retorno à coleta.",
      "Revise o replay e anote trabalhadores perdidos, tempo abrigado, fila parada e primeira oportunidade de preparação."
    ],
    "criterion": "Expulsar ou sobreviver a uma incursão, recuperar a produção e explicar por que sua resposta foi adequada ao tipo de unidade.",
    "quiz": [
      {
        "q": "O rival tem quatro cavaleiros perto da madeira. Sua mina de ouro está distante e sem ameaça visível. Você tem lanceiros junto ao TC. Qual resposta é mais completa?",
        "a": [
          "Abrigar todos os trabalhadores e esperar a cavalaria ir embora.",
          "Retirar lenhadores ameaçados, mover lanceiros para proteger a área, manter coleta segura e verificar outra rota.",
          "Enviar lanceiros para perseguir a cavalaria e deixar todos os trabalhadores coletando."
        ],
        "correct": 1,
        "why": [
          "A paralisação total pode aumentar dano econômico desnecessariamente.",
          "Correto. Proteção seletiva preserva renda e considera a mobilidade rival.",
          "Perseguir pode deixar recursos expostos."
        ]
      },
      {
        "q": "Arietes chegam ao seu TC protegidos por muitos arqueiros. Sua infantaria está voltando, mas os aldeões podem sair imediatamente. Qual decisão é mais segura?",
        "a": [
          "Mandar todos os aldeões atacar os arietes sob o fogo da escolta.",
          "Ignorar o cerco indefinidamente e continuar a coleta ao redor.",
          "Proteger trabalhadores, reunir tropas para ameaçar a escolta e destruir os arietes quando houver acesso seguro."
        ],
        "correct": 2,
        "why": [
          "O fogo dos arqueiros pode causar perdas econômicas graves.",
          "O cerco é ameaça real e exige resposta.",
          "Correto. Acesso ao cerco depende de controlar sua escolta."
        ]
      }
    ],
    "refs": [
      "raids",
      "siegedef",
      "siege",
      "scouting",
      "official"
    ]
  },
  {
    "title": "Castelos e Imperial: transforme economia em controle",
    "objective": "Entrar no meio e fim de jogo com um plano de recursos, melhorias, reposição, cerco e vitória.",
    "essential": [
      "Avance de era por uma vantagem utilizável, não pelo número da era.",
      "Planeje alimento sustentável, ouro alternativo, relíquias e capacidade de produção.",
      "Ganhe uma posição, mantenha reforços e converta o controle em condição de vitória."
    ],
    "sections": [
      [
        "1. O custo de passar de era",
        "Para uma civilização de avanço convencional, Castelos custa 1.200 alimento e 600 ouro, Imperial 2.400 alimento e 1.200 ouro. Existem exceções e descontos. O pagamento também retira trabalhadores da coleta durante a construção do marco. O investimento deve habilitar algo que você usará: besteiros contra blindados, cerco para romper posição, bônus econômico ou acesso a objetivos. Se a próxima batalha ameaça a sobrevivência, investir parte dos recursos em defesa pode ser melhor que avançar imediatamente. [landmarks]"
      ],
      [
        "2. Prepare o próximo recurso antes de perder o atual",
        "Ovelhas, caça, árvores e minas têm limites. Um jogador que espera até esgotar a mina para explorar outra sofre interrupção de renda justamente quando tropas mais caras são necessárias. Antes de mover trabalhadores, faça visão, escolha local de depósito e avalie proteção. Fazendas, gado e outras fontes sustentáveis variam por civilização; não copie uma transição inglesa para Malianos. Comércio pode sustentar ouro, mas exige rota útil, investimento e segurança. Se uma rota atravessa território inimigo, o retorno teórico não se transforma em renda real."
      ],
      [
        "3. Relíquias: renda que não exige mineiros",
        "Em geral, unidades religiosas recolhem relíquias a partir de Castelos e depositam-nas em estruturas apropriadas. O mosteiro inglês, por exemplo, gera ouro a partir de relíquias depositadas. O Sacro Império e a Ordem do Dragão têm incentivos próprios; Vikings podem usar relíquias para estabelecer Bosques Sagrados ainda na Feudal. Não confunda relíquia com local sagrado. Exemplo hipotético: se uma fonte passiva gerar 80 ouro/min durante 15 minutos, o total será 1.200 ouro, antes dos custos. Não é uma taxa universal. Planeje escolta e depósitos, e investigue as exceções da civilização rival. [monastery] [relics]"
      ],
      [
        "4. Locais sagrados mudam o objetivo",
        "Locais sagrados são pontos capturáveis, não objetos carregáveis. Sob regras que habilitam essa vitória, manter todos os locais durante o prazo exigido pode encerrar a partida; acompanhe o contador real da interface. A renda e a vitória tornam o centro do mapa importante mesmo quando o rival está fortificado. Não disperse toda a força para defender pontos separados se o inimigo pode derrotar cada grupo isoladamente. Priorize impedir a condição de vitória inimiga e concentre força onde o efeito estratégico será maior. [sacred] [official]"
      ],
      [
        "5. Produção é capacidade, não estoque",
        "Imagine quatro edifícios treinando a mesma unidade, cada ciclo hipotético de 30 s, custo de 100 recursos por unidade. A capacidade máxima é oito unidades/min, exigindo 800 recursos/min para funcionar sem interrupções. Se a renda disponível é 500, os quatro edifícios não trabalham continuamente. Se a renda é 1.000 e existe população, pode faltar capacidade de produção. Use essa conta para decidir entre construir edifícios, realocar aldeões ou corrigir população. Não é um cálculo exato do jogo: unidades reais têm custos divididos entre recursos e ciclos distintos."
      ],
      [
        "6. Melhorias e composição no fim de jogo",
        "Confira as melhorias de veterano e elite para as unidades que realmente usa. Pesquise ataque e armadura relevantes para os confrontos esperados; não compre tecnologias de todos os tipos enquanto a força principal está incompleta. Se o rival substituiu cavalaria por infantaria pesada, reveja a mistura de lanças e besteiros. Proteja unidades de longo alcance com linha de frente. O aumento de população militar só importa se conseguir sustentar sua reposição."
      ],
      [
        "7. Use cerco para fechar a partida",
        "Arietes aproximam-se das estruturas, trabuquetes pressionam a distância e bombardas são opções posteriores de destruição. Manganelas têm função distinta, voltada a grupos de unidades. Prepare escolta, visão e reforços antes de iniciar o cerco; o inimigo pode atacar por outro lado para destruir sua economia. Quando derrubar a primeira posição, não deixe cerco isolado enquanto tropas perseguem sobreviventes. Confira os marcos restantes e condições de vitória habilitadas. Se não consegue romper, controlar minas, alimento e comércio pode ser a forma de manter vantagem até uma nova oportunidade. [siege] [siegedef]"
      ]
    ],
    "table": {
      "headers": [
        "Investimento",
        "Quando faz sentido",
        "Risco"
      ],
      "rows": [
        [
          "Castelos",
          "Resposta militar, bônus ou objetivos utilizáveis",
          "Gastar reserva durante ataque"
        ],
        [
          "Imperial",
          "Economia forte e melhoria ou cerco planejado",
          "Era superior sem exército"
        ],
        [
          "Relíquias",
          "Rota segura e tempo para renda",
          "Perder unidade religiosa e escolta"
        ],
        [
          "Comércio",
          "Rota protegida e horizonte longo",
          "Investimento eliminado por incursões"
        ],
        [
          "Mais edifícios militares",
          "Renda e população sustentam filas",
          "Estruturas vazias"
        ],
        [
          "Cerco",
          "Há escolta e objetivo estrutural",
          "Perder arma cara sem efeito"
        ]
      ]
    },
    "mission": [
      "Jogue uma partida longa contra IA. Ao chegar a Castelos, anote o objetivo do avanço e identifique relíquias e uma fonte externa de ouro.",
      "Dispute uma relíquia com escolta, quando possível, e mantenha produção militar ao deslocar tropas.",
      "Prepare cerco para destruir uma posição; verifique reforços, coleta e rota de retirada antes da ofensiva."
    ],
    "criterion": "Sustentar produção durante uma ofensiva de cerco, explicar a decisão de avançar e demonstrar uma fonte de recurso que substitui a coleta inicial.",
    "quiz": [
      {
        "q": "Você possui 1.200 alimento e 600 ouro, mas o inimigo chega com tropas capazes de destruir sua produção e seu exército é pequeno. Qual critério deve decidir o avanço?",
        "a": [
          "Avançar, porque Castelos sempre derrota Feudal.",
          "Avaliar se a defesa e a construção sobreviverão; gastar em resposta se o avanço abrir uma janela fatal.",
          "Nunca avançar enquanto houver qualquer tropa inimiga no mapa."
        ],
        "correct": 1,
        "why": [
          "A era não cria automaticamente uma força pronta.",
          "Correto. O investimento depende de sobrevivência e uso imediato.",
          "A existência de tropas não impede um avanço seguro."
        ]
      },
      {
        "q": "Você tem quatro edifícios militares, todos parados por falta de madeira, e acumula ouro sem plano imediato. Qual melhoria tem maior impacto direto?",
        "a": [
          "Construir quatro edifícios adicionais.",
          "Pesquisar uma tecnologia de mineração de ouro.",
          "Realocar parte dos trabalhadores e ajustar a composição ou gastos para recuperar o fluxo de madeira."
        ],
        "correct": 2,
        "why": [
          "Mais capacidade não resolve o gargalo de renda.",
          "Mais ouro agrava o desequilíbrio.",
          "Correto. Corrija o recurso que limita as filas."
        ]
      }
    ],
    "refs": [
      "landmarks",
      "monastery",
      "relics",
      "sacred",
      "siege",
      "siegedef",
      "official",
      "patch"
    ]
  },
  {
    "title": "Guerra entre amigos: escolha a partida que está jogando",
    "objective": "Adaptar o plano a 1v1, equipes e todos contra todos, preservando economia, coordenação e condições de vitória.",
    "essential": [
      "Antes de iniciar, confirme formato, mapa, recursos e regras da sala.",
      "Em equipe, concentre esforços com objetivos comunicados e preserve defesa local.",
      "Em FFA, escolha guerras que melhoram sua posição relativa, não apenas seu número de abates."
    ],
    "sections": [
      [
        "1. A sala já faz parte da estratégia",
        "Uma partida personalizada pode usar recursos iniciais elevados, eras avançadas, regras diferentes de vitória, equipes ou modo nômade. Não presuma que uma build de 1v1 padrão funciona nesse cenário. Verifique o que aparece na sala: mapa, tamanho, velocidade, posições, times, modo e objetivos. Para treinar transferibilidade, comece com recursos convencionais e mude uma variável por vez. As condições de vitória dependem das opções do anfitrião e podem ser alteradas por modos personalizados. [rules]"
      ],
      [
        "2. Um contra um: responsabilidade integral",
        "Você controla a própria defesa, economia e pressão. Se envia toda força para atacar, não existe aliado para cobrir o ouro. Explore cedo, decida se a abertura é agressiva ou econômica e adapte após a primeira observação. Não tente decorar todas as aberturas antes de jogar. Domine uma abertura de Ingleses ou outra civilização base, pratique defesa contra uma ameaça móvel e prepare uma transição contra blindados. Essas três habilidades fornecem uma rotina utilizável contra muitos estilos, inclusive quando o rival escolhe uma civilização que você nunca enfrentou."
      ],
      [
        "3. Dois contra dois: funções que se completam",
        "Uma dupla pode combinar cavalaria de incursão com arqueiros e proteção. Não é necessário escolher civilizações fixas, mas cada jogador deve comunicar o que está produzindo. Exemplo: você usa Ingleses, o aliado Franceses. Seus arcos longos podem remover lanceiros inimigos enquanto os cavaleiros pressionam coletores; se a cavalaria adversária ameaça sua retaguarda, você ainda precisa de proteção. O aliado não deve esperar que você atravesse todo o mapa para salvá-lo instantaneamente. Antes de um ataque, informe alvo, tempo aproximado de chegada e rota."
      ],
      [
        "4. Três e quatro contra três e quatro",
        "Em equipes maiores, a posição inicial influencia o papel, mas não garante segurança. Um jogador mais protegido pode investir em economia e comércio; quem está exposto precisa identificar pressão mais cedo. Combine defesa dos flancos e uma direção de concentração. Se cada jogador atacar um rival diferente, o adversário pode reunir forças e derrotar grupos isoladamente. Faça pings objetivos, como ouro ameaçado, cerco aqui ou reforço neste ponto. O patch de referência alterou a distribuição inicial de jogadores e objetivos em certos mapas; inspecione a geração real, não suponha geometria antiga. [patch]"
      ],
      [
        "5. FFA: vantagem relativa",
        "Imagine três jogadores, A, B e C. A e B gastam 1.000 recursos militares cada em uma guerra sem ganho econômico relevante; C utiliza o mesmo intervalo para produzir trabalhadores e tropas. Mesmo que A vença a batalha, pode sair em pior posição relativa contra C. Isso não significa ficar parado para sempre: ataque quando puder eliminar ameaça, capturar recurso, impedir vitória ou ganhar posição com custo aceitável. Observe os jogadores que crescem sem pressão e preserve uma rota de defesa contra um terceiro. Evite alianças que violem as regras acordadas na sala; comunicação e diplomacia devem respeitar o formato escolhido."
      ],
      [
        "6. Dominion é uma regra específica",
        "O modo Dominion, introduzido na atualização oficial 10.0.576, adiciona um monarca cuja perda pode eliminar o jogador e recompensa a eliminação de monarcas adversários com capacidade populacional adicional. Nas regras históricas de lançamento, a recompensa era +50 de população máxima; confira a descrição vigente e as opções da sala antes de contar com esse valor. Não presuma que todo FFA possui monarca. Se estiver ativo, defenda-o, planeje retirada e considere a vantagem que a eliminação de outro jogador pode conceder ao rival. Se estiver desativado, volte a avaliar as condições convencionais. [dominion] [rules]"
      ],
      [
        "7. Perfil dos adversários, sem adivinhação",
        "Classifique comportamentos observáveis, não personalidades. Um adversário com muita pedra pode estar expandindo; um que mantém grande força móvel talvez prefira incursões. Contra o jogador que cresce, investigue investimentos vulneráveis; contra o agressor, proteja recursos e mantenha counters; contra o fortificado, dispute o mapa e prepare cerco. Se o comportamento mudar, atualize a hipótese. Depois da partida, use replay para comparar intenção, evidência e resultado. A melhor preparação contra amigos é uma estratégia flexível, não uma previsão de que jogarão sempre da mesma maneira."
      ]
    ],
    "table": {
      "headers": [
        "Formato",
        "Plano inicial",
        "Pergunta antes de atacar"
      ],
      "rows": [
        [
          "1v1",
          "Scout, economia e pressão adaptável",
          "Consigo defender minha base se sair?"
        ],
        [
          "2v2",
          "Compor forças complementares",
          "O aliado chega a tempo?"
        ],
        [
          "3v3",
          "Coordenar flancos e concentração",
          "Quem cobre a outra rota?"
        ],
        [
          "4v4",
          "Logística, reforços e comunicação",
          "Temos objetivo compartilhado?"
        ],
        [
          "FFA padrão",
          "Escolher guerras com ganho estratégico",
          "Quem fica mais forte enquanto lutamos?"
        ],
        [
          "FFA Dominion",
          "Proteger monarca e observar eliminações",
          "Qual condição de vitória está ativa?"
        ]
      ]
    },
    "mission": [
      "Prepare uma sala 1v1 padrão e outra com equipes ou FFA, conforme disponível com IA ou amigos.",
      "Antes de cada partida, escreva condição de vitória, primeiro alvo provável e ameaça principal.",
      "Na revisão, identifique uma decisão que seria correta em 1v1, mas ruim no formato multiplayer escolhido."
    ],
    "criterion": "Adaptar a abertura e o primeiro objetivo à configuração da sala, comunicar um plano quando houver aliado e justificar a escolha de alvo com evidência.",
    "quiz": [
      {
        "q": "Num FFA, dois adversários estão lutando e um terceiro acumula economia e tropas sem oposição. Você possui uma força razoável, mas pouca visão. Qual ação tem melhor fundamento?",
        "a": [
          "Atacar imediatamente o jogador mais próximo, sem considerar quem cresce.",
          "Investigar a força e objetivos do terceiro, preservar defesa e avaliar se intervir em alguma guerra melhora sua posição.",
          "Atacar os dois combatentes ao mesmo tempo para maximizar abates."
        ],
        "correct": 1,
        "why": [
          "Proximidade não garante que seja o alvo estrategicamente relevante.",
          "Correto. A informação e a vantagem relativa orientam a intervenção.",
          "Duas frentes podem destruir sua capacidade de reposição."
        ]
      },
      {
        "q": "Em 2v2, você tem arqueiros e o aliado tem cavalaria. Os inimigos misturam lanceiros e cavaleiros, e sua retaguarda fica aberta. Qual coordenação faz sentido?",
        "a": [
          "Enviar a cavalaria aliada contra os lanceiros e os arqueiros contra os cavaleiros.",
          "Concentrar ambos os exércitos sem definir funções, porque números bastam.",
          "Usar arqueiros contra lanças leves, manter anticavalaria para proteger a retaguarda e coordenar a ação móvel do aliado."
        ],
        "correct": 2,
        "why": [
          "Essa distribuição favorece os counters inimigos.",
          "Concentração sem função pode deixar a retaguarda vulnerável.",
          "Correto. Composição, proteção e coordenação trabalham juntas."
        ]
      }
    ],
    "refs": [
      "rules",
      "official",
      "patch",
      "dominion",
      "scouting",
      "reading"
    ]
  }
]);

/* Revisão 03: lições 11–15. */
Object.assign(deepSources,{
  "upgrades": [
    "Layla Coach: custos e retorno de tecnologias econômicas",
    "https://www.laylacoach.com/learn/mechanics/economic-upgrades"
  ],
  "broadax": [
    "AoE4 World: Double Broadax inglês",
    "https://www.aoe4world.com/explorer/civs/english/technologies/double-broadax"
  ],
  "wheelbarrow": [
    "AoE4 World: Wheelbarrow inglês",
    "https://www.aoe4world.com/explorer/civs/english/technologies/wheelbarrow"
  ],
  "lumber": [
    "AoE4 World: campo madeireiro inglês",
    "https://www.aoe4world.com/explorer/civs/english/buildings/lumber-camp"
  ],
  "techEnglish": [
    "AoE4 World: tecnologias inglesas",
    "https://www.aoe4world.com/explorer/civs/english/technologies"
  ],
  "water": [
    "Suporte oficial: Ultimate Water Guide",
    "https://support.ageofempires.com/hc/en-us/articles/6588308453396-Ultimate-Water-Guide"
  ],
  "replayOfficial": [
    "Suporte oficial: Age IV Replays",
    "https://support.ageofempires.com/hc/en-us/articles/9132861789460-Age-IV-Replays"
  ],
  "replayReview": [
    "Layla Coach: revisão de partidas",
    "https://www.laylacoach.com/learn/mistakes/how-to-review-your-games"
  ],
  "observer": [
    "World's Edge: ferramentas do modo observador",
    "https://www.ageofempires.com/news/captureage-new-spectator-tool-ageiv/"
  ],
  "militaryAcademy": [
    "AoE4 World: Military Academy",
    "https://www.aoe4world.com/explorer/civs/english/technologies/military-academy"
  ]
});
deepLessons.push(...[
  {
    "title": "Madeira e gargalos: financie seu plano real",
    "objective": "Calcular a demanda de infraestrutura e tropas e corrigir a distribuição econômica antes de faltar um recurso.",
    "essential": [
      "A madeira que você precisa depende do que pretende construir e produzir nos próximos minutos.",
      "Calcule renda e consumo separadamente para cada recurso.",
      "Mantenha reserva para casas e depósitos; não realoque toda a economia por causa de uma fila."
    ],
    "sections": [
      [
        "1. Transforme intenção em orçamento",
        "Imagine que pretende atacar com cinco arcos longos e dois lanceiros ingleses. Pelos custos-base de referência da lição 4, são 290 madeira apenas para essas unidades. Se também precisa construir quartel, casa e campo madeireiro, o investimento é maior. Antes de iniciar a transição Feudal, confira o custo real dos edifícios e das unidades no menu. Separe gastos únicos de gastos recorrentes. Construir quartel uma vez é diferente de manter lanceiros saindo continuamente. [englishUnits] [lumber]"
      ],
      [
        "2. Encontre o gargalo",
        "Suponha que tenha 300 ouro, 150 alimento e 15 madeira, e que suas duas filas militares estejam paradas por falta de madeira. Ouro acumulado não substitui madeira diretamente. Se não houver avanço ou tecnologia que exija a reserva, transfira parte dos mineradores para árvores próximas. Mantenha alimento suficiente para o TC. O objetivo é corrigir o recurso limitante, não distribuir igualmente os trabalhadores. Se a ameaça chegou, use primeiro as unidades que consegue financiar e faça a correção enquanto prepara defesa."
      ],
      [
        "3. Faça a conta de fluxo",
        "Com taxa hipotética de 40 madeira por lenhador/minuto, oito lenhadores geram 320/minuto. Se o plano consome 420/minuto, existe déficit de 100. Três trabalhadores adicionais elevam a renda teórica para 440. O modelo supõe coleta contínua; distância, construção e fuga reduzem a renda real. Se os três vêm do alimento, verifique se o TC continua financiado. Uma alocação viável exige que todos os recursos necessários funcionem ao mesmo tempo."
      ],
      [
        "4. Estoque de segurança",
        "Se falta pouco para o limite populacional, reservar madeira para uma casa é melhor que enfileirar uma unidade que não poderá aparecer. Priorize edifícios que resolvam um problema atual; não faça três quartéis se um já está ocioso. Planeje o próximo campo de coleta quando a floresta se afastar do depósito. Construir um novo campo custa recursos e tempo de um trabalhador; compensa quando a distância reduz coleta por um período suficiente. Observe a caminhada no replay em vez de assumir uma taxa universal."
      ],
      [
        "5. Madeira disputada e transição",
        "Uma floresta externa pode ser mais eficiente ou mais segura, mas explore antes de mover todos os trabalhadores. Espalhar lenhadores entre dois pontos reduz impacto de uma incursão, embora possa exigir defesa adicional. Na transição para fazendas inglesas, reserve madeira gradualmente; trocar todo alimento natural de uma vez pode paralisar a produção. Se ainda há ovelhas seguras, use-as enquanto prepara a mudança. O objetivo é continuidade de renda, não terminar um desenho bonito de base."
      ],
      [
        "6. Diagnóstico repetível",
        "Observe filas paradas, estoques e trabalhadores. Se há madeira sobrando, confira população, produção e plano de expansão. Se há déficit, identifique consumo recorrente e investimentos pontuais. Corrija uma variável e espere observar o resultado antes de mover todos os aldeões novamente. Use o laboratório econômico como hipótese e o jogo como teste. Anote minutos de falta de madeira, número de lenhadores e decisão tomada."
      ]
    ],
    "table": {
      "headers": [
        "Sinal",
        "Diagnóstico possível",
        "Resposta"
      ],
      "rows": [
        [
          "Madeira 0, ouro alto",
          "Distribuição desalinhada",
          "Realocar parte dos mineradores"
        ],
        [
          "Madeira alta, população cheia",
          "Infraestrutura faltando",
          "Construir casas"
        ],
        [
          "Lenhadores caminham muito",
          "Depósito distante",
          "Avaliar novo campo"
        ],
        [
          "Madeira baixa após muitas fazendas",
          "Investimento pontual",
          "Escalonar transição"
        ],
        [
          "Fila vazia com madeira alta",
          "Outro recurso ou capacidade",
          "Verificar custo e produção"
        ]
      ]
    },
    "mission": [
      "Registre estoque e distribuição aos minutos 4, 6 e 8.",
      "Escolha uma fila militar e calcule seu custo por minuto com os dados do jogo.",
      "Corrija um gargalo e compare o tempo de fila ativa antes e depois."
    ],
    "criterion": "Identificar a causa de uma fila parada e ajustar a economia sem criar déficit no TC.",
    "quiz": [
      {
        "q": "Oito lenhadores geram 320 madeira/min no modelo. Sua demanda é 420. Qual ajuste mínimo, à taxa de 40/min, cobre o déficit?",
        "a": [
          "Dois lenhadores.",
          "Três lenhadores.",
          "Um novo quartel."
        ],
        "correct": 1,
        "why": [
          "Faltariam 20 madeira/min.",
          "Correto: a renda teórica passa a 440.",
          "Outro edifício pode aumentar o consumo."
        ]
      },
      {
        "q": "Você tem 600 madeira, fila militar parada e população cheia. O que verificar primeiro?",
        "a": [
          "Se falta população e qual outro recurso a fila exige.",
          "Se consegue transferir todos para madeira.",
          "Se precisa de mais três edifícios militares."
        ],
        "correct": 0,
        "why": [
          "Correto. O estoque não indica sozinho a causa da interrupção.",
          "Já há madeira disponível.",
          "Mais capacidade não corrige bloqueio populacional."
        ]
      }
    ],
    "refs": [
      "englishUnits",
      "lumber",
      "economy",
      "build",
      "patch"
    ]
  },
  {
    "title": "Tecnologias econômicas: quando o investimento retorna",
    "objective": "Escolher melhorias por retorno, prazo e custo de oportunidade, em vez de pesquisar tudo por hábito.",
    "essential": [
      "Uma melhoria afeta trabalhadores ou tarefas específicos; confira o texto da tecnologia.",
      "Calcule retorno aproximado e acrescente o tempo de pesquisa.",
      "Mesmo uma tecnologia lucrativa pode ser ruim se impedir defesa imediata."
    ],
    "sections": [
      [
        "1. Diferencie tipos de melhoria",
        "Uma tecnologia pode elevar velocidade de coleta, capacidade de carga, deslocamento ou velocidade de derrubada de árvores. Esses efeitos não são equivalentes. O carrinho de mão (Wheelbarrow), por exemplo, atua sobre transporte e movimento; sua vantagem depende da tarefa e do trajeto. Forestry altera a derrubada, não deve ser interpretada automaticamente como duplicação de toda a renda de madeira. Consulte a descrição e as exceções da civilização. [wheelbarrow] [techEnglish]"
      ],
      [
        "2. Retorno simples",
        "Se uma melhoria custa C recursos, afeta n trabalhadores e aumenta a coleta efetiva de cada um em d recursos/minuto, a recuperação simples do gasto é C/(n × d) minutos após concluir a pesquisa. A fórmula trata recursos como equivalentes e assume trabalho contínuo. Não inclui o custo de oportunidade de ouro versus madeira, deslocamento, perdas nem mudança de trabalhadores. Uma decisão real exige considerar esses fatores. [upgrades]"
      ],
      [
        "3. Exemplo específico e suas limitações",
        "Double Broadax, a primeira melhoria de coleta de madeira na Feudal, tem referência de 50 alimento, 100 ouro, 45 segundos de pesquisa e bônus nominal de 15%. Com dez lenhadores a uma taxa hipotética de 40/min, supondo que todo o bônus se converta em renda efetiva, o ganho seria 60 madeira/min. Os 150 recursos retornariam em 2,5 minutos após a pesquisa, ou 3 minutos e 15 segundos desde o clique. Na prática, deslocamento e natureza do bônus podem reduzir o ganho. Acesse o campo madeireiro e confira a versão. [broadax] [upgrades]"
      ],
      [
        "4. Quantidade de trabalhadores muda o retorno",
        "Com os mesmos parâmetros, apenas quatro lenhadores ganhariam 24/min e o retorno simples seria 6,25 minutos após pesquisa. Com vinte, seriam 120/min e 1,25 minuto. Portanto, pesquisar mais cedo não significa necessariamente obter o melhor retorno: uma tecnologia adquirida quando a economia ainda é pequena pode consumir recursos que financiariam crescimento ou defesa. Se pretende mudar trabalhadores de madeira para outro recurso logo depois, o benefício projetado também diminui."
      ],
      [
        "5. Custo de oportunidade",
        "Você dispõe de 100 ouro e alimento suficiente para uma melhoria, mas planeja avançar para Castelos. Ao gastar esse ouro, terá de coletá-lo novamente. Se o objetivo era obter besteiros antes de uma ofensiva blindada, o atraso pode ser importante. Compare a utilidade de uma melhoria com a alternativa concreta: soldados, marco, casa ou economia. Contra um adversário passivo, o horizonte é maior; contra agressão iminente, uma melhoria sem aplicação imediata pode esperar."
      ],
      [
        "6. Verificação no jogo",
        "Jogue duas aberturas similares e anote trabalhadores, distância dos depósitos e intervalo observado. Compare a madeira coletada após conclusão da melhoria, não apenas o estoque final, que inclui gastos. Mantenha o mesmo número de trabalhadores quando possível. Não trate duas partidas com mapas e ataques diferentes como um experimento controlado. Use uma sessão de teste para aprender efeito e uma partida normal para decidir quando vale comprá-lo."
      ]
    ],
    "table": {
      "headers": [
        "Lenhadores",
        "Ganho ideal/min",
        "Retorno após pesquisa"
      ],
      "rows": [
        [
          "4",
          "24",
          "6 min 15 s"
        ],
        [
          "10",
          "60",
          "2 min 30 s"
        ],
        [
          "20",
          "120",
          "1 min 15 s"
        ]
      ]
    },
    "tableNote": "Exemplo: 150 recursos de custo, taxa hipotética 40/min e aumento efetivo idealizado de 15%. Some 45 s de pesquisa. Não é medição da renda real.",
    "mission": [
      "Escolha Double Broadax nos Ingleses e registre custo e duração mostrados no seu jogo.",
      "Compare dois intervalos de coleta com número semelhante de lenhadores, antes e depois de pesquisar.",
      "Em uma partida com pressão inimiga, decida entre tecnologia e defesa; registre a justificativa."
    ],
    "criterion": "Calcular um retorno simples e explicar por que ele pode não justificar a compra naquele momento.",
    "quiz": [
      {
        "q": "No modelo, uma melhoria custa 150 recursos e gera 30 extras/min após 45 s de pesquisa. Quando ocorre recuperação simples desde o clique?",
        "a": [
          "5 minutos.",
          "5 min 45 s.",
          "45 segundos."
        ],
        "correct": 1,
        "why": [
          "Cinco minutos contam apenas depois de concluir.",
          "Correto: 150/30 + 0,75 min.",
          "O fim da pesquisa inicia o benefício, não recupera o gasto."
        ]
      },
      {
        "q": "O rival prepara pressão Feudal; você tem quatro lenhadores e recursos para a melhoria ou para proteção imediata. O que pesa mais?",
        "a": [
          "O retorno de longo prazo é a única variável.",
          "A melhoria deve ser adquirida porque está disponível.",
          "Capacidade de sobreviver e valor da alternativa antes do retorno."
        ],
        "correct": 2,
        "why": [
          "Retorno não mede risco imediato.",
          "Disponibilidade não determina prioridade.",
          "Correto. Defesa pode ser condição para receber o benefício futuro."
        ]
      }
    ],
    "refs": [
      "upgrades",
      "broadax",
      "wheelbarrow",
      "techEnglish",
      "patch"
    ]
  },
  {
    "title": "Formações: faça cada unidade cumprir sua função",
    "objective": "Controlar frente, retaguarda e flancos, entendendo por que uma composição correta ainda pode perder uma luta.",
    "essential": [
      "Coloque a linha de frente entre a ameaça e as unidades frágeis.",
      "Use grupos distintos para movimentar proteção, dano à distância e cavalaria.",
      "Reavalie terreno, dano em área e rota de retirada antes de permanecer."
    ],
    "sections": [
      [
        "1. Composição não é formação",
        "Seis lanceiros e oito arqueiros formam uma composição, mas sua posição determina se os bônus serão aproveitados. Se arqueiros estão à frente quando chegam cavaleiros, os lanceiros podem não alcançar o contato a tempo. Se toda a linha corre atrás de um único inimigo, a retaguarda fica aberta. A formação tem a função de aproximar cada unidade do alvo para o qual é adequada e afastá-la de ameaças que não consegue enfrentar. [army] [counter]"
      ],
      [
        "2. A linha de frente",
        "Lanceiros são especialmente úteis diante de cavalaria. Posicione-os nas aproximações prováveis, mantendo espaço para os arqueiros recuarem. Quando houver unidades pesadas e o adversário usar besteiros, não suponha que a armadura basta: a linha pode se desfazer rapidamente. Use terrenos e reforços para manter proteção. A primeira fila deve absorver ou impedir a ameaça relevante, não simplesmente ser composta das unidades de maior vida."
      ],
      [
        "3. A retaguarda",
        "Arqueiros, arcos longos e besteiros devem atacar alvos úteis sem ficar isolados. A posição ideal depende de alcance e mobilidade. Se o adversário ameaça pelo flanco, recue a retaguarda atrás da proteção em vez de ordenar ataque com todas as unidades contra o flanco. Grupos independentes permitem corrigir essa geometria. Se mover repetidamente as unidades antes de completarem animações de ataque, poderá perder disparos; observe a cadência na prática."
      ],
      [
        "4. Flanqueamento com objetivo",
        "Cavalaria leve pode atingir arqueiros vulneráveis pelo lado. Entretanto, se o caminho passa por lanceiros, a vantagem desaparece. Antes de enviar grupo móvel, confirme a rota, o alvo e se a linha principal consegue sobreviver sem ele. Em uma luta com pouco espaço, flanquear talvez seja impossível; nesse caso, mantenha mobilidade para atacar coletores em outra região. Não execute uma manobra apenas porque aparece em um diagrama."
      ],
      [
        "5. Espaço estreito e dano em área",
        "Gargalos podem limitar a quantidade de montados que alcançam sua retaguarda, mas grupos compactos podem ser alvos melhores para manganelas. Se houver dano em área, divida a retaguarda em blocos que ainda possam apoiar a linha de frente. Espalhar demais pode transformar uma grande força em pequenos grupos derrotados isoladamente. O equilíbrio é preservar cobertura enquanto reduz concentração. Consulte as classes de cerco e sua versão antes de presumir relações específicas. [siege]"
      ],
      [
        "6. Teste comparativo",
        "Use duas batalhas semelhantes contra IA ou desafios de combate. Na primeira, controle tudo como um grupo. Na segunda, separe linha de frente e arqueiros, interrompa perseguições longas e retire unidades ameaçadas. Registre quantas unidades de retaguarda morreram e em que momento houve ruptura da proteção. Se o resultado piorar, investigue se você perdeu disparos ou separou demais as tropas. A melhoria desejada é menos perdas evitáveis, não uma técnica bonita."
      ]
    ],
    "table": {
      "headers": [
        "Formação",
        "Quando usar",
        "Quando adaptar"
      ],
      "rows": [
        [
          "Frente + retaguarda",
          "Cavalaria ameaça unidades à distância",
          "Flancos sem cobertura"
        ],
        [
          "Linha larga",
          "Reduzir concentração e cobrir passagem",
          "Inimigo concentra força num ponto"
        ],
        [
          "Grupos separados",
          "Dano em área e manobras",
          "Distância impede apoio"
        ],
        [
          "Flanco móvel",
          "Retaguarda inimiga acessível",
          "Lanceiros bloqueiam rota"
        ],
        [
          "Retirada escalonada",
          "Preservar tropas em combate ruim",
          "Saída está cortada"
        ]
      ]
    },
    "mission": [
      "Crie dois grupos, lanceiros e arqueiros. Faça uma linha de proteção e recuo independente.",
      "Treine uma ameaça lateral; mova apenas a parte necessária da proteção.",
      "Revise duas batalhas e identifique a primeira unidade de retaguarda que ficou exposta."
    ],
    "criterion": "Manter proteção durante um recuo e explicar a falha de formação em uma luta perdida.",
    "quiz": [
      {
        "q": "Cavaleiros aparecem pelo flanco direito, e a linha de lanças protege o centro. Qual ajuste é mais seguro?",
        "a": [
          "Mover todos para perseguir o cavaleiro mais próximo.",
          "Reposicionar parte das lanças e recuar arqueiros para cobertura, verificando o outro flanco.",
          "Separar arqueiros e enviar cada um numa direção."
        ],
        "correct": 1,
        "why": [
          "Abandonar o centro pode abrir outra rota.",
          "Correto. Proteção e retirada se complementam.",
          "Dispersão sem cobertura pode aumentar perdas."
        ]
      },
      {
        "q": "Sua retaguarda está compacta num gargalo e o adversário traz manganelas. Qual decisão faz sentido?",
        "a": [
          "Manter toda a retaguarda no mesmo ponto porque o gargalo sempre favorece defesa.",
          "Dividir em grupos que mantenham apoio e avaliar acesso seguro ao cerco.",
          "Enviar os arqueiros sozinhos diretamente ao cerco."
        ],
        "correct": 1,
        "why": [
          "Dano em área pode explorar o agrupamento.",
          "Correto. Reduzir concentração sem perder cobertura.",
          "A retaguarda pode ser destruída pela escolta."
        ]
      }
    ],
    "refs": [
      "army",
      "counter",
      "siege",
      "reading",
      "patch"
    ]
  },
  {
    "title": "Ouro, relíquias e controle de recursos",
    "objective": "Planejar a economia após o esgotamento das fontes iniciais e disputar objetivos sem comprometer toda a força.",
    "essential": [
      "Explore alternativas antes de esgotar a mina atual.",
      "Relíquias são renda passiva; locais sagrados são pontos controláveis e podem ser condição de vitória.",
      "Acesso econômico depende de proteção, visão e capacidade de manter a posição."
    ],
    "sections": [
      [
        "1. Calcule o horizonte da mina",
        "Se uma fonte tem 1.200 ouro restante e oito mineiros coletam, hipoteticamente, 40/min cada, a renda total é 320/min e a mina duraria cerca de 3 minutos e 45 segundos. A estimativa ignora deslocamento, melhorias e interrupções. Use o valor mostrado no jogo, não esse exemplo como capacidade padrão. Faça scouting da próxima mina antes de transferir trabalhadores. Uma economia que depende de ouro pode perder capacidade militar mesmo sem perder um único aldeão."
      ],
      [
        "2. Depósitos e segurança",
        "Uma mina externa próxima de uma rota inimiga não é equivalente à mina sob seu TC. Avalie distância dos reforços, passagem de cavalaria e possibilidade de abrigo ou retirada. Se construir torre ou posto, entenda o que ele cobre; não presuma invulnerabilidade. Se não consegue proteger uma mina, considere outra, uma composição com menor exigência de ouro ou uma fonte passiva. Não mova todo o grupo para uma área sem visão."
      ],
      [
        "3. Relíquias e escolta",
        "Em condições comuns, uma unidade religiosa de Castelos pode recolher relíquias e levá-las a um edifício que aceita depósito. A renda depende da civilização e de regras específicas. Para os Ingleses, confira o mosteiro; contra Sacro Império, Ordem do Dragão ou Vikings, investigue as exceções antes de planejar a disputa. O inimigo pode desejar as mesmas relíquias por razões econômicas ou mecânicas exclusivas. Um soldado de escolta que chega antes do religioso pode revelar se a rota é segura. [monastery] [relics]"
      ],
      [
        "4. Valor de uma fonte passiva",
        "Exemplo puramente didático: duas fontes geram 80 ouro/min cada, totalizando 160/min. Em dez minutos seriam 1.600 ouro. Se a captura exigiu 300 recursos de infraestrutura e unidade, o retorno simples seria 1 min 52,5 s depois do início da renda, tratando recursos como equivalentes. Essa conta não representa taxas de relíquias universais e não inclui o exército necessário para conquistar a área. Uma fonte que seria capturada pelo inimigo também possui valor de negação."
      ],
      [
        "5. Locais sagrados e comércio",
        "Locais sagrados geram benefícios enquanto controlados e, conforme as regras, podem iniciar contagem para vitória. Confira a interface e as condições da sala. Comércio é outra fonte recorrente, mas comerciantes percorrem rotas que podem ser interrompidas. Proteja as aproximações, não apenas o mercado. Em equipe, coordene a rota antes de investir muitos recursos. Se o inimigo ameaça o comércio, o retorno de novos comerciantes pode ser pior que o de defesa ou produção. [sacred] [rules]"
      ],
      [
        "6. Domínio sustentável",
        "Escolha um objetivo que resolva seu gargalo: mina para besteiros, relíquia para renda, posição para proteger comida. Não espalhe tropas em todos os recursos ao mesmo tempo. Quando garantir uma posição, estabeleça visão e caminho de reforço; depois decida qual objetivo seguinte é útil. Observe a renda real após capturar uma área. Se não consegue coletar ali sem perder trabalhadores, o domínio é nominal, não econômico."
      ]
    ],
    "table": {
      "headers": [
        "Objetivo",
        "Pergunta-chave",
        "Risco"
      ],
      "rows": [
        [
          "Mina externa",
          "Quanto tempo resta na atual?",
          "Incursões e distância"
        ],
        [
          "Relíquia",
          "Existe escolta e depósito?",
          "Religioso isolado"
        ],
        [
          "Local sagrado",
          "A vitória por controle está ativa?",
          "Dividir tropas demais"
        ],
        [
          "Comércio",
          "A rota é defensável?",
          "Perder comerciantes repetidamente"
        ],
        [
          "Floresta externa",
          "A coleta reduz deslocamento?",
          "Lenhadores expostos"
        ]
      ]
    },
    "mission": [
      "Antes de Castelos, marque uma mina alternativa e duas relíquias.",
      "Ao avançar, escolha um objetivo e organize visão, escolta e retirada.",
      "Compare renda e perdas antes e depois; registre por que escolheu aquele objetivo."
    ],
    "criterion": "Antecipar o esgotamento de uma fonte e estabelecer alternativa com proteção adequada.",
    "quiz": [
      {
        "q": "Sua mina acaba em cerca de dois minutos, e o único local conhecido está ao lado do rival. Qual ação priorizar?",
        "a": [
          "Esperar o ouro acabar.",
          "Explorar alternativas e preparar proteção ou ajustar a composição antes do esgotamento.",
          "Enviar todos os mineradores imediatamente."
        ],
        "correct": 1,
        "why": [
          "Atraso pode interromper produção.",
          "Correto. Antecipação mantém opções abertas.",
          "Sem visão, o risco é alto."
        ]
      },
      {
        "q": "Você pode disputar duas relíquias, mas só tem escolta para uma rota. O que é mais razoável?",
        "a": [
          "Dividir a escolta em grupos incapazes de defender cada rota.",
          "Enviar religiosos sozinhos pelas duas rotas.",
          "Garantir uma rota com visão e força, reavaliando a outra depois."
        ],
        "correct": 2,
        "why": [
          "Dividir sem capacidade pode perder ambos os objetivos.",
          "Religiosos expostos são vulneráveis.",
          "Correto. Concentre recursos onde há retorno provável."
        ]
      }
    ],
    "refs": [
      "monastery",
      "relics",
      "sacred",
      "rules",
      "scouting",
      "patch"
    ]
  },
  {
    "title": "Cerco: rompa posições sem desperdiçar a escolta",
    "objective": "Selecionar cerco pela ameaça, preparar logística e reconhecer quando uma ofensiva estrutural deve ser interrompida.",
    "essential": [
      "Arietes, trabuquetes e bombardas têm função estrutural; manganelas atacam grupos de unidades.",
      "Escolha uma posição que permita defender o cerco e manter reforços.",
      "Não compre cerco para compensar uma batalha de escolta que já perdeu."
    ],
    "sections": [
      [
        "1. Defina a estrutura que precisa cair",
        "O primeiro objetivo pode ser uma torre que impede ouro, um edifício de produção, um marco ou uma fortificação que bloqueia o avanço. Escolha aquele cuja remoção altera o acesso ao mapa ou a capacidade rival. Não avance diretamente à estrutura mais cara sem considerar cobertura. Se o inimigo está concentrado atrás de defesa forte, negar recursos externos pode ser mais eficiente até reunir cerco e escolta suficientes."
      ],
      [
        "2. Arietes e o combate próximo",
        "Arietes servem para atacar construções e precisam se aproximar. Em situações e civilizações habilitadas, infantaria pode construí-los em campo; confira tecnologia e requisitos. O custo do ariete é apenas parte da ofensiva: se você não consegue expulsar as tropas que o ameaçam, pode perder o investimento antes de derrubar a estrutura. Durante o ataque, proteja os lados e evite que soldados ou trabalhadores adversários cheguem ao ariete sem oposição. [ram] [siege]"
      ],
      [
        "3. Trabuquetes e pressão a distância",
        "Trabuquetes permitem atacar estruturas de uma posição mais distante, reduzindo algumas exposições, mas continuam vulneráveis a incursões e unidades que alcancem a retaguarda. Use visão e mantenha linha de frente entre o cerco e a força adversária. Se o inimigo avança para destruir o cerco, avalie recuar, proteger ou combater conforme a composição. Não deixe toda a escolta perseguir uma unidade e abandonar os equipamentos."
      ],
      [
        "4. Manganelas e o alvo correto",
        "Manganelas são especialmente úteis contra grupos de unidades, sobretudo retaguardas concentradas, e não devem ser confundidas com o papel primário do cerco estrutural. O patch 17.0 adiciona comportamentos de prioridade de alvo configuráveis; as notas distinguem os equipamentos que continuam priorizando construções. Verifique o comando real da sua unidade antes de assumir que ela escolherá o alvo pretendido. [patch] [siege]"
      ],
      [
        "5. Planeje o custo total da ofensiva",
        "Exemplo hipotético: um equipamento custa 300 recursos e sua escolta 600. Se perder ambos ao tentar derrubar uma torre de importância limitada, o prejuízo pode superar o benefício. Ao planejar, inclua produção de reposição, tempo de deslocamento e defesa da base. Recursos investidos em cerco não estão disponíveis para responder a uma incursão. Uma vantagem militar local só se torna vantagem estratégica quando há capacidade de mantê-la depois do primeiro objetivo."
      ],
      [
        "6. Sequência operacional",
        "Explore a posição e a escolta adversária. Identifique terreno e rota de retirada. Reúna a força, mova o cerco atrás da proteção e escolha um objetivo. Durante o ataque, mantenha visão dos flancos e produção de reforços. Depois que a estrutura cair, pare para verificar se a próxima posição é acessível e se sua base está segura. Se a escolta estiver perdendo ou o inimigo ameaçar seu cerco por uma rota descoberta, interrompa a ofensiva. O objetivo é controlar terreno, não manter a ordem de ataque até morrer."
      ]
    ],
    "table": {
      "headers": [
        "Ferramenta",
        "Objetivo típico",
        "Proteção necessária"
      ],
      "rows": [
        [
          "Ariete",
          "Estruturas em alcance próximo",
          "Escolta contra corpo a corpo"
        ],
        [
          "Trabuquete",
          "Pressão estrutural a distância",
          "Visão, flancos e retirada"
        ],
        [
          "Bombarda",
          "Destruição estrutural avançada",
          "Força mista e reposição"
        ],
        [
          "Mangonel / mangonela",
          "Grupos de tropas",
          "Linha de frente contra acesso inimigo"
        ]
      ]
    },
    "mission": [
      "Escolha uma posição defensiva de IA e investigue a escolta.",
      "Use cerco estrutural disponível na sua era, com dois tipos de apoio adequados.",
      "Registre estrutura destruída, perdas e posição final; interrompa se perder a proteção."
    ],
    "criterion": "Destruir uma posição com parte do cerco sobrevivente e conseguir justificar o próximo objetivo ou recuo.",
    "quiz": [
      {
        "q": "Seu ariete chega à torre, mas a escolta perde para o exército rival. Qual é a decisão mais eficiente?",
        "a": [
          "Continuar atacando até o ariete morrer.",
          "Recuar se possível, corrigir composição e só retornar com proteção suficiente.",
          "Construir outro ariete no mesmo lugar sem tropas."
        ],
        "correct": 1,
        "why": [
          "A torre não justifica perder a força sem retorno.",
          "Correto. Preserve investimento e recupere superioridade local.",
          "Mais cerco não resolve a escolta perdida."
        ]
      },
      {
        "q": "Você derrubou uma torre; sua cavalaria persegue tropas e o cerco fica sem proteção. O que fazer?",
        "a": [
          "Reorganizar escolta e conferir os flancos antes do próximo alvo.",
          "Enviar cerco sozinho para aproveitar a vantagem.",
          "Ignorar a base e mandar tudo perseguir."
        ],
        "correct": 0,
        "why": [
          "Correto. A vitória local não elimina riscos.",
          "Cerco isolado pode ser destruído.",
          "A perseguição pode desperdiçar a vantagem."
        ]
      }
    ],
    "refs": [
      "ram",
      "siege",
      "siegedef",
      "patch",
      "englishUnits"
    ]
  }
]);

/* Revisão 04: lições 16–20. */
deepLessons.push(...[
  {
    "title": "Reforços: dimensione a máquina de guerra",
    "objective": "Relacionar renda, capacidade dos edifícios e perdas para sustentar uma ofensiva sem interromper a economia.",
    "essential": [
      "Conte quantas unidades consegue repor por minuto, não só quantas possui agora.",
      "Calcule separadamente demanda de alimento, madeira e ouro por fila.",
      "Use pontos de reunião seguros e envie reforços em grupos quando houver risco."
    ],
    "sections": [
      [
        "1. Estoque e capacidade",
        "Um jogador com 30 soldados e capacidade de repor três por minuto pode perder uma guerra longa para outro que começa com 20 e repõe oito por minuto. Em um modelo sem outras diferenças, após dois minutos ambos teriam recebido seis e dezesseis reforços, respectivamente: 36 contra 36 antes das perdas. Na partida real, o tamanho inicial também afeta as trocas. A conta mostra por que uma batalha vencida não resolve o problema de produção e por que infraestrutura sem renda não é uma vantagem automática."
      ],
      [
        "2. Calcule demanda por edifício",
        "A capacidade máxima de uma fila é 60 dividido pelo tempo de treinamento em segundos. Para uma unidade hipotética de 60 alimento e 20 madeira com ciclo de 20 segundos, uma fila produz três/min e consome 180 alimento e 60 madeira por minuto. Duas filas consomem 360 e 120, respectivamente. Some 150 alimento/min para o TC genérico e a demanda total chega a 510 alimento e 120 madeira. Confira os valores reais no Explorer e no jogo, especialmente marcos que aceleram produção ou alteram custos. [englishUnits] [economy]"
      ],
      [
        "3. Edifícios demais ou de menos",
        "Se há recursos suficientes, população livre e todas as filas produzem continuamente, adicionar uma estrutura pode elevar a capacidade. Se as filas param por falta de recurso, construir outra não resolve. Se as filas estão vazias por desatenção, o problema é execução. Separe essas três causas. Tecnologias de produção como Military Academy podem mudar o tempo de treinamento; compare a disponibilidade e o efeito para sua civilização antes de comprar. [militaryAcademy]"
      ],
      [
        "4. Filas e reservas",
        "Enfileirar muitas unidades de uma vez impede esquecer a produção, mas compromete recursos que poderiam financiar uma reação. Não trate fila longa como pecado universal: quando a atenção está ocupada e a composição é adequada, alguma reserva de fila ajuda. O erro é comprometer toda a renda em unidades que já não respondem ao adversário. Mantenha margem para casas, counters emergenciais e melhorias planejadas. Revise o estoque ao mudar de composição."
      ],
      [
        "5. Reforços precisam chegar",
        "A distância entre o quartel e o combate é um atraso. Unidades que saem de uma em uma podem morrer antes de se juntar ao exército. Ajuste o ponto de reunião para uma posição segura atrás da força, confira o trajeto e agrupe reforços diante de uma ameaça. Construções avançadas podem reduzir o deslocamento, mas também ficam expostas. Não retire toda a produção da base se o inimigo puder atacar por outro lado."
      ],
      [
        "6. O ciclo após uma batalha",
        "Conte perdas por função: quantas lanças sobraram para proteger arqueiros? Quanto dano à distância ainda existe? O inimigo mudou a composição? Antes de reforçar automaticamente o tipo mais numeroso, identifique a lacuna. Se o exército perdeu a linha de frente, recue até recompor proteção. Se venceu e possui economia ativa, mantenha pressão apenas enquanto consegue sustentar a posição. No replay, compare a força disponível imediatamente e dois minutos depois do combate."
      ]
    ],
    "table": {
      "headers": [
        "Sintoma",
        "Causa provável",
        "Correção"
      ],
      "rows": [
        [
          "Filas ativas e estoque crescente",
          "Capacidade insuficiente",
          "Adicionar produção se houver população"
        ],
        [
          "Filas paradas, recurso baixo",
          "Déficit econômico",
          "Realocar ou ajustar composição"
        ],
        [
          "Filas vazias, recursos disponíveis",
          "Desatenção ou decisão pendente",
          "Retomar produção útil"
        ],
        [
          "Tropas morrem a caminho",
          "Ponto de reunião exposto",
          "Agrupar e alterar rota"
        ],
        [
          "Exército perde proteção",
          "Composição de reposição inadequada",
          "Repor a função ausente"
        ]
      ]
    },
    "mission": [
      "Escolha uma unidade e consulte seu custo e duração de treino reais.",
      "Calcule a demanda de duas filas e de um TC; distribua a coleta e compare com a renda observada.",
      "Em uma partida, registre a força antes e dois minutos depois de um combate."
    ],
    "criterion": "Identificar se o limite de reposição é renda, população, capacidade, atenção ou logística e corrigir a causa.",
    "quiz": [
      {
        "q": "Duas filas hipotéticas de 20 s consomem 60 alimento por unidade. Um TC consome 150 alimento/min. Qual demanda total?",
        "a": [
          "360 alimento/min.",
          "510 alimento/min.",
          "270 alimento/min."
        ],
        "correct": 1,
        "why": [
          "Esse é apenas o custo das duas filas militares.",
          "Correto: 2 × 3 × 60 + 150.",
          "Esse valor subestima as duas filas."
        ]
      },
      {
        "q": "Você possui recursos e população, mas seus três quartéis ficam vazios por esquecer de produzir durante a luta. Qual intervenção inicial?",
        "a": [
          "Adicionar outros três quartéis.",
          "Investir em coleta de pedra.",
          "Configurar seleção de produção e retornar às filas nos intervalos seguros."
        ],
        "correct": 2,
        "why": [
          "Não resolve o uso da infraestrutura existente.",
          "Não há evidência de falta de pedra.",
          "Correto. A restrição observada é atenção."
        ]
      }
    ],
    "refs": [
      "englishUnits",
      "economy",
      "militaryAcademy",
      "army",
      "patch"
    ]
  },
  {
    "title": "Geografia: adapte a abertura ao mapa",
    "objective": "Reconhecer rotas, gargalos, pesca e objetivos disputados para escolher uma estratégia que realmente funcione naquele terreno.",
    "essential": [
      "Classifique o mapa por rotas de ataque, acesso à água e recursos externos.",
      "Defenda áreas críticas e passagens úteis em vez de muralhar tudo.",
      "Se houver pesca, compare retorno, custo de madeira, proteção e risco terrestre."
    ],
    "sections": [
      [
        "1. Leia a geração, não apenas o nome",
        "O mesmo tipo de mapa pode ter diferenças na posição das florestas, minas e passagens. Ao começar, observe os recursos seguros perto do TC, os caminhos até o adversário e os objetivos centrais. Uma mina atrás do TC pede proteção diferente de uma mina virada para o inimigo. O patch 17.0 modificou alguns aspectos da geração e distribuição de jogadores em equipes; não confie cegamente em mapas antigos. [patch]"
      ],
      [
        "2. Mapas abertos",
        "Múltiplas rotas facilitam incursões e exigem visão periférica. Em vez de concentrar todos os lanceiros no ouro, pense nas aproximações de madeira e alimento. Uma força móvel pode ameaçar áreas distantes e forçar redistribuição da defesa. Uma expansão econômica é viável quando você consegue protegê-la, não simplesmente quando possui os recursos. Antes de enviar a força principal, confirme a rota de retirada e mantenha capacidade de responder ao outro lado."
      ],
      [
        "3. Mapas fechados e gargalos",
        "Passagens estreitas podem reduzir a facilidade de ataques e favorecer investimento econômico, mas não tornam você imune. O adversário pode construir cerco, pressionar um ponto de passagem ou controlar os recursos externos. Muralhas curtas em locais úteis podem atrasar e canalizar ataques; evite gastar madeira fechando áreas irrelevantes. Se o mapa concentra tropas em um corredor, avalie dano em área e proteção de cerco. Um mapa fechado continua exigindo scouting."
      ],
      [
        "4. Mapas híbridos: compare o custo da pesca",
        "Uma doca abre acesso a barcos de pesca, que podem acrescentar produção econômica sem usar a fila do TC. Isso exige madeira, tempo de construção e proteção. O retorno depende da distância entre doca e peixes, tipo de peixe, civilização e regras do patch. Se sua doca ficar exposta a uma frota rival, o investimento pode ser perdido. Em vez de copiar uma abertura terrestre, reserve madeira para o plano naval e confira se ainda consegue financiar casas e defesa em terra. [water]"
      ],
      [
        "5. Água dominante",
        "Em mapas de ilhas ou costas importantes, visão naval, docas, barcos militares e transporte podem determinar acesso à economia e ao território. Consulte as classes navais e seus bônus atuais antes de escolher counters; regras antigas podem ter mudado. Não trate barcos de pesca como unidades militares. Ao desembarcar, proteja transporte e escolha posição onde a força consiga se reunir sem ficar isolada. Se perder controle da água, avalie fonte terrestre alternativa e possibilidade de recuperar a frota em vez de investir cegamente em novos barcos. [water]"
      ],
      [
        "6. Faça um mapa mental de três pontos",
        "Antes do primeiro ataque, identifique: ponto de renda mais vulnerável, ponto de passagem mais importante e próximo recurso que pretende disputar. Trace mentalmente uma rota de saída. Se o adversário muda de posição, atualize as três informações. A missão é aprender a alterar a build por razões observáveis: mais defesa em mapa aberto, orçamento naval quando a pesca vale o risco, cerco em corredores protegidos ou pressão territorial quando o centro concentra recursos."
      ]
    ],
    "table": {
      "headers": [
        "Configuração",
        "Prioridade inicial",
        "Erro a evitar"
      ],
      "rows": [
        [
          "Aberta",
          "Visão, proteção local e mobilidade",
          "Expor recursos durante ataque"
        ],
        [
          "Semifechada",
          "Controlar passagens e flancos",
          "Assumir uma única rota"
        ],
        [
          "Fechada",
          "Economia segura, controle e cerco",
          "Ficar sem recursos externos"
        ],
        [
          "Híbrida",
          "Avaliar pesca e defesa terrestre",
          "Comprometer toda madeira na água"
        ],
        [
          "Aquática",
          "Economia naval, visão e transporte",
          "Ignorar costas e desembarques"
        ],
        [
          "Recursos centrais",
          "Ocupar objetivo de valor",
          "Dividir força sem sustentação"
        ]
      ]
    },
    "mission": [
      "Jogue dois mapas terrestres de geometria diferente e desenhe mentalmente duas aproximações e uma retirada.",
      "Em mapa híbrido, teste uma abertura com pesca e outra sem, anotando madeira, renda e defesa.",
      "Registre três adaptações necessárias em relação à abertura terrestre padrão."
    ],
    "criterion": "Explicar como o mapa alterou pelo menos três decisões, sem justificar derrota apenas pelo nome do mapa.",
    "quiz": [
      {
        "q": "Em mapa híbrido, você tem madeira para doca ou quartel, e o scout vê ameaça montada precoce. Qual decisão é melhor?",
        "a": [
          "Construir doca porque pesca sempre dá vantagem.",
          "Avaliar se consegue financiar proteção terrestre antes de comprometer a madeira com pesca.",
          "Ignorar a água pelo restante da partida."
        ],
        "correct": 1,
        "why": [
          "O retorno exige segurança.",
          "Correto. A ameaça altera o custo de oportunidade.",
          "A decisão pode mudar após estabilizar."
        ]
      },
      {
        "q": "Num mapa fechado, o adversário controla as minas externas. Você possui muralhas, mas o ouro inicial acaba. Qual resposta é mais útil?",
        "a": [
          "Adicionar muralhas sem plano de renda.",
          "Esperar a Imperial sem ouro.",
          "Preparar força e visão para disputar uma mina ou estabelecer outra fonte segura."
        ],
        "correct": 2,
        "why": [
          "Mais defesa não resolve a escassez.",
          "A falta de ouro pode impedir esse avanço.",
          "Correto. A posição precisa sustentar sua economia."
        ]
      }
    ],
    "refs": [
      "water",
      "patch",
      "scouting",
      "siege",
      "economy"
    ]
  },
  {
    "title": "Recuperação de crises: interrompa a sequência de erros",
    "objective": "Diagnosticar a primeira causa de uma crise e executar uma recuperação que preserve a capacidade de continuar jogando.",
    "essential": [
      "Proteja trabalhadores e a produção que ainda existe.",
      "Corrija a causa imediata antes de retomar planos caros.",
      "Reúna reforços e recupere visão antes de buscar vingança."
    ],
    "sections": [
      [
        "1. O efeito dominó",
        "Uma incursão pode começar com três aldeões mortos, mas a derrota acontece depois: outros trabalhadores ficam abrigados, o TC para, faltam recursos, você produz counters tarde e envia reforços isolados. A primeira perda é diferente da cadeia de decisões que a amplifica. Seu objetivo de recuperação é interromper essa cadeia. Não precisa recuperar toda a posição instantaneamente; precisa impedir que o dano continue aumentando."
      ],
      [
        "2. Prioridade zero: sobreviver",
        "Localize a ameaça. Retire trabalhadores diretamente expostos e preserve os que continuam coletando com segurança. Verifique o estado dos edifícios de produção e se a população permite reforços. Use tropas que já existem para proteger uma rota ou retardar o ataque. Não invista em expansão, melhoria demorada ou mudança completa de base enquanto não sabe se consegue defender o próximo minuto. Se a defesa atual não pode sustentar uma posição, recue para uma área mais segura quando disponível. [raids] [siegedef]"
      ],
      [
        "3. Perda de renda ou de estoque",
        "Se perdeu acesso ao ouro, a falta é de renda, mesmo que ainda possua 300 no estoque. Se gastar 200 imediatamente, resta pouco para o objetivo seguinte. Localize nova fonte e ajuste produção de curto prazo. Unidades que não usam ouro podem manter defesa se forem adequadas ao adversário; não escolha tropas inadequadas só por serem baratas. Se perdeu muitos trabalhadores, recupere a fila do TC e proteja fontes de alimento antes de tentar reconstruir o exército inteiro."
      ],
      [
        "4. Perda militar e concentração",
        "Depois de perder a força principal, o adversário pode controlar a rota dos reforços. Mude o ponto de reunião e reúna os sobreviventes. Identifique qual classe causou a derrota; se a resposta exige nova era ou edifício, avalie como sobreviver durante essa transição. Use defesa existente e terreno para ganhar tempo. Enviar um soldado por vez costuma desperdiçar recursos que poderiam formar uma força capaz de lutar junta. Retomar uma posição depende de capacidade, não de orgulho."
      ],
      [
        "5. A recuperação econômica em números",
        "Modelo hipotético: dez trabalhadores deixam de coletar por um minuto, com taxa de 40/min. A interrupção custa 400 recursos de renda potencial. Se cinco conseguem retornar com segurança após 15 segundos e cinco após um minuto, a perda estimada cai para 250. O exemplo ignora mortes e mudança de tarefa. Ele mostra que abrigar por tempo indefinido depois da ameaça pode prolongar o dano. Retome a coleta seletivamente e confirme se o inimigo realmente saiu."
      ],
      [
        "6. Defina a condição de retorno",
        "Considere a crise estabilizada quando trabalhadores estão em tarefas seguras, a produção relevante voltou, existe uma força defensiva coerente e há informação recente sobre a ameaça. Só então reavalie o objetivo original: talvez seja necessário adiar Castelos, abandonar uma expansão ou escolher outra rota. Se ainda perde a mesma fonte de renda a cada incursão, o problema não foi resolvido. Registre a primeira decisão que teria reduzido o dano e pratique apenas essa correção na próxima partida."
      ]
    ],
    "table": {
      "headers": [
        "Crise",
        "Primeiro passo",
        "Critério de estabilização"
      ],
      "rows": [
        [
          "Ouro negado",
          "Retirar e localizar alternativa",
          "Renda segura ou composição adaptada"
        ],
        [
          "Exército destruído",
          "Reunir sobreviventes e counters",
          "Força reunida em posição defensável"
        ],
        [
          "População bloqueada",
          "Infraestrutura populacional",
          "Fila volta a produzir"
        ],
        [
          "Torre avançada",
          "Avaliar ameaça e realocar",
          "Coleta segura e plano de remoção"
        ],
        [
          "Cerco na base",
          "Proteger economia e enfrentar escolta",
          "Ameaça estrutural controlada"
        ],
        [
          "Aliado pressionado",
          "Comunicar e avaliar chegada",
          "Defesa ou contra-ação coordenada"
        ]
      ]
    },
    "mission": [
      "Jogue contra uma IA agressiva adequada ao seu nível; não sabote sua economia deliberadamente.",
      "Ao primeiro ataque, registre mentalmente ameaça, trabalhadores, resposta e retorno à coleta.",
      "No replay, encontre a primeira falha causal e proponha uma mudança específica para o próximo jogo."
    ],
    "criterion": "Recuperar produção e coleta após uma crise e demonstrar uma correção causal em uma tentativa posterior.",
    "quiz": [
      {
        "q": "O rival destruiu seu exército e permanece entre a produção e a antiga frente. Você tem recursos. Qual resposta?",
        "a": [
          "Enviar toda unidade assim que sai, pelo mesmo caminho.",
          "Mudar ponto de reunião, preparar counters e concentrar reforços em posição segura.",
          "Pesquisar uma melhoria econômica e ignorar o exército rival."
        ],
        "correct": 1,
        "why": [
          "Reforços isolados podem ser destruídos.",
          "Correto. Preserva capacidade de reconstruir a força.",
          "Uma melhoria não elimina a ameaça imediata."
        ]
      },
      {
        "q": "Você expulsou quatro cavaleiros, mas os lenhadores continuam abrigados. Qual prioridade?",
        "a": [
          "Confirmar rota segura e retomar coleta, mantendo proteção contra retorno.",
          "Perseguir os cavaleiros com todos os lanceiros.",
          "Continuar com todos abrigados até a próxima era."
        ],
        "correct": 0,
        "why": [
          "Correto. Interrompe a perda econômica sem abandonar defesa.",
          "Pode reabrir a vulnerabilidade.",
          "Prolonga o dano sem evidência de ameaça atual."
        ]
      }
    ],
    "refs": [
      "raids",
      "siegedef",
      "scouting",
      "economy",
      "army"
    ]
  },
  {
    "title": "Coordenação em equipe: converta comunicação em vantagem",
    "objective": "Combinar funções, janelas de ataque, defesa local e reforços com um aliado sem depender de coordenação perfeita.",
    "essential": [
      "Comunique alvo, momento aproximado, composição e risco.",
      "Combine funções complementares e mantenha defesa em casa.",
      "Concentre forças num objetivo que a equipe consegue sustentar."
    ],
    "sections": [
      [
        "1. Uma mensagem deve mudar uma ação",
        "Dizer que o inimigo é forte não informa ao aliado o que fazer. Uma mensagem útil descreve ameaça, posição e necessidade: cavalaria no meu ouro, preciso de lanças aqui; ou vou pressionar a madeira adversária, seus cavaleiros conseguem chegar? Use pings quando úteis e evite explicar toda a estratégia durante uma emergência. Confirme se o aliado consegue agir. Se não responder ou estiver distante, planeje defesa com seus próprios recursos."
      ],
      [
        "2. Complementaridade sem dependência",
        "Exemplo: Ingleses e Franceses combinam arcos longos com cavalaria pesada. Os arcos podem remover lanceiros leves, enquanto cavaleiros ameaçam coletores e retaguarda. Isso não dispensa anticavalaria própria, porque os dois exércitos podem estar separados. Se o adversário produz blindados, a dupla deve decidir quem fará besteiros e como protegê-los. O objetivo é eliminar lacunas, não obrigar cada jogador a produzir apenas uma unidade. [english] [counter]"
      ],
      [
        "3. Tempo de chegada",
        "Suponha que seu aliado esteja a 50 segundos do objetivo e você a 15. Se atacar imediatamente, enfrentará sozinho a defesa durante aproximadamente 35 segundos, em um modelo de deslocamento sem obstáculos. Espere em posição segura, ameace sem comprometer a força ou coordene nova chegada. Não conte com tempo exato se não conhece a rota. Uma ofensiva conjunta perde valor quando os exércitos entram sucessivamente e são derrotados separadamente."
      ],
      [
        "4. Flanco e posição central",
        "Em equipes maiores, jogadores externos podem estar mais expostos, enquanto uma posição central pode permitir reforço em múltiplas direções. Mas a geração do mapa e a presença de rotas alternativas mudam tudo. Combine quem investe em pressão, quem fornece apoio e quem pode crescer com segurança. Se o inimigo ameaça o jogador que cresce, as funções precisam mudar. O patch 17.0 inclui alterações de distribuição de posições em equipes; observe a partida em vez de assumir um desenho fixo. [patch]"
      ],
      [
        "5. Defesa conjunta ou contra-ataque",
        "Se um aliado está sob pressão, compare tempo de chegada, força inimiga e risco à própria base. Reforçar pode ser melhor quando a defesa consegue segurar até sua chegada. Um contra-ataque pode forçar retirada rival, mas pode não ajudar se o aliado cair antes. Comunique a decisão e seu prazo. Não abandone o aliado por automatismo e não envie toda a força para uma defesa impossível sem avaliar alternativas. Confira a condição de vitória: a perda de um jogador pode alterar drasticamente a posição da equipe. [rules]"
      ],
      [
        "6. Logística e revisão",
        "Planejem locais de reunião, passagens e comércio quando relevante. Uma rota comercial pode exigir defesa de mais de um jogador. Após a partida, revisem um momento de coordenação: a mensagem foi clara? A força chegou junta? A economia de alguém ficou exposta? Escolham uma única alteração na comunicação para o próximo treino. O objetivo não é controlar o aliado; é compartilhar informação e sincronizar decisões."
      ]
    ],
    "table": {
      "headers": [
        "Situação",
        "Mensagem útil",
        "Ação coordenada"
      ],
      "rows": [
        [
          "Cavalaria ameaça ouro",
          "Montados no meu ouro; preciso de lanças",
          "Defesa local e reforço se viável"
        ],
        [
          "Alvo vulnerável",
          "Madeira externa exposta; chegar juntos?",
          "Sincronizar chegada"
        ],
        [
          "Inimigo mistura classes",
          "Blindados e arqueiros; faço besteiros",
          "Aliado protege e responde à retaguarda"
        ],
        [
          "Aliado atrasado",
          "Ainda a 40 s; aguarde em segurança",
          "Não comprometer força isolada"
        ],
        [
          "Rota comercial exposta",
          "Inimigo no trajeto do mercado",
          "Proteger ou redirecionar rota"
        ]
      ]
    },
    "mission": [
      "Jogue 2v2 com um amigo ou IA e defina sua função inicial; se a IA não aceita comunicação, registre as mensagens que enviaria.",
      "Escolha um alvo comum e compare os tempos reais de chegada.",
      "Revise um momento de coordenação, identificando mensagem, ação e consequência."
    ],
    "criterion": "Demonstrar uma ação conjunta ou complementar sem perder controle da própria economia, justificando a decisão de defender ou atacar.",
    "quiz": [
      {
        "q": "Seu aliado chega em 45 s. Você já está perto de um TC inimigo defendido e não pode vencer sozinho. O que fazer?",
        "a": [
          "Atacar imediatamente para não perder tempo.",
          "Manter posição segura, atualizar visão e sincronizar a entrada com o aliado.",
          "Dividir todas as tropas entre dois TCs."
        ],
        "correct": 1,
        "why": [
          "Pode comprometer a força antes dos reforços.",
          "Correto. Concentração exige sincronização.",
          "Dispersão agrava a falta de força local."
        ]
      },
      {
        "q": "O aliado produz cavaleiros; você produz arcos longos. O inimigo adiciona cavalaria contra seus arcos. Qual ajuste?",
        "a": [
          "Manter proteção anticavalaria e coordenar a força móvel aliada.",
          "Produzir apenas mais arcos porque o aliado já tem cavalaria.",
          "Enviar seus arcos na frente para que os cavaleiros aliados cheguem depois."
        ],
        "correct": 0,
        "why": [
          "Correto. Complementaridade não elimina a necessidade de defesa local.",
          "A vulnerabilidade à cavalaria permanece.",
          "A retaguarda ficaria exposta."
        ]
      }
    ],
    "refs": [
      "english",
      "counter",
      "army",
      "patch",
      "rules"
    ]
  },
  {
    "title": "Replays: transforme derrota em treino deliberado",
    "objective": "Analisar uma partida em poucos minutos, identificar uma causa verificável e testar uma correção na próxima tentativa.",
    "essential": [
      "Revise a primeira falha relevante, não apenas a batalha final.",
      "Separe o que sabia na hora do que descobriu ao assistir ao replay.",
      "Escolha uma correção específica e compare a próxima tentativa."
    ],
    "sections": [
      [
        "1. Onde encontrar a partida",
        "Segundo o suporte oficial, abra o retrato no menu principal, acesse o histórico de partidas e use a opção de assistir ao replay. O histórico mantém até dez partidas recentes e atualizações podem tornar replays antigos incompatíveis. Faça a revisão logo após o jogo e guarde suas anotações. Se quiser analisar uma partida alheia, use apenas históricos que o jogador disponibilizou. O projeto não necessita de acesso a contas ou dados privados. [replayOfficial]"
      ],
      [
        "2. A rotina de dez minutos",
        "Nos dois primeiros minutos de revisão, consulte estatísticas disponíveis: aldeões, economia, perdas e tempos de avanço. Depois volte ao começo e procure filas vazias, população bloqueada ou distribuição inadequada. Nos minutos seguintes, examine a primeira informação que deveria ter mudado o plano e a primeira batalha importante. Reserve o final para escrever uma correção. Não é necessário assistir a cada minuto de uma partida de uma hora; aprofunde a janela que explica o problema. [replayReview]"
      ],
      [
        "3. Encontre o primeiro erro causal",
        "Imagine que perdeu o ouro aos seis minutos. O replay mostra estábulo inimigo aos 4:10, nenhum quartel até 5:30 e lanceiros chegando depois do ataque. A derrota militar posterior pode ser consequência de scouting não convertido em defesa. Registre a evidência, não apenas o sintoma. Se o estábulo não estava visível na sua perspectiva, não culpe a decisão por ignorar informação que não possuía; nesse caso, talvez a falha seja a rota de exploração. A revisão deve distinguir erro de decisão, execução ou informação."
      ],
      [
        "4. Compare métricas com contexto",
        "Aldeões aos minutos 5 e 10, tempo de TC ocioso, início e fim da Feudal, bloqueios populacionais, estoque sem finalidade e perdas por incursão são métricas úteis. Não existe um único valor competitivo para todos os mapas e civilizações. Se investiu em unidades defensivas para sobreviver a uma pressão, chegar mais tarde à Feudal pode ser racional. Compare tentativas de mesma civilização e condições semelhantes, e use o modelo de 20 segundos apenas quando aplicável. [economy]"
      ],
      [
        "5. Use a perspectiva correta",
        "O modo observador oferece ferramentas para comparar economia, militar e tecnologias, mas a visão completa não representa o que você sabia durante a partida. Quando a função estiver disponível, alterne para a perspectiva do jogador ou avalie as áreas que haviam sido exploradas. Identifique se o rival mudou de composição antes ou depois de sua decisão. Se não possui dados suficientes, registre a incerteza em vez de criar uma explicação convincente, porém falsa. [observer]"
      ],
      [
        "6. Uma correção por vez",
        "Escreva no formato: minuto, evidência, causa provável, consequência, ação alternativa e métrica de sucesso. Exemplo: 4:10, estábulo visível, não preparei quartel, perdi quatro aldeões aos 6:00; próxima partida, ao observar produção montada, verificar quartel e proteção local. Sucesso: reagir antes do contato e reduzir perdas. Repita em situação semelhante. Só depois de automatizar essa correção, trabalhe outra. O objetivo é transformar conhecimento em hábito, e não montar uma lista interminável de defeitos."
      ]
    ],
    "table": {
      "headers": [
        "Evidência no replay",
        "Hipótese causal",
        "Correção testável"
      ],
      "rows": [
        [
          "TC parado por falta de alimento",
          "Renda insuficiente ou gasto concorrente",
          "Reservar demanda do TC e ajustar coleta"
        ],
        [
          "População cheia antes da Feudal",
          "Casa tardia",
          "Verificar população durante ciclo"
        ],
        [
          "Estábulo visível sem resposta",
          "Scouting não virou decisão",
          "Antecipar proteção montada"
        ],
        [
          "Arqueiros na frente de lanças",
          "Controle de grupos inadequado",
          "Separar e reposicionar retaguarda"
        ],
        [
          "Reforços morrem isolados",
          "Rota exposta",
          "Mudar ponto de reunião"
        ],
        [
          "Muito ouro, falta madeira",
          "Distribuição desalinhada",
          "Realocar e medir filas"
        ]
      ]
    },
    "mission": [
      "Revise duas partidas, uma vitória e uma derrota, se disponíveis.",
      "Em cada uma, registre seis campos: minuto, evidência, hipótese, consequência, alternativa e métrica.",
      "Na próxima partida, teste uma única correção e compare o resultado."
    ],
    "criterion": "Identificar uma falha verificável, testar uma correção reproduzível e explicar se a mudança melhorou a métrica escolhida.",
    "quiz": [
      {
        "q": "No replay com visão completa, você vê um estábulo aos 3:30 que não estava visível para você na partida. Qual conclusão é mais rigorosa?",
        "a": [
          "Você ignorou um estábulo que certamente viu.",
          "O replay mostra uma ameaça possível; verifique a visão original antes de atribuir erro de decisão.",
          "A derrota prova que a civilização é ruim."
        ],
        "correct": 1,
        "why": [
          "Visão completa não era informação disponível.",
          "Correto. Diferencie falha de scouting de falha de resposta.",
          "Uma partida não demonstra inferioridade geral."
        ]
      },
      {
        "q": "Você encontrou oito erros numa derrota, sendo o primeiro uma fila de aldeões parada por 90 segundos. Qual treino inicial?",
        "a": [
          "Trocar civilização, mapa e atalhos simultaneamente.",
          "Corrigir tudo em uma partida sem medir.",
          "Trabalhar a causa da fila parada e medir o tempo ocioso na próxima abertura semelhante."
        ],
        "correct": 2,
        "why": [
          "Muitas mudanças impedem isolar o efeito.",
          "Sem métrica, não sabe o que melhorou.",
          "Correto. Treino deliberado isola uma mudança e mede o resultado."
        ]
      }
    ],
    "refs": [
      "replayOfficial",
      "replayReview",
      "observer",
      "economy",
      "scouting",
      "army"
    ]
  }
]);

/* v0.9.1.1: fonte do orçamento atualizado. */
deepSources.auditPatch=["Notas oficiais 17.1.12388, consulta 02/12/2026","https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/"];
deepLessons[3].refs.push('auditPatch');

/* v0.9.3: trilha essencial; estimativas de estudo guiado, prática integral separada. */
const learningTracks=[
  {
    "title": "Fundamentos: controlar sem travar",
    "ids": [
      0,
      1,
      2
    ],
    "goal": "Controle TC, coleta e explorador sem abandonar tarefas.",
    "gate": "Repita o primeiro minuto, mantenha a fila ativa e alterne economia e scout.",
    "tool": "build",
    "toolLabel": "Abrir treinador"
  },
  {
    "title": "Primeira abertura e leitura do adversário",
    "ids": [
      3,
      4,
      5
    ],
    "goal": "Chegue à Feudal, reconheça unidades e escolha proteção.",
    "gate": "Execute uma abertura, identifique a ameaça e justifique a composição.",
    "tool": "counters",
    "toolLabel": "Consultar counters"
  },
  {
    "title": "Sobreviver, pressionar e avançar",
    "ids": [
      6,
      7,
      8
    ],
    "goal": "Ataque com saída, recupere a economia e use cada era com propósito.",
    "gate": "Faça uma incursão e uma defesa; explique a próxima decisão.",
    "tool": "crisis",
    "toolLabel": "Consultar protocolos"
  },
  {
    "title": "Preparação para jogar com amigos",
    "ids": [
      9,
      10,
      11
    ],
    "goal": "Entenda regras, distribuição econômica e custo de oportunidade.",
    "gate": "Defina formato, primeiro objetivo e orçamento antes de comprar tropas ou tecnologia.",
    "tool": "economy",
    "toolLabel": "Abrir laboratório econômico"
  },
  {
    "title": "Combate e sustentação",
    "ids": [
      12,
      13,
      14,
      15
    ],
    "goal": "Proteja unidades frágeis, dispute ouro e sustente cerco e reforços.",
    "gate": "Preserve a retaguarda, identifique fonte alternativa e explique gargalo de reposição.",
    "tool": "doctrines",
    "toolLabel": "Consultar doutrinas"
  },
  {
    "title": "Adaptação e revisão",
    "ids": [
      16,
      17,
      18,
      19
    ],
    "goal": "Ajuste ao mapa, recupere crises, coordene equipe e revise decisões.",
    "gate": "Registre uma falha com evidência, uma correção e uma métrica para a próxima partida.",
    "tool": "matchups",
    "toolLabel": "Abrir dossiê"
  }
];
const lessonEssentials=[
  {
    "id": 0,
    "minutes": 9,
    "action": "Inicie Ingleses contra IA fácil em mapa terrestre padrão. Selecione o TC, encomende um aldeão, atribua coleta e mova o explorador. Repita o primeiro minuto.",
    "evidence": "TC produzindo, trabalhadores com tarefas e scout em movimento.",
    "exception": "Se ficar perdido na interface, retorne ao tutorial e repita uma ordem por vez.",
    "tool": "build"
  },
  {
    "id": 1,
    "minutes": 12,
    "action": "Jogue uma abertura até o minuto 10. Ao minuto 5 e 10, observe trabalhadores vivos e fila do TC. Identifique o primeiro intervalo de ociosidade.",
    "evidence": "Registre dois totais de aldeões e uma causa de ociosidade; tente reduzir essa causa na próxima abertura.",
    "exception": "Se houver ataque, sobreviver tem prioridade; registre a interrupção sem tratar toda perda como erro de fila.",
    "tool": "economy"
  },
  {
    "id": 2,
    "minutes": 9,
    "action": "Configure selecionar TC, criar aldeão, achar ociosos e grupos. Alterne TC e explorador cinco vezes; pratique dois grupos de unidades separados.",
    "evidence": "Consiga selecionar e ordenar os grupos sem mover ambos por engano.",
    "exception": "Se não lembrar um atalho, consulte sua configuração, não copie teclas presumidas.",
    "tool": "build"
  },
  {
    "id": 3,
    "minutes": 15,
    "action": "Use o treinador com Ingleses. Mantenha produção de aldeões; reúna 400 alimento e 200 ouro para o Salão. Prepare madeira, espaço e defesa para a primeira força.",
    "evidence": "Anote conclusão Feudal, primeiro arco e se precisava de lanceiros; explique um ajuste.",
    "exception": "Se houver ameaça ou comida insuficiente, atrase o objetivo; o cronômetro não obriga a atacar.",
    "tool": "build"
  },
  {
    "id": 4,
    "minutes": 12,
    "action": "Observe uma força inimiga. Identifique montados, infantaria leve ou pesada e unidades à distância. Posicione lanceiros entre montados e arcos em um treino.",
    "evidence": "Identifique quatro relações básicas de counter e preserve a retaguarda em uma luta.",
    "exception": "Armadura, terreno e escolta podem mudar a resposta; não escolha só pela quantidade.",
    "tool": "counters"
  },
  {
    "id": 5,
    "minutes": 12,
    "action": "Use o scout para ver marco, produção e recursos inimigos. Anote o que viu e qual decisão essa informação altera. Faça nova passagem.",
    "evidence": "Uma observação confirmada, uma hipótese revista e uma ação baseada na visão.",
    "exception": "Se o scout estiver ameaçado, recue e procure outro ângulo; ausência de visão não significa ausência de tropas.",
    "tool": "matchups"
  },
  {
    "id": 6,
    "minutes": 12,
    "action": "Com uma força pequena de arcos e proteção, procure coleta exposta. Planeje retirada antes de avançar; depois confira TC, população e visão.",
    "evidence": "Ameace trabalhadores e saia com a maior parte da força; explique continuar ou recuar.",
    "exception": "Se encontrar defesa forte, mude alvo; não ataque TC guarnecido por obrigação.",
    "tool": "doctrines"
  },
  {
    "id": 7,
    "minutes": 12,
    "action": "Ao detectar incursão, identifique ameaça, retire apenas trabalhadores expostos, produza resposta e restaure coleta quando seguro.",
    "evidence": "Registre perdas e a primeira causa de interrupção; retome fila e coleta.",
    "exception": "Se defender a mina for inviável, use fonte alternativa e preserve trabalhadores.",
    "tool": "crisis"
  },
  {
    "id": 8,
    "minutes": 15,
    "action": "Antes de avançar a Castelos, escolha uma vantagem a usar. Marque uma relíquia ou ouro externo e organize defesa, escolta e reforço.",
    "evidence": "Explique o propósito do avanço e mantenha reposição ao disputar posição.",
    "exception": "Se a ameaça imediata superar sua defesa, adie o marco e produza resposta.",
    "tool": "economy"
  },
  {
    "id": 9,
    "minutes": 9,
    "action": "Abra configuração de sala. Confira formato, mapa e condições de vitória; escolha primeiro objetivo e ameaça provável. Compare com um formato diferente.",
    "evidence": "Explique uma decisão que muda entre 1v1 e equipe ou FFA.",
    "exception": "Não presuma regras de monarca ou diplomacia; verifique a sala.",
    "tool": "formats"
  },
  {
    "id": 10,
    "minutes": 12,
    "action": "Escolha uma fila militar. Consulte seu custo e tempo; estime demanda por minuto e compare com coleta. Corrija um recurso deficitário.",
    "evidence": "Identifique um gargalo e não deixe o TC sem alimento ao corrigi-lo.",
    "exception": "Se a economia real divergir da hipótese, ajuste taxa e distribuição, não force a proporção.",
    "tool": "economy"
  },
  {
    "id": 11,
    "minutes": 12,
    "action": "Leia custo, duração e efeito de uma tecnologia econômica no cliente. Calcule retorno simples a partir da renda adicional esperada.",
    "evidence": "Explique o retorno aproximado e compare com uma necessidade defensiva.",
    "exception": "Se houver ameaça, adie pesquisa lucrativa que impeça defesa; ganho teórico não garante retorno.",
    "tool": "economy"
  },
  {
    "id": 12,
    "minutes": 12,
    "action": "Separe linha de frente e retaguarda. Faça recuo controlado e cubra ameaça lateral sem deslocar toda a proteção.",
    "evidence": "Mantenha retaguarda protegida durante retirada; aponte a primeira exposição em combate.",
    "exception": "Em passagem estreita ou contra dano em área, reposicione em vez de insistir na formação.",
    "tool": "counters"
  },
  {
    "id": 13,
    "minutes": 12,
    "action": "Antes de perder acesso ao ouro inicial, identifique uma alternativa e duas relíquias. Planeje rota e escolta para uma delas.",
    "evidence": "Garanta uma alternativa segura ou explique por que precisa mudar a rota.",
    "exception": "Se a área estiver controlada pelo rival, não envie religioso ou coletores isolados.",
    "tool": "maps"
  },
  {
    "id": 14,
    "minutes": 12,
    "action": "Reconheça uma estrutura defensiva e sua escolta. Escolha cerco estrutural disponível e dois apoios úteis à situação.",
    "evidence": "Prepare posição protegida e interrompa se perder escolta; registre perdas.",
    "exception": "Se não puder proteger o equipamento, não compre mais cerco para compensar.",
    "tool": "counters"
  },
  {
    "id": 15,
    "minutes": 12,
    "action": "Calcule consumo de duas filas de tropas e um TC por minuto. Compare com coleta e espaço populacional; marque ponto de reunião seguro.",
    "evidence": "Diagnostique o limite da reposição e altere uma causa verificável.",
    "exception": "Se tropas chegam isoladas, não confunda capacidade de produção com força disponível.",
    "tool": "economy"
  },
  {
    "id": 16,
    "minutes": 12,
    "action": "Em mapa terrestre, identifique duas rotas de entrada e uma saída; observe água, madeira e ouro antes de copiar a abertura.",
    "evidence": "Liste três decisões alteradas pela geração do mapa.",
    "exception": "Se houver água, compare custo de doca, defesa e retorno antes de investir.",
    "tool": "maps"
  },
  {
    "id": 17,
    "minutes": 12,
    "action": "Escolha uma crise real do treino: perda de exército, alimento, ouro ou ataque. Identifique a causa imediata e preserve produção restante.",
    "evidence": "Retome uma fila e uma fonte de coleta; registre a próxima ação.",
    "exception": "Se não for possível manter posição, recue e reorganize; não busque vingança imediata.",
    "tool": "crisis"
  },
  {
    "id": 18,
    "minutes": 12,
    "action": "Em equipe, indique alvo, momento e ameaça. Se estiver com IA, escreva o que comunicaria; estime chegada dos grupos.",
    "evidence": "Explique uma ação coordenada e como a própria base fica protegida.",
    "exception": "Se o aliado não chegar a tempo, escolha contenção ou retirada; não conte tropas distantes como prontas.",
    "tool": "formats"
  },
  {
    "id": 19,
    "minutes": 12,
    "action": "Revise uma partida disponível. Anote minuto, evidência, hipótese, consequência, alternativa e métrica. Escolha apenas uma correção.",
    "evidence": "Na tentativa seguinte, compare a mesma métrica; explique o que mudou.",
    "exception": "Se o replay for incompatível, use anotações contemporâneas e não invente o que não viu.",
    "tool": "training"
  }
];
