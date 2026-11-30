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
        "Ingleses são uma boa escola porque possuem uma economia alimentar acessível e ferramentas de defesa e ataque à distância. O Salão do Conselho acelera a produção de unidades de arquearia em relação a uma estrutura normal; a abertura aqui usa arcos longos. A alternativa Abadia dos Reis permite outro tipo de jogo, que não será misturado neste primeiro treino. Uma build order é uma sequência econômica para obter um resultado, e não uma lista rígida que ignora o rival. [english]"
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
        "Arco longo é uma unidade de alcance elevado que custa, como referência fora de descontos específicos de produção, 40 alimento e 50 madeira. Cinco arcos custam 200 alimento e 250 madeira. Dois lanceiros genéricos de 60 alimento e 20 madeira custam 120 alimento e 40 madeira. Logo o pacote base soma 320 alimento e 290 madeira antes de casas, edifícios ou melhorias; se o Salão aplicar desconto, confira a fila real. Este cálculo mostra por que mandar todos os novos trabalhadores ao ouro durante a transição pode sabotar sua primeira pressão. [englishGuide] [reading]"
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
