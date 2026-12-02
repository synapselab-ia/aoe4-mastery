/* Revisão documental 30/11/2026, série 17.0. Roteiros adaptados não testados. */
const civDeepSources={
  "patch": [
    "Notas oficiais 17.0.12260 e hotfix 17.0.12303",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/"
  ],
  "eng": [
    "World's Edge: Ingleses",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/english/"
  ],
  "fre": [
    "World's Edge: Franceses",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/french/"
  ],
  "ott": [
    "World's Edge: Otomanos",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/ottomans/"
  ],
  "engGuide": [
    "Layla Coach: guia inglês, 13/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-english"
  ],
  "freGuide": [
    "Layla Coach: guia francês, 13/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-french"
  ],
  "ottGuide": [
    "Layla Coach: guia otomano, 13/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-ottomans"
  ],
  "hall": [
    "AoE4 World: Council Hall (índice da ficha)",
    "https://www.aoe4world.com/explorer/civs/english/buildings/council-hall"
  ],
  "longbow": [
    "AoE4 World: Longbowman (índice da ficha)",
    "https://www.aoe4world.com/explorer/civs/english/units/archer"
  ],
  "royal": [
    "AoE4 World: Royal Knight (índice da ficha)",
    "https://www.aoe4world.com/explorer/civs/french/units/royal-knight"
  ],
  "school": [
    "AoE4 World: Military School (índice da ficha)",
    "https://www.aoe4world.com/explorer/civs/ottomans/buildings/military-school"
  ],
  "jan": [
    "AoE4 World: Janissary (índice da ficha)",
    "https://www.aoe4world.com/explorer/civs/ottomans/units/janissary"
  ],
  "mehter": [
    "AoE4 World: Mehter (índice da ficha)",
    "https://www.aoe4world.com/explorer/civs/ottomans/units/mehter"
  ],
  "build": [
    "Layla Coach: leitura e adaptação de aberturas",
    "https://www.laylacoach.com/learn/start/build-order-basics"
  ],
  "community": [
    "AoE4 Guides: biblioteca de builds comunitárias",
    "https://aoe4guides.com/"
  ]
};
const civDeepGuides={
  "Ingleses": {
    "name": "Ingleses",
    "summary": "Aprenda economia e pressão à distância com uma abertura simples. A segurança da base é um meio para conquistar o mapa, não um objetivo final.",
    "essential": [
      "Primeira abertura: Salão do Conselho, arcos longos com proteção de lanceiros quando necessária.",
      "Mantenha o TC produzindo, concentre ovelhas perto dele e prepare madeira na transição à Feudal.",
      "Se o rival reúne blindados ou cavalaria superior, preserve arcos longos e ajuste a composição em vez de insistir no rush."
    ],
    "sections": [
      [
        "Identidade: por que aprender Ingleses primeiro",
        "Você não precisa dominar habilidades complexas para aproveitar as vantagens iniciais. A economia de alimento pode migrar para fazendas relativamente baratas e seguras; os arcos longos permitem ameaçar de longe; estruturas defensivas apoiam a força local. Isso reduz o número de problemas simultâneos enquanto aprende. Entretanto, uma base segura não impede o adversário de capturar relíquias, minas externas ou comércio. O plano deve usar a estabilidade para criar tropas e sair de casa. Se você simplesmente muralhar toda a base e esperar a Imperial, entregará decisões ao rival. [eng]"
      ],
      [
        "Economia alimentar e madeira",
        "As fazendas inglesas custam menos que as genéricas e recebem vantagem de coleta quando estão próximas ao moinho. Não interprete isso como obrigação de construir fazendas no segundo inicial. Ovelhas disponíveis sob o TC evitam custo de infraestrutura e deslocamento. Durante a abertura, priorize a Feudal e sua produção militar. Depois, introduza fazendas conforme o alimento natural seguro diminui. Reserve madeira para essa transição e organize moinhos perto dos campos. Exemplo: quatro arcos/min custam 160 alimento e 200 madeira pelo preço-base 40/50. Com desconto de 10% do Salão no 17.1, o custo nominal por arco é 36 alimento e 45 madeira, totalizando 144/180 por minuto antes de outros modificadores. [auditPatch] Some a demanda do TC e a defesa; a arquearia comum não recebe automaticamente esse desconto. Se não tem renda para isso, o Salão ficará ocioso, por mais rápida que seja sua produção. [eng] [engGuide]"
      ],
      [
        "Rede de Castelos: use a zona, não apenas a torre",
        "A aproximação inimiga a estruturas habilitadas ativa uma vantagem local de combate. A documentação oficial descreve essa mecânica e o guia comunitário indica 20% de velocidade de ataque como referência inicial. Não confunda velocidade de ataque com dano adicional por golpe, nem presuma que a vantagem acompanha o exército em todo o mapa. Quando defender ouro, posicione lanceiros de modo que bloqueiem montados antes de chegar aos arqueiros. Uma torre avançada pode apoiar pressão e visão, mas custa madeira, construção e escolta. Só vale se cobrir um objetivo útil. Se o rival evitar a torre e atacar o outro lado, a posição não protege automaticamente toda a base. [eng] [engGuide]"
      ],
      [
        "Unidades e geometria",
        "O arco longo tem alcance de referência 7 contra 5 do arqueiro convencional; o custo-base citado é 40 alimento + 50 madeira. Esse alcance permite iniciar disparos antes de algumas respostas à distância, mas não vence blindados automaticamente. Estacas defensivas (Palings) ajudam a deter cargas montadas quando preparadas, sem substituir lanceiros. Homens de armas ingleses estão disponíveis cedo e podem servir como linha de frente contra dano comum; não use infantaria pesada para perseguir cavaleiros. Em Castelos, besteiros respondem a alvos pesados. Se o inimigo usa muitos arqueiros com pouca proteção, cavalaria leve pode abrir uma segunda dimensão ao combate. A escolha não é produzir a unidade mais característica, mas resolver a ameaça observada. [longbow] [engGuide]"
      ],
      [
        "Plano de abertura: preparação e transição",
        "Use a sequência da tabela abaixo como adaptação didática do guia de 13 de novembro. A referência comunitária chega à Feudal perto de 4:00; o jogo pode variar conforme geração, estoque inicial e execução. No primeiro exercício, priorize produzir trabalhadores e concluir o marco, sem perseguir um tempo perfeito. O objetivo dos mineiros é atingir o requisito de ouro exibido no marco, descontando seu estoque inicial. Não interprete a quantidade coletada de uma build como custo total do avanço. Após iniciar o Salão, faça a mudança para madeira que sustenta a composição. Acompanhe o primeiro arco e a defesa em vez de partir simplesmente quando chegar um minuto específico. [engGuide] [build]"
      ],
      [
        "Feudal: pressione com condição de retirada",
        "Escolha ouro ou madeira que esteja fora do alcance defensivo do TC. Avance com lanceiros junto da retaguarda se montados foram identificados. Se encontrar infantaria pesada em número crescente, arcos comuns podem produzir pouco dano efetivo; preserve-os para atingir alvos leves e decida se a economia permite Castelos. Contra expansão, ameaçar os construtores pode atrasar o retorno, mas não ataque cegamente uma estrutura concluída e guarnecida. Após a primeira incursão, confira se possui população, fila do TC e madeira para reforçar. Se a resposta adversária é forte, use sua força para controlar a saída de recursos e recuar, não para insistir até morrer."
      ],
      [
        "Rotas alternativas: defesa e economia",
        "A Abadia dos Reis pode apoiar recuperação e oferecer o Rei, útil para uma abertura menos centrada em arcos. Considere essa rota se pretende defender e crescer, mas lembre-se de que abrir mão do Salão muda sua capacidade de produzir arqueiros cedo. Um segundo TC exige investimento, alimento para duas filas e proteção. Quando o scout mostra produção militar precoce, adie a expansão se necessário. Para praticar, escolha uma estratégia por partida: pressão com Salão ou economia defendida. Misturar metade de cada uma pode deixar você sem força militar e sem retorno econômico. [engGuide]"
      ],
      [
        "Castelos: objetivos e marcos",
        "A Torre Branca funciona como fortificação com capacidade de produção, útil para estabelecer uma posição defensável. O Palácio do Rei serve à expansão por meio de um TC adicional. Escolha conforme o risco e a utilidade da posição. A Torre Branca não precisa ficar colada ao TC inicial, mas construir longe sem visão e escolta pode perder o marco. Dispute relíquias com religiosos protegidos; adicione besteiros quando enfrentar armadura, mantenha lanças se houver cavalaria e prepare cerco para estruturas. Se a primeira ofensiva criou espaço, use-o para controlar um recurso em vez de enviar trabalhadores desprotegidos ao centro."
      ],
      [
        "Imperial: transforme comida em exército sustentável",
        "A vantagem agrícola permite manter produção quando fontes naturais acabam. Enclosures acrescenta renda de ouro às fazendas habilitadas após a tecnologia; consulte os valores da versão. Berkshire Palace reforça posição defensiva e Wynguard Palace oferece opções de produção em grupos. O objetivo não é acumular mais uma fortificação, mas obter a ferramenta que resolve a condição de vitória. Melhorias de elite e ataque devem atender às unidades utilizadas. Se o rival produz cerco contra sua rede, proteja equipamentos próprios e ataque a logística do inimigo. Não dependa exclusivamente de arcos longos na Imperial. [eng] [engGuide]"
      ],
      [
        "Como jogar contra Ingleses",
        "Investigue Salão ou Abadia, quartel e distribuição de madeira. Se há pressão de arcos, evite combate direto com arqueiros de alcance inferior quando pode usar mobilidade, proteção ou blindados apropriados. Prepare defesa contra a linha de lanças antes de comprometer cavalaria. Retire trabalhadores ameaçados e force os arcos a escolher entre perseguir e perder posição. Quando o inglês investe em fazendas e fortificações, dispute ouro externo e relíquias; não ataque seu ponto mais forte sem cerco e escolta. O principal erro é confundir uma base difícil de destruir com uma economia impossível de pressionar."
      ]
    ],
    "units": [
      [
        "Arco longo",
        "Feudal",
        "40 F + 50 M base; 36 F + 45 M no Salão (10%); alcance 7",
        "Dano à distância contra leves",
        "Cavalaria, armadura e cerco antipessoal"
      ],
      [
        "Lanceiro",
        "Trevas / melhorias por era",
        "Consultar unidade no jogo",
        "Impedir acesso de montados à retaguarda",
        "Arqueiros"
      ],
      [
        "Homem de armas",
        "Trevas / melhorias por era",
        "Consultar unidade no jogo",
        "Linha de frente contra dano comum",
        "Besteiros e counters especializados"
      ],
      [
        "Besteiro",
        "Castelos",
        "Consultar unidade no jogo",
        "Blindados",
        "Cavalaria e dano em área sem proteção"
      ]
    ],
    "build": [
      [
        "0:00",
        "Enfileire aldeão; concentre os seis iniciais nas ovelhas e faça casa antes de bloquear população.",
        "Scout reúne ovelhas e retorna quando necessário."
      ],
      [
        "~0:20 em diante",
        "Envie dois novos trabalhadores ao ouro e os seguintes ao alimento; construa depósito adequado.",
        "Observe o custo do marco e o estoque, não apenas o número minerado."
      ],
      [
        "~2:10–2:40",
        "Inicie Salão do Conselho com cerca de quatro trabalhadores quando houver recursos.",
        "Mantenha TC ativo; novos aldeões para madeira."
      ],
      [
        "~4:00",
        "Conclua Feudal; use Salão, quartel se necessário e casas.",
        "Arcos longos com proteção conforme scout."
      ],
      [
        "~5:00–7:00",
        "Alvo de treino: cinco arcos longos e duas ou três lanças, se necessário.",
        "Não saia sem proteção quando houver cavalaria; tempos são metas, não garantias."
      ],
      [
        "~8:00–10:00",
        "Reforce pressão se útil, ou reserve recursos para Castelos com defesa.",
        "Transição gradual de alimento e investigação nova."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Salão do Conselho",
        "Pressão imediata de arquearia"
      ],
      [
        "Feudal",
        "Abadia dos Reis",
        "Defesa e rota econômica"
      ],
      [
        "Castelos",
        "Torre Branca",
        "Posição fortificada e produção"
      ],
      [
        "Castelos",
        "Palácio do Rei",
        "Crescimento se houver segurança"
      ],
      [
        "Imperial",
        "Berkshire",
        "Defesa de posição estratégica"
      ],
      [
        "Imperial",
        "Wynguard",
        "Produção e reforços"
      ]
    ],
    "adapt": [
      [
        "Segundo TC adversário",
        "Ameace construção ou coleta externa; se protegido, domine recursos e reavalie ariete."
      ],
      [
        "Cavaleiros",
        "Lanças na aproximação, arqueiros atrás; não persiga."
      ],
      [
        "Infantaria blindada",
        "Preserve arcos, considere besteiros na transição segura."
      ],
      [
        "Rival fortificado",
        "Pressão territorial, cerco com escolta e economia contínua."
      ],
      [
        "FFA",
        "Evite compromisso excessivo; mantenha renda, visão e defesa de mais de uma rota."
      ]
    ],
    "practice": [
      "Faça cinco aberturas até 7:00; anote Feudal, primeira tropa, ociosidade e população bloqueada.",
      "Faça duas incursões contra IA de cavalaria sem entregar toda a força de arcos.",
      "Em partida longa, treine mudança para besteiros e cerco, obtendo uma fonte externa segura."
    ],
    "quiz": [
      [
        "Você chegou à Feudal e tem 300 ouro, pouca madeira e nenhum quartel. O rival tem cavalaria. Qual decisão?",
        [
          "Produzir apenas arcos até acabar o alimento.",
          "Realocar para madeira e financiar quartel, lanças e arcos conforme a ameaça.",
          "Construir segundo TC antes de preparar defesa."
        ],
        1,
        "O gargalo é madeira e proteção; o Salão não elimina a necessidade de composição."
      ],
      [
        "Você está longe da rede defensiva e a cavalaria adversária chega pelo flanco. O que fazer?",
        [
          "Recuar os arcos atrás das lanças em direção segura.",
          "Permanecer porque todo arco inglês recebe o bônus em qualquer posição.",
          "Perseguir cavaleiros com arcos."
        ],
        0,
        "A proteção e o alcance são úteis apenas se a força preservar a geometria da luta."
      ]
    ],
    "refs": [
      "eng",
      "engGuide",
      "hall",
      "longbow",
      "build",
      "patch",
      "community"
    ]
  },
  "Franceses": {
    "name": "Franceses",
    "summary": "Use cavaleiros reais na Feudal para controlar a iniciativa, forçar defesas e ganhar espaço econômico. Cavalaria é ferramenta de pressão, não uma licença para lutar contra tudo.",
    "essential": [
      "Escola de Cavalaria e primeiros cavaleiros reais; mantenha alimento e ouro suficientes para a fila.",
      "Ataque coletores fora da defesa e retire cavaleiros quando lanças aparecem.",
      "Adicione arqueiros contra lanças e adapte a composição em Castelos; não dependa de uma única unidade."
    ],
    "sections": [
      [
        "Identidade: iniciativa e escolha do combate",
        "Franceses oferecem ao iniciante uma forma clara de praticar incursões. A cavalaria pesada está disponível antes da maioria das civilizações, o que cria uma janela em que outras forças ainda estão construindo respostas. Sua mobilidade permite escolher alvo, recuar e ameaçar outro recurso. Isso não quer dizer que cada cavaleiro seja invencível: o valor da unidade é alto, e perder dois em uma defesa preparada pode destruir a vantagem de toda a abertura. Se o rival não consegue sair da base, você já pode controlar caça, recursos externos e informação mesmo sem matar aldeões. [fre]"
      ],
      [
        "Economia: aproveite os bônus sem assumir renda infinita",
        "Centros urbanos franceses têm vantagem de produção ao longo das eras; depósitos econômicos mais baratos e descontos em tecnologias ajudam a estabelecer coleta. O efeito só vale se os trabalhadores realmente coletarem e as filas funcionarem. Uma mina perto do TC facilita a primeira cavalaria, mas pode se tornar insuficiente quando a produção se expande. Use alimento natural seguro e estabeleça nova fonte antes de esgotar as ovelhas. O desconto de tecnologia não justifica pesquisar tudo enquanto o adversário ataca. Uma melhoria econômica escolhida deve atender o gargalo real. [fre] [freGuide]"
      ],
      [
        "Orçamento de cavaleiros",
        "O custo-base de referência do Cavaleiro Real é 140 alimento e 100 ouro, com tempo-base citado de 35 segundos, antes dos efeitos do marco. Três cavaleiros custam 420 alimento e 300 ouro. A uma taxa hipotética de coleta de 40/min por trabalhador, produzir dois por minuto exige sete coletores de alimento só para os cavaleiros e cinco de ouro; com mais 150 alimento/min para o TC genérico, são cerca de onze coletores de alimento no modelo. A Escola altera a capacidade da fila, e trabalhadores franceses podem ser treinados mais rapidamente que o padrão. Use o custo e ritmo reais exibidos no jogo; o cálculo serve para mostrar por que cavalaria constante requer renda concentrada. Madeira continua necessária para casas, depósitos e arqueiros. [royal] [freGuide]"
      ],
      [
        "A carga e a retirada",
        "O Cavaleiro Real recebe vantagem ofensiva após a carga. Aproveite a aproximação sobre alvos isolados, mas não tente reproduzir a mesma sequência em direção a lanceiros preparados. Escolha um alvo, ataque e recue enquanto o caminho continua livre. Um cavaleiro ferido ainda pode ameaçar a outra extremidade da base e, com Chivalry, recuperar vida fora de combate conforme as regras da tecnologia. A cura não resolve um cercamento. Nunca conte com o tempo de carga se você não observou a posição das lanças. Em treino, controle dois cavaleiros juntos antes de dividir em múltiplas incursões. [fre] [royal]"
      ],
      [
        "Abertura de referência e suas limitações",
        "A abertura comunitária atribuída a JampiX, divulgada no guia de 13/11, mira Feudal por volta de 3:40 e usa a Escola de Cavalaria. A tabela fornece uma adaptação própria para praticar, com os eventos que determinam cada transição. O guia também apresenta uma amostra de partidas em que os franceses chegam mais tarde; o alvo de uma build não é uma média universal. Não sacrifique sua fila de aldeões para imitar um recorde. Verifique ouro e alimento disponíveis antes de iniciar o marco. Prepare madeira na transição para casa e arquearia, sem interromper completamente o financiamento dos primeiros cavaleiros. [freGuide] [build]"
      ],
      [
        "Feudal: transforme defesa rival em oportunidade",
        "Observe se o rival distribuiu lanças em minas, construiu torres ou deixou outra linha desprotegida. Se há dois ou três lanceiros guardando ouro, não force a carga; vá para madeira ou caça. Quando a proteção se espalha, os arqueiros podem ajudar a eliminar lanças isoladas. Porém, sua cavalaria não precisa esperar passivamente cada arqueiro: mantenha visão e ameaça, preservando a força. Se o adversário acumula blindados, cavaleiros podem continuar atacando a economia enquanto você prepara uma resposta diferente. Pressionar três lados com pouca atenção pode provocar perdas; execute incursões em sequência até dominar a multitarefa."
      ],
      [
        "Alternativas: comércio ou segundo TC",
        "A Câmara de Comércio é uma opção para explorar a economia comercial. Seu valor depende de uma rota defensável, horizonte de retorno e configuração da partida. Em mapas de equipe, pode haver mais espaço para proteção conjunta, mas o inimigo ainda pode invadir as linhas de comércio. Para uma rota de segundo TC, reserve madeira, pedra e defesa antes de se comprometer. Ao trocar a Escola por uma alternativa econômica, você abre mão da mesma velocidade inicial de cavalaria, mas não da possibilidade de construir estábulos. A expansão deve responder ao mapa e ao scout; não seja forçada por ter reunido os recursos."
      ],
      [
        "Castelos: de incursões a exército combinado",
        "O Guild Hall favorece reserva econômica; Royal Institute é rota de tecnologias exclusivas. Avalie se precisa de poder militar imediato, tecnologia ou acumulação de recursos. O Arbalétrier é o besteiro exclusivo, com a habilidade Pavise para proteção situacional. Seu papel é atingir alvos pesados, e ele continua vulnerável a acesso da cavalaria e dano em área. Uma combinação de cavaleiros, arqueiros ou besteiros e proteção anticavalaria pode assumir funções distintas. A influência de fortificações sobre estábulos e arquearias permite reduzir custos de unidades nas áreas habilitadas; planeje posições úteis, não uma fortificação apenas para construir edifícios ao redor. [fre] [freGuide]"
      ],
      [
        "Imperial e jogo em equipe",
        "Cavalaria continua útil para controlar rotas, mas exércitos grandes e fortificados exigem armas de cerco e força combinada. College of Artillery e Red Palace oferecem direções diferentes entre cerco e posição defensiva. Escolha com base na estrutura que precisa romper ou na área que precisa manter. Em equipe, combine cavaleiros com aliados de alcance, avisando quando o grupo pode chegar. Proteja seu próprio ouro; uma força móvel no outro extremo do mapa não defende instantaneamente a base. Em FFA, não permita que uma incursão pequena se transforme em uma guerra longa contra um rival que não é sua ameaça principal."
      ],
      [
        "Como derrotar Franceses",
        "Identifique Escola de Cavalaria cedo e prepare lanças junto a recursos expostos, em vez de correr atrás de cada cavaleiro. Arqueiros podem apoiar a defesa contra a escolta adversária; em Castelos, besteiros ameaçam armadura. Use muralhas seletivas e visão para atrasar cargas. Se a força inimiga está em sua base, evite contra-incursão que deixe seus próprios trabalhadores sem resposta. Quando conseguir expulsar cavaleiros, recupere coleta e investigue mudança para arqueiros. O erro clássico é produzir lanceiros indefinidamente sem reconhecer que o francês adicionou a unidade que os neutraliza."
      ]
    ],
    "units": [
      [
        "Cavaleiro Real",
        "Feudal",
        "140 F + 100 O; 35 s base",
        "Incursão, carga, pressão sobre coleta",
        "Lanceiros, besteiros, counters especializados"
      ],
      [
        "Arqueiro",
        "Feudal",
        "Consultar unidade no jogo",
        "Eliminar infantaria leve que protege alvo",
        "Cavalaria e dano em área"
      ],
      [
        "Arbalétrier",
        "Castelos",
        "80 F + 40 O (referência)",
        "Resposta a armadura",
        "Acesso inimigo à retaguarda"
      ],
      [
        "Canhões franceses",
        "Imperial",
        "Consultar equipamento e versão",
        "Cerco e controle estrutural",
        "Cerco desprotegido e incursões"
      ]
    ],
    "build": [
      [
        "0:00",
        "Seis iniciais nas ovelhas; enfileire aldeão, scout busca mais alimento.",
        "Casa e depósito de ouro no momento necessário."
      ],
      [
        "Primeiro minuto",
        "Novos aldeões garantem mineração de ouro e renda de alimento.",
        "Evite bloqueio de população."
      ],
      [
        "~2:15",
        "Marco Escola de Cavalaria, cerca de cinco construtores, se atingiu os recursos.",
        "Novos aldeões em alimento; prepare ouro para a primeira fila."
      ],
      [
        "~3:40–4:30",
        "Feudal alvo de referência; após marco, parte dos construtores volta ao ouro e parte à madeira/casa.",
        "Enfileire cavaleiros sem comprometer toda reserva."
      ],
      [
        "~5:00–7:00",
        "Procure recurso externo; adicione arquearia quando lanças aparecem.",
        "Retire cavaleiros feridos; mantenha scout e TC."
      ],
      [
        "~8:00–10:00",
        "Escolha reforçar, expandir ou preparar Castelos conforme resultado.",
        "Não persista em incursão bloqueada."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Escola de Cavalaria",
        "Iniciativa montada"
      ],
      [
        "Feudal",
        "Câmara de Comércio",
        "Investimento em rota segura"
      ],
      [
        "Castelos",
        "Guild Hall",
        "Acumulação econômica"
      ],
      [
        "Castelos",
        "Royal Institute",
        "Tecnologias exclusivas"
      ],
      [
        "Imperial",
        "College of Artillery",
        "Cerco"
      ],
      [
        "Imperial",
        "Red Palace",
        "Posição defensiva"
      ]
    ],
    "adapt": [
      [
        "Lanceiros em todos os recursos",
        "Arqueiros de apoio ou mudança de alvo; não carregue contra a defesa."
      ],
      [
        "Segundo TC",
        "Pressione construtores se acessíveis; controle renda externa se já protegido."
      ],
      [
        "Cavalaria rival",
        "Lanças locais e força móvel; não aposte tudo num duelo de cavaleiros."
      ],
      [
        "Blindados em Castelos",
        "Arbalétriers protegidos e composição mista."
      ],
      [
        "FFA",
        "Use mobilidade para informação e ataques limitados; preserve rota de retirada."
      ]
    ],
    "practice": [
      "Repita cinco aberturas até o primeiro cavaleiro; registre Feudal, ociosidade e custo de fila.",
      "Faça três incursões com a mesma unidade e registre quando recuou; não conte apenas abates.",
      "Treine transição com arqueiros contra lanças e Arbalétriers contra blindados."
    ],
    "quiz": [
      [
        "Três cavaleiros custam 420 alimento e 300 ouro antes de descontos. Dois estão feridos e a mina inimiga está protegida por lanças. Qual decisão?",
        [
          "Carregar porque já investiu muitos recursos.",
          "Preservar os cavaleiros, investigar outro alvo e preparar apoio.",
          "Cancelar a produção de aldeões para fazer mais cavaleiros."
        ],
        1,
        "A unidade cara que sobrevive mantém pressão futura; custo passado não obriga uma troca ruim."
      ],
      [
        "Você tem cavaleiros e o adversário adicionou muitas lanças, mas não tem arqueiros. Qual ajuste?",
        [
          "Arqueiros de apoio e pressão móvel seletiva.",
          "Mais cavaleiros para carregar frontalmente.",
          "Apenas fortificações em casa."
        ],
        0,
        "Arqueiros ajudam a remover lanças, permitindo que cavalaria volte a exercer mobilidade."
      ]
    ],
    "refs": [
      "fre",
      "freGuide",
      "royal",
      "build",
      "patch",
      "community"
    ]
  },
  "Otomanos": {
    "name": "Otomanos",
    "summary": "Crie uma economia capaz de produzir tropas pagas enquanto as escolas militares acrescentam reforços sem custo unitário. Domine as escolas, o conselho de vizires e as formações antes de buscar grandes bombardas.",
    "essential": [
      "Escolas militares geram unidades gratuitas lentamente e consomem infraestrutura e população.",
      "Mantenha produção paga e defesa, sobretudo nos primeiros minutos da Feudal.",
      "Use Sipahis contra retaguardas leves, janízaros contra montados e Mehters como suporte; proteja o cerco."
    ],
    "sections": [
      [
        "Identidade: uma vantagem que se acumula",
        "A escola militar não cria riqueza instantânea; ela converte investimento de madeira, pedra e tempo em unidades futuras. Quanto mais cedo funciona sem interrupção, maior seu potencial de reforços, mas uma abertura que sacrifica defesa para construir mais escolas pode morrer antes do retorno. O objetivo é ter dois fluxos de produção: unidades pagas que chegam quando você precisa e unidades gratuitas que sustentam pressão ao longo da partida. A documentação oficial também apresenta o Conselho Imperial como mecanismo de especialização. Jogue com um plano para os dois sistemas, não apenas para a cavalaria. [ott]"
      ],
      [
        "Como calcular o valor das escolas",
        "O guia comunitário apresenta custo de referência de 150 madeira e 100 pedra por escola. O custo de cada unidade produzida é zero, não a construção, a casa ou o tempo. Exemplo hipotético: se uma escola custar 250 recursos e gerar um lanceiro de valor-base 80 a cada 100 segundos, quatro unidades correspondem a 320 recursos de valor nominal após 6 minutos e 40 segundos de produção. A conta não é uma taxa real do jogo: o ciclo depende da unidade, influência e melhorias; soma recursos de tipos distintos e ignora utilidade e risco. Uma escola que gera lanceiros quando o adversário tem muitos arqueiros pode atingir a amortização nominal e ainda produzir uma força ruim. [school] [ottGuide]"
      ],
      [
        "Infraestrutura e influência",
        "Coloque escolas e edifícios militares de maneira que possam aproveitar a influência de estruturas tecnológicas habilitadas, verificando o destaque exibido no jogo. Não construa tudo em um ponto vulnerável só para alcançar um bônus. Garanta população e ponto de reunião protegido. Uma escola que envia automaticamente unidades isoladas para uma frente perdida desperdiça o benefício. Quando uma composição muda, altere a produção gratuita conforme a lacuna: lanceiros se ameaçam cavalaria, arqueiros contra leves apropriados, Sipahi para mobilidade. Mehters em excesso não substituem tropas que causam dano."
      ],
      [
        "Conselho Imperial: decisões de vizir",
        "O conselho oferece escolhas obtidas pelo progresso de produção e eras. Military Campus aumenta a capacidade de escolas; Advanced Academy melhora a produção e libera opções adicionais nelas; Janissary Company oferece reforços para um timing. Field Work e opções econômicas podem atender gargalos. Não siga uma sequência de vizires como se fosse universal: se precisa sobreviver agora, compare o efeito imediato com o retorno de longo prazo. Escolha opções que tenham uma aplicação concreta no seu plano. Leia os requisitos e efeitos atuais, porque atualizações podem modificar o conselho. [ottGuide]"
      ],
      [
        "Unidades: funções e riscos",
        "Sipahi substitui a cavalaria leve e serve a incursões ou acesso à retaguarda. Fortitude aumenta sua capacidade ofensiva, mas eleva a exposição a dano corpo a corpo; não ative indiscriminadamente contra lanças. Mehter alterna auras de velocidade de ataque, defesa corpo a corpo e defesa à distância: escolha a que responde à ameaça e mantenha o suporte perto da força, sem expô-lo. Janízaro é uma unidade de pólvora de Castelos com bônus contra cavalaria e vulnerabilidade a arqueiros; custa 60 alimento + 100 ouro na referência. Não o trate como substituto universal do besteiro. Grandes bombardas destroem estruturas, mas são investimentos que precisam de escolta. [ott] [jan] [mehter] [ottGuide]"
      ],
      [
        "Abertura padrão: a primeira escola",
        "O roteiro comunitário de novembro usa escola precoce, transição para alimento e ouro e Twin Minaret Medrese, com chegada Feudal perto de 4:30. Há uma diferença entre a quantidade de pedra que a build manda coletar e o custo total da escola, porque o estoque inicial pode contribuir. Para evitar travar um iniciante, a tabela usa o requisito mostrado no jogo, não presume que coletar exatamente 50 pedra seja suficiente em toda configuração. Construa a escola somente se puder pagar e proteger, use lanceiros inicialmente e restabeleça alimento para a fila do TC. Novos trabalhadores reforçam ouro para Feudal. Antes de investir em uma segunda escola, confirme o risco de incursão. [ottGuide]"
      ],
      [
        "Feudal: a fase vulnerável",
        "Uma escola construída cedo não significa que já possui um exército maior. Durante a transição, procure saber se o rival vai atacar ouro, pedra ou madeira. Se houver cavalaria, mantenha lanceiros perto dos recursos e faça produção paga quando a escola não entrega resposta rápido o suficiente. Sipahis podem ameaçar arqueiros e coletores, mas precisam evitar lanças; se a força rival se concentra em montados pesados, não force duelo de cavalaria leve. O Mehter ajuda a força reunida, não um grupo espalhado por todo o mapa. Quando a primeira ameaça passar, prepare produção adicional e escolha a próxima escola com propósito."
      ],
      [
        "Economia de alimento e alternativas",
        "Twin Minaret Medrese sustenta alimento por seus recursos próprios; Sultanhani Trade Network abre uma rota econômica voltada ao ouro. Escolha a segunda quando a partida e a defesa permitem colher retorno, não apenas porque pretende jogar até a Imperial. Otomanos não usam javalis como outras civilizações, por isso planeje ovelhas, caça permitida, frutas e fazendas. Observe a distribuição entre ouro, alimento, madeira e pedra. Pedra destinada às escolas compete com outros investimentos: se você parou de produzir tropas pagas e o adversário está chegando, faça a defesa primeiro. Uma abertura especializada em Akinji exige conhecer a opção de vizir e a função de incursão; não a misture aleatoriamente à abertura padrão. [ottGuide]"
      ],
      [
        "Castelos: transforme reforços em força combinada",
        "Mehmed Imperial Armory oferece produção gratuita de cerco, enquanto Istanbul Imperial Palace fortalece o sistema de vizires. Escolha se o objetivo imediato é equipamento para romper uma posição ou benefícios do conselho. Contra montados, combine lanceiros na frente e janízaros atrás; se o inimigo adiciona arqueiros, use Sipahis para ameaçar a retaguarda quando houver rota livre e considere manganelas conforme a composição. Contra infantaria blindada, use besteiros ou outro counter apropriado em vez de assumir que todo dano de pólvora é o mesmo. Mantenha escolas ativas e confira o fluxo da produção paga antes de lutar."
      ],
      [
        "Imperial: a grande bombarda não é um exército",
        "Istanbul Observatory favorece infraestrutura de produção e Sea Gate Castle oferece uma posição fortificada. Com grandes bombardas, escolha estrutura cuja destruição resolva o avanço: passagem, torre, fortificação ou marco. Posicione proteção anticavalaria nas aproximações, mantenha visão e reforços. Se perder a linha de frente, recue o equipamento quando possível. Contra um jogador fortificado, a combinação de cerco e reposição pode vencer uma guerra de desgaste; contra múltiplos adversários em FFA, preserve defesa e não envie todo o cerco para a primeira guerra disponível."
      ],
      [
        "Como derrotar Otomanos",
        "Pressione antes de as escolas acumularem retorno, especialmente quando o rival compromete pedra e madeira sem força paga. Ameaçar mineração pode atrasar novas escolas. Não ataque todas as escolas sob cobertura apenas por serem importantes: procure coleta externa e estruturas vulneráveis. Se houver janízaros, arco e outras respostas adequadas podem explorar sua fragilidade; evite enviar cavalaria frontalmente contra seu bônus. Separe suas unidades contra dano em área e ameace a escolta do cerco antes de tentar destruir a bombarda. Uma partida longa não pertence automaticamente aos Otomanos se você domina o mapa e a própria reposição."
      ]
    ],
    "units": [
      [
        "Sipahi",
        "Feudal",
        "120 F + 45 M (referência)",
        "Incursões e retaguarda leve",
        "Lanças, corpo a corpo durante Fortitude"
      ],
      [
        "Mehter",
        "Feudal",
        "100 F + 60 O; 25 s; 180 HP (17.1)",
        "Aura de ataque ou defesa",
        "Acesso inimigo ao suporte"
      ],
      [
        "Janízaro",
        "Castelos",
        "60 F + 100 O (referência)",
        "Anticavalaria à distância",
        "Arqueiros, dano em área e exposição"
      ],
      [
        "Grande bombarda",
        "Imperial",
        "Consultar versão e origem de produção",
        "Destruição estrutural",
        "Incursões, escolta insuficiente"
      ]
    ],
    "build": [
      [
        "0:00",
        "Enfileire aldeão; parte dos iniciais coleta a pedra necessária à primeira escola; outro prepara casa.",
        "Confira estoques e custo antes de deslocar os trabalhadores."
      ],
      [
        "~0:30–1:00",
        "Construa escola se houver recursos; selecione lanceiros. Restabeleça alimento.",
        "Não deixe TC parar para perseguir o tempo."
      ],
      [
        "~1:00–3:00",
        "Reforce alimento e ouro até pagar Feudal; inicie Twin Minaret Medrese quando possível.",
        "Scout verifica ouro exposto e agressão precoce."
      ],
      [
        "~4:30",
        "Feudal alvo de referência; estabeleça estábulo ou arquearia e selecione unidade da escola conforme ameaça.",
        "Não substitua proteção necessária por Sipahi automaticamente."
      ],
      [
        "~5:00–7:00",
        "Adicione segunda escola somente quando segura; verifique influência, população e conselho.",
        "Produção paga continua; mantenha lanceiros na defesa se preciso."
      ],
      [
        "~8:00–10:00",
        "Use força reunida para ameaçar recursos ou prepare Castelos se a economia sustenta.",
        "Decida vizires e composição pela necessidade, não por sequência fixa."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Twin Minaret Medrese",
        "Suporte alimentar"
      ],
      [
        "Feudal",
        "Sultanhani Trade Network",
        "Renda e comércio"
      ],
      [
        "Castelos",
        "Mehmed Imperial Armory",
        "Produção de cerco"
      ],
      [
        "Castelos",
        "Istanbul Imperial Palace",
        "Conselho e vizires"
      ],
      [
        "Imperial",
        "Istanbul Observatory",
        "Influência e produção"
      ],
      [
        "Imperial",
        "Sea Gate Castle",
        "Posição defensiva"
      ]
    ],
    "adapt": [
      [
        "Cavalaria precoce",
        "Lanças nas fontes; produção paga se escola não entrega defesa a tempo."
      ],
      [
        "Arqueiros em massa",
        "Sipahis se houver rota livre, proteção e eventualmente manganelas; não exponha janízaros."
      ],
      [
        "Infantaria blindada",
        "Besteiros protegidos; janízaros não são resposta universal."
      ],
      [
        "Expansão rival",
        "Pressione coleta e construtores, mantendo produção contínua."
      ],
      [
        "Horda Dourada",
        "Evite postos fortificados sem cerco; lanças e janízaros contra montados, ataque recursos fora da cobertura."
      ]
    ],
    "practice": [
      "Repita abertura até 7:00; anote Feudal, primeira escola ativa e tempo de TC ocioso.",
      "Teste duas seleções de escola contra IA montada e IA de arqueiros; registre por que mudou.",
      "Em Castelos, proteja janízaros com linha de frente, escolha aura do Mehter e revise perdas da retaguarda."
    ],
    "quiz": [
      [
        "Você tem madeira e pedra para outra escola, mas o rival chega de cavalaria e sua primeira escola ainda não entregou defesa suficiente. Qual ação?",
        [
          "Investir em outra escola imediatamente.",
          "Fazer proteção e produção paga necessária, reavaliar a escola após sobreviver.",
          "Treinar só Mehters."
        ],
        1,
        "O retorno de escola é futuro; defender a economia é condição para aproveitá-lo."
      ],
      [
        "Sua força de janízaros enfrenta muitos arqueiros, com poucos montados inimigos. O que ajustar?",
        [
          "Mais janízaros sem linha de frente.",
          "Trocar a composição: proteção, Sipahis se houver acesso e resposta ao dano à distância.",
          "Enviar as bombardas sozinhas."
        ],
        1,
        "A especialização anticavalaria não resolve uma massa de arqueiros; adapte a composição."
      ]
    ],
    "refs": [
      "ott",
      "ottGuide",
      "school",
      "jan",
      "mehter",
      "build",
      "patch",
      "community"
    ]
  }
};

/* Revisão 02: HRE, Abássidas e Rus; fontes verificadas em 30/11/2026. */
Object.assign(civDeepSources,{
  "hre": [
    "World's Edge: Sacro Império Romano",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/holy-roman-empire/"
  ],
  "hreGuide": [
    "Layla Coach: HRE, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-holy-roman-empire"
  ],
  "hreData": [
    "AoE4 World: HRE, árvore tecnológica",
    "https://www.aoe4world.com/explorer/civs/hre/"
  ],
  "aachen": [
    "AoE4 World: Capela de Aachen",
    "https://www.aoe4world.com/explorer/civs/hre/buildings/aachen-chapel"
  ],
  "abb": [
    "World's Edge: Dinastia Abássida (descrição original)",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/abbasid-dynasty/"
  ],
  "abbPatch": [
    "World's Edge: reforma abássida, patch 16.2.10604",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-16-2-10475/"
  ],
  "abbGuide": [
    "Layla Coach: Abássidas, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-abbasid-dynasty"
  ],
  "abbData": [
    "AoE4 World: Abássidas, árvore tecnológica",
    "https://www.aoe4world.com/explorer/civs/abbasid/"
  ],
  "ghulam": [
    "AoE4 World: Ghulam e histórico de alterações",
    "https://www.aoe4world.com/explorer/units/ghulam"
  ],
  "rus": [
    "World's Edge: Rus",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/rus/"
  ],
  "rusPatch": [
    "World's Edge: reformulação da caça, patch 11.1.1201",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-11-1-1201/"
  ],
  "rusGuide": [
    "Layla Coach: Rus, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-rus"
  ],
  "rusData": [
    "AoE4 World: Rus, árvore tecnológica",
    "https://www.aoe4world.com/explorer/civs/rus/"
  ],
  "streltsy": [
    "AoE4 World: Streltsy",
    "https://www.aoe4world.com/explorer/civs/rus/units/streltsy"
  ]
});
Object.assign(civDeepGuides,{
  "Sacro Império Romano": {
    "name": "Sacro Império Romano",
    "summary": "Converta inspiração religiosa em renda e depois em força militar. A disputa de relíquias e a capacidade de proteger seus recursos são decisivas.",
    "essential": [
      "Posicione o prelado onde há mais trabalhadores produtivos; Aachen facilita cobertura coletiva.",
      "Escolha entre pressão Feudal e avanço para Castelos, conforme o scouting.",
      "Relíquias e produção de infantaria são objetivos estratégicos, não justificativa para ignorar cavalaria ou cerco."
    ],
    "sections": [
      [
        "Identidade e plano de vitória",
        "O Sacro Império recompensa quem organiza a economia em torno da inspiração e usa essa renda para chegar a uma posição militar favorável. É possível pressionar com infantaria pesada na Feudal ou preparar Castelos para disputar relíquias e reforços. O erro mais comum de um iniciante é escolher uma estratégia chamada Fast Castle e entender que precisa chegar à terceira era a qualquer custo. O marco não protege sozinho os aldeões na mineração nem recupera unidades perdidas. A condição para explorar o bônus é manter trabalhadores vivos e produtivos. [hre] [hreData]"
      ],
      [
        "A inspiração e o efeito econômico",
        "O prelado é um religioso de suporte disponível cedo. A inspiração eleva a velocidade de coleta dos trabalhadores atingidos; o ganho efetivo depende também do tempo caminhando, construindo ou fugindo. As notas oficiais 17.0.12260 resolvem a divergência anterior: o bônus de velocidade de coleta passou de +35% para +40%. A descrição do guia geral de novembro indica duração de 30 s; a redação de algumas fichas antigas ainda mantém 35%. Confira o patch instalado. [patch] Para treinar o raciocínio, imagine oito trabalhadores coletando 40/min cada e um bônus efetivo de 25%: a renda adicional seria 80/min. Se metade do tempo estiver fora da inspiração, esse retorno cai aproximadamente pela metade no modelo. Não é medição do bônus real. [hreData] [hreGuide]"
      ],
      [
        "Aachen: escolha o lugar pelo próximo investimento",
        "A Capela de Aachen permite ampliar a inspiração quando um prelado está guarnecido. Planeje a localização considerando recursos atuais e futuros, como madeira e espaço para fazendas, sem esquecer o ouro necessário ao próximo avanço. Um local que cobre seis trabalhadores agora e quase ninguém depois que as ovelhas acabam pode render menos do que uma posição útil ao longo de toda a partida. Verifique o raio visual no modo de construção. Se a área de ouro fica fora dele, considere outro ponto ou um prelado adicional, mas proteja-o. Não mova um grupo de aldeões a uma fonte insegura simplesmente para aproveitar a aura. [aachen]"
      ],
      [
        "Escolha inicial: economia ou pressão",
        "Aachen é uma referência natural para economia; Meinwerk favorece tecnologias militares e uma rota Feudal agressiva. Compare o custo real das melhorias com a quantidade de unidades que terão benefício. Se você pretende avançar cedo, acumular melhorias de ferreiro antes de obter tropas pode atrasar Castelos sem gerar defesa útil. Contra uma abertura montada, faça lanças antes de enviar infantaria pesada para o outro lado do mapa. Uma força de homens de armas pode punir arqueiros comuns, mas não tem mobilidade suficiente para perseguir todos os cavaleiros. Use a ameaça de avanço para decidir onde lutar."
      ],
      [
        "Abertura de treino e janela de decisão",
        "O roteiro abaixo é uma adaptação conservadora da referência comunitária de Aachen para Burgrave, que indica Feudal próxima de 3:37 e Castelos ao redor de 10:00. Não é uma exigência de desempenho. A lógica é dividir o início entre alimento e ouro, usar trabalhadores para o marco, restaurar coleta e preparar defesa. Antes de economizar os 1.200 alimentos e 600 ouros convencionais de Castelos, procure estábulos, quartéis ou concentração de tropas. Se estiver sob pressão, gaste em proteção; se o inimigo investe em expansão e não ameaça, a terceira era pode oferecer uma janela para disputar relíquias. [hreGuide]"
      ],
      [
        "A terceira era: Burgrave ou Regnitz",
        "Burgrave concentra capacidade de produção de infantaria. Seu valor depende da renda que consegue alimentar as filas: uma estrutura rápida vazia não produz vantagem. Regnitz fortalece o retorno econômico das relíquias; o mapa precisa permitir encontrá-las e transportá-las. Antes da transição, explore posições, marque rotas e prepare religiosos e escolta. Se o rival domina todas as passagens, a escolha de Regnitz não garante acesso. Para entender o valor da disputa, compare duas fontes hipotéticas que rendem 80 ouro/min cada: durante dez minutos são 1.600 ouro para quem as possui. Capturar uma relíquia que o adversário recolheria também nega renda futura. A taxa é exemplo, não uma afirmação universal sobre o Sacro Império."
      ],
      [
        "Infantaria e composição",
        "Homens de armas absorvem ataques convencionais e funcionam como linha de frente, enquanto besteiros respondem a alvos blindados. Landsknechte causam dano em área no corpo a corpo; Forlorn Hope, pesquisa de Castelos de 150 alimento e 350 ouro, amplia o raio em 25% no 17.1. [auditPatch] São frágeis: use-os atrás de uma proteção que os permita chegar ao contato, não isolados contra arqueiros. As unidades de apoio e religiosos precisam ficar fora do alcance de incursões. Se detectar uma massa de besteiros inimigos, não faça apenas mais homens de armas; use mobilidade, dano em área ou outras respostas adequadas à situação. Contra montados, mantenha lanças nas rotas que levam à retaguarda."
      ],
      [
        "Imperial, recuperação e reparos",
        "A influência dos centros urbanos habilita reparos de emergência em construções elegíveis. Use a habilidade quando houver dano relevante e uma defesa capaz de aproveitar o tempo ganho; confira disponibilidade e recarga. O Palácio da Suábia oferece uma ferramenta de crescimento e recuperação de trabalhadores, e Elzbach uma direção defensiva. Escolha conforme o que perdeu ou precisa consolidar. Em equipe ou FFA, uma posição fortificada é útil para proteger renda e concentrar reforços, mas não resolve ouro externo e comércio. O exército deve sustentar a expansão da influência, não ficar permanentemente parado atrás dela."
      ],
      [
        "Como derrotar o Sacro Império",
        "Localize a Capela, o ouro e a próxima fonte de alimento. Pressionar antes de Castelos pode forçar gastos defensivos e atrasar a estratégia, mesmo sem matar trabalhadores. Se houver infantaria pesada precoce, não trate arqueiros comuns como resposta universal. Em Castelos, conteste religiosos e relíquias com unidades móveis, preservando a própria economia. Se o inimigo escolheu Burgrave, espere possibilidade de forte reposição: ataque coleta ou corte reforços em vez de aceitar sucessivas trocas desfavoráveis. Contra construções com reparos de emergência, concentre-se em controlar escolta e posição antes de comprometer todo o cerco."
      ]
    ],
    "units": [
      [
        "Prelado",
        "Trevas",
        "Suporte; +40% velocidade de coleta (17.0.12260), confira versão",
        "Inspirar, curar e disputar relíquias quando habilitado",
        "Incursões e dano direto"
      ],
      [
        "Homem de armas",
        "Feudal",
        "Consulte custo e melhorias da versão",
        "Linha blindada e pressão",
        "Besteiros e counters de pesados"
      ],
      [
        "Landsknecht",
        "Castelos",
        "Infantaria leve com dano em área",
        "Atacar grupos próximos com proteção",
        "Arqueiros e falta de escolta"
      ],
      [
        "Besteiro",
        "Castelos",
        "Consulte custo e cadência",
        "Responder a blindados",
        "Montados e dano em área"
      ]
    ],
    "build": [
      [
        "0:00",
        "Distribua os iniciais entre ovelhas e ouro; organize inspiração no grupo que financia o marco.",
        "TC ativo, scout reúne ovelhas."
      ],
      [
        "~2:15",
        "Comece Aachen quando tiver recursos; escolha posição produtiva.",
        "Cerca de quatro construtores como referência; ajuste conforme pressão."
      ],
      [
        "~3:37–4:30",
        "Feudal de referência; guarneça prelado e prepare defesa e madeira.",
        "Cheque a cobertura e ouro exposto."
      ],
      [
        "~4:00–7:00",
        "Investigue ameaça, mantenha proteção e prepare renda para Castelos se seguro.",
        "Não ignore tropas rivais para cumprir relógio."
      ],
      [
        "~8:00–10:00+",
        "Inicie Burgrave ou Regnitz quando defesa e recursos permitirem.",
        "Escolha produção ou relíquias; não inicie ambos os planos."
      ],
      [
        "Após Castelos",
        "Produza composição com renda sustentável, dispute relíquias quando viável.",
        "Mantenha prelado e retaguarda protegidos."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Capela de Aachen",
        "Economia inspirada em área"
      ],
      [
        "Feudal",
        "Palácio Meinwerk",
        "Tecnologias e pressão militar"
      ],
      [
        "Castelos",
        "Palácio Burgrave",
        "Capacidade de produção de infantaria"
      ],
      [
        "Castelos",
        "Catedral Regnitz",
        "Renda de relíquias"
      ],
      [
        "Imperial",
        "Palácio da Suábia",
        "Crescimento e recuperação"
      ],
      [
        "Imperial",
        "Palácio Elzbach",
        "Defesa territorial"
      ]
    ],
    "adapt": [
      [
        "Cavalaria ameaça ouro",
        "Lanças, coleta segura e visão; adie avanço se necessário."
      ],
      [
        "Rival investe em segundo TC",
        "Considere pressão Feudal ou Castelos seguro e controle de relíquias."
      ],
      [
        "Relíquias inacessíveis",
        "Evite religiosos sem escolta; avalie Burgrave ou objetivos alternativos."
      ],
      [
        "Besteiros em massa",
        "Reveja linha pesada; use apoio e mobilidade para ameaçar a retaguarda."
      ],
      [
        "FFA",
        "Proteja economia e renda passiva; evite guerra de desgaste sem objetivo."
      ]
    ],
    "practice": [
      "Compare duas posições de Aachen em mapas semelhantes; registre trabalhadores cobertos e ociosidade.",
      "Faça uma abertura com defesa e outra com pressão de infantaria; compare avanço, renda e perdas.",
      "Capture uma relíquia com escolta, depois treine reposição de uma força mista durante combate."
    ],
    "quiz": [
      [
        "Você está acumulando para Castelos e o scout confirma cavaleiros chegando ao ouro. Qual prioridade?",
        [
          "Avançar imediatamente, independentemente da defesa.",
          "Proteger mineração e financiar lanças; só avançar quando a defesa suportar.",
          "Enviar o prelado sozinho para investigar."
        ],
        1,
        "O avanço não substitui proteção imediata. Preservar renda mantém aberta a opção de Castelos."
      ],
      [
        "Você possui Burgrave, mas sua fila fica parada por falta de alimento. O que fazer?",
        [
          "Realocar coleta e ajustar demanda militar.",
          "Construir mais quartéis sem corrigir renda.",
          "Trocar toda infantaria por religiosos."
        ],
        0,
        "A capacidade acelerada depende de renda efetiva. Adicionar estruturas não resolve falta de alimento."
      ]
    ],
    "refs": [
      "hre",
      "hreGuide",
      "hreData",
      "aachen",
      "patch",
      "build"
    ]
  },
  "Dinastia Abássida": {
    "name": "Dinastia Abássida",
    "summary": "Aprenda a combinar expansão protegida, escolhas de alas, urbanismo e tropas especializadas. Este manual também serve para reconhecer e enfrentar um dos adversários prioritários.",
    "essential": [
      "A Casa da Sabedoria pesquisa alas para avançar sem retirar aldeões da coleta.",
      "Escolha ala econômica para expansão segura ou uma alternativa para pressão e defesa.",
      "A Idade de Ouro foi reformulada: não siga guias antigos de três níveis ou da antiga Ala Comercial."
    ],
    "sections": [
      [
        "Identidade e a decisão central",
        "Abássidas podem crescer com uma vantagem econômica importante, mas não recebem automaticamente segurança para fazê-lo. Diferente de civilizações que precisam deslocar construtores para cada marco, a Casa da Sabedoria avança por pesquisa. Isso preserva trabalhadores na coleta, porém a duração da pesquisa não diminui ao adicionar construtores. Escolha a ala conforme o plano e observe a ameaça antes de pagar. O segundo TC é uma opção forte, não uma condição de vitória. Se a abertura inimiga ameaça sua mineração, preparar defesa com um TC pode ser a melhor forma de chegar ao meio de jogo. [abb] [abbGuide]"
      ],
      [
        "A Casa da Sabedoria e a reforma de 2026",
        "A página introdutória oficial ainda usa nomes antigos. A atualização 16.2 substituiu a Ala Comercial pela Administrativa e reorganizou a Idade de Ouro em cinco níveis, atingidos por 10, 20, 30, 50 e 75 edifícios vinculados. O primeiro nível dá +15% de velocidade de coleta, e o segundo acelera construção; os seguintes favorecem camelos, comércio e infantaria em condições específicas. Os valores de níveis posteriores diferem entre algumas referências, portanto confira no cliente. A ala Administrativa amplia em 50% os bônus de cada nível. Isso não significa aumentar toda a renda em 50%. Aplique a lógica de urbanismo e não multiplique números sem verificar como o jogo combina modificadores. [abbPatch] [abbGuide]"
      ],
      [
        "Urbanismo é economia, mas não vale qualquer posição",
        "Construa casas, quartéis e outras estruturas úteis em continuidade com a influência da Casa da Sabedoria. Confira o destaque visual e o contador de edifícios; fundações não equivalem necessariamente a edifícios concluídos. Um depósito de madeira deve ficar perto da floresta, mesmo quando isso prejudica a contagem. Não sacrifique eficiência de coleta para obter mais um ponto de Idade de Ouro. Quando aproxima o primeiro nível, priorizar casas e produção que já precisava pode gerar ganho sem desperdício. Se o rival destrói estruturas de ligação, verifique se a influência continua chegando às demais e reconstrua em posição segura."
      ],
      [
        "Alimento e orçamento de crescimento",
        "Abássidas favorecem frutas e pomares; a proximidade de moinho amplia capacidade dos arbustos. Não podem coletar javali, portanto observe quanto alimento seguro ainda está disponível antes de expandir. Dois centros urbanos com trabalhadores de custo genérico de 50 alimento e 20 s por ciclo exigiriam 300 alimentos/min, antes de descontos. Fresh Foodstuffs reduz esse custo conforme a tecnologia vigente; confira o valor real e recalcule. Se o cliente mostrar 30 alimentos por aldeão, por exemplo, a demanda de duas filas cairia para 180/min. Essa diferença libera alimento para tropas, mas não resolve o déficit de madeira para casas ou a ameaça a uma nova área de coleta. [abbData] [abbGuide]"
      ],
      [
        "Quatro alas, quatro decisões",
        "A Econômica favorece infraestrutura e crescimento; a Militar fornece opções de pressão e melhorias de combate; a Cultural reduz custos de determinadas pesquisas e avanços; a Administrativa reforça a Idade de Ouro e oferece vantagens de organização da base. Consulte as tecnologias disponíveis na idade atual. Não escolha a Ala Militar apenas porque o rival produz tropas: considere se a força obtida chega a tempo e se o restante da economia a sustenta. Uma rota de Ala Cultural para Castelos precisa ter objetivo explícito, como acesso a unidades capazes de responder a blindados. A quarta ala pode ser pesquisada após chegar à Imperial. [abbPatch] [abb]"
      ],
      [
        "Abertura econômica com dois TCs",
        "A referência comunitária de novembro usa Ala Econômica perto de 2:10, Feudal ao redor de 4:00 e começa o TC adicional por volta de 4:50. Esses são alvos de uma build específica, não garantias. Prepare alimento, ouro, madeira e pedra de acordo com o custo mostrado no cliente e eventuais descontos. Se a mina de pedra está exposta e o scout revela cavalaria, retire trabalhadores ou antecipe lanças. Posicione o novo TC onde possa proteger uma fonte útil de madeira ou alimento; um TC longe do primeiro abre mais perímetro de defesa. Depois da construção, confira população, filas e trabalhadores antes de gastar em terceira expansão. [abbGuide]"
      ],
      [
        "Alternativa de um TC",
        "Contra agressão evidente, a Ala Administrativa permite aproveitar estruturas de produção dentro da influência e crescer sem investir imediatamente em expansão. A Ala Militar também pode ser considerada para uma resposta de unidades e melhorias conforme a situação. Faça uma força coerente: lanças para montados, arqueiros para leves e cavaleiros leves quando acesso à retaguarda fizer sentido. Use a produção para proteger as frutas e o ouro. Depois que a ameaça passar, escolha se prefere segundo TC, pressão ou Castelos. Não confunda jogar com um TC com fazer all-in obrigatório; é uma decisão de manter liquidez e flexibilidade."
      ],
      [
        "Camelo arqueiro, cavaleiro de camelo e Ghulam",
        "O camelo arqueiro é uma ferramenta móvel à distância; o cavaleiro de camelo tem especialização anticavalaria. O efeito de camelos sobre cavalaria adversária é um motivo para composições mistas, não para produzir apenas camelos contra qualquer exército. Ghulam é infantaria blindada com ataque duplo, eficaz contra certos alvos leves, mas não substitui automaticamente besteiros contra unidades pesadas. Leia classe e armadura do inimigo. Se ele não usa montados, uma massa de cavaleiros de camelo pode consumir recursos em uma especialização desnecessária. [abbData] [ghulam]"
      ],
      [
        "Castelos e Imperial: converta renda em objetivo",
        "Com dois TCs ativos e Idade de Ouro, você pode ter renda suficiente para repor exército e avançar. Planeje o alvo antes de investir em outra ala. A Militar oferece opções de melhoria para a força; a Administrativa abre possibilidades de cerco e comércio que precisam de mapa e proteção. A infantaria abássida tem acesso especial à construção de cerco no campo, sujeito à era e requisitos. Use isso para reduzir o tempo entre superioridade militar e pressão estrutural, mas não construa arietes enquanto a escolta está perdendo. Na Imperial, proteja as rotas comerciais e minas, mantenha população e use composição compatível com os bônus desbloqueados."
      ],
      [
        "Como derrotar Abássidas: inteligência prioritária",
        "Observe a Casa da Sabedoria e a ala escolhida, a coleta de pedra e madeira, e a quantidade de defesa. Se houver expansão, procure construtores expostos ou bloqueie acesso a fontes próximas antes que o TC financie muitos aldeões. Se a construção já estiver defendida, procure frutas externas, minas e comércio em vez de mergulhar sob dois TCs. Destruir estruturas importantes pode prejudicar os níveis da Idade de Ouro, mas não sacrifique exército para atingir um edifício protegido. Contra camelos, evite depender de montados; escolha infantaria e apoio à distância conforme a composição. Pressão útil é aquela que atrasa o retorno e preserva suas próprias filas. O manual é uma base para o futuro matchup específico, não uma garantia de que o adversário fará boom."
      ]
    ],
    "units": [
      [
        "Arqueiro de camelo",
        "Feudal",
        "Consulte custo e bônus atuais",
        "Incursão móvel e apoio",
        "Arqueiros em massa e unidades que alcançam sua posição"
      ],
      [
        "Cavaleiro de camelo",
        "Castelos",
        "Consulte versão, custo alterado em patches",
        "Anticavalaria e apoio de composição",
        "Infantaria e dano à distância adequado"
      ],
      [
        "Ghulam",
        "Castelos",
        "Ataque duplo; consulte custo atual",
        "Linha blindada e combate contra leves",
        "Besteiros e blindados adequados"
      ],
      [
        "Lanceiro",
        "Trevas",
        "Consulte custo atual",
        "Defender expansão de montados",
        "Arqueiros"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo; priorize frutas seguras, construa casa e Casa da Sabedoria.",
        "Scout encontra ameaça e próxima fonte alimentar."
      ],
      [
        "~0:20–2:10",
        "Novos trabalhadores garantem ouro e alimento para a ala.",
        "Verifique custo, estoque e segurança."
      ],
      [
        "~2:10",
        "Inicie Ala Econômica se o scout permitir.",
        "Realoque parte para madeira e pedra, preserve alimento."
      ],
      [
        "~4:00",
        "Feudal de referência; confira tecnologias econômicas e produção defensiva.",
        "Não compre melhoria se não puder defender mineração."
      ],
      [
        "~4:50–6:00",
        "Inicie segundo TC ao obter recursos e escolta.",
        "Se houver pressão forte, adie; não force o tempo."
      ],
      [
        "~6:00–10:00",
        "Mantenha ambos os TCs, casas e força mista.",
        "Se protegido, considere Castelos ou pressão sobre recursos."
      ]
    ],
    "landmarks": [
      [
        "Feudal / posteriores",
        "Ala Econômica",
        "Infraestrutura e crescimento"
      ],
      [
        "Feudal / posteriores",
        "Ala Militar",
        "Força e melhorias militares"
      ],
      [
        "Feudal / posteriores",
        "Ala Cultural",
        "Eficiência de tecnologias e avanços"
      ],
      [
        "Feudal / posteriores",
        "Ala Administrativa",
        "Idade de Ouro e organização"
      ],
      [
        "Imperial",
        "Quarta ala restante",
        "Completar opções de tecnologias"
      ]
    ],
    "adapt": [
      [
        "Cavalaria inimiga precoce",
        "Lanças nas fontes de coleta; camelos quando adequados, expansão só com defesa."
      ],
      [
        "Rival pressiona antes do segundo TC",
        "Adie o investimento; produza com um TC e preserve trabalhadores."
      ],
      [
        "Rival faz boom",
        "Compare capacidade de pressão com expansão própria; controle recursos."
      ],
      [
        "Infantaria blindada",
        "Besteiros e apoio; não faça somente camelos."
      ],
      [
        "FFA ou equipes",
        "Aproveite comércio apenas com rota defendida e mantenha composição adaptável."
      ]
    ],
    "practice": [
      "Repita uma abertura de Ala Econômica até o segundo TC, medindo ociosidade e perdas.",
      "Compare com abertura Administrativa de um TC contra pressão; registre o momento da primeira força defensiva.",
      "Jogue contra Abássidas e identifique ala, pedra, TC e composição; verifique cada hipótese no replay."
    ],
    "quiz": [
      [
        "O guia antigo manda escolher Ala Comercial para receber comerciantes gratuitos. O que fazer?",
        [
          "Seguir a build sem conferir.",
          "Consultar a Ala Administrativa atual e reavaliar a rota econômica.",
          "Não usar comércio em nenhuma partida."
        ],
        1,
        "A atualização 16.2 reformulou a ala. Comércio continua uma possibilidade, mas não com as mesmas regras antigas."
      ],
      [
        "Você vê vários mineiros de pedra abássidas, mas nenhum TC adicional. Qual ação?",
        [
          "Atacar imediatamente o TC inicial com todo o exército.",
          "Concluir que não haverá tropas.",
          "Investigar local de construção e defesa; preparar pressão sem apostar tudo nessa hipótese."
        ],
        2,
        "Pedra sugere expansão, mas não a confirma. Scouting adicional permite escolher o alvo certo."
      ]
    ],
    "refs": [
      "abb",
      "abbPatch",
      "abbGuide",
      "abbData",
      "ghulam",
      "patch",
      "build"
    ]
  },
  "Rus": {
    "name": "Rus",
    "summary": "Transforme caça e controle territorial em economia móvel, com fortificações de madeira e cavalaria precoce. Aprenda a proteger alimento antes de investir em expansão.",
    "essential": [
      "A recompensa de caça vem da coleta de alimento animal, não da simples morte de animais.",
      "Use cabanas de caça próximas de florestas e Kremlin para proteger área produtiva.",
      "Cavaleiros são força móvel; preserve-os, adicione apoio e prepare transição quando a caça acabar."
    ],
    "sections": [
      [
        "Identidade e exigência de atenção",
        "Rus une economia de caça, renda adicional, posições defensivas de madeira e cavaleiros disponíveis na Feudal. É uma civilização que recompensa visão e mobilidade, mas exige administrar fontes de alimento que podem ficar longe da base. O jogador que reúne muitos scouts e esquece trabalhadores pode perder a própria vantagem. Seu plano deve conectar caça, defesa e produção: encontre alimento, proteja a coleta, use tropas para garantir a próxima fonte e só então expanda. [rus] [rusData]"
      ],
      [
        "Recompensa de caça: o que mudou",
        "O patch 11.1.1201 eliminou a antiga corrida por matar animais para receber ouro instantâneo. A mecânica passou a premiar alimento animal efetivamente coletado e depositado, com benefícios econômicos ao acumular recompensa. Na reforma, a proporção inicial foi um ouro por dez alimentos de ovelhas, veados e javalis; confira o valor vigente na descrição do jogo. Não use um roteiro que manda matar todos os veados apenas para ganhar a recompensa. Exemplo: com a proporção daquela atualização, 800 alimentos de origem animal resultariam em 80 ouro adicional. O exemplo não contempla arredondamento, bônus ou alterações posteriores. [rusPatch] [rusData]"
      ],
      [
        "Cabanas, scouts e madeira",
        "A cabana de caça funciona como depósito de alimento, habilita scouts e pode gerar ouro pela proximidade de árvores. Planeje uma posição que reduza deslocamento dos trabalhadores e tenha floresta útil; verifique a renda indicada. Treinar scouts adicionais custa recursos que poderiam financiar aldeões, cavalaria ou avanço. Comece com poucos e acrescente apenas quando encontrar ovelhas ou novas fontes justificar o gasto. As fortalezas de madeira apoiam a economia madeireira na área de influência. Em vez de construir uma torre onde não há coleta, use a proteção e o bônus em um recurso que continuará produtivo. [rusData] [rusGuide]"
      ],
      [
        "Kremlin ou Golden Gate",
        "Kremlin oferece uma posição defensiva de alto valor e acesso à mobilização de milícia conforme regras vigentes. Escolha local que proteja caça, madeira ou a expansão planejada, sem exagerar distância do TC inicial. Golden Gate permite trocas de recursos em condições favoráveis, útil para resolver gargalos de uma rota econômica. A troca não corrige uma economia estruturalmente desequilibrada: se depende de comprar madeira a cada oportunidade, ajuste coleta. Um plano com Kremlin protege uma área, mas não todas as rotas do mapa. Use scouts e lanças locais para impedir que o adversário contorne a fortificação."
      ],
      [
        "Abertura de expansão protegida",
        "A referência comunitária de Munchy usa Kremlin, Feudal próxima de 4:45 e início do segundo TC em torno de 5:40. O roteiro de treino abaixo prioriza eventos e defesa em vez de copiar os múltiplos scouts de uma build avançada. Garanta cabana, casa, ovelhas e fila do TC; confirme quanto ouro vem da recompensa e se precisa de mineração direta para o marco. Durante a transição, reserve madeira e pedra apenas se pretende realmente expandir. Se descobrir pressão Feudal, desvie recursos para proteção e mantenha apenas um TC enquanto necessário. [rusGuide]"
      ],
      [
        "Cavaleiros precoces e custo de oportunidade",
        "O cavaleiro precoce custa, como referência genérica, 140 alimento e 100 ouro. Dois representam 280 alimentos e 200 ouros antes de descontos e melhorias. Perder ambos numa carga contra lanças é especialmente ruim enquanto financia um novo TC. Use cavaleiros para observar e ameaçar coleta, não para perseguir unidades rápidas sem retorno. Uma ameaça sobre caça adversária pode comprar tempo para sua própria expansão. Se o rival reúne lanças e arqueiros, adicione apoio ou mude alvo; mantenha defesa próxima da sua caça. Diferentemente de um francês com Escola de Cavalaria, não presuma a mesma velocidade de produção."
      ],
      [
        "Alimento após a primeira caça",
        "Antes de acabar o primeiro grupo de veados, envie scout para localizar próxima fonte. Verifique quem controla a rota e onde pode estabelecer cabana. Se a caça está em território inimigo, não mova toda a economia sem escolta. Professional Scouts pode permitir transportar carcaças conforme os requisitos e restrições da tecnologia, mas é um investimento que precisa ser avaliado; confira custo e penalidades do patch. As fazendas são uma transição possível quando recursos naturais se esgotam. Planeje madeira e espaço com antecedência. A perda de uma fonte alimentar pode parar simultaneamente o TC e a cavalaria."
      ],
      [
        "Castelos: religiosos móveis e escolha de marco",
        "A Abadia da Trindade especializa a rota de Monges Guerreiros e relíquias; a High Trade House oferece renda e geração de caça. O Monge Guerreiro pode beneficiar aliados ao participar de combate; não o trate como tanque capaz de entrar sozinho contra toda a linha inimiga. Use apoio montado para disputar relíquias, visão e retirada. Arqueiros a cavalo fornecem mobilidade e ataques à distância, mas exigem controle; se você ainda perde toda a economia enquanto microgerencia, uma combinação convencional de cavaleiros, lanças e besteiros pode ser mais prática. [rusData]"
      ],
      [
        "Imperial: Streltsy e posições",
        "Streltsy são unidades de pólvora cujo desempenho melhora quando permanecem estacionárias, com capacidade de combate próximo. Não mova a retaguarda repetidamente sem motivo, mas não permaneça sob dano em área só para preservar bônus. A High Armory é uma rota de especialização de cerco; a Torre Spasskaya favorece defesa. Combine equipamento, visão, proteção anticavalaria e renda de reforços. Em equipes e FFA, use a mobilidade para descobrir ameaça e coletar recursos protegidos, não para entrar em guerras simultâneas. [streltsy] [rusGuide]"
      ],
      [
        "Como derrotar Rus, com atenção aos Abássidas",
        "Investigue Kremlin, cabanas e posição da caça. Pressionar uma fonte de alimento desprotegida pode atrasar renda e produção sem que precise destruir o marco. Use lanças próximas dos coletores e arqueiros contra a escolta leve, sem perseguir cavaleiros até deixar a economia aberta. Contra uma expansão, ameace os trabalhadores de pedra ou a rota do segundo TC. Quando você joga de Rus contra Abássidas, não faça massa de cavalaria por hábito: investigue camelos e prepare besteiros ou infantaria adequada, mantenha controle de recursos e procure alvos que a defesa não cobre. A diferença de composição importa mais do que uma estatística global de vitória."
      ]
    ],
    "units": [
      [
        "Cavaleiro precoce",
        "Feudal",
        "140 F + 100 O (referência)",
        "Pressão e controle de rotas",
        "Lanceiros e besteiros"
      ],
      [
        "Monge Guerreiro",
        "Castelos",
        "Consulte custo e descontos de marco",
        "Relíquias e suporte em combate",
        "Foco inimigo e falta de escolta"
      ],
      [
        "Arqueiro a cavalo",
        "Castelos",
        "Consulte alcance e cadência",
        "Incursão e combate móvel",
        "Dano à distância e acesso de montados"
      ],
      [
        "Streltsy",
        "Imperial",
        "Bônus estacionário; confira valores",
        "Retaguarda de pólvora",
        "Dano em área e exposição"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, cabana de caça e casa; trabalhe alimento seguro.",
        "Scout encontra ovelhas e próxima caça."
      ],
      [
        "~0:30–2:35",
        "Explore, garanta alimento e ouro; treine scout adicional somente se útil.",
        "A recompensa depende de coleta, não de matar veados."
      ],
      [
        "~2:35",
        "Inicie Kremlin quando houver recursos, perto de caça e área produtiva.",
        "Prepare defesa local e madeira."
      ],
      [
        "~4:45",
        "Feudal de referência; avalie cavalaria ou lanças; prepare pedra se houver expansão.",
        "Não comprometa todos os recursos com TC desprotegido."
      ],
      [
        "~5:40–7:00",
        "Se seguro, inicie segundo TC próximo de fonte útil e defesa.",
        "Mantenha filas, casas e visão de flancos."
      ],
      [
        "~8:00–11:00+",
        "Escolha Castelos ou pressão Feudal conforme scout.",
        "Proteja próxima fonte alimentar e prepare composição."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Kremlin",
        "Proteção de caça e posição"
      ],
      [
        "Feudal",
        "Golden Gate",
        "Trocas para ajustar economia"
      ],
      [
        "Castelos",
        "Abadia da Trindade",
        "Monges Guerreiros e relíquias"
      ],
      [
        "Castelos",
        "High Trade House",
        "Renda e caça"
      ],
      [
        "Imperial",
        "High Armory",
        "Especialização de cerco"
      ],
      [
        "Imperial",
        "Torre Spasskaya",
        "Defesa territorial"
      ]
    ],
    "adapt": [
      [
        "Caça ameaçada",
        "Retire coletores, proteja passagem e localize alternativa."
      ],
      [
        "Lanças e camelos",
        "Preserve cavaleiros; adicione arqueiros, infantaria ou resposta adequada."
      ],
      [
        "Rival expande",
        "Ataque trabalhadores acessíveis ou controle recursos externos."
      ],
      [
        "Rival ameaça segundo TC",
        "Adie expansão e prepare força paga."
      ],
      [
        "Cerco rival",
        "Proteja rotas e use força móvel ou contracerco conforme versão."
      ]
    ],
    "practice": [
      "Faça duas aberturas, registre recompensa gerada e compare coleta animal com número de scouts.",
      "Execute três incursões preservando cavaleiros; registre rota e motivo de retirada.",
      "Treine transição de caça para outra fonte e uma partida contra Abássidas sem depender exclusivamente de montados."
    ],
    "quiz": [
      [
        "Você matou vários veados com o scout, mas o contador de recompensa não subiu. Qual explicação?",
        [
          "É preciso construir outro Kremlin.",
          "A mecânica atual depende de coleta e depósito de alimento animal pelos trabalhadores.",
          "O scout precisa atacar o mesmo veado duas vezes."
        ],
        1,
        "A reforma removeu o ganho imediato por matar animais. Priorize a coleta segura."
      ],
      [
        "O inimigo ocupa a segunda caça. Você tem dois cavaleiros e poucos lanceiros. Qual plano?",
        [
          "Enviar todos os caçadores sem visão.",
          "Atacar a posição com cavaleiros mesmo se protegida por lanças.",
          "Investigar proteção, preparar apoio ou fonte alternativa e só mover trabalhadores quando seguro."
        ],
        2,
        "O controle de uma fonte só é econômico se os trabalhadores puderem coletar com segurança."
      ]
    ],
    "refs": [
      "rus",
      "rusPatch",
      "rusGuide",
      "rusData",
      "streltsy",
      "patch",
      "build"
    ]
  }
});

/* Revisão 03: Mongóis, Chineses, Déli e Malianos. Consulta documental em 30/11/2026. */
Object.assign(civDeepSources,{
  "mon": [
    "World's Edge: Mongóis",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/mongols/"
  ],
  "monGuide": [
    "Layla Coach: Mongóis, 13/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-mongols"
  ],
  "monData": [
    "AoE4 World: Mongóis, índice de unidades e edifícios",
    "https://www.aoe4world.com/explorer/civs/mongols/"
  ],
  "monTC": [
    "AoE4 World: Centro Urbano mongol e histórico de custo",
    "https://www.aoe4world.com/explorer/civs/mongols/buildings/town-center"
  ],
  "monCounter": [
    "Layla Coach: defesa contra pressão mongol",
    "https://www.laylacoach.com/learn/matchups/beat-mongol-aggression"
  ],
  "chi": [
    "World's Edge: Chineses (descrição histórica)",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/chinese/"
  ],
  "chiGuide": [
    "Layla Coach: Chineses, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-chinese"
  ],
  "chiData": [
    "AoE4 World: Chineses, índice de dados",
    "https://www.aoe4world.com/explorer/civs/chinese/"
  ],
  "del": [
    "World's Edge: Sultanato de Déli",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/delhi-sultanate/"
  ],
  "delGuide": [
    "Layla Coach: Déli, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-delhi-sultanate"
  ],
  "delData": [
    "AoE4 World: Déli, índice de dados",
    "https://www.aoe4world.com/explorer/civs/delhi/"
  ],
  "sanctity": [
    "AoE4 World: Sanctity e histórico de alterações",
    "https://www.aoe4world.com/explorer/civs/delhi/technologies/sanctity"
  ],
  "ghazi": [
    "AoE4 World: Ghazi Raider",
    "https://www.aoe4world.com/explorer/civs/delhi/units/ghazi-raider"
  ],
  "mal": [
    "World's Edge: Malianos",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/malians/"
  ],
  "malGuide": [
    "Layla Coach: Malianos, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-malians"
  ],
  "malData": [
    "AoE4 World: Malianos, índice de dados",
    "https://www.aoe4world.com/explorer/civs/malians/"
  ],
  "pit": [
    "AoE4 World: Pit Mine",
    "https://www.aoe4world.com/explorer/civs/malians/buildings/pit-mine"
  ]
});
Object.assign(civDeepGuides,{
  "Mongóis": {
    "name": "Mongóis",
    "summary": "Converta pedra do Ovoo, mobilidade e visão em pressão seletiva. Aprenda tanto a usar a economia nômade quanto a sobreviver às aberturas agressivas de um dos adversários prioritários.",
    "essential": [
      "Construa Ovoo sobre pedra e posicione produção dentro da influência.",
      "Treine uma abertura econômica ou uma agressiva; não combine dois investimentos sem orçamento.",
      "Use Khan e cavalaria para informação e incursões. Ao enfrentar Mongóis, prepare proteção local antes que a torre ou os montados cheguem."
    ],
    "sections": [
      [
        "Identidade: ganhar pela capacidade de escolher a luta",
        "Mongóis dispensam casas e podem deslocar grande parte da infraestrutura. Em contrapartida, não possuem o sistema convencional de muralhas e sua economia pode ficar exposta a incursões. Não confunda mobilidade de construção com segurança: um edifício empacotado não executa normalmente suas tarefas e deslocá-lo tem custo de oportunidade. Use o movimento para melhorar coleta e posição, não para mudar toda a base a cada ameaça. Para um iniciante, a habilidade prioritária é manter aldeões ativos enquanto comanda o Khan. [mon] [monData]"
      ],
      [
        "Ovoo: uma fila de recursos separada",
        "Ovoo gera pedra sobre um depósito e habilita produção em pares e tecnologias aprimoradas na sua influência. A pedra compete consigo mesma: gastá-la em uma tecnologia pode impedir o próximo lote de tropas. Antes de gastar, determine se precisa de força agora ou de eficiência futura. Exemplo hipotético: se possui 200 pedra, um lote custa 100 e uma melhoria custa 150, não consegue pagar os dois. O lote pode salvar a economia; a melhoria pode render mais quando a posição está segura. Verifique os custos reais da unidade selecionada. Organize quartel e estábulo dentro da área indicada e mantenha visão da rota de acesso. [monData]"
      ],
      [
        "A economia sem casas",
        "Gers são depósitos multiuso; reposicione-os quando a distância de coleta justificar a interrupção. Pastos geram ovelhas em vez de produzir alimento diretamente como uma fazenda. Construa-os antes que a fonte anterior acabe, porque há espera até a próxima ovelha. Reserve madeira para ger, produção, torres e pastos. A referência de custo do TC adicional é 750 madeira, sem pedra. Se você coleta 300 madeira/min e gasta 100/min em infraestrutura e tropas, levaria aproximadamente 3 min 45 s para acumular 750 a partir de zero, com renda constante. Isso não inclui tempo de construção nem defesa. [monTC]"
      ],
      [
        "Khan e flechas de sinal",
        "O Khan é explorador e suporte militar. Use-o para identificar recursos expostos, acompanhar a primeira força e escolher a habilidade apropriada quando realmente houver benefício. A flecha de movimento ajuda aproximação ou retirada; as opções ofensivas ou defensivas atendem situações de combate diferentes. Não gaste uma habilidade antes de entrar em alcance útil e não deixe o Khan cercado para obter uma observação irrelevante. Durante o treino, faça um grupo de controle próprio. Quando ele estiver buscando ovelhas ou observando o rival, volte ao TC e às filas."
      ],
      [
        "Abertura padrão de treino: pressão controlada",
        "O roteiro começa com Ovoo e alimentação segura, prepara Feudal com Pedras de Cervo e estabelece estábulo na influência. Use o primeiro lote de cavalaria para reconhecer a defesa. Não há um minuto rígido para a primeira incursão: a saída depende de estoque, fila e composição inimiga. Como referência externa, a build de expansão de S1REN5K catalogada em novembro mira Feudal em 4:50 e Castelos em 10:00. A tabela deste manual é uma adaptação autoral orientada por eventos, não reprodução nem teste dessa build. Se pretende segundo TC, interrompa a pressão dispendiosa e reserve madeira; se quer agressão, use os recursos para tropas e apoio. [monGuide]"
      ],
      [
        "Agressão na Idade das Trevas e como defendê-la",
        "Estábulo precoce ou quartel próximo ao Ovoo podem sinalizar pressão antes da Feudal. Um posto avançado perto da mina rival tenta negar coleta e forçar gastos defensivos. Só invista quando construtor, proteção e alvo justificarem o custo. Na defesa, investigue o avanço do aldeão e sua escolta: se pode interromper a construção sem perdas desproporcionais, faça isso; caso contrário, retire trabalhadores, encontre ouro alternativo e prepare resposta. Não arrisque toda a economia para recuperar imediatamente uma mina. Se o ataque falhar, o mongol deve voltar a produzir e adaptar, em vez de continuar financiando torres inúteis. [monCounter]"
      ],
      [
        "Keshik e Mangudai: papéis diferentes",
        "Keshik é cavalaria pesada disponível na Feudal e recupera vida ao atacar. Steppe Lancers é sua tecnologia de cura/cadência, não unidade; no 17.1 pode ser pesquisada na Feudal por 100 alimento e 250 ouro. A variante Improved custa 350 pedra. [auditPatch] [steppeHistory] Confira os efeitos no cliente. Isso favorece preservar unidades entre ações, mas não torna bom um duelo contra lanceiros preparados. Mangudai disparam em movimento, úteis para ameaçar trabalhadores e evitar alguns confrontos lentos; continuam vulneráveis a unidades à distância e restrições de terreno. Não faça uma massa de Mangudai apenas porque são exclusivos. Se precisa eliminar lanças, arqueiros podem ser mais úteis; se precisa proteger economia de cavaleiros, faça lanceiros. Em Castelos, besteiros complementam a resposta contra armadura. [monData]"
      ],
      [
        "Castelos: escolha o que a próxima fase exige",
        "Kurultai favorece combate próximo do marco e suporte à força. Steppe Redoubt fortalece a coleta de ouro depositado nele. Se o ouro está exposto, escolha posição protegida e mantenha visão; não coloque o Redoubt em uma mina que não conseguirá defender. Uma rota comercial com Silver Tree ou mercados convencionais exige proteção da trajetória, não só da estrutura. Em Imperial, White Stupa sustenta o sistema de pedra e Khaganate Palace oferece reforços conforme regras atuais. Consulte o efeito real antes de decidir pelo marco. O plano é converter a economia em exército e cerco, não acumular pedra sem aplicação."
      ],
      [
        "Como derrotar Mongóis: roteiro prioritário",
        "Procure o Ovoo, a produção junto dele e um possível construtor avançado. Defenda ouro e madeira com lanças posicionadas, não perseguindo cavaleiros. Se o rival investe em Mangudai, proteja coletores com alcance e visão; se usa Keshik, mantenha anticavalaria e considere besteiros quando disponíveis. Quando a primeira incursão falha, restaure coleta e investigue se há comércio ou segundo TC. Ataque Ovoo ou infraestrutura apenas quando acessíveis; não entre sob fogo defensivo com toda a força. Em mapas fechados, não presuma que o mongol é incapaz de ganhar: comércio, economia e cerco ainda podem gerar poder. [monCounter]"
      ]
    ],
    "units": [
      [
        "Khan",
        "Trevas",
        "Suporte; flechas com recarga",
        "Scouting, habilidades e coordenação",
        "Cercamento e exposição"
      ],
      [
        "Keshik",
        "Feudal",
        "Cavalaria pesada com recuperação ao atacar",
        "Incursão e combate seletivo",
        "Lanceiros e besteiros"
      ],
      [
        "Mangudai",
        "Feudal",
        "Disparo em movimento",
        "Pressão contra coleta e alvos lentos",
        "Arqueiros e restrição de rotas"
      ],
      [
        "Lanceiro",
        "Trevas",
        "Produção em pares quando habilitada",
        "Proteção local de montados",
        "Arqueiros"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo; construa Ovoo e reúna ovelhas com Khan.",
        "Confira estoques e posição do ger."
      ],
      [
        "~0:20–2:30",
        "Alimento e ouro para o avanço; madeira para produção.",
        "Escolha cedo entre pressão ou expansão."
      ],
      [
        "Quando tiver recursos",
        "Inicie Pedras de Cervo na rota de treino.",
        "Planeje estábulo na influência e defesa local."
      ],
      [
        "~4:30–5:30",
        "Feudal: produza a primeira força coerente.",
        "Keshik ou outra unidade conforme ameaça."
      ],
      [
        "~5:00–8:00",
        "Investigue alvo e execute incursão curta, ou financie TC adicional se esse é o plano.",
        "Não force a luta contra lanças."
      ],
      [
        "~8:00–12:00+",
        "Considere Castelos, comércio seguro ou pressão continuada.",
        "Confirme renda, pedra e rota de retirada."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Pedras de Cervo",
        "Mobilidade e controle de rotas"
      ],
      [
        "Feudal",
        "Silver Tree",
        "Comércio em rota segura"
      ],
      [
        "Castelos",
        "Kurultai",
        "Suporte a combate próximo"
      ],
      [
        "Castelos",
        "Steppe Redoubt",
        "Renda de ouro"
      ],
      [
        "Imperial",
        "White Stupa",
        "Sustentar pedra e produção"
      ],
      [
        "Imperial",
        "Khaganate Palace",
        "Reforços"
      ]
    ],
    "adapt": [
      [
        "Torre precoce inimiga",
        "Interrompa construção se seguro; caso contrário realoque coleta e prepare remoção."
      ],
      [
        "Lanceiros em ouro rival",
        "Mude alvo ou faça arqueiros; não carregue frontalmente."
      ],
      [
        "Ovoo ameaçado",
        "Defenda se viável e prepare alternativa; evite perder toda a força."
      ],
      [
        "Comércio seguro",
        "Expanda gradualmente e proteja o trajeto."
      ],
      [
        "FFA",
        "Mobilidade serve à visão e retirada; não faça guerras longas em várias frentes."
      ]
    ],
    "practice": [
      "Faça três aberturas com Ovoo e Khan, registrando TC ocioso e uso de pedra.",
      "Treine duas incursões com o mesmo grupo montado, retornando sem entrar em lanças.",
      "Jogue contra Mongóis e reconheça no replay se havia torre precoce, Keshik ou investimento econômico."
    ],
    "quiz": [
      [
        "Você tem recursos para produzir um lote de Keshik ou uma tecnologia aprimorada. O scout revela pressão montada iminente e seu ouro não tem defesa. Qual decisão?",
        [
          "Comprar a tecnologia porque é exclusiva.",
          "Financiar proteção apropriada agora e reavaliar a tecnologia depois.",
          "Enviar o Khan sozinho contra toda a força."
        ],
        1,
        "O retorno futuro depende de sobreviver. O gasto em pedra deve atender a ameaça real, não o tipo mais característico de unidade."
      ],
      [
        "Como defensor, você vê um aldeão mongol avançando com escolta para sua mina. Não consegue derrotar a escolta. Qual plano?",
        [
          "Mover toda a economia para atacar a construção.",
          "Aguardar sem mudar nenhuma tarefa.",
          "Retirar coletores ameaçados, localizar alternativa e reunir força antes de recuperar a área."
        ],
        2,
        "Negar uma torre em construção é bom se seguro. Quando não é, preservar coleta e capacidade de resposta reduz o dano."
      ]
    ],
    "refs": [
      "mon",
      "monGuide",
      "monData",
      "monTC",
      "monCounter",
      "patch",
      "build"
    ]
  },
  "Chineses": {
    "name": "Chineses",
    "summary": "Aprenda a controlar oficiais, impostos e dinastias sem abandonar a produção militar. Use construção acelerada para ganhar tempo e transforme a economia em tropas, não apenas marcos.",
    "essential": [
      "Oficiais coletam impostos e supervisionam edifícios; dê a cada um uma tarefa útil.",
      "Song exige dois marcos da mesma transição. Não invista no segundo sob ameaça que não pode defender.",
      "Zhuge Nu é forte contra alvos leves; contra armadura ou cavalaria, adapte composição e proteção."
    ],
    "sections": [
      [
        "Identidade: muitos sistemas, uma prioridade",
        "Chineses oferecem vantagens econômicas e de construção, mas dependem de várias decisões simultâneas. Se você ainda esquece aldeões enquanto movimenta o scout, comece com uma abertura de um marco e poucos oficiais. Um bônus que não consegue administrar não é uma vantagem efetiva. Defina o próximo investimento e organize os oficiais de modo a financiá-lo. A vitória vem de converter impostos, supervisão, dinastia e construção em força militar ou posição, não de completar todas as opções disponíveis. [chi]"
      ],
      [
        "Oficiais e impostos",
        "Edifícios geram impostos em atividades elegíveis, e Oficiais Imperiais recolhem essa renda ou supervisionam estruturas. A supervisão de um depósito e a de produção têm funções diferentes. Confira o texto da habilidade, inclusive quais edifícios aceitam supervisão. Planeje rotas curtas de cobrança, mas não passe o tempo inteiro movendo oficiais manualmente enquanto o TC fica sem fila. Se um quartel supervisionado não possui recursos para treinar, aumentar sua capacidade não resolve o gargalo. Se a prioridade é alimento para Feudal, supervisione a atividade relevante até que o marco esteja financiado."
      ],
      [
        "Faça o orçamento do oficial",
        "Um oficial produzido no TC compete por tempo com aldeões e custa recursos. A Academia Imperial pode mudar as opções de produção e arrecadação. Para avaliar supervisão, imagine um depósito que recebe 300 recursos/min e um bônus efetivo hipotético de 15%: são 45 adicionais/min enquanto a tarefa continua. Se o oficial fica ocioso metade do intervalo, o ganho médio cai aproximadamente para 22,5. Não use esses números como atributos da civilização. O exercício é escolher entre renda adicional, arrecadar imposto acumulado e acelerar produção militar conforme o gargalo. [chiGuide]"
      ],
      [
        "Dinastias: cada segundo marco é uma decisão",
        "Tang é o estado inicial; construir os dois marcos da passagem à Feudal ativa Song, que permite produção de aldeões mais rápida e acesso ao Zhuge Nu. As duas transições seguintes permitem Yuan e Ming. Os desbloqueios de edifícios foram alterados em atualizações, e a página introdutória oficial conserva descrições antigas. Consulte o Explorer e o jogo antes de repetir uma lista histórica. Para um custo-base de 400 alimento e 200 ouro por marco, os dois somam 800 alimento e 400 ouro. Esse gasto compete com tropas e segundo TC. Se a defesa está incompleta, usar somente o primeiro marco é uma decisão legítima. [chiData] [chi]"
      ],
      [
        "Abertura: Academia Imperial, com Song opcional",
        "O guia comunitário da série 17.0 apresenta metas rápidas de Feudal em 3:12 em duas aberturas, mas informa mediana observada de 4:51 no conjunto de partidas acompanhadas. Não transforme a meta de uma build em padrão de desempenho de um iniciante. Mire uma execução de 4:00–4:30 como referência inicial flexível, com TC funcionando, oficial útil e população disponível. Comece com alimento, ouro e a infraestrutura necessária. Ao terminar a Academia, investigue se é melhor produzir tropas ou pagar o segundo marco. O roteiro é adaptação, não uma sequência exata aldeão por aldeão. [chiGuide]"
      ],
      [
        "Barbacã e planejamento defensivo",
        "Barbacã do Sol fortalece uma posição e pode proteger recursos relevantes. Construí-la longe só para atacar o adversário cria risco para trabalhadores e marco. Verifique quais aproximações ficam cobertas e quais permanecem abertas. Uma posição boa protege o recurso que sustenta seu plano, não simplesmente o centro da base. Se pretende Song e segundo TC, não gaste toda a madeira antes de preparar quartel e população. A construção acelerada reduz o tempo de reação, mas não elimina o custo dos materiais nem o risco de escolher uma posição ruim."
      ],
      [
        "Composição Feudal e o erro da repetição",
        "Zhuge Nu dispara em rajadas de três projéteis, sendo eficaz contra alvos de pouca armadura; cada disparo enfrenta as regras de defesa relevantes. Em um exemplo simplificado, três golpes de dano 4 contra armadura 3 causariam 3 de dano total, contra 12 sem armadura, ignorando bônus e outras regras. Isso explica por que armadura à distância pode ser especialmente importante contra ataques divididos em vários golpes. Proteja a massa com lanças quando houver montados; se detectar homens de armas, prepare transição, defesa ou unidade especializada. Não espere que um único tipo resolva todas as ameaças. [chiGuide] [chiData]"
      ],
      [
        "Castelos e Imperial: equipamento exige proteção",
        "A Torre do Relógio Astronômico oferece cerco reforçado; o Palácio Imperial acrescenta ferramentas de inteligência e economia conforme versão. Ninho de Abelhas é equipamento de dano em área, útil contra massas de tropas, mas precisa de linha de frente. Não o envie sozinho para derrubar uma torre. Guardas do Palácio estão disponíveis em Castelos para os Chineses, ao contrário de certas aberturas variantes de Zhu Xi. Yuan oferece mobilidade e opções exclusivas; Ming pode beneficiar forças tardias. Spirit Way e Great Wall Gatehouse atendem objetivos diferentes, como tropas de dinastia e defesa. Escolha com base na necessidade de combate, não apenas na vontade de completar a dinastia. [chiData]"
      ],
      [
        "Como derrotar Chineses",
        "Observe quantos marcos estão construídos, se os oficiais supervisionam produção e quais tropas realmente saem. Um segundo marco pode abrir uma janela de pressão, mas o TC e a Barbacã tornam alguns alvos difíceis. Procure alimento e madeira externos, ameace oficiais desprotegidos e evite enfrentar massa de Zhuge Nu com infantaria leve sem apoio. Cavalaria precisa identificar lanças; unidades blindadas podem reduzir o dano de rajadas. Em Castelos, espalhe a retaguarda contra Ninhos de Abelhas e procure acesso ao cerco quando houver uma abertura. Não presuma que uma civilização econômica ficará passiva: supervisão pode produzir reforços rapidamente."
      ]
    ],
    "units": [
      [
        "Oficial Imperial",
        "Trevas",
        "100 F + 50 O (referência)",
        "Impostos e supervisão",
        "Exposição e ociosidade"
      ],
      [
        "Zhuge Nu",
        "Feudal / Song",
        "Rajada de 3; 30 F + 30 M + 20 O (referência)",
        "Dano contra leves",
        "Armadura, montados e cerco"
      ],
      [
        "Guarda do Palácio",
        "Castelos",
        "Infantaria pesada móvel",
        "Linha de frente",
        "Besteiros e counters de pesados"
      ],
      [
        "Ninho de Abelhas",
        "Castelos",
        "Cerco de área",
        "Punir tropas concentradas",
        "Acesso inimigo à retaguarda"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo; priorize alimento, scout e população. Defina tarefa do oficial quando disponível.",
        "Não confunda oficial e aldeão."
      ],
      [
        "Primeiros minutos",
        "Alimento e ouro para Academia Imperial; prepare madeira para produção.",
        "Ajuste coleta com supervisão útil."
      ],
      [
        "~4:00–4:30+",
        "Feudal: Academia concluída, prepare defesa adequada.",
        "Tempo de aprendizagem, não recorde."
      ],
      [
        "Depois da Feudal",
        "Se seguro, reserve recursos para Barbacã e Song; caso contrário faça tropas.",
        "Verifique ameaça antes de segundo marco."
      ],
      [
        "~6:00–9:00",
        "Zhuge Nu em Song quando adequado; lanças ou outras respostas. Segundo TC apenas protegido.",
        "Use supervisão onde houver recursos."
      ],
      [
        "Após estabilização",
        "Considere Castelos e cerco, ou pressão Feudal.",
        "Não avance com economia ameaçada."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Academia Imperial",
        "Impostos e oficiais"
      ],
      [
        "Feudal",
        "Barbacã do Sol",
        "Proteção de posição"
      ],
      [
        "Castelos",
        "Torre do Relógio Astronômico",
        "Cerco reforçado"
      ],
      [
        "Castelos",
        "Palácio Imperial",
        "Informação e economia"
      ],
      [
        "Imperial",
        "Spirit Way",
        "Tecnologias e tropas de dinastia"
      ],
      [
        "Imperial",
        "Great Wall Gatehouse",
        "Defesa de muralhas"
      ]
    ],
    "adapt": [
      [
        "Cavalaria precoce",
        "Quartel e lanças antes de comprometer recursos em Song."
      ],
      [
        "Blindados em massa",
        "Reduza dependência de Zhuge Nu e prepare counters."
      ],
      [
        "Rival investe em economia",
        "Pressione com tropas supervisionadas ou faça expansão protegida."
      ],
      [
        "Oficial ocioso",
        "Defina coleta de impostos ou supervisão que resolva gargalo."
      ],
      [
        "Cerco adversário",
        "Proteja retaguarda, use mobilidade e contracerco conforme era."
      ]
    ],
    "practice": [
      "Faça três aberturas até Feudal com um oficial de tarefa explícita; registre ociosidade.",
      "Compare uma abertura de um marco contra Song, anotando primeira força, aldeões e risco.",
      "Treine uma composição mista de Zhuge Nu e lanças, depois transição contra blindados."
    ],
    "quiz": [
      [
        "Você tem recursos para completar Song, mas o scout revela cavaleiros e seu ouro está aberto. Qual decisão?",
        [
          "Completar Song sem defesa porque aldeões mais rápidos recuperam tudo.",
          "Preparar proteção e adiar o marco se a ameaça excede a defesa.",
          "Investir em outro oficial e ignorar cavalaria."
        ],
        1,
        "A dinastia precisa de trabalhadores vivos e tempo de retorno. A defesa pode preceder o investimento."
      ],
      [
        "Você usa Zhuge Nu contra uma massa de unidades blindadas e o dano efetivo é baixo. O que fazer?",
        [
          "Produzir mais da mesma unidade sem observar a armadura.",
          "Manter as unidades úteis contra alvos leves e preparar resposta à armadura.",
          "Abandonar toda produção militar."
        ],
        1,
        "Rajadas de muitos projéteis pequenos não eliminam a importância da armadura. Adapte a composição."
      ]
    ],
    "refs": [
      "chi",
      "chiGuide",
      "chiData",
      "patch",
      "build"
    ]
  },
  "Sultanato de Déli": {
    "name": "Sultanato de Déli",
    "summary": "Transforme pesquisas gratuitas em vantagem temporal e use eruditos para disputar objetivos. Não confunda economia de recursos com disponibilidade imediata de tecnologias.",
    "essential": [
      "Construa mesquita cedo, mantenha pesquisas úteis em andamento e proteja eruditos.",
      "Sanctity permite disputa Feudal de locais sagrados; confirme a conclusão da tecnologia.",
      "Ghazi, infantaria e apoio complementam a força. Elefantes só são úteis quando a economia e a escolta sustentam o investimento."
    ],
    "sections": [
      [
        "Identidade: pagar com tempo",
        "Déli não gasta recursos diretamente na maior parte da pesquisa tecnológica convencional, mas tem durações maiores. Eruditos aceleram essas pesquisas em estruturas elegíveis. Assim, o jogador precisa planejar não somente o custo, mas quando o efeito ficará disponível. Pesquisar uma tecnologia e atacar antes de ela concluir equivale a lutar sem seu benefício. Procure organizar uma janela de poder em que melhorias, tropas e objetivo estejam prontos juntos. O tempo economizado na coleta de recursos para tecnologias pode financiar produção e eruditos, mas não substitui a decisão de manter a pesquisa ativa. [del]"
      ],
      [
        "Mesquitas e a divisão do trabalho dos eruditos",
        "Eruditos guarnecidos contribuem para o sistema de pesquisa; podem também servir à produção militar conforme tecnologia, curar e disputar objetivos. Um erudito em campo não está necessariamente acelerando a pesquisa na base. Compare a utilidade das duas tarefas: se enviar todos ao centro, pode atrasar melhorias; se mantiver todos abrigados, pode entregar locais sagrados ao inimigo. Verifique a influência religiosa nos edifícios e a quantidade de espaços disponíveis. Não construa mesquitas apenas para armazenar unidades sem finalidade."
      ],
      [
        "O tempo de pesquisa como recurso",
        "Exemplo hipotético: uma tecnologia leva 180 segundos sem aceleração e 120 com os eruditos disponíveis. Se a batalha começa daqui a 90 segundos, nenhuma das duas opções entrega o bônus a tempo. Você pode adiar o confronto, usar a posição para defender ou escolher uma unidade que já tenha a melhoria necessária. O cálculo não é fórmula real de aceleração de Déli. Consulte a fila e o tempo restante antes de investir em uma ofensiva. Tecnologias de uma nova era também precisam de tempo; chegar a Castelos não significa que as melhorias de veterano já estejam concluídas. [delGuide]"
      ],
      [
        "Economia de alimento",
        "Use frutas e ovelhas próximas e planeje pomares e caça permitida; Déli não coleta javali. Antes de comprometer a primeira fonte alimentar, localize a segunda. O erudito treinado custa ouro, ainda que a pesquisa que ele acelera seja gratuita. A referência consultada indica 135 ouro para o erudito comum e desconto de 55 com Dome of the Faith; confirme no jogo. Com esses valores, três custariam 405 ou 240 ouro, respectivamente. A diferença de 165 pode financiar outras necessidades, mas você ainda precisa de alimento, madeira, população e proteção. [delGuide] [delData]"
      ],
      [
        "Dome of the Faith e Tower of Victory",
        "Dome atende um plano com eruditos mais baratos e estrutura religiosa adicional. Tower of Victory atende uma composição de infantaria beneficiada pela velocidade de ataque nas condições habilitadas. Não escolha Torre se sua força principal será apenas cavalaria e você não tem plano para infantaria. A alternativa precisa mudar sua distribuição, produção e decisão de combate. Na primeira abertura, use Dome e mantenha pesquisas em estruturas adequadas; depois teste Torre em uma partida separada e compare o tempo da primeira força útil."
      ],
      [
        "Abertura de treino: Ghazi e controle territorial",
        "O roteiro comunitário de novembro mira Feudal em 4:35 e Castelos em 9:55, com Dome of the Faith e Ghazi. O nosso roteiro é uma adaptação de treino: garanta mesquita, pesquisas iniciais, fonte de alimento e ouro para o marco. Depois, construa produção conforme a composição rival e investigue as aproximações dos locais sagrados. Não mande o primeiro erudito disponível para capturar um objetivo se não há escolta. Se a pressão rival impede a saída, estabilize economia e faça tropas. O avanço para Castelos depende de uma janela segura, não do relógio. [delGuide]"
      ],
      [
        "Sanctity e locais sagrados",
        "A pesquisa Sanctity permite captura de locais sagrados antes do acesso religioso convencional de Castelos. O histórico do Explorer registra redução do bônus de renda de 50% para 25%; confirme o efeito atual, não repita guias antigos que prometem ouro dobrado. Um objetivo capturado pode fornecer renda e forçar o rival a reagir, mas exige manter controle. Defenda o acesso com força mista e visão, e recue o erudito se a ameaça superar a escolta. Capturar todos os pontos só leva à vitória se as condições da sala habilitarem essa modalidade e a contagem for cumprida. [sanctity]"
      ],
      [
        "Ghazi e elefantes: composições, não substitutos universais",
        "Ghazi Raider é cavalaria rápida com perfil distinto do ginete convencional, incluindo bônus contra unidades pesadas registrado no Explorer. Não transforme isso em resposta universal a armadura: classe, vida, defesa e escolta importam. Use lanças contra montados inimigos e arqueiros contra leves. Elefantes de guerra e de torre cumprem funções diferentes e custam investimento considerável; sua baixa mobilidade permite que o rival ataque outra região. Use-os com força que proteja flancos, alcance e caminho de reforço. Besteiros e outras respostas apropriadas continuam necessários conforme o inimigo. [ghazi] [delData]"
      ],
      [
        "Castelos e Imperial: pesquisa, território e logística",
        "House of Learning oferece tecnologias exclusivas; Compound of the Defender favorece construção defensiva por infantaria. Se precisa consolidar uma passagem, compare o benefício do marco defensivo com a vantagem das pesquisas que realmente concluirá. Hisar Academy vincula renda alimentar à pesquisa; Palace of the Sultan oferece elefantes de torre especiais. Não escolha o segundo para resolver instantaneamente uma derrota militar: a produção demanda tempo. Quando a economia sustenta tropas, mantenha grupos de proteção e leve eruditos a objetivos com escolta. Atualize filas e tecnologias após o avanço."
      ],
      [
        "Como derrotar Déli",
        "Investigue mesquitas, eruditos em campo, produção e locais sagrados. Pressione antes de as melhorias relevantes concluírem ou conteste os pontos com força capaz de recuar. Não entregue o mapa esperando apenas um avanço de era. Contra Ghazi, use anticavalaria e mantenha apoio para evitar que arqueiros inimigos eliminem suas lanças. Contra elefantes, escolha counters pelo tipo e armadura, controle distância e evite comprometer toda a força em um duelo frontal. Ameaçar recursos ou eruditos expostos pode atrasar mais de um sistema ao mesmo tempo. [del]"
      ]
    ],
    "units": [
      [
        "Erudito",
        "Trevas",
        "135 O; 80 O com Dome (referência)",
        "Acelerar pesquisa, cura, objetivos",
        "Incursões e exposição"
      ],
      [
        "Ghazi Raider",
        "Feudal",
        "Cavalaria rápida; bônus contra pesados conforme ficha",
        "Pressão e controle do mapa",
        "Lanceiros e counters de montados"
      ],
      [
        "Elefante de guerra",
        "Castelos",
        "Consulte custo e classes",
        "Combate corpo a corpo",
        "Anticavalaria, dano especializado e mobilidade"
      ],
      [
        "Elefante de torre",
        "Castelos",
        "Consulte custo e versão",
        "Apoio à distância e pressão",
        "Counters apropriados, escolta insuficiente"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo; ovelhas e frutas próximas; mill e mesquita quando possível.",
        "Scout busca alimento e rotas centrais."
      ],
      [
        "Primeiros minutos",
        "Inicie pesquisas úteis, organize erudito e ouro para avanço.",
        "Não deixe pesquisa ociosa sem motivo."
      ],
      [
        "Quando tiver recursos",
        "Construa Dome of the Faith; prepare madeira para produção.",
        "Verifique ameaça e rotas de captura."
      ],
      [
        "~4:35+",
        "Feudal de referência; estábulo ou quartel/arquearia conforme scout.",
        "Ghazi e proteção conforme necessidade."
      ],
      [
        "~5:00–8:00",
        "Pesquise Sanctity, capture somente com escolta e tecnologia pronta.",
        "Mantenha eruditos úteis na economia."
      ],
      [
        "~9:55+",
        "Castelos se a economia e defesa permitem; prepare melhorias e composição.",
        "Não conte com bônus antes de concluir pesquisa."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Dome of the Faith",
        "Eruditos e pesquisa"
      ],
      [
        "Feudal",
        "Tower of Victory",
        "Infantaria beneficiada"
      ],
      [
        "Castelos",
        "House of Learning",
        "Tecnologias exclusivas"
      ],
      [
        "Castelos",
        "Compound of the Defender",
        "Construção defensiva"
      ],
      [
        "Imperial",
        "Hisar Academy",
        "Alimento ligado a pesquisas"
      ],
      [
        "Imperial",
        "Palace of the Sultan",
        "Elefantes de torre especiais"
      ]
    ],
    "adapt": [
      [
        "Rival pressiona cedo",
        "Priorize tropas e proteção; mantenha pesquisas relevantes."
      ],
      [
        "Local sagrado fortemente defendido",
        "Preserve erudito e concentre força; escolha outro objetivo."
      ],
      [
        "Rival produz lanças",
        "Ghazi precisa de apoio de arqueiros ou rota diferente."
      ],
      [
        "Blindados",
        "Prepare counter e melhorias quando concluídas."
      ],
      [
        "FFA",
        "Escolha objetivos que consegue sustentar; confira regra de vitória."
      ]
    ],
    "practice": [
      "Faça três aberturas registrando ociosidade do TC e das pesquisas.",
      "Compare a conclusão de uma tecnologia com diferentes números de eruditos disponíveis; anote condições.",
      "Capture um local sagrado com escolta e retire o religioso diante de uma ameaça."
    ],
    "quiz": [
      [
        "Você concluiu o marco de Castelos, mas a melhoria de veterano ainda pesquisa. O inimigo quer lutar agora. Qual avaliação?",
        [
          "A era por si só concede todas as melhorias.",
          "Compare a força atual, não a futura, e escolha defender ou esperar se necessário.",
          "Cancele todas as pesquisas porque são lentas."
        ],
        1,
        "O tempo de conclusão faz parte da estratégia de Déli. Uma melhoria incompleta ainda não afeta a batalha."
      ],
      [
        "Você tem dois eruditos e pode enviá-los a dois locais sagrados sem escolta. O scout mostra cavalaria inimiga. Qual ajuste?",
        [
          "Enviar ambos porque captura é gratuita.",
          "Concentrar proteção em um objetivo ou adiar; mantenha o outro erudito em tarefa útil.",
          "Produzir elefantes imediatamente, independentemente da era."
        ],
        1,
        "Religiosos expostos podem ser perdidos e o ganho potencial não compensa uma captura insustentável."
      ]
    ],
    "refs": [
      "del",
      "delGuide",
      "delData",
      "sanctity",
      "ghazi",
      "patch",
      "build"
    ]
  },
  "Malianos": {
    "name": "Malianos",
    "summary": "Aprenda a financiar tropas especializadas com minas passivas e gado, sem confundir renda futura com defesa atual. Esta civilização exige atenção à população e aos counters exclusivos.",
    "essential": [
      "Priorize mina a céu aberto em posição útil e casas suficientes; ela gera ouro passivamente.",
      "Gado pode servir de alimento imediato ou de renda em ranchos. Escolha conforme segurança e prazo.",
      "Donso contra cavalaria, dardos contra tropas à distância e Musofadi contra pesados. Não presuma que os Malianos possuem os mesmos counters de uma civilização convencional."
    ],
    "sections": [
      [
        "Identidade: renda que muda a distribuição",
        "Malianos têm fontes de ouro e alimento próprias. Isso permite distribuir trabalhadores de maneira diferente, mas não elimina a necessidade de madeira, casas ou proteção. A mina passiva em funcionamento não exige aldeões para gerar sua renda; mineradores convencionais são um investimento separado. Antes de enviar mais trabalhadores ao ouro, veja quanto a infraestrutura já fornece e qual fila ficará parada por falta de outro recurso. A melhor abertura é aquela que transforma renda em tropas ou crescimento sem perder a infraestrutura que a sustenta. [mal]"
      ],
      [
        "Pit Mine e o valor da posição",
        "A mina a céu aberto custa 150 madeira e gera ouro sem consumir a jazida, conforme referência atual. Edifícios elegíveis nas proximidades podem reforçar o rendimento; confira o raio e a taxa na interface. A mina não deve ficar cercada de casas sem espaço de construção ou saída dos trabalhadores. Se a jazida está muito exposta, considere defesa ou outra posição. Em um cálculo conservador hipotético de 36 ouro/min sem acréscimos, 150 recursos de investimento equivaleriam nominalmente a cerca de 4 min 10 s de renda após a conclusão. Madeira e ouro não são equivalentes na prática, e a renda real depende do bônus. [pit] [malGuide]"
      ],
      [
        "Gado: consumir agora ou manter renda",
        "Você pode produzir gado no moinho, abatê-lo para coletar alimento ou guarnecê-lo em ranchos. O primeiro uso fornece uma fonte de coleta, o segundo gera renda passiva conforme regras e melhorias. Imagine uma renda hipotética de 25 alimento/min por animal: seis animais representariam 150/min, o suficiente no modelo para uma fila genérica de aldeões. Não é promessa da capacidade de um único rancho nem taxa universal; distribua o gado conforme espaços e valores exibidos. Se está sob ataque e precisa de tropas agora, ampliar os ranchos pode competir com madeira para defesa. Se a posição é segura, investimento gradual sustenta a economia tardia. [malData]"
      ],
      [
        "População e orçamento de expansão",
        "As casas malianas oferecem menos vagas do que as convencionais; acompanhe o limite com frequência. Isso cria demanda recorrente de madeira, especialmente em aberturas de expansão. O segundo TC maliano usa ouro em vez de pedra, conforme a árvore de dados. Não aplique diretamente a distribuição econômica da abertura inglesa ou abássida. Confira custo vigente no cliente e conte quanto ouro será gasto na expansão em vez de unidades e tecnologias. Se a mina passiva é ameaçada, uma estratégia dependente de duas filas pode parar mesmo com todos os trabalhadores vivos. [malData]"
      ],
      [
        "Abertura de treino: mina e gado",
        "A referência de novembro apresenta uma rota econômica com Feudal por volta de 4:11 e Castelos em 12:15; uma variante de dois estábulos mira Feudal em 4:24. O roteiro deste manual é adaptado: obtenha madeira para a mina e população, reúna alimento seguro e faça ouro necessário para Mansa Quarry. Ao atingir Feudal, selecione defesa e produção com base no scout. Acrescente ranchos quando houver segurança. Não copie literalmente uma instrução que manda pôr aldeões na mina passiva: trabalhadores podem minerar a jazida separadamente, mas a renda da estrutura não depende disso. [malGuide]"
      ],
      [
        "Counters exclusivos e custo de composição",
        "Donso tem papel anticavalaria e ataque de arremesso situacional. Lançadores de dardos (Javelin Throwers) são especialistas em unidades à distância, não equivalentes ao besteiro convencional. Musofadi Warrior fornece resposta contra unidades pesadas, mas sua exposição ao dano à distância exige proteção. Sofá é cavalaria que permite incursões e pressão móvel. Warrior Scout serve à exploração e pode assumir função militar com melhorias. Para treinar orçamento, cinco Sofá ao custo-base de referência de 120 alimento e 60 ouro seriam 600 alimento e 300 ouro; avalie o que deixou de financiar e se há lanças inimigas. [mal] [malGuide]"
      ],
      [
        "Mansa Quarry e a rota comercial",
        "Mansa Quarry permite renda passiva e alternância de recurso conforme as opções exibidas. Saharan Trade Network favorece comércio e postos especiais. Escolha o primeiro para aprender renda estável, e o segundo apenas se houver rota que possa ser explorada e defendida. A vantagem comercial não é garantida em mapa pequeno ou com cavalaria adversária perto do mercado. Antes de investir em comerciantes, verifique se o trajeto atravessa uma área contestada. Em equipe, coordene defesa e posição do mercado com os aliados. Uma rota interrompida não gera o retorno projetado."
      ],
      [
        "Castelos: Farimba não é a versão antiga",
        "Farimba Garrison oferece recrutamento de infantaria exclusiva, incluindo variantes Mansa conforme a versão. Guias antigos descrevem a produção em lotes paga somente com ouro; não use essa regra como referência atual sem verificar as opções do cliente. Grand Fulani Corral favorece a economia de gado ao redor do marco. Escolha o primeiro se precisa converter renda em força militar, e o segundo se posição e defesa permitem crescimento. Melhore primeiro as unidades que sua composição realmente utiliza; não compre todos os bônus só porque a economia de ouro está forte. [malGuide] [malData]"
      ],
      [
        "Imperial e operações de cerco",
        "Griot Bara oferece festivais de efeitos temporários; Fort of the Huntress reforça uma posição defensiva e opções de furtividade. Use um bônus quando tropas ou trabalhadores puderem aproveitá-lo, não durante uma espera longa sem objetivo. Musofadi Gunner é opção de pólvora com capacidade de emboscada; precisa de proteção e acesso adequado. Mantenha cerco escoltado e força capaz de retirar-se. Se o adversário produz blindados, prepare Musofadi apropriados e proteção contra arqueiros, em vez de confiar que lançadores de dardos são besteiros. [malData]"
      ],
      [
        "Como derrotar Malianos",
        "Investigue mina, casas, gado e marco. Ameaçar renda passiva exposta pode atrasar tropas e expansão, mas não entre sob defesa com toda a força. Contra Donso, use arqueiros e não comprometa cavalaria frontalmente. Contra dardos, mobilidade ou outra resposta capaz de chegar à retaguarda pode ser útil, desde que não haja Donso protegendo. Contra Musofadi leves, dano à distância e visão reduzem a ameaça de aproximação; respeite versões melhoradas. A composição mista maliana é perigosa porque cada unidade preenche uma função diferente. Identifique qual proteção está ausente em vez de decorar um counter para a civilização inteira."
      ]
    ],
    "units": [
      [
        "Donso",
        "Trevas / melhorias por era",
        "Infantaria anticavalaria",
        "Proteger coleta e retaguarda",
        "Arqueiros"
      ],
      [
        "Lançador de dardos",
        "Feudal",
        "Especialização contra tropas à distância",
        "Punir arqueiros e besteiros",
        "Montados sem proteção"
      ],
      [
        "Musofadi Warrior",
        "Feudal",
        "Bônus contra pesados",
        "Resposta a armadura",
        "Dano à distância"
      ],
      [
        "Sofá",
        "Feudal",
        "120 F + 60 O (referência)",
        "Incursão e linha móvel",
        "Lanças e anticavalaria especializada"
      ],
      [
        "Warrior Scout",
        "Feudal / melhorias",
        "Consulte tecnologia e versão",
        "Visão e pressão móvel",
        "Combate desfavorável contra lanças"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, ovelhas e madeira para mina e casas.",
        "Scout procura posição defensável."
      ],
      [
        "Primeiros minutos",
        "Construa Pit Mine quando tiver madeira; garanta alimento e ouro para marco.",
        "Verifique renda passiva e população."
      ],
      [
        "Quando atingir recursos",
        "Inicie Mansa Quarry.",
        "Mantenha aldeões ativos e prepare produção."
      ],
      [
        "~4:11+",
        "Feudal de referência; faça Donso e dardos se necessário, ou Sofá para pressão.",
        "Não invista em gado antes de sobreviver."
      ],
      [
        "~5:00–9:00",
        "Adicione ranchos gradualmente, organize casas e proteção.",
        "Segundo TC usa ouro; consulte custo real."
      ],
      [
        "~12:15+",
        "Castelos se seguro; escolha Farimba ou Fulani conforme objetivo.",
        "Converta renda em tropas adequadas e melhorias."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Mansa Quarry",
        "Renda passiva"
      ],
      [
        "Feudal",
        "Saharan Trade Network",
        "Comércio e postos"
      ],
      [
        "Castelos",
        "Farimba Garrison",
        "Infantaria exclusiva"
      ],
      [
        "Castelos",
        "Grand Fulani Corral",
        "Economia de gado"
      ],
      [
        "Imperial",
        "Griot Bara",
        "Festivais e picos de poder"
      ],
      [
        "Imperial",
        "Fort of the Huntress",
        "Defesa e furtividade"
      ]
    ],
    "adapt": [
      [
        "Cavaleiros inimigos",
        "Donso perto dos recursos; proteja dardos."
      ],
      [
        "Muitos arqueiros",
        "Dardos com escolta; não envie Musofadi expostos."
      ],
      [
        "Infantaria pesada",
        "Musofadi apropriados e apoio; dardos não são besteiros."
      ],
      [
        "Mina ameaçada",
        "Defenda se viável, realoque coleta e restaure renda."
      ],
      [
        "Rival faz boom",
        "Sofá pode pressionar se houver alvo seguro; expansão própria é alternativa."
      ]
    ],
    "practice": [
      "Repita três aberturas com mina; registre renda exibida, casas e primeira força defensiva.",
      "Compare uso de gado como alimento com renda em rancho; anote prazo, gasto e ameaça.",
      "Treine Donso + dardos contra cavalaria e arqueiros, depois adapte contra blindados usando Musofadi."
    ],
    "quiz": [
      [
        "Você tem renda de ouro elevada, mas falta madeira para casas e produção. Qual ação?",
        [
          "Mover todos para ouro porque a civilização usa ouro.",
          "Realocar parte da coleta para madeira e corrigir população e filas.",
          "Construir outro TC antes de resolver população."
        ],
        1,
        "Renda passiva permite redistribuir trabalhadores, não ignorar o recurso que limita a produção."
      ],
      [
        "O adversário tem homens de armas e arqueiros. Você pretende fazer apenas lançadores de dardos como se fossem besteiros. Qual ajuste?",
        [
          "Manter só dardos, porque todos os ataques à distância são iguais.",
          "Fazer só Sofá e carregar frontalmente.",
          "Usar Musofadi contra pesados com proteção e dardos contra arqueiros conforme a composição."
        ],
        2,
        "As unidades malianas têm funções próprias; combinar respostas evita uma composição especializada no alvo errado."
      ]
    ],
    "refs": [
      "mal",
      "malGuide",
      "malData",
      "pit",
      "patch",
      "build"
    ]
  }
});

/* Revisão 04a: adversários prioritários, consulta 30/11/2026. */
Object.assign(civDeepSources,{
  "macOfficial": [
    "World's Edge: Macedonian Dynasty",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/macedonian-dynasty/"
  ],
  "macGuide": [
    "Layla Coach: Macedônios, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-macedonian-dynasty"
  ],
  "macCounter": [
    "Layla Coach: como enfrentar Macedônios",
    "https://www.laylacoach.com/pt/learn/matchups/beat-macedonian-dynasty"
  ],
  "hordeOfficial": [
    "World's Edge: Golden Horde",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/golden-horde/"
  ],
  "hordeGuide": [
    "Layla Coach: Horda Dourada, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-golden-horde"
  ],
  "hordeCounter": [
    "Layla Coach: como enfrentar Horda Dourada",
    "https://www.laylacoach.com/learn/matchups/beat-golden-horde"
  ],
  "dragonOfficial": [
    "World's Edge: Order of the Dragon",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/order-of-the-dragon"
  ],
  "dragonGuide": [
    "Layla Coach: Ordem do Dragão, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-order-of-the-dragon"
  ],
  "dragonData": [
    "AoE4 World: Ordem do Dragão",
    "https://www.aoe4world.com/explorer/civs/orderofthedragon/"
  ],
  "dragonCounter": [
    "Layla Coach: como enfrentar Ordem do Dragão",
    "https://www.laylacoach.com/learn/matchups/beat-order-of-the-dragon"
  ],
  "vikOfficial": [
    "World's Edge: Vikings",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/vikings/"
  ],
  "vikGuide": [
    "Layla Coach: Vikings, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-vikings"
  ],
  "vikData": [
    "Layla Coach: índice Vikings e dados de unidades",
    "https://www.laylacoach.com/civs/vikings"
  ],
  "dlcFAQ": [
    "Suporte oficial: expansões e acesso multiplayer",
    "https://support.ageofempires.com/hc/en-us/articles/18699125259540-Age-of-Empires-IV-Expansions-FAQ"
  ]
});
Object.assign(civDeepGuides,{
  "Dinastia Macedônica": {
    "name": "Dinastia Macedônica",
    "summary": "Controle o fluxo de prata, os reforços varangianos e os picos de cavalaria. Para quem joga sem DLC, o principal aprendizado é reconhecer a diferença entre pressão de infantaria, campeões do Hipódromo e avanço de Castelos.",
    "essential": [
      "Reconheça Hipódromo Imperial ou Grande Vinícola e conte fortalezas varangianas.",
      "Prata financia tecnologias próprias; não confunda com ouro nem com um recurso coletado diretamente.",
      "Na defesa, preserve economia contra cavalaria e prepare resposta à infantaria blindada; evite trocar continuamente contra reforços sem custo unitário."
    ],
    "sections": [
      [
        "1. A lógica do confronto",
        "O Macedônico dispõe de sistemas que convertem tempo, coleta e perdas militares em opções adicionais de combate. Assim, duas forças de tamanho semelhante podem representar investimentos diferentes. Sua tarefa como jogador é aproveitar reforços e melhorias sem perder trabalhadores. Como defensor, não basta eliminar a primeira força: confira a capacidade de reposição antes de investir em um contra-ataque. Uma vitória tática sem produção própria pode ser seguida por outra onda. A melhor pressão ameaça a economia que sustenta a próxima composição, em vez de enfrentar toda unidade em condições favoráveis ao rival."
      ],
      [
        "2. Prata e infraestrutura",
        "A mineração de ouro e pedra participa do sistema de prata, usado em tecnologias próprias. O Arsenal Varangiano interage com estruturas de coleta próximas. Fortalezas Varangianas substituem o quartel convencional, enquanto o acampamento militar produz reforços associados a perdas. [macOfficial] Não coloque todos os edifícios em posição exposta só para obter benefício de influência. Se a mineração é interrompida, você pode comprometer tanto a economia convencional quanto o acesso às melhorias. Como defensor, descubra se a mineração é segura ou se existe uma linha externa acessível; a ameaça a coletores pode obrigar o rival a proteger sua base em vez de avançar."
      ],
      [
        "3. Hipódromo ou Vinícola",
        "O Hipódromo oferece uma rota de cavalaria e campeões com papéis de apoio. A Vinícola favorece uma rota econômica e interesse em relíquias. [macGuide] O primeiro marco é evidência de intenção, não prova da composição final. Se o rival escolhe Hipódromo, prepare proteção local contra montados, mas procure também Fortalezas Varangianas. Se escolhe Vinícola, observe expansão e produção: não ataque automaticamente com toda a força só porque o marco é econômico. Quando jogar com essa civilização, escolha a alternativa cuja janela de retorno pode ser aproveitada com os recursos e a defesa disponíveis."
      ],
      [
        "4. Dois problemas militares na Feudal",
        "Atgeirmaðr cumpre papel anticavalaria; Bogmaðr oferece resposta à infantaria leve. A Guarda Varangiana precoce é blindada. A ficha comunitária da série 17.0 informa 80 alimento + 40 ouro e 115 pontos de vida para esta última; confira o cliente. [macGuide] Um jogador de Ingleses pode preparar arcos contra a escolta leve, mas isso não transforma arcos em resposta eficiente à Guarda. Contra pressão pesada, considere defesa, unidades apropriadas ou Castelos quando seguro. Para Franceses, o risco é carregar cavaleiros diretamente contra os lanceiros varangianos; procure coleta desprotegida."
      ],
      [
        "5. Abertura e leitura do relógio",
        "O guia de novembro descreve uma rota agressiva com Feudal aproximadamente aos 4:55, reforços de cavalaria em torno de 10:00 e Castelos em 14:40. Também descreve uma rota alternativa de infantaria que pode ameaçar perto de 6:00. [macGuide] Esses valores pertencem a planos diferentes; não some os picos como se fossem uma única abertura garantida. No treino, use o relógio para lembrar de observar produção e recursos, não para afirmar que a força existe. Se três estruturas militares aparecem cedo, reserve capacidade defensiva antes do segundo TC. Se há coleta intensa de pedra e pouca força, investigue expansão."
      ],
      [
        "6. A transição que deve ser antecipada",
        "Em Castelos, a Torre do Corno de Ouro acrescenta produção de besteiros; o patch 17.0 reduziu sua velocidade de produção em 10%. [patch] O Riddari de Castelos acrescenta mobilidade e força pesada à composição. Se o adversário mistura cavalaria e besteiros, apenas lanceiros podem ser eliminados pelo apoio: adicione dano contra a retaguarda e preserve a própria linha de frente. Como Macedônico, planeje qual linha merece melhorias do Arsenal e se o ouro sustenta a produção paga. Ter uma tecnologia disponível não significa que você precisa comprá-la imediatamente."
      ],
      [
        "7. Desgaste, economia e retirada",
        "Imagine uma luta hipotética em que ambos perdem quatro unidades, mas um lado recebe duas unidades adicionais antes do próximo contato. A contagem final de mortes sugere empate; a reposição mostra que o próximo combate pode não ser equilibrado. Não use o exemplo como taxa do acampamento: ele ensina a considerar o intervalo entre batalhas. Se você defende, procure manter tropas vivas e ameaçar objetivos alternativos quando o rival reúne reforços. Se você ataca, recue campeões feridos e reorganize a escolta. Nenhum sistema de reforços justifica sacrificar deliberadamente uma força útil sem objetivo."
      ],
      [
        "8. Imperial e cerco",
        "Palatine School e Foreign Engineering Company direcionam o investimento de prata para alternativas militares distintas. [macGuide] A primeira pode sustentar força pesada; a segunda oferece opções de cerco. Antes de avançar, determine se o alvo exige romper uma fortificação ou controlar um território aberto. O defensor deve identificar o equipamento real, dispersar unidades diante de dano em área e usar uma rota segura para ameaçar o cerco. Não envie toda a cavalaria contra uma escolta anticavalaria. Em partidas de equipe, informe a mudança de composição ao aliado antes do próximo combate."
      ],
      [
        "9. Protocolo para enfrentá-los sem expansão comprada",
        "Use uma civilização base que já pratique. Nos minutos iniciais, localize o marco, a produção e a próxima fonte de alimento. Prepare lanças contra montados e uma alternativa contra infantaria blindada. Se a posição permite, conteste o alimento externo e a coleta de ouro sem abandonar sua base. O guia de confronto também recomenda atenção à janela de Castelos e à disputa de mapa. [macCounter] Se perder a primeira luta, reorganize reforços; não tente recuperar a mesma posição a qualquer custo. A decisão de expandir depende da defesa presente, não do rótulo da civilização. O DLC é necessário para selecioná-la, mas não para enfrentar proprietários da expansão no multiplayer. [dlcFAQ]"
      ]
    ],
    "units": [
      [
        "Atgeirmaðr",
        "Trevas / melhorias",
        "70 F + 20 M (referência comunitária)",
        "Anticavalaria",
        "Arqueiros"
      ],
      [
        "Bogmaðr",
        "Feudal",
        "40 F + 50 M (referência)",
        "Dano à distância contra leves",
        "Cavalaria e exposição"
      ],
      [
        "Guarda Varangiana",
        "Feudal",
        "80 F + 40 O; 115 HP (referência)",
        "Frente blindada",
        "Besteiros e counters especializados"
      ],
      [
        "Riddari",
        "Castelos; campeão distinto no Hipódromo",
        "130 F + 110 O para a unidade convencional (referência)",
        "Cavalaria pesada",
        "Lanças e besteiros"
      ],
      [
        "Cheirosiphon",
        "Castelos",
        "Consultar dados atuais",
        "Cerco / transporte",
        "Acesso à retaguarda"
      ]
    ],
    "build": [
      [
        "0:00",
        "Aldeões ativos, scout identifica caça e mineração.",
        "Planeje capacidade populacional e primeira fonte segura."
      ],
      [
        "Primeiros minutos",
        "Garanta alimento e ouro; planeje Hipódromo ou alternativa econômica.",
        "Observe agressão e estruturas de produção."
      ],
      [
        "~4:55",
        "Feudal de referência da rota Hipódromo.",
        "Prepare proteção e apoio varangiano."
      ],
      [
        "~6:00–10:00",
        "Avalie infantaria e campeões disponíveis; preserve unidades.",
        "Não trate os tempos de rotas distintas como simultâneos."
      ],
      [
        "~14:40",
        "Castelos de referência da mesma rota; Torre do Corno de Ouro se adequada.",
        "Priorize composição e prata para melhoria útil."
      ],
      [
        "Após estabilização",
        "Escolha pressão, crescimento ou Imperial.",
        "Mantenha reposição e fonte alimentar."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Hipódromo Imperial",
        "Mobilidade e campeões"
      ],
      [
        "Feudal",
        "Grande Vinícola",
        "Economia"
      ],
      [
        "Castelos",
        "Torre do Corno de Ouro",
        "Produção de besteiros e posição"
      ],
      [
        "Castelos",
        "Cisterna da Primeira Colina",
        "Bônus de infraestrutura"
      ],
      [
        "Imperial",
        "Palatine School",
        "Cavalaria pesada"
      ],
      [
        "Imperial",
        "Foreign Engineering Company",
        "Cerco"
      ]
    ],
    "adapt": [
      [
        "Hipódromo rival",
        "Lanças nos recursos e observação de escolta."
      ],
      [
        "Fortalezas varangianas cedo",
        "Prepare resposta à armadura; não fique só em arcos."
      ],
      [
        "Torre do Corno de Ouro",
        "Investigue besteiros e proteja seus blindados."
      ],
      [
        "Mineração externa",
        "Ameace coletores se houver retirada segura."
      ],
      [
        "Reforços constantes",
        "Evite trocas repetidas sem reposição; dispute economia."
      ]
    ],
    "practice": [
      "Sem DLC: assista uma partida pública de Macedônios e registre marco, primeira tropa e primeira transição.",
      "Treine defesa com lanceiros e resposta à armadura contra civilizações disponíveis; não equipare o teste a um matchup real.",
      "Se houver acesso à civilização, compare uma rota Hipódromo e uma rota econômica, anotando o tempo da força útil."
    ],
    "quiz": [
      [
        "O rival escolheu Hipódromo, mas agora produz várias Guardas Varangianas. Você tem arcos e poucos lanceiros. Qual decisão?",
        [
          "Produzir exclusivamente arcos porque o primeiro marco era de cavalaria.",
          "Manter proteção contra montados, investigar armadura e preparar uma resposta específica.",
          "Cancelar toda defesa e construir segundo TC."
        ],
        1,
        "A composição observada supera a hipótese inicial. Adapte-se à infantaria pesada sem abandonar proteção contra cavalaria."
      ],
      [
        "Você venceu uma troca pequena, mas o rival continua recebendo reforços e você está sem alimento. Qual ação?",
        [
          "Atacar imediatamente porque o placar mostra vantagem.",
          "Recompor renda e produção, renovar visão e escolher o objetivo depois.",
          "Treinar apenas scout."
        ],
        1,
        "A próxima batalha depende de força disponível e reposição, não apenas de mortes anteriores."
      ]
    ],
    "refs": [
      "macOfficial",
      "macGuide",
      "macCounter",
      "patch",
      "dlcFAQ"
    ]
  },
  "Horda Dourada": {
    "name": "Horda Dourada",
    "summary": "Aprenda a reconhecer a economia de pedra, os lotes de produção, os guarda-costas do Khan e a janela de expansão territorial. O segredo é separar a força móvel da rede que a sustenta.",
    "essential": [
      "Investigue Tenda Dourada, Ovoos e estábulo antes da Feudal.",
      "Khan e Torguuds são uma ameaça combinada; não desperdice todo o foco de ataque contra o líder protegido.",
      "Prepare anticavalaria, conserve a coleta e ataque infraestrutura vulnerável apenas com força e retirada."
    ],
    "sections": [
      [
        "1. Não é simplesmente Mongóis com outro nome",
        "A Horda Dourada compartilha algumas características econômicas dos Mongóis, mas avança melhorando a Tenda Dourada e constrói uma rede de postos fortificados que recebe efeitos dos éditos. O recrutamento de grupos torna seus reforços descontínuos. [hordeOfficial] Se observar apenas a quantidade de tropas presentes, pode imaginar que a próxima batalha está segura quando um lote está prestes a chegar. Ao jogar com ela, mantenha renda para financiar os lotes sem paralisar a produção de trabalhadores. Ao defender, atualize a visão entre as ondas."
      ],
      [
        "2. O recurso que sustenta o líder",
        "Ovoos fornecem pedra; seu número permitido cresce com a progressão. A referência comunitária indica 60 pedra/min por Ovoo, Khan a 140 pedra e Torguud a 75 alimento + 100 pedra. [hordeGuide] Com apenas um Ovoo e sem estoque inicial, acumular pedra para Khan e dois guarda-costas exigiria 340/60, ou 5 min 40 s, ignorando outras fontes e gastos. A conta não é um cronograma de ataque: mostra o preço de perder essa força. Se um Ovoo é destruído, o rival pode demorar mais para reconstruir a combinação. Pressione quando acessível, sem trocar uma força inteira por infraestrutura."
      ],
      [
        "3. Tenda e escolhas de éditos",
        "O avanço de era não passa pela escolha entre dois marcos tradicionais. A Tenda concentra avanço, recrutamento do líder e seleção de éditos; os postos projetam benefícios conforme a escolha. [hordeOfficial] Como jogador, planeje uma posição que proteja coleta ou rota de reforço. Não é necessário colocar posto em todo lugar onde pretende atacar. Como adversário, descubra quais áreas são favorecidas e onde o exército pode mover-se sem apoio. Um posto distante não protege automaticamente a mineração inicial. O primeiro objetivo deve ser uma área que você consiga sustentar com visão e produção."
      ],
      [
        "4. Khan, guarda-costas e foco de ataque",
        "Torguuds próximos ao Khan redirecionam dano do líder. Kharash oferecem suporte defensivo à força próxima; identifique a escolta e o efeito ativo antes de escolher alvo. [hordeOfficial] O jogador iniciante pode perder tempo clicando repetidamente no Khan sem perceber por que ele permanece vivo. Use lanceiros para bloquear aproximação, mantenha dano contra armadura disponível quando a era permitir e ataque unidades vulneráveis quando houver acesso. Se a força adversária está agrupada e protegida, recuar e reconstruir pode ser melhor que aceitar a luta. Não presuma que matar um líder é condição de vitória."
      ],
      [
        "5. Abertura e alternativas",
        "Um roteiro comunitário de novembro mira Feudal em 5:01 e Castelos em 14:10 com Khan e Torguuds; há também uma abertura de segundo TC próxima de seis minutos. [hordeGuide] A tabela usa eventos para o treino, não reproduz uma build validada. Procure o primeiro Ovoo e a construção de produção antes de escolher agressão. Existe janela de pressão nas Trevas, mas estábulo e cavalaria precoce podem punir lanceiros isolados ou ameaçar sua própria coleta. Se você ainda não controla incursões simultâneas, uma abertura segura com defesa preparada tende a ser treino mais útil do que um rush avançado."
      ],
      [
        "6. Stockyards e a guerra por alimento",
        "Currais podem sustentar alimentação próxima da base. Avalie o custo de madeira e a quantidade de trabalhadores atendidos no cliente. O espaço protegido e a continuidade da renda têm valor mesmo quando a taxa teórica não é a maior. O defensor deve investigar o que acontece após a primeira fonte natural acabar: mais currais, coleta externa ou comércio. Se a produção rival está concentrada dentro da cobertura, tome posições e recursos alternativos. Uma linha de comércio desprotegida pode ser alvo para cavaleiros franceses, Rus ou Sipahis, desde que não atravessem lanças."
      ],
      [
        "7. O risco dos lotes e da transição",
        "Imagine uma estrutura hipotética que produz três unidades a cada minuto e outra que produz uma a cada 20 segundos. Ambas têm média de três/min, mas aos 59 segundos a primeira pode ainda não ter entregue nenhuma. Em vez de interpretar estoque militar como fluxo contínuo, planeje a chegada em blocos. O exemplo não corresponde ao ciclo real da Horda. A referência descreve um pico de lotes após Yasak em Castelos; os efeitos dependem de requisitos e versão. [hordeGuide] Faça scouting antes da transição inimiga, prepare counters e não envie sua força para longe enquanto a próxima onda pode atingir sua base."
      ],
      [
        "8. Castelos, Imperial e cerco",
        "Kipchak é uma opção móvel à distância. O trabuquete de tração permite pressão estrutural; outras tecnologias modificam arietes e postos. [hordeOfficial] Quando jogar contra a Horda, não se limite a produzir lanças caso a retaguarda adversária as elimine: acrescente apoio capaz de enfrentar unidades à distância. Se o rival está atacando uma passagem com cerco, tente negar visão ou ameaçar a escolta em vez de perseguir o Khan pelo mapa. Em Imperial, preserve capacidade de reposição e use cerco protegido para remover posições fortificadas. O domínio de recursos precisa sobreviver a contra-incursões."
      ],
      [
        "9. Protocolo de defesa por fase",
        "Antes da Feudal, proteja recursos críticos e avalie pressão seletiva ao Ovoo se for segura. O guia de confronto identifica essa estrutura como vulnerabilidade inicial. [hordeCounter] Na Feudal, mantenha lanças em pontos de coleta e não concentre toda a defesa em uma única mina se há outra rota. Em Castelos, investigue a composição e prepare besteiros ou equivalente especializado, com resposta ao apoio à distância. Para Otomanos, janízaros protegidos podem enfrentar montados, mas não toda a composição rival; para Malianos, Donso e dardos podem cumprir papéis complementares. Em FFA, evite gastar seu exército inteiro contra uma rede defensiva enquanto outro jogador cresce. O DLC não é exigido para enfrentar a civilização em multiplayer. [dlcFAQ]"
      ]
    ],
    "units": [
      [
        "Batu Khan",
        "Feudal",
        "140 pedra (referência comunitária)",
        "Liderança e suporte montado",
        "Anticavalaria; Torguuds alteram foco"
      ],
      [
        "Torguud",
        "Feudal",
        "75 F + 100 pedra (referência)",
        "Proteção do Khan",
        "Anticavalaria e desgaste seletivo"
      ],
      [
        "Keshik",
        "Feudal",
        "Consultar custo atual; fonte apresenta inconsistência de recurso",
        "Pressão pesada",
        "Lanças, besteiros e counters próprios"
      ],
      [
        "Kharash",
        "Feudal",
        "50 F (referência)",
        "Suporte defensivo",
        "Dano à distância"
      ],
      [
        "Kipchak",
        "Castelos",
        "80 F + 70 M (referência)",
        "Ataque móvel à distância",
        "Alcance e acesso à retaguarda"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, coleta e Tenda Dourada.",
        "Localize pedra e madeira."
      ],
      [
        "Primeiros minutos",
        "Primeiro Ovoo e ger; prepare defesa se houver ameaça.",
        "Não deixe a pedra sem proteção."
      ],
      [
        "~5:01",
        "Feudal de referência; disponibilize Khan, guarda-costas e produção conforme recursos.",
        "Confira pedra e lote antes de sair."
      ],
      [
        "~6:00–10:00",
        "Pressione coleta acessível ou expanda se seguro.",
        "Evite lanças concentradas."
      ],
      [
        "~14:10",
        "Castelos de referência da rota Yasak; prepare a próxima onda.",
        "Não trate bônus temporários como permanentes."
      ],
      [
        "Após estabilização",
        "Amplie Ovoos, posição e produção quando viável.",
        "Mantenha renda e defesa das rotas."
      ]
    ],
    "landmarks": [
      [
        "Trevas",
        "Tenda Dourada",
        "Estrutura central de avanço e éditos"
      ],
      [
        "Feudal",
        "Melhoria da Tenda",
        "Desbloquear nova era"
      ],
      [
        "Castelos",
        "Melhoria da Tenda",
        "Desbloquear nova era e opções"
      ],
      [
        "Imperial",
        "Melhoria da Tenda",
        "Desbloquear opções tardias"
      ],
      [
        "Todas as eras aplicáveis",
        "Ovoo / posto fortificado",
        "Pedra e influência conforme requisitos"
      ]
    ],
    "adapt": [
      [
        "Ovoo exposto",
        "Pressão pequena se segura; procure reação."
      ],
      [
        "Khan com Torguuds",
        "Não presuma foco fácil no líder; bloqueie acesso à retaguarda."
      ],
      [
        "Muitos montados",
        "Lanças e dano antiarmadura conforme era."
      ],
      [
        "Kipchak e apoio leve",
        "Resposta à retaguarda sem retirar toda a anticavalaria."
      ],
      [
        "Rede fortificada",
        "Cerco escoltado ou controle de recursos fora da cobertura."
      ]
    ],
    "practice": [
      "Sem DLC: observe um replay público e anote chegada do Khan, guarda-costas, primeiro lote e posição dos Ovoos.",
      "Treine proteção de duas linhas de coleta contra cavalaria em civilização disponível; registre perdas e ociosidade.",
      "Se tiver acesso, compare abertura agressiva e segundo TC, registrando a disponibilidade real de pedra."
    ],
    "quiz": [
      [
        "O rival chega com Khan, Torguuds e Keshiks, enquanto outro grupo ameaça madeira. Qual prioridade?",
        [
          "Concentrar tudo no Khan e ignorar madeira.",
          "Proteger coleta por aproximação, manter anticavalaria e investigar a escolta antes de escolher o alvo.",
          "Fazer apenas arqueiros comuns contra todos os montados pesados."
        ],
        1,
        "O líder é protegido e o dano econômico pode ocorrer em outra rota. Defesa local e composição coerente importam mais que foco automático."
      ],
      [
        "Você pode atacar um Ovoo exposto, mas vê lanceiros e cavalaria chegando. O que fazer?",
        [
          "Permanecer até destruir a estrutura mesmo perdendo todo o grupo.",
          "Avaliar retirada e mudar o alvo se a troca se tornou ruim.",
          "Cancelar toda produção econômica."
        ],
        1,
        "Negar pedra é útil apenas quando o custo da ação é aceitável."
      ]
    ],
    "refs": [
      "hordeOfficial",
      "hordeGuide",
      "hordeCounter",
      "patch",
      "dlcFAQ"
    ]
  }
});

/* Revisão 04b: Ordem do Dragão e Vikings. Consulta documental 30/11/2026. */
Object.assign(civDeepGuides,{
  "Ordem do Dragão": {
    "name": "Ordem do Dragão",
    "summary": "Aprenda a medir poder militar pelo investimento, pela composição e pela população ocupada, não pelo número de soldados. O plano defensivo contra esta civilização depende de antecipar infantaria pesada e proteger sua economia.",
    "essential": [
      "Uma unidade dourada costuma custar e ocupar mais população que a equivalente convencional; não compare exércitos contando cabeças.",
      "Investigue Meinwerk, Aachen e a possibilidade de avanço rápido para Burgrave.",
      "Contra infantaria pesada, prepare resposta especializada e preserve unidades; não aceite um combate frontal só porque tem superioridade numérica."
    ],
    "sections": [
      [
        "1. Por que uma força pequena pode ser perigosa",
        "A Ordem do Dragão é uma variante do Sacro Império Romano. Seus soldados de elite têm características próprias, enquanto trabalhadores dourados são mais caros, resistentes e eficientes. [dragonOfficial] Para o jogador iniciante, uma força de oito soldados pode ser visualmente intimidante ou parecer pequena demais. Nenhuma dessas impressões basta. Conte classes, melhorias, custo aproximado e posição. Se você possui dezoito arqueiros comuns e o adversário tem infantaria pesada com suporte, a vantagem numérica não demonstra uma troca favorável. O objetivo do defensor é tirar proveito de uma fraqueza específica, não lutar contra a qualidade da unidade em condições ideais para ela."
      ],
      [
        "2. População e contabilidade militar",
        "A referência comunitária indica duas vagas populacionais para a maior parte das unidades douradas de infantaria e cavalaria. Um lanceiro dourado custa 120 alimento e 40 madeira, contra 60 alimento e 20 madeira da referência genérica convencional. [dragonGuide] Assim, cinco dourados representam 800 recursos e dez vagas; dez convencionais representam os mesmos recursos e vagas no exemplo. Isso não implica combate empatado. Alcance, cadência, bônus, foco e ocupação do espaço mudam o resultado. Uma unidade forte continua atacando até ser eliminada; retirar uma unidade ferida pode preservar parcela grande do investimento. Use dados do cliente quando planejar a produção."
      ],
      [
        "3. Economia e escolha do primeiro marco",
        "A Ordem não deve ser jogada como simples cópia do HRE. Aachen favorece coleta em área, enquanto Meinwerk atende uma rota com melhorias militares. Confira o efeito específico da variante e não suponha que seja necessário reproduzir exatamente a interação de prelados do Sacro Império. O trabalhador dourado perdido é caro e sua ausência reduz renda futura. Como adversário, procure madeira e ouro fora da proteção em vez de atacar coletores sob TC apenas porque valem mais. Como jogador, posicione infraestrutura e visão para preservar os recursos que pagam a próxima unidade."
      ],
      [
        "4. Pressão Feudal: o primeiro alerta",
        "Homens de armas dourados podem aparecer cedo, com armadura que dificulta a resposta de arqueiros comuns. O guia comunitário cita 180 alimento + 40 ouro e 220 HP para a unidade Feudal. [dragonGuide] Não trate esses valores como estatística universal de todas as eras. Se o scout encontra Meinwerk e quartéis, prepare defesa antes de expandir. Ingleses podem aproveitar homens de armas próprios, proteção defensiva e mobilidade conforme a situação, mas precisam avaliar as trocas; Malianos podem recorrer a Musofadi como resposta a armadura, mantendo proteção contra arqueiros. Evite expor coletores para defender cada edifício. Se não possui counter efetivo, preserve força e escolha posição que permita chegar à alternativa."
      ],
      [
        "5. Fast Castle e o tempo de Burgrave",
        "O roteiro comunitário de avanço rápido usa Aachen com Feudal de referência aos 4:15 e Burgrave em Castelos perto de 7:20. Há uma alternativa agressiva de Meinwerk que ameaça ainda na Feudal. [dragonGuide] Trate os tempos como alerta para investigação. Se o rival tem ouro e alimento intensos, pouca produção e marco em construção, considere uma janela de pressão ou prepare Castelos e besteiros quando puder. Não faça expansão cega; o investimento em segundo TC pode ficar vulnerável quando a força dourada começa a sair. Como jogador da Ordem, Burgrave só vale se a renda financia suas filas e você tem objetivo para a infantaria."
      ],
      [
        "6. Faça a força de elite trabalhar em conjunto",
        "Lanceiros dourados bloqueiam montados, arqueiros eliminam infantaria leve e besteiros ameaçam blindados. Landsknechte dourados podem causar dano muito elevado quando alcançam tropas agrupadas, mas precisam evitar exposição a retaguardas inimigas. [dragonData] Não retire toda a proteção para perseguir um cavaleiro; use posição e grupos separados. Como defensor, escolha a ameaça real: arqueiros contra tropa leve, lanças contra cavalaria, besteiros contra pesados. Se o inimigo reúne cavalaria e besteiros, sua resposta também precisa ser combinada. Não confie numa única classe para derrotar todas as unidades douradas."
      ],
      [
        "7. Como explorar a limitação de cobertura",
        "Uma força cara concentrada pode dominar um ponto e deixar outro sem proteção. Ataques pequenos e reversíveis são úteis quando há uma rota de saída. Ameaçar dois recursos não exige lutar em dois lugares ao mesmo tempo: primeiro observe e pressione um, recue se a defesa chega, depois mude de lado. O adversário precisa decidir se preserva a força reunida ou divide proteção. Se não consegue acompanhar múltiplos grupos, mantenha uma única incursão e volte à própria economia. Evite transformar pressão em sacrifício de cavaleiros contra lanças douradas."
      ],
      [
        "8. Castelos e Imperial: cerco e reforços",
        "Regnitz oferece uma rota de renda ligada a relíquias; Burgrave concentra produção. Dispute relíquias somente com visão e escolta. A Imperial permite Palácio da Suábia para recuperação e crescimento, ou Elzbach para posição defensiva. Se o rival possui muitas unidades pesadas e cerco, não trate dano em área como solução independente: manganelas ou Ninhos de Abelhas precisam de proteção e alvos adequados. [dragonCounter] O cerco também pode ser ameaçado por cavalaria. Planeje renda e reforços suficientes para sustentar uma batalha longa, sem abandonar a base em busca de uma unidade dourada ferida."
      ],
      [
        "9. Protocolo para enfrentar a Ordem",
        "Nas Trevas, reconheça a posição de ouro e madeira. Na Feudal, diferencie pressão de infantaria de avanço rápido. Antes de uma batalha, compare classe e custo, escolha a rota de retirada e confira se o rival possui reforços. Se perder a posição, recupere coleta e reúna counters em segurança. Com Franceses ou Rus, use mobilidade seletiva; com Chineses, não confunda rajadas leves com resposta a armadura; com Otomanos, mantenha fluxo pago e gratuito e faça besteiros quando necessário. Não precisa adquirir a expansão para enfrentar seus proprietários em multiplayer. [dlcFAQ]"
      ]
    ],
    "units": [
      [
        "Lanceiro dourado",
        "Trevas",
        "120 F + 40 M; 2 pop (referência)",
        "Anticavalaria",
        "Arqueiros e dano à distância"
      ],
      [
        "Homem de armas dourado",
        "Feudal",
        "180 F + 40 O; 220 HP na Feudal (referência)",
        "Infantaria blindada",
        "Besteiros e respostas especializadas"
      ],
      [
        "Arqueiro dourado",
        "Feudal",
        "60 F + 100 M (referência)",
        "Eliminar leves",
        "Cavalaria com acesso"
      ],
      [
        "Besteiro dourado",
        "Castelos",
        "160 F + 80 O (referência)",
        "Antipesados",
        "Acesso móvel e dano em área"
      ],
      [
        "Cavaleiro dourado",
        "Castelos",
        "280 F + 200 O (referência)",
        "Carga e combate pesado",
        "Lanças e besteiros"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, alimento, ouro e scout.",
        "Planeje posição de marco e casas."
      ],
      [
        "Primeiros minutos",
        "Aachen para economia ou Meinwerk para pressão.",
        "Confira resposta necessária antes de comprar tecnologias."
      ],
      [
        "~4:15",
        "Feudal de referência da rota Aachen.",
        "Proteja recursos e investigue composição rival."
      ],
      [
        "~5:30–6:00",
        "Janela de referência da rota alternativa de pressão.",
        "Não trate os dois planos como simultâneos."
      ],
      [
        "~7:20+",
        "Castelos de referência da rota rápida Burgrave, se segura.",
        "Prepare renda e produção; se houver ataque, ajuste."
      ],
      [
        "Após Castelos",
        "Combine infantaria, besteiros e mobilidade.",
        "Reponha perdas sem enviar unidades isoladas."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Aachen",
        "Economia"
      ],
      [
        "Feudal",
        "Meinwerk",
        "Tecnologias militares"
      ],
      [
        "Castelos",
        "Burgrave",
        "Produção de infantaria"
      ],
      [
        "Castelos",
        "Regnitz",
        "Relíquias"
      ],
      [
        "Imperial",
        "Suábia",
        "Crescimento"
      ],
      [
        "Imperial",
        "Elzbach",
        "Posição defensiva"
      ]
    ],
    "adapt": [
      [
        "Meinwerk e quartéis",
        "Prepare resposta a infantaria pesada; não confie apenas em arqueiros."
      ],
      [
        "Aachen e ouro intenso",
        "Investigue avanço e prepare Castelos ou pressão segura."
      ],
      [
        "Muitos lanceiros dourados",
        "Ataque com alcance e evite cargas."
      ],
      [
        "Besteiros dourados",
        "Proteja blindados e procure acesso à retaguarda."
      ],
      [
        "Força concentrada",
        "Explore recursos expostos sem abandonar a defesa."
      ]
    ],
    "practice": [
      "Sem DLC: assista um replay público e registre classes, marco e primeira ameaça.",
      "Compare custos de cinco dourados e dez convencionais de uma mesma classe usando fichas de referência; não conclua vencedor sem combate.",
      "Treine recuo e resposta à armadura em civilização disponível, registrando perdas e ociosidade."
    ],
    "quiz": [
      [
        "Você tem 18 soldados e o inimigo oito dourados. Seus arqueiros causam pouco dano à linha pesada. Qual avaliação?",
        [
          "Atacar imediatamente porque 18 é maior que oito.",
          "Comparar classe, armadura, custo e posição; preservar força e preparar counters.",
          "Produzir apenas mais arqueiros, independentemente do inimigo."
        ],
        1,
        "O número de unidades ignora custo, armadura e população. Resolva a causa do dano ineficiente."
      ],
      [
        "Você venceu uma pequena luta, mas o rival possui Burgrave e sua própria produção está parada. Qual ação?",
        [
          "Perseguir até a base inimiga.",
          "Restabelecer filas, reunir reforços e atualizar visão antes de avançar.",
          "Construir torres em qualquer ponto."
        ],
        1,
        "A capacidade de reposição altera a próxima batalha. A vitória anterior não garante superioridade futura."
      ]
    ],
    "refs": [
      "dragonOfficial",
      "dragonGuide",
      "dragonData",
      "dragonCounter",
      "patch",
      "dlcFAQ"
    ]
  },
  "Vikings": {
    "name": "Vikings",
    "summary": "Reconheça a produção automática de trabalhadores, as Sagas, as casas longas e a infantaria agressiva. Defenda a primeira janela de pressão e negue objetivos que alimentam os próximos picos.",
    "essential": [
      "Aldeões surgem automaticamente sem custo até o limite específico de trabalhadores; Longhouses são essenciais.",
      "Prepare defesa contra Bondi antes da Feudal e investigue Hirdmen, Berserkers e Bosques Sagrados.",
      "Arqueiros são úteis contra leves, mas Hirdmen blindados exigem outra resposta. Não deixe a infantaria acessar sua retaguarda."
    ],
    "sections": [
      [
        "1. Por que a economia Viking muda a abertura",
        "Ao contrário da maioria das civilizações, os Vikings não precisam pagar alimento para produzir aldeões até a capacidade específica de trabalhadores. As casas longas ampliam essa capacidade, além de permitir anexos econômicos. [vikOfficial] Isso permite direcionar alimento inicial para infantaria mais cedo. Não significa que a economia cresce sem restrições: se esquecer o próximo edifício, a produção pode parar sem o alerta habitual de falta de alimento. Como defensor, não espere automaticamente uma janela pacífica até o adversário atingir Feudal. Investigue madeira, quartel e rotas para sua mineração."
      ],
      [
        "2. O custo que substitui a fila",
        "O guia comunitário da série 17.0 informa 22 segundos por aldeão e 150 madeira por Longhouse, com dez vagas adicionais de trabalhadores. [vikGuide] Em modelo sem interrupções ou modificadores, dez novos trabalhadores consomem 220 segundos de tempo, ou 3 min 40 s. Isso não significa construir a casa exatamente nesse intervalo: capacidade inicial, construção, perdas e regras específicas mudam a necessidade. Observe o indicador de capacidade antes de ficar travado. O alimento poupado pela produção automática pode financiar soldados; a madeira comprometida com infraestrutura ainda precisa ser coletada. Como adversário, pressão seletiva à madeira pode atrasar a capacidade futura sem precisar destruir o TC."
      ],
      [
        "3. Sagas e combate com retorno",
        "Sagas são objetivos que liberam benefícios econômicos ou militares. [vikOfficial] Antes de iniciar uma incursão, identifique qual ação contribui para o objetivo escolhido. Não sacrifique força inteira apenas para concluir uma tarefa. Se você está defendendo, uma estrutura econômica exposta pode significar mais do que seu custo de reconstrução: ela também pode contribuir para um bônus do atacante. Proteja depósitos úteis e, se não consegue segurar a posição, realoque coleta e reúna defesa. Não mantenha aldeões expostos para preservar um campo de mineração quando a retirada é a opção mais eficiente. O objetivo é impedir dano cumulativo, não defender todo edifício a qualquer preço."
      ],
      [
        "4. Primeira ameaça: Bondi",
        "Bondi exercem papel anticavalaria e também podem pressionar recursos cedo. O guia de abertura cita uma incursão de duas unidades perto de 3:00. [vikGuide] Não use esse minuto como certeza. Se detectar quartel ou duas unidades a caminho da mina, proteja os trabalhadores e escolha unidades capazes de enfrentar infantaria leve. Cavaleiros não são resposta automática a Bondi, mesmo se sua civilização favorece montados. Ingleses podem preparar unidades à distância e proteção; Franceses devem evitar cargas contra lanças e mudar de alvo. Se o inimigo recuar, mantenha visão para não ser surpreendido pela melhoria da Feudal."
      ],
      [
        "5. Feudal: a infantaria não é toda igual",
        "Berserker é infantaria de choque que pode recuperar vida e aumentar dano em condições específicas de vida baixa. Hirdman é blindado, enquanto Bondi exerce função anticavalaria. [vikOfficial] Se você produzir exclusivamente arqueiros para combater Bondi e Berserkers, Hirdmen podem dificultar a troca. Se produzir só cavaleiros para atingir blindados, a proteção de lanças pode impedir acesso. Prepare força combinada: dano à distância contra leves, antipesados quando disponível e proteção contra eventual cavalaria. Na ausência de besteiros na Feudal, escolha defesa, mobilidade ou alternativa exclusiva de sua civilização. Não confunda sobreviver à primeira onda com derrotar toda composição Viking."
      ],
      [
        "6. Völur, relíquias e Bosques Sagrados",
        "Völur é unidade de suporte que atua nas casas longas ou pode ser consumida para estabelecer Bosque Sagrado sobre relíquia. O bosque recruta Berserkers ao longo do tempo. [vikOfficial] Essa possibilidade altera a disputa tradicional de relíquias: não presuma que o objetivo ficará livre até Castelos. Procure a unidade religiosa, a localização do bosque e a força que o protege. Se puder negar uma construção ou destruir uma fonte de reforços sem perdas desproporcionais, isso reduz o poder futuro. Caso contrário, mantenha visão e escolha outra posição. Um ataque ao bosque que perde toda sua força pode favorecer o Viking mesmo que a estrutura seja danificada."
      ],
      [
        "7. Rotas de marco e transições",
        "Baugr Fort é associado à pressão de infantaria; Konungr Hall oferece alternativa com defesa e economia. Em Castelos, Gullinn Temple explora objetivos religiosos e Valdemar Castle favorece uma posição defensiva e acesso à rota de cavalaria Jylland conforme o plano. Em Imperial, Rikets Nyckel e Kongens Dør representam opções militares e econômicas distintas. [vikGuide] Ao jogar contra Vikings, reconheça a escolha e investigue a produção real: uma abertura de infantaria pode transitar para montados. Não preserve uma composição que funcionou no minuto sete se o adversário já mudou no minuto quinze."
      ],
      [
        "8. O perigo de prolongar trocas improdutivas",
        "Infantaria Viking pode curar-se usando fontes alimentares por meio de Living off the Land; confira a unidade elegível e as regras. [vikOfficial] Isso torna importante não oferecer repetidamente pequenas trocas que deixam a força rival capaz de recuperar-se. Não persiga sem visão quando ela se retira para outra fonte de alimento. Use alcance e formação para proteger sua retaguarda, recupere as próprias filas e procure controlar a área que permite reforços. Se a força inimiga está agrupada, cerco antipessoal pode ser útil na era adequada, mas a linha de frente deve impedir acesso dos Berserkers ou montados ao equipamento."
      ],
      [
        "9. Protocolo sem DLC e adaptação para amigos",
        "Nos primeiros minutos, verifique quartel e recursos expostos; na Feudal, identifique Bondi, Berserkers e Hirdmen; depois investigue bosques e escolha de marco. Contra uma composição predominantemente leve, arqueiros e alcance podem ser úteis. Contra blindados, prepare besteiros ou resposta especializada. Com Malianos, Musofadi e dardos cumprem papéis distintos; com Otomanos, não use janízaros como resposta universal à infantaria. Em equipe, comunique a ameaça precoce ao aliado. Em FFA, não permita que uma série de incursões pequenas consuma sua capacidade de defesa contra outros jogadores. É possível enfrentar Vikings em multiplayer sem adquirir a expansão. [dlcFAQ]"
      ]
    ],
    "units": [
      [
        "Bondi",
        "Trevas / melhorias",
        "85 F + 15 M (17.1.12388)",
        "Anticavalaria e pressão precoce",
        "Arqueiros"
      ],
      [
        "Berserker",
        "Trevas / melhorias",
        "75 F + 40 O (referência)",
        "Choque e acesso à retaguarda",
        "Alcance e proteção adequada"
      ],
      [
        "Hirdman",
        "Feudal",
        "120 F + 30 O (referência)",
        "Infantaria pesada",
        "Besteiros e antipesados"
      ],
      [
        "Völur",
        "Feudal",
        "Consultar custo atual",
        "Suporte e Bosques Sagrados",
        "Exposição e perda do objetivo"
      ],
      [
        "Jylland Knight",
        "Castelos",
        "Consultar custo e requisitos",
        "Cavalaria pesada",
        "Lanças e besteiros"
      ],
      [
        "Skåne Crossbowman",
        "Castelos",
        "Consultar custo atual",
        "Antipesados à distância",
        "Cavalaria com acesso e cerco"
      ]
    ],
    "build": [
      [
        "0:00",
        "Aldeões automáticos; organize alimento, madeira e scout.",
        "Confira limite específico de trabalhadores."
      ],
      [
        "Primeiros minutos",
        "Longhouse e quartel se optar por agressão.",
        "Não deixe capacidade bloquear crescimento."
      ],
      [
        "~3:00",
        "Janela de referência para pressão com Bondi.",
        "Retire-se quando a resposta de alcance chegar."
      ],
      [
        "Feudal",
        "Baugr Fort ou Konungr Hall conforme objetivo.",
        "Prepare Hirdmen, Berserkers e proteção."
      ],
      [
        "~7:00",
        "Janela de referência da pressão de infantaria.",
        "Bosque e reforços apenas se seguros."
      ],
      [
        "Castelos / Imperial",
        "Escolha objetivo territorial, cavalaria ou economia.",
        "Mude composição conforme a ameaça."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Baugr Fort",
        "Pressão de infantaria"
      ],
      [
        "Feudal",
        "Konungr Hall",
        "Defesa e economia"
      ],
      [
        "Castelos",
        "Gullinn Temple",
        "Bosques e objetivos"
      ],
      [
        "Castelos",
        "Valdemar Castle",
        "Posição e rota montada"
      ],
      [
        "Imperial",
        "Rikets Nyckel",
        "Melhorias militares"
      ],
      [
        "Imperial",
        "Kongens Dør",
        "Economia e capacidade"
      ]
    ],
    "adapt": [
      [
        "Bondi nas Trevas",
        "Proteja mineração; alcance quando disponível; evite cavalaria contra lanças."
      ],
      [
        "Hirdmen com leves",
        "Adicione resposta a armadura e proteja a retaguarda."
      ],
      [
        "Bosque exposto",
        "Avalie negação com visão, escolta e retirada."
      ],
      [
        "Jylland Knights",
        "Prepare anticavalaria sem abandonar resposta à infantaria."
      ],
      [
        "Infantaria recuperando vida",
        "Controle rotas e recursos; evite trocas repetitivas sem reposição."
      ]
    ],
    "practice": [
      "Sem DLC: observe um replay público, identifique Longhouse, primeira tropa, marco e bosque.",
      "Treine uma defesa inicial contra infantaria leve de civilização disponível, depois contra uma força mista com pesados.",
      "Se tiver acesso, compare produção automática e limite de trabalhadores em duas aberturas; anote quando o TC para."
    ],
    "quiz": [
      [
        "Você está de Franceses e dois Bondi aparecem perto do ouro antes da Feudal. Qual resposta?",
        [
          "Esperar os cavaleiros e carregar frontalmente contra as lanças.",
          "Proteger coletores, investigar rota e preparar resposta de alcance ou defesa conforme disponibilidade.",
          "Mandar toda a economia para atacar a base Viking."
        ],
        1,
        "Bondi são anticavalaria e podem pressionar cedo. A defesa precisa ocorrer antes da carga."
      ],
      [
        "Seu plano de arcos funciona contra Berserkers, mas o inimigo adicionou Hirdmen e está formando um bosque. Qual ajuste?",
        [
          "Produzir somente arcos até o final.",
          "Avaliar a linha blindada, preparar antipesados e investigar se é seguro negar o bosque.",
          "Atacar o bosque com toda a força, independentemente da escolta."
        ],
        1,
        "A composição e a produção futura mudaram. Adapte counters e avalie o objetivo sem sacrificar toda a força."
      ]
    ],
    "refs": [
      "vikOfficial",
      "vikGuide",
      "vikData",
      "patch",
      "dlcFAQ"
    ]
  }
});

/* v0.7.7: Bizantinos e Japoneses. Consulta 30/11/2026; revisão documental, não teste no jogo. */
Object.assign(civDeepSources, {
  "byzOfficial": [
    "Bizantinos: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/byzantines/"
  ],
  "byzGuide": [
    "Layla Coach: Bizantinos, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-byzantines"
  ],
  "byzData": [
    "Explorer: Bizantinos (índice; fichas dinâmicas indisponíveis)",
    "https://www.aoe4world.com/explorer/civs/byzantines/"
  ],
  "byzBalance": [
    "Notas oficiais 16.2.10604: azeite, cisternas e catafractos",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-16-2-10475/"
  ],
  "japOfficial": [
    "Japoneses: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/japanese/"
  ],
  "japGuide": [
    "Layla Coach: Japoneses, série 17.0, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-japanese"
  ],
  "japData": [
    "Explorer: Japoneses (índice; fichas dinâmicas indisponíveis)",
    "https://www.aoe4world.com/explorer/civs/japanese"
  ],
  "japBalance": [
    "Notas oficiais 16.1.9737: samurais, deflexão e templo",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-16-1-9737-and-yue-feis-legacy-dlc-release-preview/"
  ],
  "sultanExpansion": [
    "The Sultans Ascend: escopo oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/the-sultans-ascend/"
  ]
});
Object.assign(civDeepGuides, {
  "Bizantinos": {
    "name": "Bizantinos",
    "summary": "Aprenda a financiar duas linhas militares com recursos diferentes, conectar cisternas úteis e escolher contratos por ameaça real. A força de Castelos depende de sobreviver ao investimento inicial, não de decorar uma sequência fixa.",
    "essential": [
      "Construa cisternas onde a influência alcança trabalhadores e edifícios úteis; conecte a rede e selecione o modo apropriado.",
      "Azeite paga mercenários, não substitui automaticamente alimento, ouro ou madeira. Escolha um contrato depois de investigar o adversário.",
      "Lanceiros limítanes e apoio à distância protegem a abertura; catafractos só entram com orçamento e escolta. Sem DLC, aprenda a identificar esses sinais."
    ],
    "sections": [
      [
        "1. Identidade: infraestrutura e dois orçamentos",
        "Bizantinos transformam localização em produtividade e fontes alimentares em uma moeda adicional para tropas estrangeiras. [byzOfficial] A decisão central não é construir a maior rede possível, mas financiar uma força que cubra o investimento enquanto ele amadurece. Ao jogar, escolha um objetivo para os próximos dois minutos: defender bagas, disputar ouro, concluir a transição ou abrir uma incursão. A rede deve financiar esse objetivo. Ao enfrentar Bizantinos, procure a diferença entre uma base cheia de infraestrutura e um exército efetivamente presente. Um adversário ainda sem tropas pode ser pressionado mesmo quando seus bônus econômicos parecem fortes. Não confunda esta civilização com a Dinastia Macedônica: prata e campeões macedônicos não são o sistema bizantino de azeite."
      ],
      [
        "2. Cisternas: desenhe a economia antes de gastar",
        "O nível de água aumenta com cisternas conectadas por aquedutos; a influência abrange trabalhadores e edifícios nas respectivas áreas. [byzOfficial] A nota 16.2.10604 reduziu o custo da cisterna de 125 para 100 pedra. [byzBalance] O guia comunitário indica bônus nominais de coleta de 10, 14, 18, 22 e 24% conforme o nível. [byzGuide] Trate-os como referência a conferir, não como renda líquida. Exemplo: se oito trabalhadores efetivamente coletam 35 recursos/min cada, o fluxo-base é 280/min. Passar de um bônus efetivo hipotético de 10% a 18% representa 22,4 adicionais/min. Se a nova rede alcança também quatro trabalhadores previamente fora da influência, o retorno muda. O exemplo ignora deslocamento, custo da conexão, construção e realocação; não converta pedra em alimento como se fossem intercambiáveis. Antes de construir, selecione a cisterna e confira a cobertura visual sobre o local de trabalho, deixando rotas de circulação."
      ],
      [
        "3. Três modos, um gargalo de cada vez",
        "A influência pode priorizar treinamento, pesquisa ou proteção, além do benefício de coleta. [byzGuide] Se há alimento e ouro acumulados e a cavalaria sai devagar, produção é uma escolha coerente. Se a fila militar está vazia por falta de alimento, aumentar a velocidade de treinamento não cria recursos. Use pesquisa quando a melhoria escolhida vai estar pronta antes da luta; depois retorne ao modo útil. Se um ataque ameaça a infraestrutura, avalie proteção e reposicione os coletores. Não troque modos a cada clique: observe por um intervalo, por exemplo sessenta segundos, se o gargalo mudou. Com dois pontos de produção distantes, confirme quais edifícios de fato recebem influência; uma conexão no desenho da base não garante que um quartel distante esteja dentro da área."
      ],
      [
        "4. Azeite: transforme comida em força complementar",
        "Bagas, olivais e outras fontes elegíveis fornecem azeite em paralelo à renda convencional; confira os detalhes do depósito no cliente. A Grande Vinícola potencializa a geração local de azeite e a documentação oficial também apresenta olivais como substitutos das fazendas. [byzOfficial] A versão 16.2.10604 reduziu o rendimento de azeite dos olivais de 20% para 15% do alimento coletado. [byzBalance] Em um modelo isolado, 600 alimento vindo de olivais gera 90 azeite à taxa de 15%, antes de outros modificadores. Não aplique essa taxa às bagas, pesca ou comércio. Se um lote custa hipoteticamente 300 azeite e você tem 120, com renda observada de 60/min, faltam três minutos para financiar o lote, além de seu tempo de treinamento. Se a renda cai para 30/min por pressão inimiga, espere seis minutos. Essa conta mostra por que uma segunda fonte de alimento deve ser descoberta antes de esgotar as bagas iniciais."
      ],
      [
        "5. Contratos: a resposta vem do que você viu",
        "A Casa de Mercenários habilita linhas de contratação e unidades de outras civilizações. O guia aponta arcos longos, arremessadores de dardos e Keshiks entre as opções; o índice do Explorer lista contratos ocidental, oriental e da Rota da Seda. [byzGuide] [byzData] Escolha conforme a composição que falta, não por gosto: arcos longos ajudam a eliminar lanças e infantaria leve; arremessadores de dardos lidam com arqueiros rivais; cavalaria ajuda a ameaçar retaguarda exposta, mas não substitui a defesa anticavalaria. Confira a lista, o lote, os desbloqueios por era e o custo total no menu antes de contratar. As fichas dinâmicas do Explorer não exibiram os atributos completos nesta consulta, e o guia mistura custos de unidades nativas e mercenárias; por isso não usamos seu preço unitário como custo garantido de lote. Depois do contrato, reserve a produção convencional para resolver a próxima ameaça que o elenco mercenário não cobre."
      ],
      [
        "6. Limítanes, Guarda Varangiana e catafractos",
        "Limítanes substituem lanceiros e dispõem de uma postura de escudo que deve ser usada conforme a ameaça à distância. Guardas Varangianos são infantaria pesada, com opção de trocar proteção por ofensiva. Catafractos substituem cavaleiros e usam investida com dano de atropelamento. [byzOfficial] A atualização 16.2.10604 reduziu o dano de atropelamento de 12 para 10 e o efeito de Numeri de 15% por 12 s para 10% por 10 s. [byzBalance] Não confunda o dano de atropelamento com o dano total da investida. Evite atravessar uma linha de lanças posicionadas para receber carga; retire montados feridos e use arqueiros para abrir passagem. Contra arqueiros, não deixe a Guarda desnecessariamente vulnerável por ativar sua postura ofensiva. Contra blindados, combine dano especializado disponível e posição, em vez de presumir que qualquer unidade mercenária serve como counter (contramedida)."
      ],
      [
        "7. Abertura: escolha a janela, não o recorde",
        "Uma referência comunitária da série 17.0 descreve Vinícola com coleta inicial de pedra, Feudal perto de 4:38 e Castelos por volta de 13:05; nela há opção de pressão com aríetes entre 8 e 10 minutos. Outra rota usa Hipódromo, e outra investe em várias cisternas e segundo TC. [byzGuide] São planos diferentes. Use 4:38 como relógio de observação, não como aprovação obrigatória. Se o explorador detecta cavaleiros franceses ou Keshiks, prepare quartel e limítanes antes de gastar pedra em uma nova conexão. Se o adversário investe em segundo TC, e sua força pode sair sem deixar bagas desprotegidas, ameace os construtores ou o próximo depósito de alimento. Se não consegue causar dano, preserve o exército e acumule recursos para Castelos. O custo da transição concorre diretamente com a reposição durante a janela Feudal."
      ],
      [
        "8. Castelos e Imperial: planeje o primeiro minuto após avançar",
        "A Torre do Corno de Ouro oferece reforços mercenários periódicos; a Cisterna da Primeira Colina oferece sustentação de tropas. Na Imperial, a Escola Palatina complementa a produção de unidades próprias, enquanto a Companhia de Engenharia Estrangeira dá acesso a opções de cerco e mercenários. [byzGuide] Não importe números da Palatine School macedônica, que utiliza prata. Cheirosiphon e outras fontes de fogo grego podem negar espaço; posicione a escolta antes de avançar o cerco. [byzOfficial] Se sua força tem catafractos caros, mantenha uma reserva para reposição e use o azeite em tropas que abram a passagem. Se o oponente protege a base com lanças e besteiros, ataque recursos externos ou use cerco apoiado, não uma carga frontal automática. Contra um inimigo móvel, deixe limítanes perto de trabalhadores enquanto o grupo de ataque opera longe."
      ],
      [
        "9. Como jogar contra Bizantinos com o jogo base",
        "Scout (explorador) deve anotar marco Feudal, primeira Casa de Mercenários, fonte alimentar e extensão da cobertura. Se identificar Vinícola e bagas avançadas, ameaçar a coleta pode atrasar simultaneamente alimentação e contratação. Se identificar Hipódromo, não conclua que catafractos já estão disponíveis na Feudal: investigue cavaleiros leves e outras tropas reais. Ingleses podem pressionar com arcos e lanças onde não há defesa, mas precisam reagir se a Guarda Varangiana blindada se torna maioria. Franceses devem atacar coletores fora do alcance das lanças, não insistir contra limítanes. Ao atingir Castelos, proteja besteiros com linha de frente e impeça acesso da cavalaria à retaguarda. Em um ataque bem-sucedido, prefira negar a próxima fonte de alimento a perseguir unidades protegidas até o TC. Se a pressão falha, recupere a economia; uma base bizantina estabelecida exige visão, cerco e reforços, não sacrifícios."
      ],
      [
        "10. Laboratório: medir o investimento",
        "Com a expansão, compare duas partidas personalizadas de dez minutos no mesmo mapa e contra IA equivalente. Na A, limite a expansão da rede após a cisterna inicial; na B, conecte outra cisterna útil. Anote a cada dois minutos aldeões vivos, TC ocioso, recursos, azeite, tempo do primeiro lote e tropas em campo. Registre também o tempo dedicado a pedra e construção. A rede melhor é a que sustenta a força necessária sem sacrificar sua defesa; uma amostra isolada não prova vantagem universal. Sem a expansão, observe um replay público compatível com o patch, anotando os mesmos sinais quando visíveis. Se não tiver replay, pratique com Ingleses a proteção de bagas e ataques contra recursos externos. O treino transferível não comprova o desempenho do confronto. A licença da expansão é necessária para selecionar Bizantinos, não para enfrentar um jogador que a possui. [sultanExpansion] [dlcFAQ]"
      ]
    ],
    "units": [
      [
        "Limítanes",
        "Trevas / melhorias",
        "Anticavalaria; postura defensiva",
        "Proteger economia e mercenários",
        "Arqueiros e infantaria pesada; postura importa"
      ],
      [
        "Guarda Varangiana",
        "Feudal",
        "80 F + 40 O (referência 17.0 comunitária)",
        "Frente blindada; ofensiva situacional",
        "Besteiros e counters especializados"
      ],
      [
        "Catafracto",
        "Castelos",
        "180 F + 150 O; 40 s (referência comunitária, sem bônus)",
        "Cavalaria pesada e investidas",
        "Lanças, besteiros e camelos"
      ],
      [
        "Arco longo mercenário",
        "Feudal, contrato aplicável",
        "Azeite; consultar lote",
        "Eliminar infantaria leve e escoltar montados",
        "Cavalaria e blindados"
      ],
      [
        "Arremessador de dardos mercenário",
        "Contrato aplicável",
        "Azeite; consultar lote e era",
        "Resposta a arqueiros",
        "Infantaria pesada e acesso à retaguarda"
      ],
      [
        "Cheirosiphon",
        "Consultar desbloqueio no cliente",
        "Fogo grego, equipamento de cerco",
        "Negar posição e atacar estruturas",
        "Ataques corpo a corpo sem escolta"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, scout para ovelhas, bagas e possíveis rotas de ataque; encaminhe pedra conforme plano.",
        "Não atrase toda produção de trabalhadores pela primeira cisterna."
      ],
      [
        "Trevas",
        "Posicione primeira cisterna cobrindo coleta e futura infraestrutura; use coleta de alimento e ouro para marco.",
        "Se há ameaça precoce, reserve madeira e comida para quartel."
      ],
      [
        "~4:38",
        "Referência de Feudal da rota Vinícola; coloque Casa de Mercenários e escolha contrato após scouting.",
        "Se houver cavalaria, faça limítanes antes de pressão; não dependa de lote ainda indisponível."
      ],
      [
        "~8:00–10:00",
        "Janela de observação para aríetes com força mista; ataque somente se a posição permitir.",
        "Se inimigo tem resposta ou ameaça sua base, preserve tropas e recupere renda."
      ],
      [
        "~13:05",
        "Castelos da referência; selecione marco conforme exército e plano de reposição.",
        "Catafractos exigem alimento e ouro; mercenários exigem azeite."
      ],
      [
        "Após estabilização",
        "Amplie rede em pontos úteis, melhore unidades e proteja a próxima fonte alimentar.",
        "Imperial e segundo TC são investimentos condicionais, não passos automáticos."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Grande Vinícola (Grand Winery)",
        "Renda de azeite e transição alimentar"
      ],
      [
        "Feudal",
        "Hipódromo Imperial",
        "Cavalaria e Triumph (habilidade de reforço temporário)"
      ],
      [
        "Castelos",
        "Torre do Corno de Ouro",
        "Reforços mercenários"
      ],
      [
        "Castelos",
        "Cisterna da Primeira Colina",
        "Sustentação militar e infraestrutura"
      ],
      [
        "Imperial",
        "Escola Palatina",
        "Produção de unidades próprias"
      ],
      [
        "Imperial",
        "Companhia de Engenharia Estrangeira",
        "Cerco e mercenários"
      ]
    ],
    "adapt": [
      [
        "Pressão sobre bagas e pedra",
        "Mantenha limítanes em defesa, priorize coleta segura e adie rede adicional."
      ],
      [
        "Rival em segundo TC com poucos soldados",
        "Avalie pressão sobre expansão; não marche sob TC sem objetivo."
      ],
      [
        "Lanças e besteiros contra catafractos",
        "Use dano à distância contra lanças, outras respostas contra blindados e rotas alternativas."
      ],
      [
        "Azeite acumulado e fila vazia",
        "Confira contrato, lote, população, produção e composição necessária."
      ],
      [
        "Rede extensa mas renda baixa",
        "Confira cobertura, realoque trabalhadores e reduza deslocamento."
      ],
      [
        "Sem acesso à expansão",
        "Treine defesa e pressão sobre fontes alimentares; observe partida pública quando possível."
      ]
    ],
    "practice": [
      "Com DLC, faça duas aberturas de dez minutos, com uma e duas cisternas conectadas úteis; registre TC ocioso, azeite e primeira força. Critério: explicar o retorno sem esconder perdas ou atraso de produção.",
      "Treine uma defesa de bagas com limítanes e apoio contra cavalaria seguida de arqueiros; critério: preservar trabalhadores e ajustar a composição depois de identificar a segunda ameaça.",
      "Em partida personalizada com DLC, compare um catafracto isolado e uma força mista contra lanças, em terreno aberto e com retirada. Registre perdas e unidades sobreviventes, sem usar o resultado como ranking universal.",
      "Sem DLC, observe uma partida de Bizantinos e registre marco, contrato observado e duas fontes de alimento; formule uma pressão e uma condição explícita de retirada. Se não houver replay, pratique a habilidade com civilização base e rotule-a como transferível."
    ],
    "quiz": [
      [
        "Você dispõe de 120 azeite, um lote hipotético exige 300 e a renda observada caiu de 60 para 30 azeite/min. O inimigo está atacando agora. Qual ação?",
        [
          "Esperar três minutos sem produzir nada, pois o tempo anterior ainda vale.",
          "Proteger a renda e fazer defesa convencional enquanto faltam cerca de seis minutos para financiar o lote.",
          "Pagar o lote com ouro sem verificar o menu."
        ],
        1,
        "A: usa uma taxa que deixou de existir e perde tempo de defesa. B: correto, 180/30 = 6 min antes do treinamento; a ameaça exige ação agora. C: ouro não substitui automaticamente a moeda do contrato."
      ],
      [
        "O adversário tem lanças posicionadas e besteiros, e você tem catafractos e azeite. Qual plano?",
        [
          "Carregar frontalmente porque a investida anula lanças.",
          "Contratar qualquer unidade e atacar sem conferir o lote.",
          "Usar apoio adequado para retirar a proteção inimiga, preservar cavalaria e procurar rota ou objetivo alternativo."
        ],
        2,
        "A: lanças preparadas continuam perigosas. B: contrato e composição precisam atender ao alvo. C: correto; use a mobilidade após criar uma abertura."
      ]
    ],
    "refs": [
      "byzOfficial",
      "byzGuide",
      "byzData",
      "byzBalance",
      "patch",
      "sultanExpansion",
      "dlcFAQ"
    ]
  },
  "Japoneses": {
    "name": "Japoneses",
    "summary": "Domine o planejamento de fazendas e melhorias Daimyo, o primeiro impacto dos samurais e a cobertura dos estandartes. Castelos rápido só vale se houver economia viva e recursos para a primeira força.",
    "essential": [
      "Kura favorece economia; Koka oferece Shinobi e pressão. Investigue a ameaça antes de comprometer o avanço.",
      "Armadura de deflexão bloqueia um golpe; a recuperação de 15 segundos indicada nas notas oficiais é fora de combate.",
      "Onna-Musha substitui o besteiro. Mantenha o estandarte correto com as tropas que beneficia e proteja-o."
    ],
    "sections": [
      [
        "1. O que diferencia os Japoneses",
        "A civilização combina infraestrutura multifuncional, melhorias do centro urbano e unidades que ganham força por lutar juntas. O sistema Daimyo permite melhorar o TC e beneficiar fazendas próximas, além de liberar estandartes militares. [japOfficial] Isso recompensa organização, mas não torna qualquer abertura segura. Para um iniciante, é melhor executar uma rota com poucas tarefas simultâneas do que tentar usar Shinobi, estandartes, religião e cavalaria antes de dominar produção. Como adversário, aprenda a distinguir os Japoneses da variante Sengoku Daimyo; não presuma que bônus de clã ou sua árvore de unidades se aplicam aqui. As duas civilizações possuem algumas unidades parecidas, não a mesma estratégia."
      ],
      [
        "2. Economia e layout: preserve o anel de fazendas",
        "Farmhouse combina alojamento e depósito de alimento; Forge combina depósito de mineração e tecnologias. O guia comunitário descreve geração adicional de pedra ao minerar ouro, e vice-versa. [japGuide] Coloque os depósitos onde economizem deslocamento; planeje o TC e Kura para que a futura área de fazendas não fique ocupada por quartéis. Se construir o depósito no lado errado, cada viagem adicional se multiplica ao longo da partida. Imagine doze aldeões perdendo cinco segundos de coleta por minuto: são sessenta segundos de trabalho por minuto, equivalentes a um trabalhador ocioso no modelo. Se a taxa efetiva é 40 alimento/min, a perda aproximada é 40/min. Isso não é um bônus ou taxa medida dos Japoneses. Use o exemplo para justificar posições de depósito, não para prever renda exata."
      ],
      [
        "3. Quando pagar a melhoria Daimyo",
        "A melhoria do TC amplia a economia agrícola, a defesa e o acesso a estandartes, conforme estágio. [japOfficial] Não é um segundo TC e não cria automaticamente uma segunda fila de trabalhadores. Antes de comprar, pergunte: quantas fazendas já estão em área beneficiada, quantos estandartes posso aproveitar, e qual ameaça exige a pedra agora? Um cálculo hipotético com dez trabalhadores de 40 alimento/min e ganho líquido de 10% resulta em 40 alimento adicional/min. Com apenas três fazendeiros, seriam 12/min. O benefício defensivo e militar não está nessa conta, e a pedra pode ser escassa para outros objetivos. Anote o número de fazendas e a composição do exército antes de decidir. Se seus aldeões estão em ovelhas e o inimigo ameaça ouro, o retorno agrícola imediato pode ser pequeno; adie a melhoria ou justifique-a pela defesa real."
      ],
      [
        "4. Kura ou Koka: renda futura versus interrupção",
        "Kura Storehouse (armazém) cria fazendas ao redor quando há espaço. O guia 17.0 de 21/11 informa intervalo de 50 segundos. [japGuide] Se esse intervalo se mantiver, e a primeira fazenda surgir após o primeiro ciclo, cinco minutos de produção permitem seis fazendas no máximo sob essas premissas. Não trate o cálculo como garantia: confirme a primeira geração e se a área está livre. Koka Township libera Shinobi, usados para disfarce e sabotagem. [japOfficial] Na versão 16.2.10604, Shunshin ganhou alcance de 4 para 5 quadrículas; na 17.0, a sabotagem deixou de funcionar em Tendas Douradas e TCs capitais templários. [byzBalance] [patch] Contra essas civilizações, procure alvos elegíveis e não baseie o plano em desativar a estrutura proibida. Como defensor, observe unidades estranhas e produção interrompida; se a sabotagem atrasa seu próximo lote, priorize outro ponto de treinamento e proteja coleta."
      ],
      [
        "5. Armadura de deflexão: não é invulnerabilidade",
        "Samurais e outras unidades do conjunto com deflexão bloqueiam periodicamente um ataque. A versão 16.1.9737 elevou o intervalo de recuperação de 8 para 15 segundos fora de combate; também reduziu o custo dos Samurai, Katana Bannerman e Yumi Bannerman para 90 alimento e 30 ouro. [japBalance] A expressão fora de combate importa: não presuma que ficar lutando por quinze segundos restaura o bloqueio. Exemplo hipotético: um ataque de dano efetivo 18 completamente bloqueado preserva 18 HP; se o primeiro golpe for de 5, a proteção inicial vale 5. Os golpes seguintes devem ser resolvidos normalmente no modelo. Não é previsão de dano nem garante qual golpe será bloqueado. Com samurais montados, procure uma incursão curta, recue para posição segura, confirme o estado da habilidade e retorne. Contra eles, uma primeira salva seguida de fogo coordenado pode consumir a deflexão; não envie um cavaleiro caro sozinho para testar a linha de frente."
      ],
      [
        "6. Estandartes: o bônus exige presença e unidade compatível",
        "Katana Bannerman apoia infantaria corpo a corpo, Yumi Bannerman apoia infantaria à distância e Uma Bannerman acompanha cavalaria. O limite de estandartes depende das melhorias apropriadas do TC. [japOfficial] [japGuide] Se você tem oito Yumi e três Samurai, escolha o apoio conforme o dano que precisa produzir, não apenas o preço do estandarte. Imagine um bônus hipotético de 10% sobre oito unidades com dano efetivo médio de 10: uma rodada teria 88 de dano em vez de 80, antes de arredondamento e regras de armadura. Com metade delas fora da aura, seriam 84. Não use esse percentual como atributo do jogo. Coloque o porta-estandarte atrás da primeira linha mas dentro da distância de cobertura; verifique o indicador de aura ao mover os grupos. Se ele cai, reagrupe e avalie reposição, não mande toda a força atrás da unidade inimiga que o matou."
      ],
      [
        "7. Elenco real e escolhas de counters",
        "Samurai é infantaria pesada; Yumi Ashigaru é arqueiro leve de custo baixo segundo a referência comunitária. Onna-Bugeisha oferece infantaria leve e alcance corpo a corpo, enquanto Onna-Musha é cavalaria de tiro especializada contra unidades pesadas e substitui besteiros convencionais. [japOfficial] [japGuide] Por isso não siga um conselho genérico de construir besteiros ao jogar com Japoneses. Contra guardas pesados, prepare Onna-Musha e espaço para atacar e recuar; contra cavaleiros, mantenha lanceiros para proteger a retaguarda. Contra massa de arqueiros, use mobilidade ou infantaria adequada sem deixar as Yumi isoladas. Ozutsu é infantaria de pólvora com dano de área e papel contra construções; não separe a unidade cara da escolta. [japOfficial] A disponibilidade e os atributos detalhados variam por era e atualização; o índice do Explorer abriu sem as fichas completas, então o menu do jogo é a referência final. [japData]"
      ],
      [
        "8. Castelos rápido: o relógio precisa incluir tropas",
        "O guia comunitário descreve Kura em cerca de 5:41 e Castelos por volta de 7:40, com Floating Gate e cavalaria pesada; há alternativa com pressão Feudal e avanço posterior. [japGuide] Um marco terminado não é um exército. Suponha, apenas como planejamento, que um estábulo comece a trabalhar às 8:00 e que o tempo sem modificadores seja 35 s por Samurai Montado, como informa a referência. Em três minutos completos, cabem cinco unidades, desde que haja população e renda. A 140 alimento e 110 ouro por unidade na referência, cinco exigem 700 alimento e 550 ouro, sem contar estábulo, aldeões ou estandarte. O fluxo teórico para produção contínua é cerca de 240 alimento/min e 189 ouro/min só para esse estábulo. Se o rival ameaça sua mineração antes do avanço, use quartel e unidades defensivas; o relógio da build fica em segundo plano. Se chega a Castelos com ouro vazio, não construa três estábulos imediatamente: ajuste renda primeiro."
      ],
      [
        "9. Escolha religiosa e transição tardia",
        "O Floating Gate (portal flutuante) concede acesso a sacerdotes xintoístas e Yorishiro, objetos que reforçam edifícios elegíveis. O Temple of Equality (Templo da Igualdade) segue a linha budista, útil quando a redução da eficácia inimiga e a disputa de relíquias interessam. [japGuide] A nota 16.1.9737 estabelece que Five Mountain Ministries é concedida ao concluir o templo. [japBalance] Antes de escolher onde depositar um Yorishiro, confira a descrição do bônus no edifício e seu gargalo. Produção reforçada em prédio sem recursos não cria um exército. Em Imperial, Tanegashima Gunsmith oferece ferramentas de pólvora e Ozutsu; Castle of the Crow atende uma rota distinta de fortificação e comércio associado a postos neutros. [japGuide] Decida pelo mapa: em corredor estreito, dano em área e cerco protegido podem valer mais que outra massa de cavalaria; em território aberto, preserve mobilidade e rotas de retirada."
      ],
      [
        "10. Enfrentar Japoneses sem possuir expansão",
        "Identifique Kura ou Koka e quantos edifícios militares existem. Contra Kura com poucos soldados, ameace ouro e alimento na janela de avanço; não sacrifique tropas sob o TC se o recurso já está protegido. Contra Koka, prepare reação à sabotagem e preserve redundância de produção. Se surgem Samurai na Feudal, evite insistir com arco contra armadura e faça transição quando a defesa permitir. Ao surgirem montados de Castelos, prepare lanceiros nos recursos e besteiros nas civilizações que os possuem; apoie ambos com visão, evitando deixar a retaguarda isolada. Identifique o Uma Bannerman e foque-o apenas quando a linha de frente permitir. Se detectar Onna-Musha, não envie apenas homens de armas lentos em perseguição; combine ameaça à distância e bloqueio de rotas. Se não conseguiu negar Castelos, reorganize: é melhor defender duas fontes de coleta e disputar a próxima relíquia que perder todo o exército tentando recuperar a janela passada. A expansão é necessária para selecionar Japoneses, não para enfrentar seus jogadores. [sultanExpansion] [dlcFAQ]"
      ]
    ],
    "units": [
      [
        "Samurai",
        "Trevas / melhorias",
        "90 F + 30 O (nota 16.1.9737); verificar versão da era",
        "Infantaria pesada com deflexão",
        "Besteiros, dano especializado e concentração"
      ],
      [
        "Yumi Ashigaru",
        "Feudal",
        "30 F + 35 M (referência comunitária)",
        "Dano à distância contra leves",
        "Cavalaria e blindados"
      ],
      [
        "Onna-Bugeisha",
        "Feudal",
        "Infantaria leve; conferir atributos",
        "Flanquear e perseguir alvos acessíveis",
        "Arqueiros e concentração de dano"
      ],
      [
        "Samurai Montado",
        "Castelos",
        "140 F + 110 O; 35 s (referência comunitária)",
        "Carga, incursão e retaguarda",
        "Lanças, besteiros e camelos"
      ],
      [
        "Onna-Musha",
        "Castelos",
        "80 F + 60 O (referência comunitária)",
        "Ataque móvel contra pesados; substitui besteiro",
        "Arqueiros, cavaleiros leves e bloqueio de rotas"
      ],
      [
        "Katana / Yumi / Uma Bannerman",
        "Melhoria Daimyo e requisitos de era",
        "Aura por classe; limite de produção",
        "Apoio às tropas compatíveis",
        "Foco de dano e separação da força"
      ],
      [
        "Shinobi",
        "Feudal, Koka",
        "Sabotagem e disfarce; conferir custo e limite",
        "Interromper produção elegível",
        "Detecção e proteção"
      ],
      [
        "Ozutsu",
        "Imperial / requisitos de marco",
        "Pólvora e dano de área; consultar ficha",
        "Estruturas e grupos concentrados",
        "Flancos e acesso à retaguarda"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo; scout busca ovelhas e produção rival; planeje Farmhouse e Forge.",
        "Reserve espaço para fazendas futuras."
      ],
      [
        "Trevas",
        "Alimento e ouro para Kura; quartel se o scout revelar agressão.",
        "Koka é alternativa de pressão, não etapa da mesma abertura."
      ],
      [
        "~5:41",
        "Feudal de referência Kura: decida defesa e Castelos conforme ameaça.",
        "Lanças e Yumi se necessário; não avance sem proteção."
      ],
      [
        "~7:40",
        "Castelos de referência; Floating Gate se a rota for apropriada.",
        "Prepare estábulo, população e renda para o primeiro Samurai Montado."
      ],
      [
        "Após Castelos",
        "Use Yorishiro em edifício útil, estandarte compatível e mobilidade.",
        "Se inimigo tem lanças e besteiros, adapte com apoio e alvos alternativos."
      ],
      [
        "Após estabilização",
        "Ajuste melhorias Daimyo, fazendas e escolha religiosa; considere Imperial.",
        "Registre o primeiro exército utilizável, não só horário de marco."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Kura Storehouse",
        "Fazendas e economia"
      ],
      [
        "Feudal",
        "Koka Township",
        "Shinobi e sabotagem"
      ],
      [
        "Castelos",
        "Floating Gate",
        "Xintoísmo e Yorishiro"
      ],
      [
        "Castelos",
        "Temple of Equality",
        "Budismo e apoio religioso"
      ],
      [
        "Imperial",
        "Castle of the Crow",
        "Fortificação e caravanas"
      ],
      [
        "Imperial",
        "Tanegashima Gunsmith",
        "Pólvora e Ozutsu"
      ]
    ],
    "adapt": [
      [
        "Rush Feudal enquanto junta ouro",
        "Adie Castelos, faça lanças ou Yumi conforme a ameaça e preserve a mineração."
      ],
      [
        "Samurais inimigos blindados",
        "Use Onna-Musha se joga de Japoneses; besteiros quando seu elenco os possui."
      ],
      [
        "Lanças contra montados",
        "Remova a escolta com Yumi ou ameace rota alternativa; não force carga."
      ],
      [
        "Estandarte fora da aura",
        "Reagrupe tropas compatíveis antes de iniciar combate."
      ],
      [
        "Ouro em excesso, alimento insuficiente",
        "Redirecione coleta; não construa nova produção sem conseguir financiá-la."
      ],
      [
        "Horda Dourada ou Templários",
        "Não tente sabotar Tenda Dourada nem TC capital templário com Shinobi na série 17.0."
      ]
    ],
    "practice": [
      "Com DLC, compare duas aberturas Kura no mesmo mapa, uma sem pressão e outra contra IA agressiva. Registre Feudal, Castelos, aldeões perdidos e hora do primeiro Samurai Montado. Critério: explicar quando adiar avanço preserva a economia.",
      "Em partida personalizada, observe a deflexão após um ataque e após retirada de combate; cronometre a recuperação com o indicador visual. Não confunda regeneração de HP com retorno do bloqueio.",
      "Monte grupo de Yumi e Samurai com estandarte compatível. Verifique visualmente a aura antes e depois de separar o grupo; compare composição e posição, sem tratar uma única luta como teste controlado.",
      "Sem DLC, observe replay dos Japoneses e registre marco, primeiro grupo militar, presença de estandarte e transição. Se indisponível, pratique defesa de ouro contra cavalaria com civilização base, registrando a habilidade como transferível."
    ],
    "quiz": [
      [
        "Você joga de Japoneses e o rival mistura homens de armas e cavalaria pesada. Qual adaptação?",
        [
          "Construir besteiros comuns como em todas as civilizações.",
          "Produzir Onna-Musha para pressionar pesados, com lanceiros protegendo a retaguarda quando necessário.",
          "Fazer só Yumi, pois todo ataque à distância tem o mesmo efeito contra armadura."
        ],
        1,
        "A: a árvore japonesa substitui besteiros por Onna-Musha. B: correto, dano especializado e proteção se complementam. C: dano genérico à distância pode ser ineficiente contra armadura."
      ],
      [
        "Seu grupo de Samurai Montado perdeu a deflexão no primeiro choque contra lanceiros. Qual decisão?",
        [
          "Permanecer em contato por quinze segundos esperando restauração garantida.",
          "Recuar por rota segura, verificar recuperação fora de combate e usar apoio para abrir passagem.",
          "Atacar com o estandarte sozinho para recuperar a aura."
        ],
        1,
        "A: a nota oficial especifica recuperação fora de combate. B: correto; a deflexão não elimina o counter anticavalaria. C: expõe uma unidade de apoio e não resolve a linha de lanças."
      ]
    ],
    "refs": [
      "japOfficial",
      "japGuide",
      "japData",
      "japBalance",
      "byzBalance",
      "patch",
      "sultanExpansion",
      "dlcFAQ"
    ]
  }
});

/* v0.7.8: Aiúbidas e Joana d'Arc; consulta documental 30/11/2026. */
Object.assign(civDeepSources, {
  "ayyOfficial": [
    "Aiúbidas: documentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/ayyubids/"
  ],
  "ayyGuide": [
    "Layla Coach: Aiúbidas, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-ayyubids"
  ],
  "ayyWings": [
    "Explorer: alas aiúbidas; dados indexados, versão exata não indicada",
    "https://www.aoe4world.com/explorer/civs/ayyubids/technologies"
  ],
  "ayyBalance": [
    "Notas oficiais 13.0.4178: Industry, Master Smiths e Idade de Ouro",
    "https://www.ageofempires.com/news/age-of-empires-iv-season-ten-update-13-0-4178/"
  ],
  "variantsBalance": [
    "Notas oficiais 11.1.1201: Dervishes e economia de Joana",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-11-1-1201/"
  ],
  "jdOfficial": [
    "Joana d'Arc: documentação oficial de lançamento",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/jeanne-darc/"
  ],
  "jdGuide": [
    "Layla Coach: Joana d'Arc, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-jeanne-darc"
  ],
  "jdCompanions": [
    "Notas oficiais 12.1.2454: produção de companheiros",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-12-1-2454/"
  ],
  "jdBalance": [
    "Notas oficiais 9.2.628: experiência e habilidades",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-9-2-628/"
  ],
  "jdData": [
    "Explorer: Joana d'Arc; índice dinâmico",
    "https://www.aoe4world.com/explorer/civs/jeannedarc/"
  ],
  "variantIssues": [
    "Suporte oficial: problemas conhecidos, atualização de 12/11/2026",
    "https://support.ageofempires.com/hc/en-us/articles/4408424670484-Age-of-Empires-IV-Known-Issues-Solutions"
  ],
  "variantIntro": [
    "The Sultans Ascend: diferenças entre variantes e originais",
    "https://www.ageofempires.com/news/the-sultans-ascend-everything-in-the-expansion/"
  ]
});
Object.assign(civDeepGuides, {
  "Aiúbidas": {
    "name": "Aiúbidas",
    "summary": "Transforme as alas da Casa da Sabedoria em vantagens utilizáveis, aprenda a alternar a postura dos Saqueadores do Deserto e construa uma composição que mantenha a mobilidade sem consumir todo o ouro.",
    "essential": [
      "Cada avanço seleciona uma das duas opções de uma ala; reservar uma ala para uma era posterior muda o retorno. Não copie automaticamente a abertura abássida.",
      "Saqueadores do Deserto alternam arco e espada; use espada contra cavalaria quando a luta for favorável e arco para atacar à distância.",
      "Proteja bagas e ouro, planeje a primeira força de Castelos e use Dervishes com escolta. Para enfrentar a variante sem DLC, identifique tropas e efeitos da ala, não apenas a era."
    ],
    "sections": [
      [
        "1. O avanço é uma escolha de investimento",
        "A Casa da Sabedoria é construída nas Trevas; os avanços são pesquisas nas alas, sem precisar deslocar trabalhadores para construir um marco novo. Existem quatro famílias de alas, cada uma com duas opções, e a escolha ocupa aquela família. As alternativas restantes ganham escala quando usadas em eras posteriores. [ayyOfficial] Diferentemente dos Abássidas, o bônus de avanço é o centro da estratégia: um plano de expansão, uma janela militar ou uma passagem barata de era. O fato de os aldeões poderem continuar coletando não garante TC ativo: reserve alimento para a fila. Como iniciante, escreva antes de começar qual será sua primeira ala e qual sinal inimigo obrigará a alterá-la. Após clicar, adapte a coleta e a composição; não trate uma escolha irreversível como algo que pode cancelar depois de observar o rival."
      ],
      [
        "2. Economia, bagas e influência",
        "A variante aproveita pomares próximos aos moinhos, coleta de bagas melhorada e não utiliza javalis. A referência comunitária informa +25% na velocidade de coleta de bagas, +3 de capacidade de carga e desconto de 33% em comerciantes terrestres. [ayyGuide] Velocidade nominal não é renda efetiva, porque andar, depositar e fugir também consomem tempo. Em hipótese de oito trabalhadores coletando 40 alimento/min sem modificador, 25% a mais equivaleria a 80 alimento/min adicional se todo o intervalo fosse coleta. Se metade do intervalo efetivo fosse perdida por incursões, o ganho cairia proporcionalmente. Não use a conta como previsão da partida. Construa edifícios conectados à influência para buscar Idade de Ouro, mas não exponha ouro e bagas só para fechar o próximo nível. O painel da Idade de Ouro foi acrescentado oficialmente na atualização 13.0.4178. [ayyBalance] Consulte o indicador em vez de decorar limiares da variante abássida."
      ],
      [
        "3. Alas econômica e cultural: antecipar o retorno",
        "Growth concede aldeões; Industry entrega materiais e acelera construção. A série 13.0 acrescentou à Industry velocidade de construção de 30/40/50% conforme era. [ayyBalance] A descrição indexada do Explorer indica três aldeões na Feudal e sete em Castelos para Growth, além de alterações em pomares. [ayyWings] Considere esses valores referências indexadas, não confirmação do cliente. Três trabalhadores a uma taxa hipotética de 35 recursos/min geram 105/min quando plenamente empregados; em quatro minutos, 420 recursos brutos, sem descontar ociosidade ou proteção. Industry oferece liquidez imediata: use a madeira para a infraestrutura que resolve o problema, não para casas e quartéis vazios. Advancement reduz custo e duração da transição; Logistics concede Dervishes e melhora sua cura. Se a urgência é chegar a Castelos, compare o saldo e o tempo da primeira unidade, não só o horário da era. Não consuma a ala cultural cedo sem entender que pode perder a opção de desconto maior depois."
      ],
      [
        "4. Alas militar e comercial: reforços, upgrades ou qualidade",
        "Reinforcement gera Saqueadores periodicamente e habilita construção de cerco pela cavalaria; Master Smiths concede melhorias de ferreiro e Academia Militar, conforme a descrição e a atualização 13.0. [ayyWings] [ayyBalance] Se o índice de Reinforcement Feudal estiver correto, o primeiro Saqueador aparece 15 segundos depois da transição e outros a cada dois minutos. Feudal hipotética às 4:10 implica 4:25, 6:25 e 8:25 para as três primeiras aparições; conte unidades efetivamente recebidas antes de planejar incursão. Advisors concede Atabegs, que melhoram unidades novas dos edifícios ocupados; o Explorer indexado informa 20% de vida e o guia comunitário informa 25%, portanto o percentual não é adotado como confirmado. Bazaar oferece trocas periódicas por recursos ou unidades: não presuma a oferta futura. [ayyOfficial] [ayyGuide] Distribua Atabegs em produção que permanecerá relevante; não presuma realocação gratuita. Se o plano depende de uma oferta específica do Bazaar, tenha uma rota alternativa de produção normal."
      ],
      [
        "5. Saqueador: duas posturas, não dois exércitos",
        "Desert Raider (Saqueador do Deserto) alterna entre arco e espada e pode sair de estábulo ou arquearia. [ayyOfficial] O guia da série 17.0 informa 120 HP (pontos de vida), cinco de armadura corpo a corpo e zero à distância na Feudal; sua espada tem bônus contra cavalaria e o arco permite incomodar coletores sem entrar em contato. [ayyGuide] Confirme atributos no cliente. Se surgirem arqueiros, não mantenha um grupo leve exposto só porque os camelos lidam bem com cavalos. Se encontrar cavaleiros isolados, avalie número, vida e escolta, alterne para espada quando puder disputar a luta. A aura reduz o dano da cavalaria inimiga a cavalo próxima em 20%, conforme referência comunitária. Em um exemplo abstrato, 30 de dano antes de outras regras virariam 24; isso não representa dano final nem implica empilhamento de auras. O camelo deve estar perto do combate; não use a aura como justificativa para enfrentar lanças ou ignorar a retaguarda."
      ],
      [
        "6. Abertura com pressão e transição",
        "A referência comunitária de Saqueadores para Castelos indica Feudal por volta de 4:10, pressão entre 4:30 e 7:00 e Castelos cerca de 10:20. [ayyGuide] Esses horários pertencem a uma rota, não são metas obrigatórias. Escolha Reinforcement quando houver alvos acessíveis e proteção suficiente; o primeiro Saqueador deve investigar ouro, madeira e rotas de fuga. Em uma hipótese de quatro coletores parados por 20 segundos cada, a incursão nega 80 segundos de trabalho. A 36 recursos/min, equivalem a 48 recursos que deixaram de ser coletados, sem contar reconstrução ou deslocamento. Trocar dois camelos por esse efeito costuma ser um péssimo uso de força. Se o rival tem torres, arqueiros e lanças, faça visão e preserve tropas. Se houver pressão contra suas bagas, retorne para proteger coleta. Antes de iniciar Castelos, deixe unidades suficientes em casa e organize alimento e ouro para a primeira produção."
      ],
      [
        "7. Castelos: orçamento dos montados e Dervishes",
        "Camel Lancer (Lanceiro de Camelo) substitui o lanceiro pesado montado convencional e possui carga cuja potência depende do percurso. [ayyOfficial] O guia informa 130 alimento e 110 ouro por unidade, e 60 alimento e 140 ouro por Dervish; este último custo aparece também nas notas 11.1.1201. [ayyGuide] [variantsBalance] Assim, seis lanceiros e dois Dervishes custariam nominalmente 900 alimento e 940 ouro sem descontos ou unidades gratuitas. Planeje esse orçamento além do avanço, da produção de aldeões e de melhorias. O Dervish é religioso montado: acompanhe a força, cure em retirada e separe unidades destinadas a relíquias; não coloque a cura na primeira linha. A ala Logistics modifica a cura conforme era. Se o inimigo usa lanceiros e besteiros, reduza a exposição dos camelos e acrescente infantaria ou cerco de área. Ghulam é a linha pesada disponível para absorver pressão; confirme quais unidades do Bazaar estão acessíveis antes de depender delas."
      ],
      [
        "8. Cerco especializado e o problema de concentrar recursos",
        "O Manjaniq é a variante de mangonel com modo de projétil incendiário; Tower of the Sultan combina aríete, disparos e transporte protegido. [ayyOfficial] Não compre ambos por reflexo. Manjaniq é opção contra massas de retaguarda quando a escolta permite disparar; a torre é investimento para romper posição ou estruturas. O guia registra 650 madeira e 350 ouro para a torre, referência comunitária sujeita a atualização. [ayyGuide] Um equipamento sem proteção pode perder toda a janela de ataque: mantenha tropas em ambos os lados da rota, observe cavalaria e não amontoe soldados diante de dano de área inimigo. Na Imperial, se o ouro externo acabou, procure expansão de mineração ou comércio defendível antes de aumentar produção de unidades caras. A vantagem de avançar barato não resolve déficit permanente de ouro."
      ],
      [
        "9. Enfrentamento com civilizações base",
        "Anote o horário da Feudal e procure a primeira unidade, o número de estruturas e a postura dos Saqueadores. A aparência da Casa da Sabedoria não garante que você identificou a opção específica; confirme pelo efeito, como reforço ou presença de Dervishes. De Ingleses, arcos longos e lanças dão proteção e dano à distância contra Saqueadores, mas a chegada de Ghulams e Manjaniq exige adaptação. De Franceses, evite cavalaria isolada contra camelos em espada; use arqueiros para desgastar e cavalaria em outra rota quando possível. De HRE, planeje acesso às relíquias antes que Dervishes as disputem, sem sair com prelado desprotegido. Se não houver dano no início, pressione a próxima fonte de alimento e o ouro, não a Casa da Sabedoria sob defesa. Contra Bazaar, leia as unidades que aparecem em vez de pressupor uma composição única."
      ],
      [
        "10. Prática reproduzível e limitação do cliente",
        "A lista oficial de problemas de 12/11/2026 informa que começar diretamente na Feudal ou depois pode impedir a seleção correta das alas restantes. [variantIssues] Faça os treinos de alas desde as Trevas, com mapa, IA e recursos iniciais equivalentes. Compare Reinforcement com Advancement ou Growth, registrando primeira força utilizável, aldeões vivos, era, recursos e tempo de TC ocioso. Se a abertura rápida perde cinco aldeões, o horário sozinho não caracteriza sucesso. Com DLC, pratique dois ataques curtos alternando postura, e a recuperação com Dervish. Sem DLC, use observação de replay público para ler o avanço e as tropas; se não houver replay, pratique proteção de bagas contra unidades móveis com uma civilização base. A licença é necessária para selecionar a variante, não para jogar contra proprietários da expansão. [dlcFAQ] Nenhum resultado de partida é alegado por este manual."
      ]
    ],
    "units": [
      [
        "Saqueador do Deserto",
        "Feudal / melhorias",
        "120 HP; 5/0 armadura (referência comunitária)",
        "Incursão de arco; anticavalaria de espada",
        "Arqueiros, lanças e blindados conforme postura"
      ],
      [
        "Lanceiro de Camelo",
        "Castelos",
        "130 F + 110 O (referência)",
        "Cavalaria pesada e carga",
        "Lanceiros e besteiros"
      ],
      [
        "Dervish",
        "Castelos; Logistics pode antecipar",
        "60 F + 140 O (nota histórica)",
        "Cura, relíquias e locais sagrados",
        "Foco e isolamento"
      ],
      [
        "Ghulam",
        "Castelos",
        "Infantaria pesada; consultar ficha",
        "Frente contra leves",
        "Besteiros e counters de pesados"
      ],
      [
        "Atabeg",
        "Advisors",
        "Bônus de vida divergente entre fontes",
        "Melhorar produção de um edifício",
        "Negação da estrutura; produção ociosa"
      ],
      [
        "Bedouin Skirmisher / Swordsman",
        "Bazaar / oferta aplicável",
        "Consultar oferta",
        "Apoio à distância / corpo a corpo",
        "Counter conforme unidade observada"
      ],
      [
        "Manjaniq",
        "Castelos",
        "Modo incendiário",
        "Cerco de área",
        "Cavalaria com acesso à retaguarda"
      ],
      [
        "Tower of the Sultan",
        "Consultar era no cliente",
        "650 M + 350 O (referência)",
        "Romper estruturas com escolta",
        "Ataque corpo a corpo e contracerco"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, ovelhas, scout e moinho em bagas; planeje Casa da Sabedoria.",
        "Não conte com javalis."
      ],
      [
        "Trevas",
        "Reinforcement para pressão; Advancement ou alternativa econômica se plano e visão justificarem.",
        "Mantenha reserva para aldeões e defesa."
      ],
      [
        "~4:10",
        "Feudal de referência Reinforcement; aguarde primeiro Saqueador e organize produção.",
        "Explore postura e rota de saída."
      ],
      [
        "~4:30–7:00",
        "Pressione ouro ou madeira expostos; recue contra counters.",
        "Não troque reforços por ociosidade mínima."
      ],
      [
        "~10:20",
        "Castelos de referência; lanceiros de camelo e Dervishes quando financiados.",
        "Se ameaçado, adie avanço ou use força defensiva."
      ],
      [
        "Depois",
        "Ghulams, apoio ou Manjaniq segundo composição; comércio só seguro.",
        "Escolha última ala de avanço conforme necessidade."
      ]
    ],
    "landmarks": [
      [
        "Feudal / Castelos / Imperial",
        "Cultura: Advancement / Logistics",
        "Desconto e rapidez / Dervishes"
      ],
      [
        "Feudal / Castelos / Imperial",
        "Economia: Growth / Industry",
        "Aldeões / materiais e construção"
      ],
      [
        "Feudal / Castelos / Imperial",
        "Militar: Reinforcement / Master Smiths",
        "Saqueadores e cerco / melhorias"
      ],
      [
        "Feudal / Castelos / Imperial",
        "Comércio: Advisors / Bazaar",
        "Atabegs / ofertas periódicas"
      ]
    ],
    "adapt": [
      [
        "Cavalaria inimiga isolada",
        "Saqueadores em espada e suporte; não lute se número ou posição desfavorável."
      ],
      [
        "Massa de arqueiros",
        "Evite manter Saqueadores em exposição; prepare Ghulams e cerco apropriado."
      ],
      [
        "Alimento ameaçado",
        "Retire coletores e proteja próximo pomar; adie expansão."
      ],
      [
        "Ouro insuficiente em Castelos",
        "Reduza produção pesada, realoque coleta e use opções existentes."
      ],
      [
        "Rival avança sem exército",
        "Negue recursos externos se tiver força e saída."
      ],
      [
        "Treino de alas",
        "Comece nas Trevas por causa do problema documentado."
      ]
    ],
    "practice": [
      "Com DLC, compare Reinforcement e Growth ou Advancement em duas partidas nas Trevas com mesma configuração. Registre minuto da primeira força, aldeões vivos e saldo aos 6 e 10 min; explique a diferença.",
      "Treine a troca arco/espada com Saqueadores em uma incursão e uma defesa contra cavalaria; retire antes de perder toda a força. Critério: identificar a ameaça e a postura antes do contato.",
      "Registre o custo e a hora do primeiro grupo de camelos e Dervishes, separando custos pagos e reforços; critério: TC ativo e ouro suficiente para reposição.",
      "Sem DLC, observe replay de Aiúbidas e registre efeito da ala, postura e primeira transição. Se indisponível, treine proteção de bagas e ouro com civilização base, rotulando o treino como transferível."
    ],
    "quiz": [
      [
        "Você precisa sobreviver à pressão imediata e pensa em Growth porque três aldeões hipoteticamente rendem 105 recursos/min. Qual decisão?",
        [
          "Escolher Growth sempre, porque retorno futuro compensa qualquer perda.",
          "Avaliar defesa presente; escolher uma ala e produção que resolvam a ameaça antes do retorno econômico.",
          "Escolher Advancement e ignorar produção até Castelos."
        ],
        1,
        "A: o cálculo exige trabalhadores vivos e tempo. B: correto; escolha condicionada à ameaça e à capacidade de defesa. C: avançar sem unidades não elimina a pressão."
      ],
      [
        "Seis Saqueadores em arco encontram cavalaria e vários arqueiros inimigos. Como agir?",
        [
          "Trocar para espada e atacar todos sem olhar a escolta.",
          "Manter arco a qualquer custo, mesmo se os cavaleiros alcançarem o grupo.",
          "Avaliar retirada e posição; usar espada contra cavalaria separada e evitar fogo concentrado dos arqueiros."
        ],
        2,
        "A: o bônus anticavalaria não protege de toda composição. B: a postura de arco pode deixar a unidade vulnerável ao contato. C: correto; postura e seleção do combate importam juntas."
      ],
      [
        "Você iniciou a partida de treino diretamente em Castelos e faltam alas. Qual ação?",
        [
          "Concluir que a civilização não possui as opções.",
          "Repetir nas Trevas, pois o suporte documenta limitação em partidas iniciadas em eras avançadas.",
          "Alterar o manual com base em uma única partida."
        ],
        1,
        "A: ignora o problema conhecido. B: correto; controle a configuração. C: observação isolada sob erro conhecido não comprova uma regra geral."
      ]
    ],
    "refs": [
      "ayyOfficial",
      "ayyGuide",
      "ayyWings",
      "ayyBalance",
      "variantsBalance",
      "variantIssues",
      "patch",
      "dlcFAQ"
    ]
  },
  "Joana d'Arc": {
    "name": "Joana d'Arc",
    "summary": "Use a heroína como multiplicadora de uma economia funcional, escolha sua forma e seus companheiros de acordo com a composição rival e aprenda a negar experiência quando jogar contra ela.",
    "essential": [
      "A experiência e a era não são a mesma coisa. Leia o nível e a forma de Joana; preserve a heroína e não sacrifique tropas apenas para buscar experiência.",
      "Na Feudal, cavaleiros reais exigem apoio contra lanças. Escolha a forma de arco ou espada de acordo com a ameaça e mantenha uma rota de retirada.",
      "A partir do nível 3, Champions ou Riders resolvem problemas diferentes. Não importe automaticamente todos os bônus franceses para a variante."
    ],
    "sections": [
      [
        "1. A variante não é França com um bônus gratuito",
        "A documentação de lançamento identifica a troca da produção acelerada de aldeões e dos depósitos baratos franceses pela heroína. [variantIntro] Isso significa que você não deve repetir contagens de aldeões ou gastos de uma abertura francesa sem adaptação. A variante preserva acesso precoce a cavaleiros reais e ferramentas de economia próprias; a nota 11.1.1201 aumentou o desconto de tecnologias econômicas de 30% para 35%. [variantsBalance] Se uma tecnologia custasse hipoteticamente 200 recursos antes do desconto, seriam 130 com 35%, respeitando distribuição de recursos e arredondamento do jogo. O desconto não torna a compra urgente: uma melhoria econômica que atrasa a defesa pode custar mais que seu retorno. Sua prioridade é produzir aldeões, proteger alimento e ouro, e levar Joana para lutas que o restante do exército consegue sustentar."
      ],
      [
        "2. Nível 1: construir com propósito",
        "Joana começa como trabalhadora, ganha experiência coletando e construindo e participa da economia antes de assumir forma de combate. [jdOfficial] Planeje que ela faça construções necessárias perto do centro urbano, em vez de erguer edifícios inúteis apenas pela experiência. A referência comunitária atribui à forma inicial 150 HP e ausência de armadura; confira no cliente. [jdGuide] Não mande Joana sozinha investigar a base rival: o explorador existe para isso. Na transição, anote quantos trabalhadores continuam em coleta quando ela ajuda o marco. Quando muda de forma e deixa de coletar, essa contribuição precisa ser substituída. Se a rota exigia seis coletores de alimento e um era Joana, a nova distribuição pode deixar a fila de cavaleiros sem comida. A mudança não é apenas combate; é também realocação econômica."
      ],
      [
        "3. Nível 2: arco ou espada é escolha de posição",
        "Joana pode escolher a forma de arqueira (Hunter) ou mulher de armas (Woman-at-Arms). A primeira ataca à distância e oferece resposta a alvos leves corpo a corpo; a segunda possui armadura e habilidade de dano em área Holy Wrath (Ira Sagrada). [jdOfficial] [jdGuide] O guia informa 225 HP para ambas, mas armaduras diferentes; trate os atributos como referência. Não confunda a forma de espada com licença para mergulhar em lanças e torres. Se o inimigo empilha lanceiros para bloquear cavaleiros, a arqueira pode ajudar a desgastar sem contato. Se a força rival é leve e agrupada e existe retirada, a espada pode aproveitar área. A escolha afeta a trajetória posterior; antes de selecionar, identifique que tipo de alvo será mais frequente e como Joana se manterá próxima do exército sem absorver todo o dano."
      ],
      [
        "4. Experiência, habilidades e sobrevivência",
        "A atualização 9.2.628 retirou experiência de lobos e corrigiu ganho indevido com ovelhas; também preservou progresso de recarga de habilidades ao evoluir, entrar em guarnição ou morrer. [jdBalance] Não copie tutorial de lançamento que depende desses animais. Divine Restoration (Restauração Divina) cura aliados próximos conforme vida faltante; confira a descrição vigente e use-a quando houver dano relevante, mas antes de perder unidades. [jdOfficial] Em exemplo puramente hipotético de cura de 25% da vida faltante, quatro soldados com 60 HP faltantes recuperariam 60 HP no total; com apenas 8 faltantes cada, seriam 8 HP. O percentual é ilustrativo, não atributo da heroína. A nota 17.0 registra correção de Flecha Divina que pulava intervalo de reutilização; use a recarga normal e não dependa de falhas. [patch] Se Joana cair, observe no TC as opções de retorno, custo e tempo; não adote preço fixo a partir de guia antigo. Enquanto ela está ausente, continue defesa e produção."
      ],
      [
        "5. Abertura de cavalaria: o primeiro ataque precisa ter saída",
        "A referência comunitária da série 17.0 descreve Escola de Cavalaria em 4:05, primeira incursão aproximadamente às 5:00 e reavaliação por volta de 7:00. [jdGuide] O marco atua como estábulo. Faça população, alimento e ouro para cavaleiros, além de madeira para a arquearia e defesa. Quando Joana ainda está a pé, não faça o grupo montado atravessar o mapa a toda velocidade sem ela e depois ordenar que a heroína alcance sozinha o inimigo. Organize grupos separados e ponto de encontro. Se o explorador revela duas lanças protegendo ouro e outras duas em bagas, procure madeira ou pressione a coleta à distância. Se há muitos lanceiros, produza arqueiros antes de mais cavaleiros; não tente ganhar experiência perdendo um exército. Depois de causar dano, confira o TC, a posição de Joana e a próxima rota. Incursão boa preserva força para repetir a ameaça."
      ],
      [
        "6. Nível 3: companheiros e a correção de fontes antigas",
        "A forma montada mantém o caminho anterior de arma; a escolha de Jeanne's Champions (Campeões) ou Jeanne's Riders (Cavaleiros leves de Joana) atende necessidades diferentes. Campeões são infantaria pesada especializada contra lanceiros; Riders possuem resistência a ataques à distância e são especialmente úteis para alcançar besteiros. [jdOfficial] A apresentação de lançamento indica produção em fortalezas, mas a nota oficial 12.1.2454 confirma disponibilidade de companheiros em estábulo e quartel. [jdCompanions] Consulte o edifício correspondente após o nível e a escolha; não espere construir fortaleza para liberar produção. Rally Call (convocação) fornece companheiros, enquanto as unidades pagas concorrem por recursos. Se a ameaça principal são lanças, Campeões e arqueiros protegem cavaleiros; se a ameaça são besteiros, Riders podem acessar retaguarda quando não bloqueados. Uma escolha não resolve as duas ameaças automaticamente. Não confunda a era de Castelos com o requisito de nível."
      ],
      [
        "7. Castelos: composição e orçamento, não perseguição",
        "Royal Institute dá acesso a tecnologias de combate, enquanto Guild Hall acumula um recurso escolhido. [jdGuide] Escolha Instituto se consegue financiar a melhoria e utilizá-la em combate; Guild Hall favorece uma rota de renda planejada. Arbalétriers são besteiros especiais úteis contra unidades pesadas; lanceiros próprios protegem esses atiradores contra montados. O guia apresenta custo de algumas unidades em azeite, recurso incompatível com a variante; por isso seus custos de cavaleiros e Arbalétriers não são usados. Para praticar orçamento, suponha cavalaria a 140 alimento e 100 ouro, com tempo de 35 segundos por unidade: um estábulo continuamente ativo exigiria 240 alimento e aproximadamente 171 ouro/min, além de aldeões e apoio. O modelo é hipotético, não ficha. Se não sustenta uma fila, não adicione três estábulos; corrija coleta ou mude composição. Use a heroína para ampliar a força que já existe e não para mascarar produção vazia."
      ],
      [
        "8. Nível 4, bênção e combate tardio",
        "No nível final, Joana recebe forma de pólvora conforme o caminho escolhido e reforça seus companheiros. [jdOfficial] Não é uma condição de vitória independente: proteja a heroína contra foco, lanças e dano especializado, e coordene com cerco e retaguarda. A documentação de suporte atualizada em 12/11/2026 registra que a aparência visual da bênção Strength of Heaven (Força dos Céus) pode desaparecer quando a unidade beneficiada recebe uma melhoria de categoria, mas o efeito permanece. [variantIssues] Não declare perda mecânica com base só no indicador. A Escola de Artilharia apoia cerco real e o Palácio Vermelho favorece defesa; escolha conforme objetivo, não conforme nível da heroína. Se está combatendo em equipe, comunique qual companheiro escolheu e não envie cavaleiros para o mesmo corredor que já tem excesso de unidades pesadas. Mantenha uma saída para Joana e uma força separada protegendo o ouro ou comércio."
      ],
      [
        "9. Como negar experiência sem perder o jogo",
        "Ao enfrentar a variante, lutas pequenas e desfavoráveis podem fortalecer Joana mesmo se a incursão não destrói sua base. A regra é negar lutas ruins, não fugir de todos os combates. Com Ingleses, coloque lanças em ouro e alimento e ataque à distância a escolta exposta; distribua tropas para reduzir a eficiência da área, mantendo apoio mútuo. Com Abássidas, camelos próximos e lanças ajudam contra cavalaria; evite sacrificar tropas para perseguir Joana até sua base. Com Franceses, use cavalaria para ameaçar coleta quando a heroína está lenta ou distante e prepare lanceiros contra cavaleiros rivais. Quando a heroína tem forma de arco, procure proteção dos coletores e não mande lanceiros isolados para perseguir; quando ela usa espada, evite concentrar toda a infantaria no mesmo ponto. Se uma oportunidade segura de eliminá-la surgir, aproveite; se isso exige abandonar mineração e perder a retaguarda, priorize sobreviver e forçar retirada."
      ],
      [
        "10. Exercícios com medidas que não dependem de vitória",
        "Em duas partidas de dez minutos, registre horário da Feudal, nível e forma de Joana nos minutos 5, 7 e 10, aldeões vivos, mortes militares e primeiro recuo bem-sucedido. Em uma tentativa, faça pressão curta e preserve a heroína; na outra, use alvo alternativo quando houver lanças. Compare perdas e acesso ao mapa, sem inferir causalidade universal de duas partidas. Pratique restauração com unidades feridas e confira o indicador de recarga; não tente reproduzir erros corrigidos. Se não possui The Sultans Ascend, treine defesa contra cavalaria com lanças e arqueiros, ou observe uma partida pública de Joana e anote o nível antes e depois de uma luta visível. Isso não equivale a enfrentar a heroína no jogo. A expansão é necessária para selecioná-la, não para jogar contra seus proprietários. [dlcFAQ] O índice Explorer abriu sem atributos detalhados nesta consulta; consulte o cliente para valores e requisitos exatos. [jdData]"
      ]
    ],
    "units": [
      [
        "Joana trabalhadora",
        "Nível 1",
        "150 HP (referência comunitária)",
        "Construção e coleta",
        "Exposição e perda de tempo"
      ],
      [
        "Joana arqueira / mulher de armas",
        "Nível 2",
        "225 HP (referência); armaduras distintas",
        "Dano à distância / dano em área",
        "Foco e isolamento"
      ],
      [
        "Cavaleiro Real",
        "Feudal",
        "Verificar custo e tempo no jogo",
        "Incursão, carga, mobilidade",
        "Lanças, camelos e besteiros"
      ],
      [
        "Joana montada",
        "Nível 3",
        "Forma depende de escolha anterior",
        "Apoio móvel e combate",
        "Anticavalaria conforme forma; foco"
      ],
      [
        "Campeão de Joana",
        "Nível 3 e escolha",
        "Infantaria pesada; consultar quartel",
        "Pressionar lanceiros",
        "Besteiros e counters de pesados"
      ],
      [
        "Rider de Joana",
        "Nível 3 e escolha",
        "Cavalaria leve; consultar estábulo",
        "Alcançar besteiros",
        "Lanças e combate corpo a corpo"
      ],
      [
        "Arbalétrier",
        "Castelos",
        "Verificar custo no jogo",
        "Dano contra pesados",
        "Cavalaria e exposição"
      ],
      [
        "Joana com pólvora",
        "Nível 4",
        "Forma depende de caminho escolhido",
        "Apoio tardio a força e cerco",
        "Foco, posição ruim e counters conforme forma"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, ovelhas e scout; Joana constrói edifícios necessários perto do TC.",
        "Não exponha a trabalhadora para explorar."
      ],
      [
        "Trevas",
        "Junte alimento e ouro para Escola de Cavalaria; reserve madeira para apoio.",
        "Adapte trabalhadores quando Joana deixar coleta."
      ],
      [
        "~4:05",
        "Feudal de referência; cavaleiros, forma de Joana quando liberada.",
        "Escolha após identificar defesa inimiga."
      ],
      [
        "~5:00",
        "Primeira incursão de referência; grupos separados e reunião segura.",
        "Ataque alvo aberto e recue antes de lanças."
      ],
      [
        "~7:00",
        "Reavalie pressão; arqueiros ou defesa, depois economia e Castelos se viável.",
        "Não persiga experiência a qualquer custo."
      ],
      [
        "Castelos e depois",
        "Instituto ou Guild Hall, companheiros quando nível permitir e apoio contra armadura.",
        "Coordene produção, cura, recarga e retirada."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Escola de Cavalaria",
        "Produção montada e pressão"
      ],
      [
        "Feudal",
        "Câmara de Comércio",
        "Tecnologias econômicas e comerciantes"
      ],
      [
        "Castelos",
        "Instituto Real",
        "Melhorias e tecnologias de combate"
      ],
      [
        "Castelos",
        "Guild Hall (Salão da Guilda)",
        "Reserva de recurso escolhida"
      ],
      [
        "Imperial",
        "Escola de Artilharia",
        "Cerco real"
      ],
      [
        "Imperial",
        "Palácio Vermelho",
        "Fortificação e defesa"
      ]
    ],
    "adapt": [
      [
        "Lanceiros bloqueiam ouro e bagas",
        "Adicione arqueiros, preserve cavaleiros e escolha outro alvo."
      ],
      [
        "Joana ferida e inimigo perseguindo",
        "Retire a heroína com escolta; reorganize antes de atacar."
      ],
      [
        "Blindados e cavalaria pesada",
        "Arbalétriers protegidos por linha anticavalaria."
      ],
      [
        "Besteiros ameaçam cavaleiros",
        "Riders se escolhidos; flanqueie após remover lanças."
      ],
      [
        "Bênção perde aparência após upgrade",
        "Não confunda falha visual documentada com perda de bônus."
      ],
      [
        "Sem DLC",
        "Observe nível e forma em replay; treine defesa contra incursões com jogo base."
      ]
    ],
    "practice": [
      "Com DLC, faça duas aberturas de dez minutos. Registre níveis de Joana, aldeões, Feudal e primeira incursão; critério: produzir aldeões e retirar Joana de pelo menos uma luta desfavorável.",
      "Pratique Restauração Divina em grupo ferido e observe recarga. Critério: descrever quando usar cura e quando retirar, sem depender de falhas corrigidas.",
      "Escolha Campeões ou Riders segundo composição observada e identifique quartel ou estábulo; compare perdas e reposição antes de afirmar eficácia.",
      "Sem DLC, observe um replay público da variante, anotando nível, forma, escolta e alvos; se não houver replay, pratique dois ataques com cavalaria e duas defesas com lanças e arqueiros como treino transferível."
    ],
    "quiz": [
      [
        "O inimigo protege ouro com muitos lanceiros; você joga de Joana e tem cavaleiros. Qual ação?",
        [
          "Carregar todos com a heroína para acelerar experiência.",
          "Acrescentar arqueiros, avaliar forma à distância e procurar outro alvo ou retirada.",
          "Deixar Joana sozinha lutando para o resto coletar experiência."
        ],
        1,
        "A: lanças são counter e a experiência não paga perdas automaticamente. B: correto, preserve a força e retire a proteção antes da carga. C: a heroína isolada corre risco de morrer e perder tempo de apoio."
      ],
      [
        "Joana chegou ao nível 3 e você escolheu Campeões. O guia antigo diz que só podem ser treinados em fortaleza. O que fazer?",
        [
          "Esperar construir fortaleza sem verificar a árvore.",
          "Consultar o quartel e requisitos atuais, pois a nota 12.1.2454 confirma produção dos companheiros em quartel e estábulo.",
          "Treinar Riders em massa sem considerar a escolha."
        ],
        1,
        "A: segue descrição antiga. B: correto; notas posteriores prevalecem. C: companheiros dependem da escolha e do requisito real."
      ],
      [
        "Você enfrenta Joana e ela se aproxima de um grupo grande de lanceiros com forma de espada e escolta de arqueiros. Qual decisão?",
        [
          "Agrupar todos os lanceiros no mesmo ponto e perseguir a heroína.",
          "Evitar concentração excessiva, proteger coleta e usar apoio à distância; lutar quando a posição for favorável.",
          "Abandonar o ouro mesmo quando poderia defendê-lo."
        ],
        1,
        "A: facilita dano em área e exposição à escolta. B: correto; negue luta favorável sem entregar território gratuitamente. C: retirada pode ser necessária, mas abandonar coleta defensável concede vantagem econômica."
      ]
    ],
    "refs": [
      "jdOfficial",
      "jdGuide",
      "jdCompanions",
      "jdBalance",
      "jdData",
      "variantsBalance",
      "variantIssues",
      "variantIntro",
      "patch",
      "dlcFAQ"
    ]
  }
});

/* v0.7.9: Zhu Xi e Lancaster, revisão documental em 30/11/2026. */
Object.assign(civDeepSources, {
  "zhuOfficial": [
    "Legado de Zhu Xi: apresentação oficial histórica",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/zhu-xis-legacy/"
  ],
  "zhuGuide": [
    "Layla Coach: Zhu Xi, série 17.0, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-zhu-xis-legacy"
  ],
  "zhuData": [
    "Explorer: Legado de Zhu Xi (índice dinâmico)",
    "https://www.aoe4world.com/explorer/civs/zhuxi/"
  ],
  "reworkSixteen": [
    "Notas oficiais 16.1.9737: reformas de Zhu Xi e Lancaster",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-16-1-9737-and-yue-feis-legacy-dlc-release-preview/"
  ],
  "lanOfficial": [
    "Casa de Lancaster: apresentação oficial histórica",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/house-of-lancaster/"
  ],
  "lanGuide": [
    "Layla Coach: Casa de Lancaster, guia comunitário",
    "https://www.laylacoach.com/learn/civs/how-to-play-house-of-lancaster"
  ],
  "lanManor": [
    "Explorer: Manor (resultado indexado; ficha dinâmica incompleta)",
    "https://www.aoe4world.com/explorer/civs/lancaster/buildings/manor"
  ],
  "lanRework": [
    "Notas oficiais 15.1.6970: reforma das propriedades",
    "https://www.ageofempires.com/news/age-of-empires-iv-season-twelve-update-15-1-6970/"
  ],
  "lanLevies": [
    "Notas oficiais 15.2.7380: mobilizações e Lords",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-15-2-7380/"
  ]
});
Object.assign(civDeepGuides, {
  "Legado de Zhu Xi": {
    "name": "Legado de Zhu Xi",
    "summary": "Converta impostos e supervisão em uma força Feudal útil, escolha os marcos pela mecânica reformulada e diversifique o exército quando a armadura adversária limitar os Zhuge Nu.",
    "essential": [
      "Comece com o Oficial Imperial disponível e mantenha o centro urbano (TC) ativo. Zhuge Nu não depende de Song nesta variante.",
      "Jiangnan acumula progresso para exércitos por investimento militar em sua influência; Jardins de Meditação ampliam depósitos, não geram a antiga renda passiva contínua.",
      "Use lanceiros contra cavalaria, Guardas do Palácio como frente e transição contra armadura. Não confunda bônus de Song com os dos Chineses."
    ],
    "sections": [
      [
        "1. A variante não é a civilização chinesa com outro nome",
        "A variante começa com um Oficial Imperial e tem acesso a Guardas do Palácio já na Feudal. [zhuOfficial] O desconto inicial de Tang é associado aos marcos, enquanto a passagem a Song favorece infraestrutura econômica. Zhuge Nu não exige completar Song, e granadeiros também não precisam da dinastia que os habilitaria na civilização original, respeitada a era. [zhuGuide] A escolha mais importante é decidir se a primeira força será produzida antes do segundo marco. Se você possui madeira suficiente para uma arquearia e casas, mas ainda não tem proteção contra cavaleiros, não comprometa alimento e ouro em uma dinastia só porque a interface oferece essa opção. Um iniciante deve aprender primeiro a manter produção e um oficial útil; os sistemas adicionais entram quando a execução básica estiver estável."
      ],
      [
        "2. Impostos: contabilize geração, saldo e recebimento",
        "A nota 16.1.9737 mudou os impostos de depósitos para um cálculo proporcional: 8% dos recursos entregues por aldeões e 4% no caso de barcos de pesca. [reworkSixteen] Assim, em um modelo sem arredondamento, sem limites de imposto acumulado e sem outras fontes, a entrega de 500 recursos por aldeões gera 40 de imposto; por barcos, 20. A geração ainda não significa ouro disponível no estoque: o oficial precisa coletar e entregar a arrecadação. Faça sua rota próxima ao TC ou a um ponto elegível de depósito. Ao avaliar uma falha de renda, distinga depósito ocioso, imposto acumulado e oficial sem rota segura. Um segundo oficial ocupa recursos e possivelmente tempo de produção; não o treine se o primeiro fica ocioso. Quando uma incursão ameaça o coletor, preserve-o e planeje retornar à tarefa assim que possível."
      ],
      [
        "3. Supervisão: capacidade não é produção realizada",
        "O guia de novembro apresenta supervisão militar de +150% de velocidade, e supervisão econômica com acréscimo nominal de 20% nos recursos entregues. [zhuGuide] Confira o indicador e o patch, pois tecnologias podem alterar o efeito. Considere uma unidade hipotética de 20 segundos e custo de 60 alimento e 30 madeira: sem supervisão, três unidades/min consomem 180 alimento e 90 madeira. Se +150% de velocidade se aplicar, o intervalo teórico é 8 segundos, ou 7,5 unidades/min em média, exigindo 450 alimento e 225 madeira por minuto. Isso ignora discretização, atrasos, outras tecnologias e população; não representa o custo de Zhuge Nu. Se a fila para por falta de madeira, o oficial pode ser mais útil no depósito. Antes de construir nova arquearia, verifique se a existente realmente produz o tempo todo."
      ],
      [
        "4. Jiangnan: o sistema de exércitos foi reformulado",
        "Desde 16.1.9737 a Torre Jiangnan deixou de oferecer uma unidade gratuita simplesmente ao construir cada edifício militar. Agora, investimentos em construções e treinamento dentro de sua influência alimentam o progresso de exércitos, com exigências crescentes até doze exércitos. [reworkSixteen] A referência comunitária descreve escolhas de grupos com papéis distintos. [zhuGuide] Não atribua um número fixo de tropas a cada quartel novo nem considere os grupos ilimitados. Planeje a posição do marco de modo que arquearias e quartéis úteis estejam dentro da área sem impedir o movimento de aldeões. Se o rival possui armadura, procure a opção de grupo que ajuda contra pesados quando disponível. Registre o progresso antes e depois de uma construção e de um treinamento; compare com uma estrutura fora da influência para entender o sistema. Não compre unidades inúteis exclusivamente para avançar a barra."
      ],
      [
        "5. Jardins de Meditação: estoque futuro, não renda por minuto",
        "O material oficial de lançamento apresenta renda baseada nos recursos vizinhos, mas o patch 16.1.9737 substituiu esse modelo. Os depósitos próximos crescem gradualmente até 60%, com bônus na conclusão do crescimento e no esgotamento; árvores têm metade da eficácia. [zhuOfficial] [reworkSixteen] Em um depósito hipotético que começa com 1.000 ouro, a expansão máxima de 60% corresponderia a 600 de estoque extra se completada sem outras interferências. Isso não é 600 ouro imediatamente creditado, nem inclui os pagamentos adicionais. Coloque o marco próximo a depósitos que conseguirá manter e efetivamente explorar. Um depósito distante e indefensável pode beneficiar pouco sua estratégia mesmo com grande capacidade teórica. Se você precisa de tropas agora, crescimento gradual de recursos não substitui uma fila militar ativa. Para avaliar o marco em treino, anote a quantidade do depósito, o estoque global e o instante dos bônus separadamente."
      ],
      [
        "6. Dinastias e custo de oportunidade",
        "O guia comunitário lista Tang com desconto de 15% de marcos; trate-o como referência sujeita à versão. [zhuGuide] Em um exemplo com marco-base de 400 alimento e 200 ouro, o desconto nominal daria 340 alimento e 170 ouro, antes de outras regras. Use o custo mostrado pelo cliente, especialmente ao comprar o segundo marco. Song favorece edifícios econômicos, Yuan auxilia a produção militar e Ming beneficia unidades exclusivas, conforme descrição oficial. [zhuOfficial] Não use a taxa de produção de aldeões Song dos Chineses como se fosse desta variante. Uma Vila permite economizar espaço e organizar população, enquanto celeiros e pagodes atendem fases econômicas diferentes. A segunda construção de uma era compete com defesa e avanço seguinte: só faça se o bônus for aplicável ao plano, a coleta estiver protegida e a pressão não exigir recursos imediatos."
      ],
      [
        "7. Abertura agressiva de Jiangnan",
        "A referência comunitária de 21/11 indica Feudal por volta de 3:50 e primeira onda de Zhuge Nu entre 5:30 e 6:00. [zhuGuide] Não é uma build testada pelo projeto. Nas Trevas, mantenha o TC e use o oficial inicial para arrecadar ou supervisionar a coleta conforme a necessidade. Explore ouro e madeira adversários antes de decidir a composição. Após Jiangnan, instale arquearia dentro da influência e reserve madeira para quartel se houver cavalaria. Guardas do Palácio precoces custam 90 alimento e 25 ouro segundo a nota 16.1.9737; o tempo-base informado é 20,5 segundos. [reworkSixteen] Eles absorvem dano e perseguem alvos, mas lanceiros são a proteção especializada contra montados. Se o oponente reúne infantaria pesada, não ataque apenas com rajadas pequenas. Procure recurso exposto ou preserve a força até chegar a uma resposta apropriada."
      ],
      [
        "8. Combate e a transição de Castelos",
        "Zhuge Nu divide dano em projéteis pequenos, portanto a armadura à distância tem grande importância. Contra cavaleiros, posicione lanceiros entre a retaguarda e a rota de carga. Contra homens de armas, evite trocar toda a massa em uma frente blindada; use mobilidade, posição defensiva e besteiros quando disponíveis em Castelos. Ninho de Abelhas e granadeiros punem concentração, mas a escolta precisa impedir acesso de tropas móveis. O guia de Zhu Xi apresenta custos em azeite para Zhuge Nu e Ninho de Abelhas; esse recurso pertence ao sistema bizantino, então os preços não foram usados. [zhuGuide] Mount Lu Academy melhora o trabalho dos oficiais; Shaolin Monastery libera monges de combate, úteis para disputar terreno e relíquias. [zhuOfficial] Se o rival tem besteiros, não faça uma frente exclusivamente de Guardas ou monges; observe o tipo de dano e reorganize."
      ],
      [
        "9. Imperial: a Biblioteca exige escolha",
        "A Biblioteca de Zhu Xi habilita tecnologias exclusivas e a opção Dynastic Protectors, que libera Guarda Imperial e Yuan Raider; a descrição oficial salienta que há um limite de escolhas. [zhuOfficial] O guia comunitário indica duas tecnologias. [zhuGuide] Escolha antes de pesquisar: se o mapa exige alcançar equipamento ou trabalhadores distantes, a mobilidade do Yuan Raider pode ser valiosa; se a necessidade é enfrentar infantaria corpo a corpo, a Guarda Imperial oferece outra abordagem, mas continua vulnerável a anticavalaria. O Templo do Sol oferece modos de melhorias para unidades específicas; leia a categoria e selecione a que atende ao grupo em campo. Não trate Imperial como garantia de vitória. Preserve ouro externo, controle relíquias e mantenha produção de reforços; se não consegue defender o cerco, adie uma batalha decisiva."
      ],
      [
        "10. Enfrentamento e avaliação prática sem DLC",
        "Com Ingleses, proteja arcos longos com lanças e investigue Guardas do Palácio; evite duelo de arcos contra rajadas sem verificar alcance e posição. Com Franceses, cavaleiros podem ameaçar oficiais ou coletores externos, mas não carregue através de lanceiros. Com HRE, use armadura para reduzir o dano de rajadas e prepare resposta a cerco. Se vir Jiangnan, observe estruturas dentro da influência e o primeiro grupo adicional; se vir Jardins, conteste o acesso aos depósitos, não apenas o marco. Com DLC, compare duas partidas desde Trevas, uma com cada marco, anotando primeira força, imposto efetivamente recebido e recursos acessíveis. Sem DLC, observe replay público ou treine defesa contra arqueiros e pressão sobre trabalhadores com civilização base; não rotule esse treino como validação do confronto. O Explorer abriu sem as fichas completas nesta consulta. [zhuData]"
      ]
    ],
    "units": [
      [
        "Oficial Imperial",
        "Trevas",
        "Impostos e supervisão; custo a conferir",
        "Renda e capacidade produtiva",
        "Incursões e ociosidade"
      ],
      [
        "Zhuge Nu",
        "Feudal",
        "Rajadas; sem requisito de Song",
        "Dano contra leves",
        "Armadura e cerco de área"
      ],
      [
        "Guarda do Palácio",
        "Feudal",
        "90 F + 25 O; 20,5 s (nota 16.1.9737)",
        "Frente blindada móvel",
        "Besteiros e dano especializado"
      ],
      [
        "Lanceiro",
        "Trevas / melhorias",
        "Consultar ficha",
        "Anticavalaria",
        "Arqueiros"
      ],
      [
        "Monge Shaolin",
        "Castelos / marco",
        "Religioso de combate",
        "Relíquias e controle local",
        "Foco e dano à distância"
      ],
      [
        "Granadeiro / Ninho de Abelhas",
        "Castelos / requisitos",
        "Dano de área; conferir ficha",
        "Grupos concentrados",
        "Flanqueamento"
      ],
      [
        "Guarda Imperial",
        "Imperial / Dynastic Protectors",
        "Cavalaria pesada",
        "Combate corpo a corpo",
        "Lanças e besteiros"
      ],
      [
        "Yuan Raider",
        "Imperial / Dynastic Protectors",
        "Cavalaria móvel",
        "Incursão e acesso a cerco",
        "Lanças e bloqueio de rotas"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, oficial inicial com tarefa, scout em ovelhas e rotas.",
        "Não duplique oficial sem necessidade."
      ],
      [
        "Trevas",
        "Colete alimento e ouro para Jiangnan; prepare madeira para produção.",
        "Observe ameaça e custo efetivo do marco."
      ],
      [
        "~3:50",
        "Feudal de referência; arquearia dentro da influência e supervisão.",
        "Quartel cedo se há montados."
      ],
      [
        "~5:30–6:00",
        "Primeira onda de referência; escolha alvo exposto.",
        "Retire se há armadura e counters."
      ],
      [
        "Feudal estabilizada",
        "Avalie Jardins e Song ou reserva para Castelos.",
        "Segundo marco só com defesa."
      ],
      [
        "Castelos / Imperial",
        "Diversifique, dispute relíquias e escolha tecnologias relevantes.",
        "Não compre melhorias sem composição que as aproveite."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Torre Jiangnan",
        "Progresso de exércitos por investimento na influência"
      ],
      [
        "Feudal",
        "Jardins de Meditação",
        "Aumento gradual de depósitos e pagamentos condicionais"
      ],
      [
        "Castelos",
        "Academia do Monte Lu",
        "Impostos e melhorias de oficiais"
      ],
      [
        "Castelos",
        "Mosteiro Shaolin",
        "Monges de combate"
      ],
      [
        "Imperial",
        "Templo do Sol",
        "Modos de aprimoramento militar"
      ],
      [
        "Imperial",
        "Biblioteca de Zhu Xi",
        "Escolhas limitadas de tecnologias e unidades"
      ]
    ],
    "adapt": [
      [
        "Cavalaria precoce",
        "Lanças junto a oficiais e arqueiros; preserve rota de retirada."
      ],
      [
        "Infantaria pesada",
        "Reduza produção exclusivamente de Zhuge Nu, prepare transição."
      ],
      [
        "Oficial sem tarefa",
        "Arrecade saldo ou supervisione gargalo verificável."
      ],
      [
        "Jiangnan sem progresso esperado",
        "Confira influência, gasto elegível e limite de exércitos."
      ],
      [
        "Depósito ampliado sob ameaça",
        "Proteja acesso ou realoque; não confunda estoque com renda."
      ],
      [
        "Cerco de área inimigo",
        "Disperse retaguarda e mantenha frente protegida."
      ]
    ],
    "practice": [
      "Com DLC, construa Jiangnan e compare progresso antes e depois de treinar unidades dentro e fora da influência. Critério: explicar o que gera progresso sem recorrer à antiga regra de unidade grátis por prédio.",
      "Compare Jardins em dois locais desde Trevas; anote estoque de dois depósitos, pagamentos e coleta até o minuto 10. Critério: separar estoque adicional de renda recebida.",
      "Treine uma abertura de Jiangnan com TC ativo e retirada de Zhuge Nu diante de armadura; registre primeira força e ociosidade de produção.",
      "Sem DLC, observe replay público e registre marco, oficiais, escolta e transição; alternativamente, treine lanceiros e cavalaria contra arqueiros como habilidade transferível."
    ],
    "quiz": [
      [
        "O inimigo cerca o depósito ampliado pelos Jardins. O que a expansão do estoque garante?",
        [
          "O ouro extra entra integralmente na conta mesmo sem coleta.",
          "O depósito pode conter mais recursos, mas o acesso e os pagamentos condicionais importam.",
          "O marco gera automaticamente o mesmo fluxo contínuo de sua versão inicial."
        ],
        1,
        "A: confunde estoque com liquidez. B: correto, o benefício exige considerar a reforma e o controle do recurso. C: a nota 16.1.9737 retirou a antiga renda por minuto."
      ],
      [
        "Sua arquearia supervisionada está parada por falta de madeira. Qual decisão?",
        [
          "Construir outras duas arquearias.",
          "Manter supervisão e ignorar coleta.",
          "Corrigir o fluxo de madeira e usar o oficial em tarefa útil até financiar a fila."
        ],
        2,
        "A: capacidade adicional não resolve falta de insumo. B: supervisão sem fila é improdutiva. C: correto, resolva o gargalo de recursos."
      ],
      [
        "O rival começa a usar homens de armas contra Zhuge Nu. Qual resposta?",
        [
          "Aumentar exclusivamente a mesma unidade.",
          "Preservar o grupo para alvos leves, investigar armadura e preparar resposta adequada.",
          "Ativar Song porque isso automaticamente ignora armadura."
        ],
        1,
        "A: rajadas sofrem com armadura. B: correto, adapte a composição. C: dinastia não elimina essa interação."
      ]
    ],
    "refs": [
      "zhuOfficial",
      "zhuGuide",
      "zhuData",
      "reworkSixteen",
      "patch"
    ]
  },
  "Casa de Lancaster": {
    "name": "Casa de Lancaster",
    "summary": "Posicione propriedades onde trabalhadores realmente permanecem, use mobilizações para sobreviver ao investimento econômico e organize tropas conforme os bônus das fortalezas.",
    "essential": [
      "Propriedades têm renda-base e benefício por aldeões próximos; a aura não acumula com propriedades sobrepostas.",
      "Mobilizações do Castelo de Lancaster custam recursos e recebem desconto por propriedade ativa; não são tropas gratuitas instantâneas por avançar.",
      "Yeomen e Hobelars substituem arqueiros e cavaleiros leves; Demilancers e Earl's Guards têm sinergia com fortalezas. Reserve defesa antes de expandir."
    ],
    "sections": [
      [
        "1. Uma economia diferente da inglesa",
        "A Casa de Lancaster, variante dos Ingleses da expansão Knights of Cross and Rose, combina propriedades senhoriais (Manors), mobilizações e fortificações com benefícios militares. [lanOfficial] Não importe automaticamente a abertura inglesa de fazendas e arcos longos: Yeomen e Hobelars mudam a composição e a coleta inicial de ovelhas recebe incentivo. O guia comunitário cita +20% de velocidade de coleta de ovelhas e quatro ovelhas geradas ao construir TC. [lanGuide] Confira o cliente. Uma abertura econômica só é útil quando sua defesa consegue proteger a próxima fonte de alimento. Pense na propriedade como investimento territorial, não como razão para abandonar a produção de tropas. O primeiro objetivo é manter trabalhadores vivos enquanto a infraestrutura começa a gerar renda."
      ],
      [
        "2. Reforma dos Manors: presença real de aldeões",
        "A versão 15.1.6970 alterou o funcionamento das propriedades: a renda-base passou a 30 alimento e 10 madeira por minuto e a aura passou a acrescentar 4 alimento e 2 madeira por aldeão próximo por minuto, sem acumular com outras propriedades. A construção tornou-se depósito para todos os recursos. [lanRework] O resultado indexado do Explorer coincide com 4/2, mas o guia comunitário informa 3/2; a abertura direta do Explorer não disponibilizou a ficha inteira. [lanManor] [lanGuide] Use o 4/2 como parâmetro histórico explicitamente datado, não como confirmação independente do cliente 17.0. Uma propriedade vazia mantém renda-base, mas não aproveita o mesmo potencial de outra junto à coleta. Verifique a área de influência antes de construir. Evite duas propriedades cobrindo exatamente os mesmos trabalhadores se a intenção é multiplicar a aura; ela não acumula."
      ],
      [
        "3. Modelo econômico por recurso, sem equivalência artificial",
        "A nota 16.1.9737 reduziu o custo da propriedade para 175 madeira e 100 pedra. [reworkSixteen] No modelo da versão 15.1, oito aldeões continuamente na aura produziriam 62 alimento e 26 madeira/min incluindo a base. Com a taxa alternativa 3/2 do guia, seriam 54 alimento e 26 madeira/min. Em cinco minutos, os dois cenários dão 310 ou 270 alimento e 130 madeira, sem tecnologias, interrupções ou arredondamento. Se todos os oito se afastarem, resta a base de 30 e 10. A 26 madeira/min seriam cerca de 6,73 minutos para repor 175 madeira bruta, mas a pedra não foi reposta e não contabilizamos tempo de construção nem custo de oportunidade; não é amortização integral. Use o cálculo para comparar locais, não para dizer que toda propriedade se paga em um intervalo fixo. Antes de gastar pedra, confira se o segundo TC ou uma defesa resolve um problema mais urgente."
      ],
      [
        "4. Castelo de Lancaster e mobilização: quantidade e preço",
        "A versão 15.2.7380 substituiu o ganho de unidades adicionais por Manor por desconto de 50 no custo das mobilizações para cada propriedade ativa. [lanLevies] A versão 16.1.9737 aumentou a primeira mobilização para cinco Demilancers, a seguinte para doze Yeomen e o programa tardio para dez Demilancers, dez Yeomen e dez Earl's Guards. [reworkSixteen] Esses números descrevem as notas, não um teste de disponibilidade na versão atual. O custo-base histórico de Muster the Nobles era 250 alimento e 250 ouro em 15.2; duas propriedades representariam redução nominal de 100 recursos segundo a regra documentada, mas confirme a distribuição, limites, custo final e requisitos no painel. Não chame as unidades de gratuitas nem conte com sua presença logo após avançar. Reserve a mobilização para uma ação que seu exército consiga sustentar; se a base está ameaçada, a defesa costuma valer mais que uma incursão longa."
      ],
      [
        "5. Yeoman e Hobelar: controle de alcance e mobilidade",
        "Yeoman substitui o arqueiro e possui alcance elevado e habilidade de disparo sincronizado, útil contra grupos leves. [lanOfficial] O guia indica custo de 50 alimento e 45 madeira, alcance 6 e bônus de dano contra infantaria leve corpo a corpo e pólvora leve; confira a era e tecnologias. [lanGuide] Hobelar substitui a cavalaria leve e a referência indica 75 alimento e 20 ouro, com bônus contra tropas à distância e cerco. Assim, oito Yeomen e quatro Hobelars, pelos custos de referência, exigiriam 700 alimento, 360 madeira e 80 ouro, sem aldeões, edifícios ou melhorias. O cálculo mostra que renda de Manors não resolve automaticamente ouro. Se o inimigo mistura cavaleiros e lanças, deixe seus Yeomen protegidos e use Hobelars somente onde a rota de acesso estiver aberta. Evite perseguir arqueiros através de uma linha anticavalaria."
      ],
      [
        "6. Fortalezas, Demilancers e Earl's Guards",
        "A documentação descreve infantaria pesada fortalecida por Keeps (fortalezas). [lanOfficial] Demilancers são montados pesados com carga e dano associado a fortificações, não cavaleiros reais comuns. O guia alerta para seu baixo dano sem o bônus pertinente. [lanGuide] Verifique o indicador da tecnologia House Unified e a quantidade de fortalezas que contribuem antes de concluir que uma posição ou distância ativa o bônus; não presuma que é uma aura local igual à rede inglesa. Earl's Guards têm ataque com adaga e são treináveis, além das concessões de fortalezas. A nota 16.1.9737 reduziu custo para 90 alimento e 20 ouro, tempo para 20,5 segundos e aumentou o intervalo da adaga para 17 segundos. [reworkSixteen] A referência comunitária rotula o custo como gratuito; prefira a distinção entre treinamento pago e concessão. Contra pesados, prepare besteiros, não apenas Earl's Guards."
      ],
      [
        "7. Abbey of Kings e Lords: alternativa de sustentação",
        "A Abadia dos Reis favorece recuperação fora de combate e permite ordenar Lords of Lancaster, infantaria pesada que aumenta a vida de aliados próximos, limitada a quatro segundo a apresentação oficial. [lanOfficial] A nota 15.2.7380 informa redução de vida e dano dos Lords em todas as eras. [lanLevies] O guia exibe vida diferente para o Lord; não fixe um único valor sem confirmar a ficha e a era. Um bônus hipotético de 5% sobre dez unidades de 100 HP acrescenta 50 pontos de vida máxima no conjunto se todas forem elegíveis. Se só quatro estão em alcance, o valor seria 20, sem considerar regras de cura ou acumulação; não é atributo confirmado. Use o Lord com a força que se beneficia do efeito e preserve a rota de retirada para recuperação. Escolher Abadia significa não escolher Castelo de Lancaster nessa transição; não planeje mobilização do Castelo e Lords como se viessem juntos."
      ],
      [
        "8. Abertura e janela de vulnerabilidade",
        "A referência comunitária propõe Feudal em 4:07, segundo TC e propriedade, com Torre Branca em 8:30; destaca minutos 5 a 7 como janela de risco. [lanGuide] Trate a rota como hipótese exigente, não ordem universal. Desde Trevas, use scout para buscar ovelhas, localizar pedra e identificar produção inimiga. Se vê dois estábulos ou arquearias, reserve defesa antes de separar trabalhadores para pedra. Construa segundo TC onde o alimento e a madeira sejam defendíveis; uma propriedade próxima a coletores pode apoiar a transição, mas não substitui as duas filas de aldeões. Quando o inimigo investe em aríetes, defenda com tropas apropriadas e use trabalhadores apenas quando há cobertura. Se a janela de risco não passou, não avance para Castelos só para alcançar 8:30. Registre minuto da primeira força, perdas e ociosidade de ambos os TCs."
      ],
      [
        "9. Castelos e Imperial: posição ou tecnologia",
        "Torre Branca conta como fortaleza e o guia descreve três Earl's Guards concedidos. King's College oferece tecnologias exclusivas e desconto de pesquisa elevado a 20% na versão 16.1.9737. [lanGuide] [reworkSixteen] Em exemplo hipotético, pesquisar quatro tecnologias de custo nominal 200 recursos com 20% de desconto poupa 160 recursos totais, distribuídos nas respectivas moedas; não é renda por minuto. Se sua economia está sob pressão e precisa de posição, Torre Branca pode ser mais útil que desconto futuro. Na Imperial, Berkshire Palace favorece controle defensivo de área; Wynguard Palace permite financiar batalhões. Verifique custo, composição e tempo de cada pacote no cliente. Não invista em fortaleza sem capacidade de defendê-la durante construção. Se o rival muda para cerco de longo alcance, use visão, contra-cerco e mobilidade com escolta."
      ],
      [
        "10. Como enfrentar Lancaster e medir a reforma",
        "Investigue pedra, madeira e localização dos Manors. Ameaçar trabalhadores próximos reduz a contribuição variável mesmo sem destruir o edifício; não sacrifique toda a força diante de flechas de propriedade protegida. De Ingleses, use arcos longos para negar coleta quando houver distância segura e prepare lanças contra Hobelars. De Franceses, combine cavaleiros com arqueiros e escolha coletores fora da cobertura; não carregue lanças. De HRE, use frente blindada quando apropriada, mas prepare resposta a besteiros e cerco. Se Lancaster estabilizou, conteste recursos externos em vez de tentar invadir uma posição fortificada sem equipamento. Com DLC, compare uma propriedade vazia com outra junto a oito aldeões, sem sobreposição e sem tecnologias, e anote incremento em alimento e madeira. Sem DLC, observe replay público ou pratique pressão sobre expansão de um adversário base; o exercício transferível não valida o confronto. Nenhuma taxa de vitória é prometida."
      ]
    ],
    "units": [
      [
        "Yeoman",
        "Feudal",
        "50 F + 45 M (referência comunitária)",
        "Infantaria leve à distância",
        "Montados e blindados"
      ],
      [
        "Hobelar",
        "Feudal",
        "75 F + 20 O (referência comunitária)",
        "Incursão; anti-retaguarda e cerco",
        "Lanças e camelos"
      ],
      [
        "Earl's Guard",
        "Feudal / requisitos",
        "90 F + 20 O; 20,5 s (nota 16.1.9737)",
        "Frente blindada e adaga",
        "Besteiros"
      ],
      [
        "Demilancer",
        "Mobilização / requisitos",
        "Consultar versão e forma de obtenção",
        "Carga e sinergia com fortificações",
        "Lanças e besteiros"
      ],
      [
        "Lord of Lancaster",
        "Abadia / requisitos",
        "Limite 4 (apresentação oficial)",
        "Apoio à vida de aliados",
        "Foco e isolamento"
      ],
      [
        "Besteiro",
        "Castelos",
        "Consultar ficha",
        "Antiarmadura",
        "Cavalaria e Hobelars adversários"
      ],
      [
        "Lanceiro",
        "Trevas / melhorias",
        "Consultar ficha",
        "Proteger coleta e retaguarda",
        "Arqueiros"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, ovelhas e scout; madeira e ouro para avanço.",
        "Localize pedra e opções defensivas."
      ],
      [
        "~4:07",
        "Castelo de Lancaster de referência; confira mobilização e custo.",
        "Se pressão detectada, faça defesa antes de TC."
      ],
      [
        "~5:00–7:00",
        "Janela de observação: proteja coleta e investimento.",
        "Não envie toda força para longe."
      ],
      [
        "Após estabilizar",
        "Manor junto a trabalhadores e segundo TC se financiável.",
        "Evite aura sobreposta e ociosidade de TC."
      ],
      [
        "~8:30 ou depois",
        "Torre Branca de referência, se seguro; alternativa King's College.",
        "Hora do marco não substitui exército."
      ],
      [
        "Imperial",
        "Escolha Berkshire ou Wynguard segundo posição e reposição.",
        "Defenda Manors, ouro e cerco."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Castelo de Lancaster",
        "Mobilizações e proteção das propriedades"
      ],
      [
        "Feudal",
        "Abadia dos Reis",
        "Lords e recuperação"
      ],
      [
        "Castelos",
        "Torre Branca",
        "Fortaleza e concessão de guardas"
      ],
      [
        "Castelos",
        "King's College",
        "Tecnologias e desconto"
      ],
      [
        "Imperial",
        "Berkshire Palace",
        "Defesa territorial"
      ],
      [
        "Imperial",
        "Wynguard Palace",
        "Batalhões de composição distinta"
      ]
    ],
    "adapt": [
      [
        "Inimigo prepara rush",
        "Adie pedra e expansão; lanceiros ou Yeomen conforme ameaça."
      ],
      [
        "Manor vazio",
        "Realocar coleta se seguro ou priorizar propriedade futura em outro local."
      ],
      [
        "Massa de blindados",
        "Prepare besteiros e proteção; Yeomen contra leves."
      ],
      [
        "Inimigo usa aríetes",
        "Hobelars ou tropas corpo a corpo com escolta; não atravesse lanças."
      ],
      [
        "Mobilização indisponível",
        "Confira custo, era, limite e propriedades ativas; use produção regular."
      ],
      [
        "Fortaleza ameaçada por cerco",
        "Use visão e contracerco; preserve rotas para mobilidade."
      ]
    ],
    "practice": [
      "Com DLC, compare dois Manors isolados, um vazio e outro com oito aldeões próximos; registre estoque em intervalos de 60 segundos, controlando depósitos comuns e tecnologias. Critério: distinguir renda-base e contribuição variável e verificar divergência 3/2 ou 4/2.",
      "Em duas partidas desde Trevas, compare segundo TC cedo e produção defensiva antes de expansão. Registre aldeões vivos, ociosidade e primeira força aos 6 e 10 min; explique a decisão.",
      "Observe preço e quantidade de mobilização antes e depois de uma propriedade ativa, sem inferir custo de versões antigas. Critério: distinguir concessão gratuita, unidade treinada e mobilização paga.",
      "Sem DLC, observe replay de Lancaster e anote marco, trabalhadores próximos a propriedades e primeira pressão; alternativamente, treine negação de coleta externa contra civilização base."
    ],
    "quiz": [
      [
        "Duas propriedades cobrem os mesmos oito aldeões. A contribuição variável duplica?",
        [
          "Sim, toda aura de edifício acumula.",
          "Não, a nota da reforma especifica ausência de acumulação; procure outro grupo de trabalhadores.",
          "Sim, se os aldeões estiverem em dois tipos de recurso."
        ],
        1,
        "A: contraria a regra documentada. B: correto, a renda-base de cada prédio é distinta da aura. C: o tipo de recurso não justifica duplicar a aura."
      ],
      [
        "O adversário chega com cavalaria e você está juntando pedra para outra propriedade. Qual decisão?",
        [
          "Terminar todas as propriedades antes de fazer tropas.",
          "Recuar coletores ameaçados, produzir lanças e reavaliar a expansão após defender.",
          "Produzir exclusivamente Yeomen, pois têm alcance."
        ],
        1,
        "A: retorno depende de sobreviver. B: correto, defesa resolve o problema imediato. C: alcance não substitui proteção anticavalaria."
      ],
      [
        "Um guia diz que cada Manor acrescenta Demilancers grátis à primeira mobilização. Como interpretar?",
        [
          "Adotar como regra atual sem conferir.",
          "Ignorar o Castelo de Lancaster por completo.",
          "Consultar o painel e a reforma de 15.2.7380: desconto por Manor ativo substituiu a quantidade adicional."
        ],
        2,
        "A: reproduz mecânica anterior. B: descarta uma ferramenta útil. C: correto, confira também o aumento posterior do tamanho do grupo."
      ]
    ],
    "refs": [
      "lanOfficial",
      "lanGuide",
      "lanManor",
      "lanRework",
      "lanLevies",
      "reworkSixteen",
      "patch"
    ]
  }
});

/* v0.8.0: Templários e Sengoku, revisão documental em 30/11/2026. */
Object.assign(civDeepSources, {
  "templarOfficial": [
    "Cavaleiros Templários: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/knights-templar/"
  ],
  "templarGuide": [
    "Layla Coach: Templários, 21/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/civs/how-to-play-knights-templar"
  ],
  "templarData": [
    "Explorer: Templários, descrição indexada; abertura dinâmica incompleta",
    "https://www.aoe4world.com/explorer/civs/templar/"
  ],
  "templarTree": [
    "AoE4 Helper: árvore templária; versão exata não indicada",
    "https://www.aoe4.club/en/civs/templar"
  ],
  "sengokuOfficial": [
    "Sengoku Daimyo: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/sengoku-daimyo/"
  ],
  "sengokuGuide": [
    "Layla Coach: Sengoku, 21/11/2026, série 17.0",
    "https://www.laylacoach.com/pt/learn/civs/how-to-play-sengoku-daimyo"
  ],
  "sengokuData": [
    "Explorer: Sengoku, índice dinâmico sem atributos completos",
    "https://www.aoe4world.com/explorer/civs/sengoku/"
  ],
  "sengokuTree": [
    "AoE4 Helper: árvore Sengoku; versão exata não indicada",
    "https://www.aoe4.club/en/civs/sengoku"
  ],
  "rosterOfficial": [
    "Catálogo oficial das 25 civilizações e expansões",
    "https://www.ageofempires.com/civilizations/"
  ]
});
Object.assign(civDeepGuides, {
  "Cavaleiros Templários": {
    "name": "Cavaleiros Templários",
    "summary": "Escolha comendas para resolver ameaças concretas, use peregrinos como economia dependente do mapa e transforme fortificações em posições produtivas, não investimentos isolados.",
    "essential": [
      "Avance pelo centro urbano capital escolhendo uma comenda por transição. O desbloqueio é permanente; não conte com todas as nove unidades em uma partida.",
      "Proteja a rota dos peregrinos, mantenha mineração alternativa e não confunda peregrinação com captura de local sagrado.",
      "Fortalezas estão disponíveis na Feudal, mas custam 350 ouro e 650 pedra na série 17.0. Invista somente se conseguir protegê-las e usar a posição."
    ],
    "sections": [
      [
        "1. Uma estratégia construída em três escolhas",
        "Os Templários são uma variante francesa de Knights of Cross and Rose, com avanço pelo centro urbano (TC) e comendas que liberam unidades e bônus. [templarOfficial] Você toma apenas três decisões de avanço, uma em cada transição. Não é possível escolher um pacote de cada comenda na mesma era. Antes de clicar, localize a produção rival, conte tropas presentes e escreva qual problema deseja resolver. A escolha de uma unidade não significa que ela já está em campo: ainda é preciso reservar alimento, madeira ou ouro e construir produção. Não copie uma abertura francesa esperando a Escola de Cavalaria ou a mesma economia de aldeões. Durante a pesquisa de avanço, observe a fila do TC capital e registre qualquer interrupção real de aldeões; não suponha que o mecanismo se comporta como um marco convencional construído por trabalhadores."
      ],
      [
        "2. Madeira, alimento e o orçamento de abertura",
        "Lenhadores depositam madeira automaticamente e geram alimento associado à coleta, permitindo trabalhar sem serraria para depósito. [templarData] O benefício não dispensa casas, produção ou fonte alimentar alternativa. As notas 17.0 reduziram o acréscimo de velocidade de coleta de madeira de +20% para +15% em cada uma das etapas Castelos e Imperial, sem alterar nessa nota as etapas anteriores. [patch] Não interprete esses incrementos como taxa líquida. Para entender a relação, imagine 12 trabalhadores que conseguem 35 madeira/min cada e uma conversão alimentar hipotética de 20%: o fluxo seria 420 madeira e 84 alimento/min. Se quatro forem obrigados a fugir durante todo o minuto, o fluxo do grupo cai para 280 e 56. Ignore outras tarefas e modificadores no modelo. Uma linha de madeira ameaçada pode comprometer dois recursos simultaneamente; posicione defesa também ali, não apenas na mina."
      ],
      [
        "3. Peregrinos: renda condicional, não comércio automático",
        "Safe Passage (Passagem Segura) habilita peregrinação na Feudal; os grupos saem da capital e seguem ao local sagrado selecionado. A descrição indexada indica intervalo de 60 segundos e quantidade acrescida por fortalezas ativas, até dez. [templarData] O ouro depende de chegadas e distância. Não confunda entrega de peregrino com capturar o local mediante religioso; são operações distintas. Planeje observação da rota e um grupo de escolta antes de depender da receita. Exemplo hipotético: uma jornada renderia 180 ouro, com uma chegada por minuto após o deslocamento inicial. Se duas de cinco chegadas previstas falharem, entram 540 em vez de 900 ouro, perda de 360 no orçamento. Não é valor real de peregrinação. Um caminho longo vulnerável pode render menos que outro seguro. Mantenha mineradores quando precisar de ouro previsível para a próxima era. O comércio terrestre normal não existe, mas Veneza libera o Venetian Trader na Imperial; não generalize a ausência de comércio para toda partida."
      ],
      [
        "4. Feudal: três comendas, três respostas",
        "Hospitalários liberam infantaria pesada com cura e favorecem sobrevivência civil; França libera Chevalier Confrere, cavalaria pesada que se beneficia de outras unidades pesadas montadas próximas; Antioquia libera Serjeants, que arremessam machados com dano corpo a corpo. [templarTree] Na atualização 17.0, o bônus hospitalário de movimento dos trabalhadores caiu de 10% a 8% e o de vida de 30% a 25%. [patch] A decisão não é escolher a melhor unidade isoladamente. Contra pressão econômica móvel, a resistência civil pode ajudar, mas não substitui lanças. Contra um rival investindo em arqueiros sem proteção, França oferece uma resposta móvel. Antioquia permite formar defesa sólida com lanças; a armadura corpo a corpo de Serjeants não implica a mesma proteção contra flechas. Ao enfrentar a variante, confirme a unidade desbloqueada antes de produzir seu counter (contramedida)."
      ],
      [
        "5. Abertura e expansão com força disponível",
        "O guia comunitário apresenta Antioquia com Feudal em 4:00, dois TCs e duas linhas de quartel por volta de 6:40, seguida de Castelos em 10:05; a rota hospitalária de um TC tem meta Feudal de 3:20. [templarGuide] São alvos de roteiros distintos, não medições próprias. Use o intervalo entre 4 e 7 minutos para observar se a expansão é defensável. Se o rival investiu em duas estruturas militares, reserve defesa e atrase pedra ou segundo TC. Se a base inimiga está aberta, pressione coleta com uma força que ainda permite defender os peregrinos. Em duas partidas iguais, compare aldeões vivos, tempo de primeira tropa, ouro entregue e TC ocioso; quem chega à terceira era antes mas não pode financiar a primeira força pode perder a iniciativa. Não tome os horários como obrigação de sacrificar exército."
      ],
      [
        "6. Fortalezas: retorno espacial e custo por recurso",
        "Fortalezas substituem Keeps, contam como marcos e podem ser destruídas integralmente. A nota 17.0 elevou o custo de 300 ouro e 600 pedra a 350 ouro e 650 pedra. [patch] A descrição indexada informa +15% de alcance para unidades à distância próximas e benefício às muralhas de pedra na influência. [templarData] Em uma aproximação geométrica, alcance 6 passaria a 6,9 quadrículas antes de regras e arredondamentos. Isso pode criar espaço para disparar primeiro, mas não é invulnerabilidade. Compare dois locais: junto à rota e mineração, ou isolado diante da base inimiga. Se o segundo não pode ser defendido enquanto constrói, prefira o primeiro ou adie. Num orçamento com coleta líquida hipotética de 100 pedra/min, só a pedra exigiria 6,5 minutos partindo de zero, além do ouro e construção. Não trate uma fortaleza precoce como compra barata; mantenha tropas e cerco suficientes para aproveitar seu alcance."
      ],
      [
        "7. Castelos: cobertura das fraquezas reais",
        "As opções são Império Angevino (Heavy Spearman), República de Gênova (Genoese Crossbowman) e Reino de Castela (Genitour). O primeiro favorece estruturas defensivas e defesa contra cavalaria; Gênova combina arqueiros de besta especializados em infantaria corpo a corpo com vantagem de peregrinação; Castela favorece luta nas proximidades de locais sagrados e unidades montadas de tiro contra tropas à distância. [templarTree] Se o rival tem massa de arqueiros, Genitour permite atacar a retaguarda sem recorrer apenas a unidades caras em ouro. Se a ameaça são cavaleiros, lanças pesadas podem consolidar posição. Contra infantaria pesada, considere besteiros genoveses ou comuns conforme disponibilidade. O Templar Brother é cavalaria pesada de linha própria: seis unidades ao custo de referência comunitário de 120 alimento e 140 ouro exigem 720 e 840. [templarGuide] Se o ouro está ameaçado, não comprometa toda reposição em montados. Proteja a força cara com escolta contra lanças."
      ],
      [
        "8. Imperial: equipamento e especialização final",
        "Polônia libera Szlachta, cavalaria voltada a resistir dano à distância; Ordem Teutônica libera infantaria pesada que cresce em combate e reduz armadura inimiga; Veneza libera Condottiero, galé e comerciante exclusivos. [templarData] Não confunda Condottiero com unidade leve: 17.0 corrigiu sua interação com dano contra pesados. [patch] Sem linha convencional de pólvora, a civilização apoia ruptura de estruturas em trabucos e outros equipamentos disponíveis. [templarOfficial] Não envie trabucos sem visão e escolta. Se as forças inimigas dominam o campo aberto, uma posição fortificada pode proteger equipamento, mas procure resposta a contra-cerco. Se a ameaça é massa de besteiros, não escolha Teutônicos apenas pela quantidade de vida; observe a eficiência do dano especializado. A comenda final deve complementar as duas anteriores e a economia restante, não repetir o mesmo papel com unidades mais caras."
      ],
      [
        "9. Como enfrentar Templários com o jogo base",
        "Descubra o caminho entre TC capital e local sagrado. Se puder ameaçá-lo sem entrar em alcance de fortaleza ou perder seu próprio ouro, faça uma incursão curta. A negação de renda pode ser mais valiosa que atacar a muralha. De Ingleses, arcos longos protegem posição contra infantaria de pouca armadura à distância e lanças cobrem montados; confira se a fortaleza estende alcance dos adversários. De Franceses, não carregue através de Heavy Spearmen; ataque recursos e peregrinação quando estiverem desprotegidos. De Abássidas, use camelos e lanças contra montados, mas reavalie se aparecem Genoese Crossbowmen. Em Castelos, dispute relíquias e rotas externas. Se a primeira pressão falhar, mantenha mapa e prepare cerco em vez de insistir frontalmente. Desde 17.0, Shinobi não sabotam o TC capital templário; essa restrição específica importa para quem usa Japoneses ou a variante. [patch]"
      ],
      [
        "10. Treino com critérios observáveis",
        "Com expansão, compare duas aberturas com as mesmas condições: Antioquia defensiva e Hospitalários com incursão curta. Registre primeira força, aldeões vivos, três chegadas de peregrinos e o momento em que o ouro falta. Em outra tentativa, escolha Castela ou Gênova conforme alvo e registre quantos soldados da força respondem a ele. Se não possui DLC, observe replay público compatível com a versão: identifique comenda pelas tropas, rota de peregrinação e primeira fortaleza. Sem replay, treine pressão sobre renda externa contra civilização disponível e marque a atividade como transferível. [dlcFAQ] O Explorer direto não revelou todos os atributos e a descrição indexada pode anteceder o patch; prevalecem as notas oficiais nas divergências. Nenhum teste de partidas ou replay foi realizado pelo projeto. O critério de domínio é explicar duas escolhas possíveis com motivo verificável, não ganhar a partida a qualquer custo."
      ]
    ],
    "units": [
      [
        "Serjeant",
        "Feudal / Antioquia",
        "Machados com dano corpo a corpo; conferir ficha",
        "Frente e pressão",
        "Arqueiros e antiarmadura"
      ],
      [
        "Hospitaller Knight",
        "Feudal / Hospitalários",
        "Infantaria pesada com cura",
        "Sustentação de força",
        "Besteiros e foco"
      ],
      [
        "Chevalier Confrere",
        "Feudal / França",
        "Cavalaria pesada de grupo",
        "Incursões",
        "Lanças e camelos"
      ],
      [
        "Templar Brother",
        "Castelos / requisitos",
        "120 F + 140 O; 38 s (referência)",
        "Cavalaria pesada",
        "Lanças, besteiros, camelos"
      ],
      [
        "Heavy Spearman",
        "Castelos / Angevino",
        "Lanceiro blindado",
        "Anticavalaria",
        "Ataque à distância e antiarmadura"
      ],
      [
        "Genoese Crossbowman",
        "Castelos / Gênova",
        "Bônus contra infantaria corpo a corpo",
        "Dano especializado",
        "Montados com acesso"
      ],
      [
        "Genitour",
        "Castelos / Castela",
        "Montado de tiro, sem ouro (referência)",
        "Anti-retaguarda",
        "Lanças e bloqueio"
      ],
      [
        "Szlachta / Teutonic Knight / Condottiero",
        "Imperial / comenda respectiva",
        "Consultar custo e requisitos",
        "Especialização final",
        "Counter conforme classe"
      ],
      [
        "Peregrino",
        "Feudal / Passagem Segura",
        "Entrega de ouro por jornada",
        "Economia de mapa",
        "Interrupção de rota"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC, scout, alimento e madeira; localize ouro e locais sagrados.",
        "Planeje rota defendível."
      ],
      [
        "Trevas",
        "Reserve avanço e escolha comenda conforme scouting.",
        "Confira a fila de aldeões durante a pesquisa."
      ],
      [
        "~4:00",
        "Feudal de referência Antioquia; quartel e Passagem Segura quando viável.",
        "Alternativa Hospitalários ~3:20 é outro roteiro."
      ],
      [
        "~4:30–6:40",
        "Se seguro, segundo TC e duas linhas de produção; caso contrário defenda primeiro.",
        "Escolte peregrinos e não abandone mineração."
      ],
      [
        "~10:05",
        "Castelos de referência; Castela contra massa à distância, alternativas conforme rival.",
        "Financie a primeira força antes do avanço."
      ],
      [
        "Depois",
        "Fortaleza útil e cerco; Imperial conforme lacuna.",
        "Não presuma acesso às nove comendas."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Hospitalários / França / Antioquia",
        "Cura e resistência / cavalaria / infantaria"
      ],
      [
        "Castelos",
        "Império Angevino / Gênova / Castela",
        "Defesa e lanças / besteiros e peregrinos / Genitours"
      ],
      [
        "Imperial",
        "Polônia / Ordem Teutônica / Veneza",
        "Cavalaria / infantaria pesada / Condottiero e comércio"
      ],
      [
        "Feudal em diante",
        "Fortaleza",
        "Marco destrutível, posição e peregrinação"
      ],
      [
        "Todas as eras",
        "TC capital (sede templária)",
        "Avanços e origem de peregrinos"
      ]
    ],
    "adapt": [
      [
        "Rota de peregrinos contestada",
        "Mude objetivo se disponível, escolte e reforce mineração."
      ],
      [
        "Cavalaria precoce",
        "Lanças locais e proteção de madeira e ouro."
      ],
      [
        "Massa de arqueiros",
        "Genitour em Castelos se escolhido; não exponha infantaria sem apoio."
      ],
      [
        "Fortaleza sem cobertura",
        "Adie investimento ou escolha posição defensável."
      ],
      [
        "Ouro curto",
        "Produção de apoio compatível e fonte alternativa."
      ],
      [
        "Pressão com cerco",
        "Proteja retaguarda e use mobilidade ou contra-cerco."
      ]
    ],
    "practice": [
      "Com DLC, compare Antioquia e Hospitalários em duas aberturas desde Trevas; registre avanço, primeira tropa, aldeões vivos, três entregas de peregrinos e perdas. Critério: justificar escolha e retirada.",
      "Selecione dois locais sagrados em tentativas comparáveis e registre distância, ouro recebido e chegadas perdidas; não confunda renda teórica com saldo real. Critério: escolher rota pela segurança e rendimento observado.",
      "Construa fortaleza em partida personalizada, compare alcance indicado dentro e fora da influência para uma unidade elegível e anote custo por recurso. Critério: explicar o que a posição protege.",
      "Sem DLC, observe replay público templário ou treine incursões contra coleta externa usando uma civilização base; identifique claramente a atividade transferível."
    ],
    "quiz": [
      [
        "Você tem 350 ouro e 650 pedra, mas o adversário aproxima aríetes e sua defesa não está pronta. Qual decisão?",
        [
          "Construir fortaleza avançada porque os recursos já estão reservados.",
          "Priorizar defesa e escolher uma posição protegida ou adiar a fortaleza.",
          "Gastar tudo em uma segunda expansão econômica."
        ],
        1,
        "A: ter o custo não garante sobrevivência da construção. B: correto, posição e exército justificam o investimento. C: aumenta vulnerabilidade sem resolver o ataque."
      ],
      [
        "Você escolheu Antioquia e enfrenta arqueiros em Castelos. Qual alternativa é coerente?",
        [
          "Contar com Hospitalários e Chevaliers desbloqueados na mesma Feudal.",
          "Escolher Castela se a necessidade for Genitours e manter proteção contra lanças.",
          "Produzir exclusivamente Serjeants porque a armadura corpo a corpo protege de flechas."
        ],
        1,
        "A: comendas são escolhas exclusivas por era. B: correto, a nova unidade complementa a escolha anterior. C: confunde armadura corpo a corpo com armadura à distância."
      ],
      [
        "Seu ouro de peregrinos cai, apesar de o número de grupos enviados continuar igual. O que investigar?",
        [
          "Somente o número de peregrinos que partem.",
          "Chegadas, rota, distância e interrupções; mantenha mineração se necessário.",
          "Assumir que capturar local sagrado resolve toda peregrinação."
        ],
        1,
        "A: partidas não equivalem a entregas. B: correto, a renda depende de completar jornadas. C: captura e peregrinação são mecanismos distintos."
      ]
    ],
    "refs": [
      "templarOfficial",
      "templarGuide",
      "templarData",
      "templarTree",
      "patch",
      "dlcFAQ",
      "rosterOfficial"
    ]
  },
  "Sengoku Daimyo": {
    "name": "Sengoku Daimyo",
    "summary": "Proteja a cadeia Yatai–Matsuri, selecione clãs de acordo com as classes de unidade que realmente produz e aproveite reforços, auras e tecnologias sem abandonar a economia.",
    "essential": [
      "Yatai gera alimento sem consumir as fontes próximas e envia comerciantes ao Matsuri; defenda tanto o trabalhador quanto sua rota.",
      "Hojo fortalece infantaria corpo a corpo, Takeda cavalaria e Oda infantaria à distância. Feudos têm custo e influência; não compre todos os bônus simultaneamente.",
      "Use Daimyo com tropas compatíveis, preserve o grupo, e confira o requisito de levas. Os marcos, a religião e a economia não são iguais aos Japoneses."
    ],
    "sections": [
      [
        "1. O que o jogador precisa controlar",
        "Sengoku Daimyo pertence a Dynasties of the East e organiza seu exército em torno de três clãs. [sengokuOfficial] A economia inicial tem uma cadeia de alimento com Yatai e Matsuri que exige espaço e proteção, enquanto os feudos militares determinam especialização. Escolha um objetivo simples para os primeiros dez minutos: manter aldeões, sobreviver e construir uma composição com apenas um clã principal. Não tente realizar incursão de cavalaria, gerenciar três grupos de Yatai e comprar várias tecnologias antes de dominar o TC (centro urbano). Contra Sengoku, identificar só o marco de avanço é insuficiente; observe também feudos, posicionamento econômico e a primeira força. A variante não utiliza as mesmas melhorias de TC e estandartes dos Japoneses; consulte a árvore própria."
      ],
      [
        "2. Yatai: produção sem esgotar a fonte não significa renda instantânea",
        "Yatai trabalha perto de fontes alimentares sem consumir o estoque e envia um comerciante de alimento ao Matsuri depois de acumular quantidade suficiente. [sengokuOfficial] A atualização 17.0 reduziu esse requisito de 250 para 215 alimento. [patch] Em uma simulação hipotética de acúmulo de 50 alimento/min, sem outras modificações, o tempo para atingir o limite seria 5 minutos antes e 4,3 minutos após a mudança: 42 segundos de diferença, sem contar deslocamento. Não é a taxa real de coleta nem prova de entrega; o jogador precisa observar o indicador e a chegada. Antes de comprar outro Yatai, veja se os existentes estão perto de fontes elegíveis e se o caminho ao Matsuri é seguro. Uma fonte abundante no meio do mapa pode ser pior que duas protegidas perto da base, especialmente contra cavalaria. Se o scout detecta agressão, desloque a unidade cedo, não quando a rota já está bloqueada."
      ],
      [
        "3. Matsuri, casas e forjas: faça o layout servir à coleta",
        "A entrega aumenta benefícios do festival para trabalhadores próximos. A forja serve de depósito de ouro e pedra e combina melhorias militares; a casa de fazenda fornece população e depósito alimentar. [sengokuTree] Posicione Matsuri onde uma quantidade útil de trabalhadores possa permanecer sem congestionamento, e evite que o caminho dos comerciantes atravesse a zona mais exposta. O guia comunitário recomenda o Matsuri perto da madeira e informa custo de 100 madeira; também informa 125 madeira por Yatai. [sengokuGuide] Usando essas referências, Matsuri mais três Yatai consomem 475 madeira antes de casas, quartel e arquearia. Se você não consegue construir defesa com o saldo restante, comece com menos Yatai. Mineração de ouro também produz pedra adicional e vice-versa; confira o saldo de pedra antes de deslocar muitos trabalhadores. Não presuma uma quantidade fixa de pedra por viagem sem confirmar a ficha."
      ],
      [
        "4. Os feudos Hojo, Takeda e Oda",
        "Cada feudo concede influência e benefícios de clã, com níveis e tecnologias condicionados ao apoio escolhido. [sengokuOfficial] No 17.1 os três níveis de Daimyo Estate custam, respectivamente, 100, 200 e 400 de madeira e a mesma quantidade de pedra. [auditPatch] Adquirir os três por esses preços nominais soma 700 de cada recurso, sem tropas; não use o antigo custo uniforme indicado na árvore histórica. Confirme a progressão efetiva exibida antes de construir. Hojo é uma rota de quartel: Samurai Bow permite ataque periódico à distância dos Naginata Samurai; com apoio suficiente, tropas de quartel treinadas na influência podem ganhar deflexão. Takeda oferece tecnologias de movimento e arma Odachi para Samurai Montado, útil contra infantaria. Oda beneficia Yumi e desbloqueia tecnologias de pólvora e Ozutsu precoce. Não trate a escolha como obrigação de fazer uma única classe até o fim: mesmo Oda precisa de lanças quando há cavalaria. Verifique a influência antes de colocar produção; construir quartel do outro lado do mapa pode desperdiçar o benefício. Leia os limites de feudos e requisitos de nível no cliente antes de comprar mais um."
      ],
      [
        "5. Daimyo e levas: presença útil, não sacrifício automático",
        "Cada feudo permite recrutar um Daimyo montado que aumenta velocidade de ataque das unidades próximas; sua queda também tem efeito sobre a força. [sengokuOfficial] Não sacrifique o herói só para ativar esse efeito. Suponha uma aura hipotética de +20% de velocidade sobre dez arqueiros que disparam a cada 2 segundos. A cadência teórica cairia a 1,67 s por ataque; se metade do grupo está fora da aura, o total médio de disparos por segundo seria 5,5 em vez de 5 sem aura, não 6. O modelo ignora recarga discreta, movimento, armadura e demais bônus; não representa o percentual real. Em treino, mova um grupo para dentro e fora do alcance e observe a indicação, mantendo o Daimyo protegido contra lanças. As levas são reforços sem preço unitário normal quando atendidas as condições de clã. Não as contabilize antes de aparecerem, nem misture o custo da unidade paga com o da leva."
      ],
      [
        "6. Rota de Oda e orçamento de Yumi",
        "O guia de 21/11 propõe Feudal em cerca de 2:50 com Ryokan ou Koka, e feudo Oda com produção de Yumi ao redor de 5:00. [sengokuGuide] Use as horas apenas como janelas de observação; o plano não foi testado. Prepare Matsuri, coleta e população, e mantenha Yatai do seu lado do mapa. Ryokan favorece recuperação entre combates; Koka oferece reconhecimento e ferramentas de emboscada. Se a ameaça precoce vem de lanceiros, considere quartel e a melhoria corpo a corpo acessível nas Trevas; se o scout encontra montados, priorize proteção anticavalaria. Yumi custa 30 alimento e 35 madeira, com 13 s de treinamento na referência comunitária. Uma arquearia sem modificadores exigiria cerca de 138 alimento e 162 madeira/min em média se nunca parar; duas exigiriam o dobro. Essa conta não inclui aldeões, casas, feudos ou bônus de velocidade. Se a madeira não sustenta a fila, não acrescente outra arquearia apenas porque o clã melhora a classe."
      ],
      [
        "7. Rotas Hojo e Takeda: não confunda alvos",
        "Kanabo Samurai causa dano adicional proporcional à vida máxima do alvo, com referência comunitária de 6%. [sengokuGuide] Em um exemplo usando essa taxa, contra 300 HP máximos seriam 18 de dano bônus antes de outras regras; contra 100 HP, 6. Não equivale ao dano final, não mede eficácia contra toda cavalaria e não substitui lanças. Hojo pode ajudar a consolidar uma frente, mas infantaria pesada continua vulnerável a besteiros. Takeda valoriza movimento e combate montado: use Yari Cavalry contra cavalaria quando a composição permitir e Samurai Montado para pressionar alvos acessíveis. Confira a classe e o bônus das unidades observadas antes de escolher. Um adversário com muitas lanças exige apoio à distância ou alvos alternativos. Se joga Hojo e o rival evita contato, não persiga toda cavalaria com infantaria lenta; proteja recursos e force luta por objetivo."
      ],
      [
        "8. Castelos: ouro ou sustentação de combate",
        "Sake Brewery produz esteiras Toko-Koji nas quais trabalhadores geram ouro, oferecendo opção de economia quando mineração externa está contestada. Temple of Equality favorece a linha budista de Ikko-ikki. [sengokuGuide] Não trate a cervejaria como fonte automática sem trabalhadores. O monge guerreiro cura aliados próximos ao acertar inimigos, não por cura direcionada convencional. [sengokuOfficial] Uma força de monges isolada pode sofrer fogo à distância antes de chegar ao alvo; use uma linha de frente e posição favorável. A escolha de Castelos deve considerar primeira unidade disponível, controle de relíquias e acesso ao ouro. Se optar por cervejaria mas não tiver trabalhadores disponíveis para operá-la, a renda teórica não resolve a fila. Se optar por templo, não dependa de cura em batalha que não consegue alcançar. Contra exército blindado, confira opções antiarmadura do elenco e tecnologias, sem importar automaticamente Onna-Musha dos Japoneses."
      ],
      [
        "9. Oda na Imperial e a diferença entre dois marcos",
        "Sword Hunt Statue favorece Daimyo e reforços; Castle of the Crow consolida fortalezas e cerco. [sengokuGuide] A nota 17.0 esclarece que o bônus do Castle of the Crow se aplica apenas ao cerco à distância, não a qualquer unidade. O Early Ozutsu recebeu 140 HP, 24 de dano-base e 80 de bônus contra edifícios na mesma série. [patch] Não adicione dano-base e bônus para prever golpes contra todos os alvos: edifício e unidade têm regras distintas. Oda também pode habilitar escudo estacionário para Tanegashima Ashigaru. [sengokuTree] Se o rival tem cerco de área, espalhe atiradores em vez de formar um bloco imóvel; se precisa mover o grupo, avalie a perda temporária do benefício de posição. Escolha fortificações somente se consegue protegê-las e financiar cerco à distância; a estátua não cria recursos para substituir todas as perdas."
      ],
      [
        "10. Como enfrentá-los e medir aprendizado",
        "Localize Matsuri, Yatai e primeira estrutura de clã. De Franceses, cavalaria ameaça comerciantes e coletores em rota aberta, mas precisa evitar Yari e lanças. De Ingleses, arcos longos com lanças podem contestar posições; adapte quando surgirem unidades pesadas Hojo ou equipamento Oda. De Mongóis, incursões podem negar entregas sem atacar o prédio protegido, mas preservação do próprio Ovoo e economia é essencial. Se detectar Oda, prepare resposta aos atiradores; Takeda exige defesa local contra montados; Hojo exige antiarmadura quando aplicável. Não persiga Daimyo a qualquer custo: observe a aura e a força real. Sem DLC, observe replay público ou treine negação de rotas com civilização base. [dlcFAQ] Se possui DLC, compare dois clãs em partidas com configurações iguais e registre primeira leva, posição do Daimyo e sobrevivência dos Yatai. O Explorer abriu sem fichas completas; não atribuímos resultados de teste à consulta. [sengokuData]"
      ]
    ],
    "units": [
      [
        "Yatai",
        "Trevas / Matsuri",
        "125 M (referência); envio a 215 F (17.0)",
        "Geração de alimento",
        "Incursão e rota bloqueada"
      ],
      [
        "Yumi Ashigaru",
        "Feudal",
        "30 F + 35 M; 13 s (referência)",
        "Dano contra leves",
        "Cavalaria, armadura"
      ],
      [
        "Daimyo",
        "Feudal / feudo",
        "Montado pesado; limite por feudo",
        "Aura e combate",
        "Lanças, foco e isolamento"
      ],
      [
        "Kanabo Samurai",
        "Feudal / requisitos",
        "Dano associado à vida máxima",
        "Dano contra alvos resistentes",
        "Besteiros e distância"
      ],
      [
        "Yari Cavalry",
        "Feudal / requisitos",
        "Cavalaria anticavalaria",
        "Interceptação",
        "Lanças e tiro"
      ],
      [
        "Naginata Samurai",
        "Consultar era",
        "Infantaria; arco por tecnologia Hojo",
        "Frente e apoio",
        "Antiarmadura"
      ],
      [
        "Samurai Montado",
        "Castelos",
        "Odachi por tecnologia Takeda",
        "Mobilidade e pressão",
        "Lanças, besteiros"
      ],
      [
        "Ikko-ikki",
        "Castelos",
        "Cura por ataque, não direcionada",
        "Sustentação local",
        "Foco à distância"
      ],
      [
        "Tanegashima Ashigaru / Early Ozutsu",
        "Castelos / requisitos Oda",
        "Early Ozutsu: 140 HP, 24 dano-base (17.0)",
        "Pólvora e pressão de estruturas",
        "Acesso à retaguarda e cerco"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC, scout, alimento; posicione Matsuri para servir à coleta.",
        "Não deixe caminhos expostos."
      ],
      [
        "Trevas",
        "Treine Yatai conforme orçamento, mantenha madeira e população.",
        "Se houver rush, adie investimento e faça defesa."
      ],
      [
        "~2:50",
        "Feudal de referência Ryokan ou Koka.",
        "Escolha conforme mapa e ameaça."
      ],
      [
        "~5:00",
        "Feudo Oda e Yumi de referência; Takeda ou Hojo como rotas alternativas.",
        "Lanças antes de sair se houver montados."
      ],
      [
        "Após estabilizar",
        "Proteja comerciantes e escolha segundo TC ou Castelos.",
        "Evite gastar pedra em feudos sem produção útil."
      ],
      [
        "Castelos / Imperial",
        "Cervejaria ou templo, depois estátua ou fortaleza.",
        "Use levas, cerco e aura de forma coordenada."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Ryokan",
        "Recuperação e infraestrutura"
      ],
      [
        "Feudal",
        "Koka Township",
        "Informação e emboscada"
      ],
      [
        "Feudal em diante",
        "Feudos Hojo / Takeda / Oda",
        "Especialização e Daimyo"
      ],
      [
        "Castelos",
        "Sake Brewery",
        "Ouro com trabalhadores"
      ],
      [
        "Castelos",
        "Temple of Equality",
        "Linha Ikko-ikki"
      ],
      [
        "Imperial",
        "Sword Hunt Statue",
        "Daimyo e levas"
      ],
      [
        "Imperial",
        "Castle of the Crow",
        "Fortalezas e cerco à distância"
      ]
    ],
    "adapt": [
      [
        "Yatai ameaçado",
        "Realoque antes de perder rota; deixe escolta e ajuste comida."
      ],
      [
        "Cavalaria inimiga",
        "Lanças e proteção das arquearias; Yari quando apropriado."
      ],
      [
        "Oda contra blindados",
        "Não repita Yumi exclusivamente; prepare resposta de era e classe."
      ],
      [
        "Hojo contra força móvel",
        "Proteja objetivos e recursos, evite perseguição inútil."
      ],
      [
        "Takeda contra lanças",
        "Adicione apoio à distância e ataque outra rota."
      ],
      [
        "Daimyo fora do grupo",
        "Reagrupe antes de lutar; não o envie sozinho."
      ],
      [
        "Cerco de área rival",
        "Disperse retaguarda e preserve acesso de força móvel."
      ]
    ],
    "practice": [
      "Com DLC, compare dois Yatai em locais com fontes diferentes e rota semelhante; anote momento em que atingem 215, hora de envio e entrega, e mudanças do Matsuri. Critério: separar acúmulo e chegada.",
      "Compare Oda com Hojo ou Takeda em duas partidas desde Trevas; registre clã, quantidade de feudos, primeira leva, custo das tropas pagas e sobrevivência dos Yatai aos 10 min. Critério: explicar investimento e ameaça.",
      "Posicione Daimyo junto e fora de um grupo; confira aura visível e retire o herói de uma luta contra lanças. Critério: usar apoio sem sacrificar unidade.",
      "Sem DLC, observe replay público Sengoku e identifique feudos, rota de comerciantes e composição. Sem replay, treine proteção de coleta externa com civilização base e registre como habilidade transferível."
    ],
    "quiz": [
      [
        "Um Yatai atingiu o requisito de 215 alimento e enviou um comerciante. O que ainda deve ser verificado?",
        [
          "Nada, toda entrega já entrou no estoque.",
          "A rota e chegada ao Matsuri, pois envio e entrega não são a mesma coisa.",
          "Se uma fortaleza templária está ativa."
        ],
        1,
        "A: confunde etapas distintas da economia. B: correto, proteção da cadeia importa. C: mistura sistemas de civilizações diferentes."
      ],
      [
        "Você escolheu Oda e o inimigo revela vários cavaleiros. Qual resposta?",
        [
          "Produzir somente Yumi para aproveitar o bônus do clã.",
          "Adicionar lanceiros em proteção local e usar Yumi contra alvos apropriados.",
          "Construir mais feudos sem produzir tropas."
        ],
        1,
        "A: bônus não elimina o counter. B: correto, composição complementa especialização. C: investimento não resolve ameaça imediata."
      ],
      [
        "Você joga com Castle of the Crow e pretende reforçar o alcance de aríetes. Qual interpretação?",
        [
          "O bônus se aplica automaticamente a todo cerco.",
          "O bônus é para cerco à distância, conforme esclarecimento 17.0; confira o equipamento elegível.",
          "O marco aumenta alcance de todos os aldeões."
        ],
        1,
        "A: generaliza indevidamente. B: correto, leia a classe antes de planejar. C: não tem relação com o efeito documentado."
      ]
    ],
    "refs": [
      "sengokuOfficial",
      "sengokuGuide",
      "sengokuData",
      "sengokuTree",
      "patch",
      "dlcFAQ",
      "rosterOfficial"
    ]
  }
});

/* v0.8.1: Tughlaq e Jin; revisão documental em 30/11/2026. */
Object.assign(civDeepSources, {
  "tugOfficial": [
    "Tughlaq: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/tughlaq-dynasty/"
  ],
  "tugGuide": [
    "Layla Coach: Tughlaq, série 17.0, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-tughlaq-dynasty"
  ],
  "tugData": [
    "Explorer: Tughlaq; índice dinâmico incompleto",
    "https://www.aoe4world.com/explorer/civs/tughlaq"
  ],
  "tugBalance": [
    "Notas oficiais 15.3.8338: Hisar, fortes e elefantes",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-15-3-8338/"
  ],
  "tugJinBalance": [
    "Notas oficiais 16.2.10604: balistas, desconto e pastagens",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-16-2-10475/"
  ],
  "jinOfficial": [
    "Jin: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/jin-dynasty/"
  ],
  "jinGuide": [
    "Layla Coach: Jin, série 17.0, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-jin-dynasty"
  ],
  "jinData": [
    "Explorer: Jin; índice dinâmico incompleto",
    "https://www.aoe4world.com/explorer/civs/jindynasty"
  ],
  "jinVillager": [
    "AoE4 Helper: aldeão montado, ficha e histórico",
    "https://www.aoe4.club/en/civs/jindynasty/units/mounted-villager"
  ],
  "jinTree": [
    "AoE4 Helper: árvore Jin; versão exata não indicada",
    "https://www.aoe4.club/en/civs/jindynasty"
  ],
  "jinMinor": [
    "Notas oficiais 16.1.10056: Mohe e Bed Crossbow",
    "https://www.ageofempires.com/news/age-of-empires-iv-minor-patch-16-1-10056/"
  ]
});
Object.assign(civDeepGuides, {
  "Dinastia Tughlaq": {
    "name": "Dinastia Tughlaq",
    "summary": "Use elefantes trabalhadores para reduzir deslocamentos, governe regiões com fortes posicionados sobre recursos e combine elefantes especializados com infantaria em vez de concentrar toda a economia em uma unidade.",
    "essential": [
      "Elefantes trabalhadores são depósitos móveis, não substitutos dos aldeões. Reposicione-os quando o recurso acabar ou a coleta estiver ameaçada.",
      "Pesquisas rápidas custam recursos: não confunda Tughlaq com tecnologias gratuitas de Déli. Escolha governador e fortificação conforme necessidade concreta.",
      "Raider substitui cavaleiro leve; Healer cura e combate; Ballista substitui Springald. Use escolta e controle de população; não trate todos os elefantes como unidades equivalentes."
    ],
    "sections": [
      [
        "1. Identidade e primeira tarefa",
        "Tughlaq é a variante de Déli de Dynasties of the East. Seu sistema troca depósitos convencionais por logística móvel, pesquisas gratuitas por pesquisas caras e rápidas, e fortalezas convencionais por fortes Tughlaqabad com governadores. [tugOfficial] Para começar, concentre-se em manter aldeões saindo do centro urbano (TC), manter os depósitos perto dos coletores e proteger alimento. Na prática, a civilização recompensa ajustes frequentes de posição: quando o grupo de lenhadores abre uma nova frente, mova o elefante para reduzir a caminhada, não deixe o depósito no ponto inicial por hábito. O scout deve informar onde ficam cervos, bagas, pedra e a primeira produção adversária. Não use a abertura de Déli sem adaptar pesquisa e logística."
      ],
      [
        "2. Elefante trabalhador e tempo efetivo de coleta",
        "O Worker Elephant recebe todos os tipos de recursos e proporciona bônus de depósito. A referência comunitária informa 25 alimento e 50 madeira por unidade e 500 HP (pontos de vida); confira no cliente. [tugGuide] Suponha um ciclo hipotético de 30 segundos, com 20 coletando e 10 caminhando e depositando. Se reposicionar o elefante reduzir os 10 segundos a 4, o ciclo cai a 24 segundos, permitindo 2,5 ciclos/min em vez de 2: aumento de 25% em entregas, antes de qualquer bônus de recurso. Não é uma medição da civilização. Acompanhe aldeões sem tarefa após mover o elefante; uma mudança mal executada pode anular a vantagem. Não agrupe todo o alimento externo num único depósito exposto a cavaleiros. A nota 16.2.10604 retirou o bônus Elephant Economics dos barcos de pesca; não extrapole bônus terrestre à água. [tugJinBalance]"
      ],
      [
        "3. Alimento e pesquisa são gargalos diferentes",
        "O guia comunitário informa coleta de bagas 30% mais rápida e capacidade de carga adicional de três, sem acesso a javalis. [tugGuide] Planeje a segunda fonte antes de esgotar a primeira. A pesquisa econômica ocorre rapidamente mediante pagamento; isso favorece comprar melhorias perto de uma ação importante, mas uma melhoria cara pode impedir o primeiro elefante. Exemplo hipotético: uma tecnologia de 240 recursos que aumenta renda líquida em 48/min levaria cinco minutos para recuperar o valor nominal, ignorando moedas diferentes e ociosidade. Se o investimento expõe a base no próximo minuto, a vantagem futura não resolve o problema. Em combate, compre primeiro a melhoria que afeta o grupo presente: armadura à distância pode importar contra arqueiros, enquanto dano corpo a corpo não ajuda seus arqueiros. Evite acumular ouro sem decidir se ele financia avanço, pesquisa ou tropas."
      ],
      [
        "4. Fortes: localização antes de governador",
        "O Tughlaqabad Fort substitui a fortaleza comum, está disponível na Feudal e admite melhorias sucessivas de defesa e benefício do governador. [tugOfficial] A referência comunitária apresenta custo de 400 pedra e tempo-base de 135 s. [tugGuide] A atualização 15.3 reduziu custos de Shahi Walls para 250 pedra, Red Brick Bastions para 75 ouro e 275 pedra, e Fort Benefactor para 50 ouro e 200 pedra. [tugBalance] São valores históricos documentados; confirme os finais no painel. Mesmo sem melhorias, 400 pedra a 80 pedra/min hipotéticos consomem cinco minutos de coleta, sem construção. Uma fortificação sobre ouro e bagas defendíveis pode preservar economia e servir de depósito logístico com elefantes produzidos ali. Uma fortificação isolada, sem unidades e sem visão, pode morrer durante construção. Antes de avançar uma região, calcule como retirar os trabalhadores se surgirem aríetes."
      ],
      [
        "5. Governadores e escolha de retorno",
        "A apresentação oficial confirma seis governadores, com até quatro níveis; Ajmer recruta Amir Warriors que não consomem população e se especializam em defender fortes. [tugOfficial] O problema central é escolher efeito que sua economia consegue utilizar. Separe benefícios de defesa, alimentação, produção militar, produção econômica, religião e pesquisa. Se o painel oferece aceleração de TC mas a fila já para por falta de alimento, esse bônus pode render pouco. Se há desconto de tecnologias e pretende pesquisar várias, estime a economia antes de investir no próximo nível. Não atribua a todos os governadores a mesma influência local: confira se a descrição exige edifícios próximos, unidades produzidas numa área ou efeito global. Não confirme percentuais ou tabelas completas dos seis governadores por memória, pois as fichas dinâmicas não foram recuperadas. [tugData] Em treino, compare dois fortes de mesmo nível com escolhas distintas, registrando efeito realizado, não apenas o texto do bônus."
      ],
      [
        "6. Feudal: escolher Dome ou Tower",
        "Dome of the Faith antecipa Healer Elephants e oferece desconto nos religiosos e elefantes curadores; Tower of Victory fortalece elefantes produzidos dentro da influência. O guia de 21/11 indica desconto de 65 ouro no Dome e +20% de velocidade de ataque na Tower. [tugGuide] Use como referência comunitária, não misture os benefícios. Na abertura agressiva, a meta de Feudal é 4:20 com Dome e pressão por volta de 6:00. Mantenha lanceiros ao lado do Healer, que cura dois aliados e recebe benefício de ataque com infantaria próxima. [tugOfficial] Se o inimigo apresenta muitos arqueiros, recue antes de ficar cercado: o Healer é lento e sua armadura à distância não é o ponto forte. Se preferir Tower, coloque produção elegível dentro da influência e prepare Raider Elephants. Não construa simultaneamente forte, segundo TC e várias tropas sem estimar pedra, ouro e comida."
      ],
      [
        "7. Composição por classe de elefante",
        "O Raider é cavalaria leve, substitui o Horseman e usa atropelamento; aproveite-o contra retaguardas e equipamento quando existe passagem. Não atravesse lanças apoiadas só por possuir ataque em área. Healer é apoio religioso montado de combate, não unidade para perseguir inimigos. Ballista é cerco montado que substitui Springald e atinge múltiplos alvos alinhados. [tugOfficial] A nota 16.2.10604 reduziu o preço de Ballista para 250 alimento e 350 ouro, com 40 s de produção. [tugJinBalance] Dois exigem 500 alimento, 700 ouro e seis espaços populacionais, pois o 17.1 reduziu o custo de quatro para três por unidade. [auditPatch] Isso é investimento de apoio: proteja-os com infantaria e escolha ângulo contra grupos compactos. War Elephant é opção contra cavalaria e estruturas segundo a referência; o custo em azeite publicado na tabela comunitária não é compatível com Tughlaq, então não é utilizado. [tugGuide] Confirme as etiquetas de classe e atributos para escolher counters."
      ],
      [
        "8. Castelos e Imperial: fortalecer o que sobrevive",
        "Compound of the Defender libera a quarta melhoria do governador; o desconto de pedra passou de 25% a 35% no 17.1. [auditPatch] Aplicando 35% hipoteticamente a um forte elegível de 400 pedra, ele passaria a 260, economia de 140 pedra; confirme quais edifícios e melhorias entram na regra. House of Learning oferece tecnologias específicas para elefantes e infantaria, com reduções de custo registradas em 15.3. [tugBalance] Escolha se precisa dos benefícios militares e pode pagá-los. Na Imperial, Hisar Academy passou a gerar 70 alimento e 70 ouro por governador ativo, por minuto segundo o guia. Três ativos equivalem a 210 de cada por minuto se mantidos; perder um reduz o fluxo. Palace of the Sultan oferece escolha imediata de governador no nível quatro. [tugOfficial] Prefira renda prolongada quando os fortes são seguros ou benefício imediato quando uma necessidade militar decide a partida."
      ],
      [
        "9. Enfrentar Tughlaq usando jogo base",
        "Observe elefantes trabalhadores e a próxima fonte de alimento. De Franceses, pressione coletores em duas direções e use arqueiros para retirar lanças, sem enfrentar War Elephants apenas com cavaleiros. De Ingleses, use arcos longos para desgastar Healers de baixa armadura à distância e lanceiros para proteger contra Raiders; recue antes de elefantes alcançarem a retaguarda. De Abássidas, combine lanças e camelos conforme a etiqueta do inimigo e prepare besteiros contra pesados. Não faça ataque frontal contra fortificações já preparadas sem cerco. Em vez disso, negue pedra externa e ameace regiões fora dos fortes. Se não conseguiu atrasar o desenvolvimento, proteja economia, diversifique e dispute relíquias. A prioridade é limitar os recursos que sustentam elefantes caros e evitar enfrentar o conjunto no terreno escolhido pelo inimigo."
      ],
      [
        "10. Aprender com e sem a expansão",
        "Com DLC, compare a coleta de dois grupos equivalentes por dois minutos com depósito próximo e distante, controlando tipo de recurso e número de aldeões. Em outra sessão, observe custo do forte e efeito de dois governadores; não conte o benefício antes de entrar em funcionamento. Teste uma abertura Dome e outra Tower com a mesma IA, anotando quando surge a primeira força utilizável, tempo de TC parado e perdas. Sem a expansão, ainda é possível enfrentar a civilização conforme o FAQ oficial. [dlcFAQ] Observe replay público compatível com a versão, se disponível, ou pratique retirada de lanceiros e arqueiros diante de cavalaria com jogo base; identifique essa atividade como transferível. O projeto não executou partidas nem replays e as fichas do Explorer abriram incompletas; a validação no cliente permanece necessária."
      ]
    ],
    "units": [
      [
        "Worker Elephant",
        "Trevas",
        "25 F + 50 M; 500 HP (referência)",
        "Depósito móvel universal",
        "Incursões e caminhada improdutiva"
      ],
      [
        "Raider Elephant",
        "Feudal",
        "180 F + 40 M (referência)",
        "Cavalaria leve; atropelamento",
        "Lanças, muros"
      ],
      [
        "Healer Elephant",
        "Castelos / Feudal com Dome",
        "120 F + 220 O antes de desconto (17.1)",
        "Cura dupla e combate com infantaria",
        "Arqueiros em massa, besteiros"
      ],
      [
        "Ballista Elephant",
        "Castelos",
        "250 F + 350 O; 40 s (16.2); 3 população (17.1)",
        "Cerco de linha contra infantaria",
        "Lanças e antiarmadura com acesso"
      ],
      [
        "War Elephant",
        "Castelos",
        "Custo omitido por inconsistência",
        "Anticavalaria e estruturas",
        "Lanças, besteiros"
      ],
      [
        "Amir Warrior",
        "Forte / Ajmer",
        "Concessão; sem população",
        "Defesa local",
        "Dano especializado contra pesados"
      ],
      [
        "Imam",
        "Castelos / requisitos",
        "Consultar ficha",
        "Relíquias, cura e locais sagrados",
        "Isolamento e foco"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo; scout busca alimento; reposicione depósito junto à coleta.",
        "Planeje reserva alimentar."
      ],
      [
        "~2:10",
        "Decisão entre Dome e Tower; reserve recursos e população.",
        "Se houver pressão, prepare quartel."
      ],
      [
        "~4:20",
        "Feudal de referência Dome; treine Healer e escolta.",
        "Tower é outra rota, não benefício cumulativo."
      ],
      [
        "~6:00",
        "Pressão curta se favorável; observe arqueiros e proteja própria coleta.",
        "Não force simultaneamente expansão e forte."
      ],
      [
        "Após defesa",
        "Forte e governador conforme necessidade; segundo TC se financiável.",
        "Reveja pedra, ouro e produção."
      ],
      [
        "Castelos / Imperial",
        "Escolha melhorias do forte ou House; Ballista com proteção; Hisar ou Palace.",
        "Retire apoio antes de perder a linha."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Dome of the Faith",
        "Healer precoce e desconto"
      ],
      [
        "Feudal",
        "Tower of Victory",
        "Velocidade de ataque de elefantes elegíveis"
      ],
      [
        "Feudal em diante",
        "Tughlaqabad Fort",
        "Governador, defesa e melhorias"
      ],
      [
        "Castelos",
        "Compound of the Defender",
        "Desconto de pedra e quarto nível de governador"
      ],
      [
        "Castelos",
        "House of Learning",
        "Tecnologias exclusivas"
      ],
      [
        "Imperial",
        "Hisar Academy",
        "Renda por governador ativo"
      ],
      [
        "Imperial",
        "Palace of the Sultan",
        "Governador de nível quatro imediato"
      ]
    ],
    "adapt": [
      [
        "Depósito distante",
        "Realoque elefante e confira tarefas de aldeões."
      ],
      [
        "Muitos arqueiros contra Healer",
        "Recue com escolta e prepare Raiders se a linha de lanças permitir."
      ],
      [
        "Forte ameaçado durante construção",
        "Retire trabalhadores e defenda antes de retomar."
      ],
      [
        "Pouca comida para TC",
        "Adie pesquisa e governador de produção; resolva renda."
      ],
      [
        "Infantaria pesada concentrada",
        "Ballista com ângulo e escolta, besteiros conforme árvore."
      ],
      [
        "Ouro insuficiente",
        "Reduza elefantes pesados; preserve composição e nova fonte."
      ]
    ],
    "practice": [
      "Com DLC, compare dois intervalos de coleta com o mesmo grupo e fonte, alterando só distância ao depósito. Registre entregas e recursos; critério: explicar tempo de caminhada e bônus separadamente.",
      "Compare dois governadores de mesmo nível e anote custo, efeito no painel e uso real em 3 minutos. Critério: justificar qual resolve um gargalo.",
      "Faça duas aberturas desde Trevas, Dome e Tower; anote Feudal, primeira força, aldeões vivos e custo da expansão. Retire Healer antes de sofrer foco de arqueiros.",
      "Sem DLC, observe replay público ou pratique proteção de retaguarda e pressão sobre recursos externos com civilização base. Registre como habilidade transferível quando não houver confronto real."
    ],
    "quiz": [
      [
        "Você tem alimento para um Healer ou uma pesquisa cara, mas chega pressão Feudal. Qual decisão?",
        [
          "Pesquisar sempre porque termina rapidamente.",
          "Avaliar unidades necessárias para sobreviver e pesquisar quando o saldo permitir.",
          "Ignorar a pressão e construir um forte avançado."
        ],
        1,
        "A: rapidez não significa gratuidade. B: correto, o orçamento precisa resolver ameaça atual. C: construção exposta pode agravar a perda."
      ],
      [
        "Qual função do Ballista Elephant?",
        [
          "Substitui o cavaleiro leve e deve perseguir arqueiros sozinho.",
          "Cerco montado de disparo que atravessa alvos, com escolta e espaço de população.",
          "Depósito móvel de alimento e madeira."
        ],
        1,
        "A: esse papel pertence ao Raider. B: correto; custo e população exigem proteção. C: é função do Worker Elephant."
      ],
      [
        "Seu TC fica parado por falta de alimento. Vale aumentar produção com governador sem mudar coleta?",
        [
          "Sim, porque velocidade cria alimento.",
          "Não necessariamente; restaure fluxo alimentar para utilizar capacidade extra.",
          "Sim, desde que o forte esteja mais longe."
        ],
        1,
        "A: confunde capacidade e insumo. B: correto, resolva o gargalo. C: distância não fornece alimento automaticamente."
      ]
    ],
    "refs": [
      "tugOfficial",
      "tugGuide",
      "tugData",
      "tugBalance",
      "tugJinBalance",
      "patch",
      "dlcFAQ"
    ]
  },
  "Dinastia Jin": {
    "name": "Dinastia Jin",
    "summary": "Equilibre o investimento em aldeões montados com a primeira cavalaria, preserve os cavalos das pastagens quando o bônus for valioso e use tributários e defesas para sustentar a transição.",
    "essential": [
      "Aldeão montado custa alimento e ouro; compare renda e tempo de fila com um aldeão comum antes de produzir até o limite.",
      "Pastagens armazenam cavalos que aumentam vida da cavalaria e podem ser consumidos para mobilização instantânea com desconto. Reserve-os para decisões concretas.",
      "Iron Pagoda tem dano em área e armadura, mas não ignora lanças. Mohe e Bed Crossbow dão resposta a infantaria; tributários dependem de emissários e postos neutros."
    ],
    "sections": [
      [
        "1. Identidade: mobilidade não elimina custo",
        "Jin chegou com Yue Fei's Legacy e não depende do sistema de oficiais e dinastias dos Chineses. A civilização começa com duas renas perto do TC e explora aldeões montados, pastagens e tributários. [jinOfficial] A primeira decisão é distribuir alimento e ouro entre trabalhadores, avanço e cavalaria. Se gastar todo o ouro na economia, pode atrasar a primeira força que protege essa economia. Separe grupos de controle para trabalhadores montados e exército, evitando selecionar ambos numa ordem de ataque. O scout precisa localizar recursos externos, postos de comércio neutros, possíveis locais de pastagem e defesas rivais. O objetivo da abertura não é correr pelo mapa por si só, mas usar mobilidade para trabalhar em locais que pode defender e abandonar antes de perder unidades caras."
      ],
      [
        "2. Aldeão montado: um orçamento de reposição",
        "O patch 17.1 fixa 70 alimento e 50 ouro. [auditPatch] A ficha comunitária anterior informa 35 segundos e 85 HP, com limite inicial de 20, aumentado em três por tributário. [jinVillager] O guia histórico diverge na armadura (0/0 contra 3/3 na outra ficha); não adotamos um valor de armadura. [jinGuide] Em um exemplo hipotético, se a alternativa comum custa 50 alimento, trocar cinco por montados implica 100 alimento e 250 ouro adicionais, além de diferença de ocupação da fila. Cinco montados exigem 175 segundos de TC sem modificadores. Suponha ganho líquido adicional de 15 recursos/min por montado plenamente empregado: seriam 75/min após todos prontos. Isso não equivale à amortização integral, pois não considera moedas diferentes, fila, perdas e custo temporal. Use a velocidade para reduzir caminhada, e não envie cinco trabalhadores a um recurso distante sem visão. A série 17.0 corrigiu Specialized Pick e Shaft Mining para afetarem corretamente a coleta de ouro do montado. [patch]"
      ],
      [
        "3. Pastagens: estoque militar e bônus permanente enquanto mantido",
        "Grasslands podem ser construídas livremente a partir da Feudal, sem o antigo posto concedido pelo marco; o limite aumenta em uma unidade em Castelos e outra na Imperial. [auditPatch] Armazenam até cinco cavalos, com intervalo Feudal reduzido de 90 a 75 s em 16.2.10604. [tugJinBalance] A árvore comunitária informa +2 HP para cavalaria corpo a corpo e +1 para cavalaria à distância por cavalo armazenado; intervalos de 60 s em Castelos e 45 s na Imperial. [jinTree] Com três pastagens cheias, quinze cavalos representariam +30/+15 HP para unidades elegíveis, se as taxas da ficha se aplicarem. Consumir quatro cavalos para mobilização reduziria esse bônus nominal em 8/4 HP até reposição. Não multiplique o bônus por uma unidade e confunda com vida de todo o exército; ele se aplica a cada unidade elegível. Use recrutamento imediato quando uma ameaça exige força agora ou uma oportunidade justifica a perda temporária do bônus. Confira o custo final no estábulo e observe o indicador de cavalos após cada compra."
      ],
      [
        "4. Great Pasture ou Flower Pagoda",
        "Great Pasture atua como estábulo de guerra e pastagem; Flower Pagoda permite jardim que favorece coleta e combate na área. [jinGuide] A referência de agressão situa Feudal em 4:40 e primeiro Iron Pagoda perto de 5:00, mas esses horários não foram testados. A rota de expansão com jardim é diferente: posicione efeito onde trabalhadores permanecerão, e não em terreno que logo ficará vazio. Para Great Pasture, reserve ouro e alimento além do avanço; explore a mineração adversária antes de sair. Se o inimigo tem lanças junto aos recursos, ameace outra rota ou produza apoio de Mohe. Não conte com sete cavaleiros aos sete minutos como meta obrigatória: primeiro verifique cavalos armazenados, custo e fila. Com um TC, produzir aldeões montados continuamente disputa ouro com cavalaria; alterne com aldeões comuns quando necessário."
      ],
      [
        "5. Iron Pagoda: alcance de dano e escolha do contato",
        "A nota 17.0 elevou vida Feudal de 200 a 210 e dano-base de 16 a 17, com dano de área na faixa distante de 15% a 20% e impacto mais rápido. [patch] O guia indica 115 alimento e 125 ouro por Iron Pagoda, armadura 4/3 na Feudal; confira modificadores. [jinGuide] Quatro custam 460 alimento e 500 ouro sem mobilização descontada. O dano de área favorece alvos agrupados, mas lanceiros ainda possuem bônus anticavalaria e podem parar cargas quando elegíveis. Procure trabalhadores, arqueiros expostos e caminhos de retirada. Em uma hipótese com dano-base 17 e multiplicador distante de 20%, a parcela pré-armadura seria 3,4; não use como dano final, que depende de regras específicas e arredondamentos. Não arrisque o grupo caro em uma linha de lanças apenas para explorar área. Se a primeira incursão falha, preserve cavalaria como ameaça em outra direção."
      ],
      [
        "6. Mohe e Bed Crossbow: combater o counter",
        "Mohe Tribesman substitui o arqueiro por unidade montada mais móvel. [jinOfficial] A atualização 16.1.10056 aumentou o ataque-base de 4 a 5. [jinMinor] Use-o para pressionar lanceiros à distância, mas não deixe o grupo ser cercado; mantenha espaço de retirada e proteja contra arqueiros e montados adversários. Bed Crossbow é cerco disponível na Feudal, substituindo Springald, com disparos em dois projéteis. A série 17.0 elevou dano Feudal a 10, bônus contra infantaria corpo a corpo a 6 e vida a 90. [patch] Não multiplique automaticamente esses valores por dois em todos os alvos: trajetória, armadura e colisões importam. O guia informa preço de 125 madeira e 100 ouro, dois espaços de população. [jinGuide] Se a defesa inimiga é muita infantaria em corredor, posicione a besta atrás da linha; se ela é ameaçada por montados, acrescente lanças antes de comprar outra. Não use cerco como substituto de visão."
      ],
      [
        "7. Tributários e emissários: retorno depende do mapa",
        "Emissários chegam em Castelos, estabelecem tributários em postos comerciais neutros e podem subornar soldados elegíveis. [jinOfficial] O painel comunitário indica +15% de receita de comerciantes e +3 no limite de trabalhadores montados por tributário. [jinTree] Com dois tributários, o limite de referência passa de 20 a 26; não significa que seis aldeões aparecem gratuitamente. Aos custos indicados, preencher seis vagas exige 420 alimento, 300 ouro e 210 s de produção sem modificadores. Separe o rendimento alimentar do tributário da renda comercial efetivamente entregue. A nota 16.2 corrigiu suborno ou conversão de unidades guarnecidas e a conversão de aldeões montados num espelho Jin; não dependa de comportamento antigo. [tugJinBalance] Escolte o emissário e compare a viagem com o risco de perder controle do centro. Se o posto está dominado, defenda primeiro a própria economia e não sacrifique todo o exército para forçar um tributário."
      ],
      [
        "8. Castelos: defesa territorial ou religião",
        "Dragon Pavilion concede posições Meng'an Mouke aos TCs e facilita emissários segundo o guia; as posições chamam defensores quando inimigos se aproximam. Mountain Hall oferece rota monástica com Karma e bênçãos. [jinGuide] A nota 16.2 corrigiu respostas dos defensores a monges e unidades não agressivas. [tugJinBalance] O 17.1 eleva Karma inicial a 300, aumenta geração por trabalhadores em 10% e reduz a penalidade por morte a três. [auditPatch] Na 17.0 também foram corrigidos defensores de tributários costeiros. [patch] Não use uma defesa automática como garantia contra cerco de longo alcance; mantenha unidades e visão. Se quer disputar relíquias, compare capacidade de escoltar monges e benefício religioso com a proteção de vários TCs. Uma expansão defensiva não é automática: se há muitas lanças rivais, combine Mohe, Bed Crossbow e outras tropas disponíveis. O roteiro agressivo comunitário apresenta Castelos às 14:40, enquanto outra rota aponta 9:02; não misture como se fossem a mesma abertura."
      ],
      [
        "9. Imperial: complementar a cavalaria",
        "Zhanma Swordsman é infantaria pesada especializada contra cavalaria; Tower Shields fortalece homens de armas contra tiros e Eruptor traz pólvora de alto impacto. [jinOfficial] Escolha o apoio conforme a composição adversária. Contra besteiros, não acumule exclusivamente infantaria pesada: cavalaria leve ou mobilidade com caminho livre podem alcançar a retaguarda. Great Wall Bastion oferece posição com bestas de cerco e bônus relacionado; Pagoda Forest gera madeira e dificulta avanço inimigo. [jinGuide] Se estiver defendendo um corredor, o primeiro marco pode servir ao objetivo; se tem mapa e precisa de madeira para produção prolongada, considere o segundo. Não trate a geração de madeira como substituta de toda coleta sem conferir o limite e a frequência das pequenas pagodas. Preserve pastagens para reforços e novas fontes de caça ou comida antes de transformar toda a economia em ouro e cavalaria."
      ],
      [
        "10. Como derrotar Jin com jogo base e medir progresso",
        "Investigue a primeira pastagem e o número de trabalhadores montados. De Ingleses, cubra ouro e madeira com lanças, e use arcos longos para ameaçar coleta e Mohe; não concentre toda a infantaria no mesmo ponto diante da besta. De Franceses, evite atacar Iron Pagoda com cavaleiros isolados sem comparar vida e apoio; lanceiros protegem sua economia enquanto cavalaria ameaça aldeões afastados. De Abássidas, use camelos com lanças e procure negar postos comerciais antes de tributários. Se o adversário usa cavalos armazenados para reforçar instantaneamente, reavalie a luta após o reforço, não continue por inércia. Com DLC, compare duas aberturas registrando ouro, aldeões vivos e cavalos consumidos; sem DLC, observe replay compatível ou pratique incursão e defesa de recursos com jogo base. [dlcFAQ] As fichas dinâmicas do Explorer não abriram integralmente. [jinData] Nenhuma partida foi executada pelo projeto."
      ]
    ],
    "units": [
      [
        "Aldeão montado",
        "Trevas",
        "70 F + 50 O (17.1); 35 s (referência 17.0)",
        "Coleta e construção móveis",
        "Incursões, exposição e custo"
      ],
      [
        "Iron Pagoda",
        "Feudal",
        "210 HP e 17 dano-base (17.0)",
        "Cavalaria pesada com área",
        "Lanças, besteiros, camelos"
      ],
      [
        "Mohe Tribesman",
        "Feudal / requisitos",
        "5 ataque-base (16.1.10056)",
        "Arqueiro montado móvel",
        "Tiro concentrado e bloqueio"
      ],
      [
        "Bed Crossbow",
        "Feudal",
        "90 HP; 10 dano +6 vs infantaria corpo a corpo (17.0)",
        "Cerco anti-infantaria",
        "Acesso de montados e corpo a corpo"
      ],
      [
        "Emissary",
        "Castelos",
        "50 F + 100 O (17.1); duração a conferir",
        "Tributários e suborno elegível",
        "Interceptação e postos contestados"
      ],
      [
        "Meng'an Mouke Defender",
        "Posição / requisitos",
        "Reforço defensivo",
        "Defender região",
        "Cerco à distância e isolamento"
      ],
      [
        "Mounted Grenadier",
        "Consultar era e requisitos",
        "Consultar ficha",
        "Dano de área móvel",
        "Anticavalaria e foco"
      ],
      [
        "Zhanma Swordsman",
        "Imperial",
        "Infantaria pesada anticavalaria",
        "Linha de frente especializada",
        "Besteiros e antiarmadura"
      ],
      [
        "Eruptor",
        "Imperial",
        "Pólvora de alto dano",
        "Apoio contra alvos resistentes",
        "Alcance, mobilidade e foco"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC ativo, renas e scout; reserve ouro para avanço e trabalhadores.",
        "Separe grupos de trabalhadores e exército."
      ],
      [
        "Trevas",
        "Ajuste aldeões comuns e montados para sustentar alimento e ouro.",
        "Não comprometa ouro da primeira força."
      ],
      [
        "~4:40",
        "Feudal de referência Great Pasture; planeje pastagens construíveis desde Feudal.",
        "Flower Pagoda é rota distinta."
      ],
      [
        "~5:00",
        "Primeiro Iron Pagoda de referência; procure recurso exposto.",
        "Lanças fecham rota; adicione Mohe ou recue."
      ],
      [
        "Feudal prolongada",
        "Proteja pastagens, use Bed Crossbow se infantaria concentrada.",
        "Gaste cavalos apenas se retorno justificar."
      ],
      [
        "Castelos / Imperial",
        "Dragon Pavilion ou Mountain Hall, tributários seguros, depois composição de apoio.",
        "Confira ouro, defensores e relíquias."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Great Pasture",
        "Estábulo de guerra e pastagem"
      ],
      [
        "Feudal",
        "Flower Pagoda",
        "Jardim, coleta e combate na área"
      ],
      [
        "Castelos",
        "Dragon Pavilion",
        "Defensores e emissários"
      ],
      [
        "Castelos",
        "Mountain Hall",
        "Monastério, Karma e bênçãos"
      ],
      [
        "Imperial",
        "Great Wall Bastion",
        "Fortificação e bestas de cerco"
      ],
      [
        "Imperial",
        "Pagoda Forest",
        "Madeira e controle local"
      ]
    ],
    "adapt": [
      [
        "Ouro insuficiente para primeira cavalaria",
        "Alterne trabalhadores comuns e montados; priorize sobrevivência."
      ],
      [
        "Lanças bloqueiam incursão",
        "Mohe ou cerco com proteção; ameace outra rota."
      ],
      [
        "Pastagem sob ataque",
        "Proteja acesso ou reorganize posição; não conte com reforço inexistente."
      ],
      [
        "Tributário disputado",
        "Adie emissário ou escolte quando houver visão e força."
      ],
      [
        "Besteiros em massa",
        "Use mobilidade e acesso de cavalaria leve, sem cruzar lanças."
      ],
      [
        "Infantaria compacta",
        "Bed Crossbow protegido e atenção a flancos."
      ],
      [
        "Trabalhadores montados ameaçados",
        "Retire cedo, preserve grupos e use nova fonte segura."
      ]
    ],
    "practice": [
      "Com DLC, compare 3 minutos de produção de aldeões comuns e montados, registrando custos, população e renda efetiva. Critério: distinguir velocidade de coleta de saldo líquido e tempo de fila.",
      "Registre cavalos em pastagens antes e depois de mobilizar duas unidades, vida indicada e tempo de reposição. Critério: explicar custo de oportunidade do reforço instantâneo.",
      "Compare incursão Great Pasture e defesa Flower Pagoda em partidas iguais desde Trevas; registre primeira força, ouro e aldeões vivos. Na primeira, pratique retirada diante de lanças.",
      "Sem DLC, observe replay público Jin ou pratique defesa em duas rotas e retirada de trabalhadores com civilização base; não classifique treino transferível como teste direto."
    ],
    "quiz": [
      [
        "Você tem três pastagens cheias e pode consumir cavalos para produzir instantaneamente. Quando vale?",
        [
          "Sempre, porque os cavalos não têm outro uso.",
          "Quando reforço imediato resolve ameaça ou oportunidade suficiente para compensar a redução temporária de vida.",
          "Nunca, mesmo se a base estiver prestes a cair."
        ],
        1,
        "A: ignora bônus de cavalos armazenados. B: correto, compare tempo, estoque e objetivo. C: defesa urgente pode valer mais que bônus futuro."
      ],
      [
        "Dois tributários aumentam o limite de aldeões montados. O que acontece?",
        [
          "Seis aldeões surgem gratuitamente.",
          "O limite de referência aumenta em seis; ainda é preciso pagar e produzir os trabalhadores.",
          "Todo aldeão comum vira montado."
        ],
        1,
        "A: confunde capacidade com concessão. B: correto, preserve orçamento e tempo de TC. C: não é transformação automática."
      ],
      [
        "O rival concentra lanceiros para impedir Iron Pagodas. Qual resposta?",
        [
          "Carregar através das lanças porque ataque em área ignora counters.",
          "Pressionar com Mohe e Bed Crossbow quando apropriado, manter visão e buscar outra rota.",
          "Produzir exclusivamente mais Iron Pagodas e ignorar defesa."
        ],
        1,
        "A: área não anula anticavalaria. B: correto, apoio e posição abrem oportunidades. C: repete a composição combatida e expõe a economia."
      ]
    ],
    "refs": [
      "jinOfficial",
      "jinGuide",
      "jinData",
      "jinVillager",
      "jinTree",
      "jinMinor",
      "tugJinBalance",
      "patch",
      "dlcFAQ"
    ]
  }
});

/* v0.8.2: Escoceses; revisão documental em 01/12/2026. */
Object.assign(civDeepSources, {
  "scotsOfficial": [
    "Escoceses: apresentação oficial",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/scots/"
  ],
  "scotsGuide": [
    "Layla Coach: Escoceses, série 17.0, 21/11/2026",
    "https://www.laylacoach.com/learn/civs/how-to-play-scots"
  ],
  "scotsTree": [
    "AoE4 Helper: árvore dos Escoceses; versão exata não indicada",
    "https://www.aoe4.club/en/civs/scots"
  ],
  "scotsMuster": [
    "AoE4 Helper: Mustering Hall, cargas e uso único",
    "https://www.aoe4.club/en/civs/scots/buildings/mustering-hall"
  ],
  "scotsOpening": [
    "MacroMindGG: abertura Stone of Destiny, adaptação de Beasty, atualizada em 30/11/2026",
    "https://macromindgg.com/build-orders/scots-beasty-feudal-aggro/"
  ],
  "scotsData": [
    "Explorer: Escoceses, índice dinâmico sem ficha completa",
    "https://www.aoe4world.com/explorer/civs/scots/"
  ]
});
Object.assign(civDeepGuides, {
  "Escoceses": {
    "name": "Escoceses",
    "summary": "Construa uma economia de gado protegida, escolha marcos pelos benefícios regionais e use mobilizações limitadas para defender ou conquistar objetivos sem interromper a produção convencional.",
    "essential": [
      "Gado das Highlands gera alimento junto a bagas sem consumir o arbusto nem população; proteja-o com casas-torre e infantaria.",
      "O Mustering Hall exige alimento, carga e nível de influência. Cada tipo de mobilização é de uso único; mantenha produção regular.",
      "Highlands favorecem capacidade de gado; Lowlands ampliam capacidade de viveiros. Escolhas regionais reduzem tecnologias correspondentes, mas não substituem uma composição adequada."
    ],
    "sections": [
      [
        "1. A economia começa nas bagas",
        "Escoceses são uma civilização de Raiders of the North, não uma variante inglesa. O gado trabalha junto a arbustos, enquanto casas-torre produzem e abrigam os animais. [scotsOfficial] O custo oficial de 17.1 é 70 alimento e 25 ouro por animal. [auditPatch] A referência 17.0 registra 25 segundos de produção, 75 HP (pontos de vida), 30 alimento/min e nenhuma população; confirme os atributos não revisados no cliente. [scotsGuide] [scotsTree] Quatro animais adicionais custam 280 alimento e 100 ouro e renderiam nominalmente 120 alimento/min se a taxa histórica permanecer aplicável. A recuperação dos 280 de alimento leva cerca de 2,33 minutos após todos começarem a produzir; não recupera ouro e ignora treinamento, deslocamento, interrupções e custo da casa-torre. Não chame isso de amortização integral. Reserve alimento para aldeões e ouro para avançar. O limite inicial informado é nove animais, ampliável por marcos das Highlands; não preencha o limite cegamente se houver pressão."
      ],
      [
        "2. Casa-torre, população e gado sob ataque",
        "Tower House (casa-torre) substitui posto avançado, acrescenta população e produz gado. [scotsOfficial] O guia comunitário indica 175 madeira, 60 segundos de construção, +15 população e até oito aldeões guarnecidos. O gado possui abrigo próprio, mas não aciona flechas da torre; são os aldeões que o fazem. [scotsGuide] Coloque a primeira casa junto às bagas e a seguinte onde proteja uma região de trabalho, sem bloquear a rota dos coletores. Com 20 segundos por aldeão e uma casa-torre de 60 segundos, iniciar construção com apenas dois espaços livres pode causar atraso mesmo sem treinamento militar; construa antes. Se uma incursão força três animais a ficar 40 segundos abrigados, a perda hipotética é 60 alimento, usando 30/min e produção interrompida. Retomar a coleta quando houver segurança é melhor que deixar a economia indefinidamente escondida. Não envie toda a defesa para perseguir um único cavalo."
      ],
      [
        "3. Feudalização e a escolha entre os dois marcos",
        "Stone of Destiny (Pedra do Destino, Lowlands) devolve ouro ao concluir edifícios elegíveis em sua área e permite Kirkmen precoces. Abbey of the Isles (Abadia das Ilhas, Highlands) oferece uma relíquia móvel de cura que melhora com as eras. [scotsOfficial] [scotsGuide] O guia indica devolução de 30% do custo em ouro, excluindo marcos. Três edifícios hipotéticos elegíveis de 150 madeira cada exigem os 450 madeira antes de devolver 135 ouro. O reembolso não reduz a madeira necessária e comprar prédio sem função só para receber ouro é ineficiente. Planeje a Pedra com espaço para estábulo, arquearia e Hall, mantendo corredores. Escolha Abadia se a relíquia e a capacidade adicional de gado sustentarem seu plano; não suponha que a mesma abertura com Pedra seja reproduzível sem seus reembolsos. Contra pressão imediata, prefira produção e abrigo antes de uma expansão."
      ],
      [
        "4. Viveiros monásticos e limite regional",
        "Kirkman é a unidade religiosa que cria Fishponds (viveiros de peixes) para arrecadar ouro e melhorar a coleta de trabalhadores próximos. A quantidade permitida aumenta com marcos das Lowlands. [scotsTree] Coloque um viveiro em área que permaneça produtiva; uma frente de madeira prestes a se esgotar pode deixar seu benefício longe dos trabalhadores. O custo oficial do Kirkman é 50 alimento e 100 ouro, e a geração de ouro do viveiro passou a 45/min. [auditPatch] O tempo de treinamento continua a conferir, pois a ficha comunitária é incompleta. [scotsGuide] Se 10 aldeões coletam hipoteticamente 35 recursos/min cada e o bônus efetivo fosse 10%, o acréscimo seria 35/min com todos cobertos, ou 14/min com quatro cobertos. O percentual é apenas hipótese e não atributo do jogo. Registre o ouro produzido separadamente do aumento de coleta; não confunda viveiro com relíquia nem com comércio."
      ],
      [
        "5. Mustering Hall: a reserva militar tem limites",
        "O Salão de Convocação custa 50 madeira na ficha comunitária, vem com uma carga e usa alimento para mobilizar grupos. Cada tipo de mobilização só pode ser escolhido uma vez. Edifícios militares na influência elevam o nível: o primeiro desbloqueia arqueiros e carga adicional; níveis seguintes reduzem o preço e, no terceiro, aumentam a vida dos mobilizados, conforme a árvore. [scotsMuster] [scotsTree] As descrições informam custo-base de 600 alimento para oito Pikemen ou nove Highland Archers; a build transcrita fala em oito unidades genericamente. Confira quantidade e preço no botão, pois nível e modificadores importam. Oito Pikemen convencionais custariam 480 alimento e 200 madeira pelos preços comunitários, enquanto a mobilização-base concentra o gasto em alimento. Não é uma economia uniforme de 80 recursos: você troca madeira, alimento, tempo e uma carga limitada. Se já tem lanças suficientes, preserve a opção de convocá-las para outro momento e escolha apoio. Se o Hall for ameaçado, proteja-o e mantenha quartéis normais."
      ],
      [
        "6. Abertura Stone of Destiny: ameaçar sem perder a base",
        "A transcrição comunitária atualizada em 30/11 aponta Feudal em 4:50, estábulo e arquearia entre 5:00 e 5:20, viveiro por volta de 5:40 e mobilização em torno de 9:40. [scotsOpening] O guia de 21/11 propõe janela de primeira força entre 6:00 e 6:40 e mobilização por volta de 8:00; são referências distintas, não testes deste projeto. [scotsGuide] Comece com TC (centro urbano) ativo, gado protegido, madeira e ouro para avanço e casas. Se o scout encontra cavaleiros precoces, faça quartel antes do estábulo. Se o oponente concentra lanças, os arqueiros das Highlands ajudam a abrir caminho. Não confunda as contagens agregadas da transcrição com número confirmado de aldeões, pois a tabela inclui categorias econômicas distintas. Registre separadamente aldeões e animais. Ataque apenas com rota de saída; se a base está ameaçada, mantenha parte da força perto das bagas."
      ],
      [
        "7. Composição Feudal e Castelos: função antes de quantidade",
        "Pikeman substitui lanceiro; Highland Archer tem alcance 4,5 e ataque-base 6 segundo o guia, contra alcance 5 e ataque 5 do arqueiro comum de referência. [scotsGuide] A diferença favorece escolher distância e alvo: o escocês não deve perseguir arqueiros capazes de atirar e recuar continuamente. Cateran custa apenas 90 alimento na referência e tem velocidade para incursões contra trabalhadores; não possui armadura e sofre com tiros. Gallowglass, disponível em Castelos, é infantaria pesada de dano em área que pode preparar a arma contra cargas. [scotsOfficial] A melhoria Lochaber Axes estende a capacidade anticavalaria a homens de armas. Use besteiros contra inimigos blindados quando disponíveis; não confunda resistência de Gallowglass com imunidade a besteiros. Border Reiver é cavalaria leve de pólvora voltada contra cavalaria à distância, também útil em incursões. Não envie Reivers através de lanças."
      ],
      [
        "8. Florestas furtivas, posição e reconstrução",
        "A infantaria escocesa recebe vantagens de visão e movimento em florestas furtivas. Ghillie pode ocultar-se mesmo em terreno aberto, segundo a árvore. Tower of Skye cria floresta furtiva e habilita esse recurso em casas-torre. [scotsOfficial] [scotsTree] Use o terreno para reunir força e proteger retirada, não como garantia de invisibilidade contra detecção. Antes de mover o exército para fora, observe os flancos com scout e mantenha arqueiros atrás de infantaria. Fortalezas destruídas podem permanecer como ruínas recuperáveis durante uma janela e prejudicar temporariamente inimigos próximos. A árvore indica limite cumulativo de 600 pedra para restaurar a ruína; não trate reconstrução como gratuita desde a primeira tentativa. [scotsTree] Só envie aldeões se o local estiver defendido; recuperar edifício não compensa perder toda a linha de trabalhadores."
      ],
      [
        "9. Tecnologias regionais e escolhas tardias",
        "Cada marco regional reduz pela metade o custo das tecnologias correspondentes no Hall, conforme a ficha. [scotsMuster] Uma pesquisa hipotética de 800 alimento passaria a 400, 200 e 100 com três reduções sucessivas de metade, se aplicadas conforme a descrição. Confira o custo exibido; não some 50% três vezes. Snowdoun Gate fornece produção de infantaria por seleção, e as tecnologias do Hall aceleram a produção pertinente; Tower of Skye favorece defesa e florestas. [scotsGuide] Em Imperial, Dhùn Èideann oferece canhões defensivos e vantagem a cerco de pólvora; Three Loch Lookout acrescenta três cargas e 75% de guerreiros mobilizados segundo a referência. O segundo marco não torna uma convocação já consumida reutilizável. Tacksman fortalece Highland Warriors compatíveis, incluindo Gallowglass e arqueiros das Highlands, não todo o exército. Proteja-o atrás da linha. Se o inimigo tem fortificações, priorize cerco e acesso à retaguarda, não apenas mais infantaria."
      ],
      [
        "10. Enfrentar Escoceses com as civilizações base",
        "Localize bagas, casas-torre e Pedra do Destino. De Franceses, ameace gado e ouro, evite Pikemen e mantenha arqueiros para remover proteção. De Ingleses, use a vantagem de alcance dos arcos longos quando houver espaço; não avance cegamente em floresta furtiva. De Abássidas, proteja camelos de lanças e use apoio à distância; evite cercar Gallowglass com cavalaria. Se o rival tiver Hall e alimento acumulado, preserve retirada antes de atacar: mobilizações podem alterar a relação numérica em segundos. Depois de uma convocação observada, anote seu tipo, pois não deve ser repetível. Sem DLC, estude a mecânica ou observe replay público compatível; se indisponível, treine pressão em coleta externa com jogo base e marque como habilidade transferível. A atualização oficial 17.0.12182 mudou o visual dos Pikemen; não confunda alteração cosmética com atributos. O hotfix 17.0.12303 corrigiu problemas gerais, sem nova tabela escocesa. [patch] O Explorer abriu sem fichas completas. [scotsData]"
      ]
    ],
    "units": [
      [
        "Highland Cattle",
        "Trevas",
        "70 F + 25 O (17.1); 25 s (referência 17.0)",
        "Alimento em bagas sem população",
        "Incursões e interrupções"
      ],
      [
        "Pikeman",
        "Trevas / melhorias",
        "60 F + 25 M (referência)",
        "Anticavalaria",
        "Arqueiros e dano especializado"
      ],
      [
        "Highland Archer",
        "Feudal",
        "45 F + 35 M; alcance 4,5 (referência)",
        "Anti-infantaria leve",
        "Cavalaria e alcance superior"
      ],
      [
        "Cateran",
        "Feudal",
        "90 F (referência)",
        "Incursão contra trabalhadores",
        "Arqueiros e foco"
      ],
      [
        "Kirkman",
        "Feudal com Pedra / requisitos",
        "Custo a conferir",
        "Viveiros e tarefas religiosas",
        "Isolamento"
      ],
      [
        "Gallowglass",
        "Castelos",
        "140 F + 80 O (referência)",
        "Infantaria pesada, área e brace",
        "Besteiros e distância"
      ],
      [
        "Border Reiver",
        "Castelos / requisitos",
        "120 F + 30 O (referência)",
        "Cavalaria leve anti-cavalaria de tiro",
        "Lanças, camelos"
      ],
      [
        "Tacksman",
        "Imperial",
        "160 F + 90 O (referência)",
        "Pólvora e aura Highland Warriors",
        "Fogo concentrado"
      ],
      [
        "Ghillie",
        "Consultar requisitos",
        "Furtividade; conferir ficha",
        "Visão e informação",
        "Detecção"
      ]
    ],
    "build": [
      [
        "0:00",
        "TC, scout, gado em bagas e primeira casa-torre.",
        "Proteja gado sem paralisar aldeões."
      ],
      [
        "Trevas",
        "Ajuste alimento, ouro e madeira; escolha Pedra ou Abadia.",
        "Reserve avanço e próxima casa."
      ],
      [
        "~4:50",
        "Feudal de referência com Pedra; produza Kirkman.",
        "Quartel primeiro se houver montados."
      ],
      [
        "~5:00–6:40",
        "Produção dentro da influência e viveiro; cavaleiros leves e Highland Archers.",
        "Não sacrifique defesa doméstica."
      ],
      [
        "~8:00–9:40",
        "Janela comunitária de mobilização conforme Hall e saldo.",
        "Confira nível, carga, população e uso anterior."
      ],
      [
        "Castelos / Imperial",
        "Escolha Snowdoun ou Skye, depois Dhùn Èideann ou Three Loch.",
        "Mantenha produção regular e cobertura contra counters."
      ]
    ],
    "landmarks": [
      [
        "Feudal",
        "Stone of Destiny (Lowlands)",
        "Reembolso em ouro e Kirkmen"
      ],
      [
        "Feudal",
        "Abbey of the Isles (Highlands)",
        "Relíquia de cura e capacidade de gado"
      ],
      [
        "Castelos",
        "Snowdoun Gate",
        "Produção de infantaria"
      ],
      [
        "Castelos",
        "Tower of Skye",
        "Florestas furtivas e defesa"
      ],
      [
        "Imperial",
        "Dhùn Èideann (Lowlands)",
        "Canhões e cerco de pólvora"
      ],
      [
        "Imperial",
        "Three Loch Lookout",
        "Cargas e tamanho de mobilizações"
      ],
      [
        "Feudal em diante",
        "Mustering Hall (não é avanço)",
        "Tecnologias regionais e mobilização"
      ]
    ],
    "adapt": [
      [
        "Gado ameaçado",
        "Abrigue e defenda; reabra coleta com visão."
      ],
      [
        "Cavalaria precoce",
        "Quartel e Pikemen próximos aos recursos."
      ],
      [
        "Arqueiros de maior alcance",
        "Use posição e montados com acesso; não persiga indefinidamente."
      ],
      [
        "Hall sem opção disponível",
        "Confira carga, alimento, nível, era e se o tipo já foi usado."
      ],
      [
        "Gallowglass contra besteiros",
        "Apoio móvel e retaguarda; não repita infantaria pesada isolada."
      ],
      [
        "Ruína cercada",
        "Adie reconstrução e preserve aldeões."
      ]
    ],
    "practice": [
      "Com DLC, compare dois intervalos de 2 minutos com quatro animais pastando e depois abrigados; controle gastos e outras fontes, anotando renda alimentar e ouro investido. Critério: distinguir retorno de alimento e amortização integral.",
      "Construa Hall e adicione edifícios militares elegíveis um a um. Registre nível, cargas e custos, use uma mobilização e confira a indisponibilidade daquele tipo. Critério: explicar diferença entre carga e opção reutilizável.",
      "Compare Pedra e Abadia desde Trevas com a mesma configuração. Registre Feudal, aldeões, gado, primeiro grupo e perdas; explique efeito do marco na economia e defesa.",
      "Observe em partida personalizada a vida e composição de unidades antes e depois de mobilização, e posição dentro e fora de floresta furtiva. Sem DLC, observe replay compatível ou pratique proteção de recursos e retirada diante de reforços, classificando como habilidade transferível."
    ],
    "quiz": [
      [
        "Você convocou Pikemen e ainda tem duas cargas no Hall. Pode convocar Pikemen novamente?",
        [
          "Sim, cargas significam uso ilimitado de cada tipo.",
          "Não: cada tipo é de uso único; use produção normal ou outra mobilização disponível.",
          "Sim, desde que pesquise uma tecnologia das Highlands."
        ],
        1,
        "A: confunde carga com permissão de repetir tipo. B: correto, planeje a reserva e reposição convencional. C: desconto regional não revoga limite de uso."
      ],
      [
        "A Pedra devolve 30% do custo elegível em ouro. Você tem 90 madeira e deseja construir um prédio de 150 madeira. Qual decisão?",
        [
          "Construir imediatamente, pois o custo líquido seria 105 madeira.",
          "Esperar madeira suficiente; o reembolso posterior é em ouro, não madeira.",
          "Comprar um prédio sem função para ganhar madeira."
        ],
        1,
        "A: o pagamento original não muda de recurso. B: correto, financie o preço integral antes do retorno. C: o reembolso não entrega madeira."
      ],
      [
        "Você enfrenta Escoceses com Franceses e encontra gado junto à casa-torre, Pikemen na frente e arqueiros atrás. O que fazer?",
        [
          "Carregar todos os cavaleiros diretamente contra as lanças.",
          "Buscar outro alvo, preservar cavalaria, e usar apoio para abrir passagem se for vantajoso.",
          "Desistir de toda pressão e produzir apenas mais cavaleiros."
        ],
        1,
        "A: a proteção anticavalaria torna a carga arriscada. B: correto, a pressão deve explorar a região menos defendida. C: a composição não resolve a ameaça observada."
      ]
    ],
    "refs": [
      "scotsOfficial",
      "scotsGuide",
      "scotsTree",
      "scotsMuster",
      "scotsOpening",
      "scotsData",
      "patch"
    ]
  }
});

/* v0.9.1: revisão dirigida de impacto, não auditoria integral dos capítulos. */
Object.assign(civDeepSources,{auditPatch:["Patch oficial 17.1.12388, consultado em 02/12/2026","https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/"]});
const civPatchNotes={
  "Ingleses": "Salão do Conselho: desconto de 10% para todas as unidades produzíveis no edifício. Campfire (fogueira) aumenta a coleta de caça em 15% (antes 10%). Revise o orçamento da abertura e confira custo final no painel; a build histórica não foi cronometrada novamente.",
  "Franceses": "As opções de recursos dos comerciantes passaram ao mercado e à doca, compartilhadas entre edifícios; ativar múltiplas divide a coleta. O Red Palace deixa de conceder armamento a fortalezas e TCs quando destruído. Observe esse efeito antes de investir em cerco.",
  "Otomanos": "Escola Militar: taxa-base nominal de 72 recursos equivalentes/min, não renda no estoque. Mehter agora custa 100 alimento + 60 ouro, treina em 25 s e tem 180 HP. A aura de marcha beneficia também unidades dentro da área. Recalcule tempo de reforços por unidade e proteja o suporte.",
  "Sacro Império Romano": "Forlorn Hope, no quartel em Castelos, custa 150 alimento e 350 ouro e amplia em 25% o raio de área de efeito dos Landsknechte. Inspired Warriors também pode ser aplicado pela aura de Aachen e do mosteiro. Contra infantaria agrupada, considere espaçamento; raio maior não é percentual idêntico de dano.",
  "Dinastia Abássida": "Camel Archers voltam a aplicar corretamente bônus de dano contra Border Reivers. Esta correção é específica de alvo, não aumento universal do dano de camelos. Não extrapole o efeito a todas as classes.",
  "Mongóis": "A tecnologia Steppe Lancers dos Keshiks passa à Feudal e custa 100 alimento + 250 ouro por pesquisa; Improved Steppe Lancers custa 350 pedra. Não é uma nova unidade. A documentação histórica descreve cura por ataque e cadência; confirme efeitos atuais. Incendiar prédio volta a acionar recompensa imediatamente. Evite trocas prolongadas contra Keshiks reforçados, sem presumir pesquisa concluída.",
  "Chineses": "TCs geram impostos por entregas de recursos, treinamento e pesquisa. Academia Imperial: desconto de oficiais passa a 15% (a nota oficial escreve o sinal de forma inconsistente); bônus de imposto em entrega +50%, e em treinamento/pesquisa +100%. Grenadier passa a 13 de dano-base. Reavalie rotas de cobrança, não transforme imposto gerado em ouro já disponível.",
  "Sultanato de Déli": "Infantaria constrói muralhas 50% mais lentamente que aldeões; Compound of the Defender aumenta desconto de pedra a 35%. Planeje tempo de fechamento e não assuma retorno instantâneo. IA voltou a produzir eruditos corretamente.",
  "Malianos": "Pit Mine passa a 1750 HP; efeito de veneno dura 8 s com o mesmo dano total. Gado abrigado no rancho não deve morrer pelo bug anterior. Reavalie exposição e duração do ataque sem confundir duração do veneno com aumento de dano total.",
  "Dinastia Macedônica": "Pattern Welding e Blade Inlaying custam 200, 400 e 800 prata por nível. Planeje reserva por moeda e atrase a melhoria se a resposta militar for mais urgente. Não aplique preço antigo às próximas tecnologias.",
  "Vikings": "Começam com três ovelhas; Farmstead concede +45% de coleta e permite entrega de alimento na Longhouse. Bondi: 85 alimento + 15 madeira; Hirdman Feudal tem 3 de armadura corpo a corpo. Turnshoes: +20% dano de carga; flechas extras Hagl Brodda sofrem redução de dano de 4. Dreki concede +10% de velocidade de produção de Berserker; Jofurr exige 3000 alimento. Baugr acelera pesquisas de melhoria do Bondi; Shield Maidens mobilizadas pelo Konungr não contam no limite específico e passam a 3 armadura à distância. Valdemar concede 15 ouro por morte de Jylland Knight. Sunstones custa 75 madeira + 125 ouro. Reavalie a abertura com menos ovelhas, scout de infantaria e economia, sem impor timings antigos.",
  "Japoneses": "Atakebune tem 700 HP. Confira o novo orçamento naval; maior vida não altera por si só a necessidade de escolta nem a composição adequada.",
  "Joana d'Arc": "Perder o Red Palace desativa o benefício de armamentos das fortalezas e TCs. Não presuma que a defesa permanece igual depois de destruir o marco; a mudança vale também para Franceses.",
  "Legado de Zhu Xi": "TCs passaram a gerar impostos nas três atividades indicadas pela nota. Jiangnan: primeiro exército exige 2500 recursos investidos; teto de exigência 8500. Jardins: ativação total de 270 s, acréscimo de recursos de 6% a cada 30 s. Grenadier tem 13 de dano. O exemplo anterior de crescimento de 60% continua como hipótese de estoque, não taxa verificada do patch; registre crescimento e pagamentos reais.",
  "Cavaleiros Templários": "Navio de peregrino: velocidade 0,75; aura de vida de doca +10%; Battle Glory dos Teutonic Knights limitado a 100 acúmulos. Não planeje renda naval com velocidade antiga ou bônus de combate ilimitado.",
  "Sengoku Daimyo": "Atakebune tem 700 HP; Castle of the Crow concede +20% de dano ao cerco elegível. Koka: projétil de granada Shinobi 10% mais rápido e reconhecimento recarrega em 90 s. Temple of Equality: Ikko-Ikki em 25 s, Mountain Top Training, Kampo Medicine e Nebutsu custam 150 ouro cada. Feudos revisados no corpo do manual.",
  "Dinastia Tughlaq": "Raider Elephant (Feudal/Castelos/Imperial): HP 225/275/380, dano 16/21/26. Healer: 120 alimento + 220 ouro antes de desconto. Ballista: 3 população, bônus contra infantaria corpo a corpo 15/17, armadura corpo a corpo 4/5 em Castelos/Imperial. Benefactor Fort custa 50 ouro + 100 pedra; Woven Baskets 50 F + 50 M + 200 O, Carrying Frame 100 F + 100 M + 300 O, Elephant Harness 200 F + 200 M + 500 O. Desconto de pedra 35%; infantaria demora mais para construir muralhas.",
  "Dinastia Jin": "Pastagens livres desde Feudal; +1 limite em cada era posterior. Aldeão montado 70 F + 50 O. Dragon Pavilion não concede emissário gratuito ao concluir. Mountain Hall: Karma inicial 300, geração por trabalhadores +10%, penalidade por morte 3; bônus de fazendas 65%, ouro de relíquias +250%, velocidade de ataque defensiva +40%. Recalcule a expansão e não conte uma concessão que deixou de existir.",
  "Escoceses": "Mobilização de Border Reivers: 10 tropas; armadura à distância 3 em Castelos, 4 na Imperial. Gado 70 F + 25 O; Fermtouns and Pastures +33% de coleta; abrigo inicial da Tower House para 3 animais, Barmkins acrescenta 3. Kirkman 50 F + 100 O; viveiro 45 O/min. Basket Hilted Broadsword 150 F + 350 O. Saint’s Relic pode ir ao Mustering Hall; gado pode ser visado por defesas ociosas. Destruir Dhun Eideann desativa bônus de cerco. Reavalie proteção do gado, custo religioso e retorno, sem presumir tempos históricos."
};
for(const [name,note] of Object.entries(civPatchNotes)){const g=civDeepGuides[name];g.patchImpact={patch:'17.1.12388',reviewed:'02/12/2026',scope:'impacto dirigido; demais atributos e builds pendentes',note};if(!g.refs.includes('auditPatch'))g.refs.push('auditPatch');}

/* v0.9.1.1: fonte histórica da tecnologia. */
civDeepSources.steppeHistory=["Notas oficiais 7.0.5861: criação da tecnologia dos Keshiks (histórico)","https://www.ageofempires.com/news/age-of-empires-iv-season-five-update-7-0-5861/"];
civDeepGuides['Mongóis'].refs.push('steppeHistory');

/* v0.9.4.1: feedback por alternativa, alinhado ao enunciado e à ordem original. */
const civQuizFeedback={
  "Ingleses": [
    {
      "question": "Você chegou à Feudal e tem 300 ouro, pouca madeira e nenhum quartel. O rival tem cavalaria. Qual decisão?",
      "options": [
        "Produzir apenas arcos até acabar o alimento.",
        "Realocar para madeira e financiar quartel, lanças e arcos conforme a ameaça.",
        "Construir segundo TC antes de preparar defesa."
      ],
      "why": [
        "Arcos sem lanças ficam expostos à cavalaria; a madeira do quartel é o gargalo, não o ouro acumulado.",
        "O gargalo é madeira e proteção; o Salão não elimina a necessidade de composição.",
        "Outro TC consome madeira que deveria financiar a defesa; só expanda quando a ameaça estiver controlada."
      ]
    },
    {
      "question": "Você está longe da rede defensiva e a cavalaria adversária chega pelo flanco. O que fazer?",
      "options": [
        "Recuar os arcos atrás das lanças em direção segura.",
        "Permanecer porque todo arco inglês recebe o bônus em qualquer posição.",
        "Perseguir cavaleiros com arcos."
      ],
      "why": [
        "A proteção e o alcance são úteis apenas se a força preservar a geometria da luta.",
        "A rede defensiva exige posição adequada; fora dela, os arcos não recebem automaticamente o bônus.",
        "Perseguir cavaleiros abre a formação e expõe unidades lentas. Recuar para as lanças preserva o alcance."
      ]
    }
  ],
  "Franceses": [
    {
      "question": "Três cavaleiros custam 420 alimento e 300 ouro antes de descontos. Dois estão feridos e a mina inimiga está protegida por lanças. Qual decisão?",
      "options": [
        "Carregar porque já investiu muitos recursos.",
        "Preservar os cavaleiros, investigar outro alvo e preparar apoio.",
        "Cancelar a produção de aldeões para fazer mais cavaleiros."
      ],
      "why": [
        "O investimento passado não justifica perder cavaleiros feridos contra lanças. Preserve a possibilidade de outra incursão.",
        "A unidade cara que sobrevive mantém pressão futura; custo passado não obriga uma troca ruim.",
        "Cancelar aldeões compromete alimento e ouro futuros sem corrigir a proteção anticavalaria."
      ]
    },
    {
      "question": "Você tem cavaleiros e o adversário adicionou muitas lanças, mas não tem arqueiros. Qual ajuste?",
      "options": [
        "Arqueiros de apoio e pressão móvel seletiva.",
        "Mais cavaleiros para carregar frontalmente.",
        "Apenas fortificações em casa."
      ],
      "why": [
        "Arqueiros ajudam a remover lanças, permitindo que cavalaria volte a exercer mobilidade.",
        "Mais cavaleiros não removem o counter das lanças preparadas; a carga frontal tende a desperdiçar investimento.",
        "Fortificar tudo abandona a oportunidade de usar arqueiros para pressionar a escolta inimiga."
      ]
    }
  ],
  "Otomanos": [
    {
      "question": "Você tem madeira e pedra para outra escola, mas o rival chega de cavalaria e sua primeira escola ainda não entregou defesa suficiente. Qual ação?",
      "options": [
        "Investir em outra escola imediatamente.",
        "Fazer proteção e produção paga necessária, reavaliar a escola após sobreviver.",
        "Treinar só Mehters."
      ],
      "why": [
        "A nova escola demora a entregar unidades e consome recursos de proteção imediata.",
        "O retorno de escola é futuro; defender a economia é condição para aproveitá-lo.",
        "Mehter apoia tropas, mas não substitui uma linha de lanceiros contra cavaleiros."
      ]
    },
    {
      "question": "Sua força de janízaros enfrenta muitos arqueiros, com poucos montados inimigos. O que ajustar?",
      "options": [
        "Mais janízaros sem linha de frente.",
        "Trocar a composição: proteção, Sipahis se houver acesso e resposta ao dano à distância.",
        "Enviar as bombardas sozinhas."
      ],
      "why": [
        "Janízaros sem proteção continuam vulneráveis à massa de arqueiros; o bônus anticavalaria não resolve esse alvo.",
        "A especialização anticavalaria não resolve uma massa de arqueiros; adapte a composição.",
        "Bombardas desacompanhadas podem ser cercadas ou destruídas antes de cumprir sua função de cerco."
      ]
    }
  ],
  "Sacro Império Romano": [
    {
      "question": "Você está acumulando para Castelos e o scout confirma cavaleiros chegando ao ouro. Qual prioridade?",
      "options": [
        "Avançar imediatamente, independentemente da defesa.",
        "Proteger mineração e financiar lanças; só avançar quando a defesa suportar.",
        "Enviar o prelado sozinho para investigar."
      ],
      "why": [
        "Durante a construção do marco, os mineradores continuam expostos; Castelos não entrega automaticamente uma defesa pronta.",
        "O avanço não substitui proteção imediata. Preservar renda mantém aberta a opção de Castelos.",
        "Um prelado sem escolta pode morrer e interromper tanto a inspiração quanto a preparação religiosa."
      ]
    },
    {
      "question": "Você possui Burgrave, mas sua fila fica parada por falta de alimento. O que fazer?",
      "options": [
        "Realocar coleta e ajustar demanda militar.",
        "Construir mais quartéis sem corrigir renda.",
        "Trocar toda infantaria por religiosos."
      ],
      "why": [
        "A capacidade acelerada depende de renda efetiva. Adicionar estruturas não resolve falta de alimento.",
        "Mais quartéis competem pelo mesmo alimento insuficiente; capacidade ociosa não aumenta a reposição.",
        "Religiosos auxiliam economia e combate, mas não substituem a força necessária para sustentar a frente."
      ]
    }
  ],
  "Dinastia Abássida": [
    {
      "question": "O guia antigo manda escolher Ala Comercial para receber comerciantes gratuitos. O que fazer?",
      "options": [
        "Seguir a build sem conferir.",
        "Consultar a Ala Administrativa atual e reavaliar a rota econômica.",
        "Não usar comércio em nenhuma partida."
      ],
      "why": [
        "A build depende de benefícios que foram reformulados; confirme a árvore antes de reservar recursos e escolher ala.",
        "A atualização 16.2 reformulou a ala. Comércio continua uma possibilidade, mas não com as mesmas regras antigas.",
        "A mudança da ala não torna comércio inútil; avalie rota, segurança e retorno real."
      ]
    },
    {
      "question": "Você vê vários mineiros de pedra abássidas, mas nenhum TC adicional. Qual ação?",
      "options": [
        "Atacar imediatamente o TC inicial com todo o exército.",
        "Concluir que não haverá tropas.",
        "Investigar local de construção e defesa; preparar pressão sem apostar tudo nessa hipótese."
      ],
      "why": [
        "Atacar o TC inicial pode ignorar a fundação vulnerável em outro lugar e expor o exército à guarnição.",
        "Mineração de pedra é indício de expansão, não prova de ausência de produção militar.",
        "Pedra sugere expansão, mas não a confirma. Scouting adicional permite escolher o alvo certo."
      ]
    }
  ],
  "Rus": [
    {
      "question": "Você matou vários veados com o scout, mas o contador de recompensa não subiu. Qual explicação?",
      "options": [
        "É preciso construir outro Kremlin.",
        "A mecânica atual depende de coleta e depósito de alimento animal pelos trabalhadores.",
        "O scout precisa atacar o mesmo veado duas vezes."
      ],
      "why": [
        "Outro Kremlin não restabelece a antiga recompensa imediata por matar animais.",
        "A reforma removeu o ganho imediato por matar animais. Priorize a coleta segura.",
        "Repetir o ataque do scout não transforma caça abatida em alimento depositado por trabalhador."
      ]
    },
    {
      "question": "O inimigo ocupa a segunda caça. Você tem dois cavaleiros e poucos lanceiros. Qual plano?",
      "options": [
        "Enviar todos os caçadores sem visão.",
        "Atacar a posição com cavaleiros mesmo se protegida por lanças.",
        "Investigar proteção, preparar apoio ou fonte alternativa e só mover trabalhadores quando seguro."
      ],
      "why": [
        "Mover todos os caçadores sem visão oferece alvos econômicos à força que controla a caça.",
        "Cavaleiros contra lanças preparadas podem perder a força que permitiria disputar a fonte depois.",
        "O controle de uma fonte só é econômico se os trabalhadores puderem coletar com segurança."
      ]
    }
  ],
  "Mongóis": [
    {
      "question": "Você tem recursos para produzir um lote de Keshik ou uma tecnologia aprimorada. O scout revela pressão montada iminente e seu ouro não tem defesa. Qual decisão?",
      "options": [
        "Comprar a tecnologia porque é exclusiva.",
        "Financiar proteção apropriada agora e reavaliar a tecnologia depois.",
        "Enviar o Khan sozinho contra toda a força."
      ],
      "why": [
        "A tecnologia exclusiva não vale se consumir a reserva necessária para impedir perdas imediatas.",
        "O retorno futuro depende de sobreviver. O gasto em pedra deve atender a ameaça real, não o tipo mais característico de unidade.",
        "O Khan isolado não substitui anticavalaria; perder apoio de liderança reduz suas opções."
      ]
    },
    {
      "question": "Como defensor, você vê um aldeão mongol avançando com escolta para sua mina. Não consegue derrotar a escolta. Qual plano?",
      "options": [
        "Mover toda a economia para atacar a construção.",
        "Aguardar sem mudar nenhuma tarefa.",
        "Retirar coletores ameaçados, localizar alternativa e reunir força antes de recuperar a área."
      ],
      "why": [
        "Concentrar trabalhadores na construção sem superar a escolta pode destruir a economia que você quer proteger.",
        "Aguardar deixa o ouro exposto quando ainda há tempo para realocar coletores e preparar resposta.",
        "Negar uma torre em construção é bom se seguro. Quando não é, preservar coleta e capacidade de resposta reduz o dano."
      ]
    }
  ],
  "Chineses": [
    {
      "question": "Você tem recursos para completar Song, mas o scout revela cavaleiros e seu ouro está aberto. Qual decisão?",
      "options": [
        "Completar Song sem defesa porque aldeões mais rápidos recuperam tudo.",
        "Preparar proteção e adiar o marco se a ameaça excede a defesa.",
        "Investir em outro oficial e ignorar cavalaria."
      ],
      "why": [
        "Song precisa de tempo para recuperar investimento; perder mineradores antes do retorno compromete o plano.",
        "A dinastia precisa de trabalhadores vivos e tempo de retorno. A defesa pode preceder o investimento.",
        "Outro oficial aumenta capacidade econômica, mas não protege a mina de cavaleiros."
      ]
    },
    {
      "question": "Você usa Zhuge Nu contra uma massa de unidades blindadas e o dano efetivo é baixo. O que fazer?",
      "options": [
        "Produzir mais da mesma unidade sem observar a armadura.",
        "Manter as unidades úteis contra alvos leves e preparar resposta à armadura.",
        "Abandonar toda produção militar."
      ],
      "why": [
        "Mais rajadas pequenas contra blindados repetem o problema de dano efetivo por projétil.",
        "Rajadas de muitos projéteis pequenos não eliminam a importância da armadura. Adapte a composição.",
        "Abandonar produção oferece liberdade ao rival; mantenha as unidades úteis e financie a resposta que falta."
      ]
    }
  ],
  "Sultanato de Déli": [
    {
      "question": "Você concluiu o marco de Castelos, mas a melhoria de veterano ainda pesquisa. O inimigo quer lutar agora. Qual avaliação?",
      "options": [
        "A era por si só concede todas as melhorias.",
        "Compare a força atual, não a futura, e escolha defender ou esperar se necessário.",
        "Cancele todas as pesquisas porque são lentas."
      ],
      "why": [
        "Concluir o marco não conclui pesquisa em andamento; avalie atributos disponíveis naquele momento.",
        "O tempo de conclusão faz parte da estratégia de Déli. Uma melhoria incompleta ainda não afeta a batalha.",
        "Cancelar todas as pesquisas abandona benefícios futuros que podem ser mantidos enquanto você defende."
      ]
    },
    {
      "question": "Você tem dois eruditos e pode enviá-los a dois locais sagrados sem escolta. O scout mostra cavalaria inimiga. Qual ajuste?",
      "options": [
        "Enviar ambos porque captura é gratuita.",
        "Concentrar proteção em um objetivo ou adiar; mantenha o outro erudito em tarefa útil.",
        "Produzir elefantes imediatamente, independentemente da era."
      ],
      "why": [
        "Captura sem custo direto não significa sem risco: cavalaria pode eliminar os dois eruditos isolados.",
        "Religiosos expostos podem ser perdidos e o ganho potencial não compensa uma captura insustentável.",
        "Elefantes dependem de era e requisitos; a decisão atual é proteção ou adiamento dos religiosos."
      ]
    }
  ],
  "Malianos": [
    {
      "question": "Você tem renda de ouro elevada, mas falta madeira para casas e produção. Qual ação?",
      "options": [
        "Mover todos para ouro porque a civilização usa ouro.",
        "Realocar parte da coleta para madeira e corrigir população e filas.",
        "Construir outro TC antes de resolver população."
      ],
      "why": [
        "Aumentar ouro não fornece a madeira que falta para casas e edifícios; a fila continuará travada.",
        "Renda passiva permite redistribuir trabalhadores, não ignorar o recurso que limita a produção.",
        "Um novo TC também exige espaço e recursos; primeiro restaure capacidade de produção."
      ]
    },
    {
      "question": "O adversário tem homens de armas e arqueiros. Você pretende fazer apenas lançadores de dardos como se fossem besteiros. Qual ajuste?",
      "options": [
        "Manter só dardos, porque todos os ataques à distância são iguais.",
        "Fazer só Sofá e carregar frontalmente.",
        "Usar Musofadi contra pesados com proteção e dardos contra arqueiros conforme a composição."
      ],
      "why": [
        "Dardos e besteiros não são equivalentes; contra a frente blindada falta dano especializado.",
        "Sofá frontal pode aceitar a luta escolhida pelo inimigo em vez de usar Musofadi e apoio contra arqueiros.",
        "As unidades malianas têm funções próprias; combinar respostas evita uma composição especializada no alvo errado."
      ]
    }
  ],
  "Dinastia Macedônica": [
    {
      "question": "O rival escolheu Hipódromo, mas agora produz várias Guardas Varangianas. Você tem arcos e poucos lanceiros. Qual decisão?",
      "options": [
        "Produzir exclusivamente arcos porque o primeiro marco era de cavalaria.",
        "Manter proteção contra montados, investigar armadura e preparar uma resposta específica.",
        "Cancelar toda defesa e construir segundo TC."
      ],
      "why": [
        "O Hipódromo não garante composição montada; Guardas observadas exigem rever a eficiência dos arcos.",
        "A composição observada supera a hipótese inicial. Adapte-se à infantaria pesada sem abandonar proteção contra cavalaria.",
        "Outro TC consome recursos que poderiam preparar a resposta às Guardas e aos montados."
      ]
    },
    {
      "question": "Você venceu uma troca pequena, mas o rival continua recebendo reforços e você está sem alimento. Qual ação?",
      "options": [
        "Atacar imediatamente porque o placar mostra vantagem.",
        "Recompor renda e produção, renovar visão e escolher o objetivo depois.",
        "Treinar apenas scout."
      ],
      "why": [
        "Uma vitória pequena não repõe alimento; avançar sem reforços pode devolver a vantagem.",
        "A próxima batalha depende de força disponível e reposição, não apenas de mortes anteriores.",
        "Exploração ajuda a decidir, mas só scouts não recuperam a fila nem substituem tropas perdidas."
      ]
    }
  ],
  "Horda Dourada": [
    {
      "question": "O rival chega com Khan, Torguuds e Keshiks, enquanto outro grupo ameaça madeira. Qual prioridade?",
      "options": [
        "Concentrar tudo no Khan e ignorar madeira.",
        "Proteger coleta por aproximação, manter anticavalaria e investigar a escolta antes de escolher o alvo.",
        "Fazer apenas arqueiros comuns contra todos os montados pesados."
      ],
      "why": [
        "Concentrar tudo no Khan deixa madeira exposta e pode desperdiçar dano em guarda-costas.",
        "O líder é protegido e o dano econômico pode ocorrer em outra rota. Defesa local e composição coerente importam mais que foco automático.",
        "Arqueiros comuns não são resposta universal a cavalaria pesada; falta proteção que impeça contato."
      ]
    },
    {
      "question": "Você pode atacar um Ovoo exposto, mas vê lanceiros e cavalaria chegando. O que fazer?",
      "options": [
        "Permanecer até destruir a estrutura mesmo perdendo todo o grupo.",
        "Avaliar retirada e mudar o alvo se a troca se tornou ruim.",
        "Cancelar toda produção econômica."
      ],
      "why": [
        "Perder todo o grupo por um Ovoo pode custar mais do que a negação de pedra obtida.",
        "Negar pedra é útil apenas quando o custo da ação é aceitável.",
        "Cancelar economia reduz sua própria reposição e não resolve o risco da incursão."
      ]
    }
  ],
  "Ordem do Dragão": [
    {
      "question": "Você tem 18 soldados e o inimigo oito dourados. Seus arqueiros causam pouco dano à linha pesada. Qual avaliação?",
      "options": [
        "Atacar imediatamente porque 18 é maior que oito.",
        "Comparar classe, armadura, custo e posição; preservar força e preparar counters.",
        "Produzir apenas mais arqueiros, independentemente do inimigo."
      ],
      "why": [
        "Dezoito contra oito ignora valor individual, armadura e custo; a relação numérica não garante vitória.",
        "O número de unidades ignora custo, armadura e população. Resolva a causa do dano ineficiente.",
        "Mais arcos contra a mesma linha pesada repetem a deficiência de dano efetivo."
      ]
    },
    {
      "question": "Você venceu uma pequena luta, mas o rival possui Burgrave e sua própria produção está parada. Qual ação?",
      "options": [
        "Perseguir até a base inimiga.",
        "Restabelecer filas, reunir reforços e atualizar visão antes de avançar.",
        "Construir torres em qualquer ponto."
      ],
      "why": [
        "Perseguir sem reforços enfrenta a reposição do Burgrave com uma força já desgastada.",
        "A capacidade de reposição altera a próxima batalha. A vitória anterior não garante superioridade futura.",
        "Torres sem objetivo não reativam filas nem revelam a nova posição do exército rival."
      ]
    }
  ],
  "Vikings": [
    {
      "question": "Você está de Franceses e dois Bondi aparecem perto do ouro antes da Feudal. Qual resposta?",
      "options": [
        "Esperar os cavaleiros e carregar frontalmente contra as lanças.",
        "Proteger coletores, investigar rota e preparar resposta de alcance ou defesa conforme disponibilidade.",
        "Mandar toda a economia para atacar a base Viking."
      ],
      "why": [
        "Cavaleiros produzidos depois não impedem a pressão inicial e Bondi preparados são anticavalaria.",
        "Bondi são anticavalaria e podem pressionar cedo. A defesa precisa ocorrer antes da carga.",
        "Enviar a economia à base Viking abandona a coleta ameaçada e expõe trabalhadores à escolta."
      ]
    },
    {
      "question": "Seu plano de arcos funciona contra Berserkers, mas o inimigo adicionou Hirdmen e está formando um bosque. Qual ajuste?",
      "options": [
        "Produzir somente arcos até o final.",
        "Avaliar a linha blindada, preparar antipesados e investigar se é seguro negar o bosque.",
        "Atacar o bosque com toda a força, independentemente da escolta."
      ],
      "why": [
        "Arcos que funcionaram contra Berserkers podem ter rendimento muito menor contra Hirdmen.",
        "A composição e a produção futura mudaram. Adapte counters e avalie o objetivo sem sacrificar toda a força.",
        "Atacar o bosque sem verificar escolta pode perder a força necessária para contestar os reforços."
      ]
    }
  ],
  "Bizantinos": [
    {
      "question": "Você dispõe de 120 azeite, um lote hipotético exige 300 e a renda observada caiu de 60 para 30 azeite/min. O inimigo está atacando agora. Qual ação?",
      "options": [
        "Esperar três minutos sem produzir nada, pois o tempo anterior ainda vale.",
        "Proteger a renda e fazer defesa convencional enquanto faltam cerca de seis minutos para financiar o lote.",
        "Pagar o lote com ouro sem verificar o menu."
      ],
      "why": [
        "Usa uma taxa que deixou de existir e perde tempo de defesa.",
        "180/30 = 6 min antes do treinamento; a ameaça exige ação agora.",
        "Ouro não substitui automaticamente a moeda do contrato."
      ]
    },
    {
      "question": "O adversário tem lanças posicionadas e besteiros, e você tem catafractos e azeite. Qual plano?",
      "options": [
        "Carregar frontalmente porque a investida anula lanças.",
        "Contratar qualquer unidade e atacar sem conferir o lote.",
        "Usar apoio adequado para retirar a proteção inimiga, preservar cavalaria e procurar rota ou objetivo alternativo."
      ],
      "why": [
        "Lanças preparadas continuam perigosas.",
        "Contrato e composição precisam atender ao alvo.",
        "Use a mobilidade após criar uma abertura."
      ]
    }
  ],
  "Japoneses": [
    {
      "question": "Você joga de Japoneses e o rival mistura homens de armas e cavalaria pesada. Qual adaptação?",
      "options": [
        "Construir besteiros comuns como em todas as civilizações.",
        "Produzir Onna-Musha para pressionar pesados, com lanceiros protegendo a retaguarda quando necessário.",
        "Fazer só Yumi, pois todo ataque à distância tem o mesmo efeito contra armadura."
      ],
      "why": [
        "A árvore japonesa substitui besteiros por Onna-Musha.",
        "Dano especializado e proteção se complementam.",
        "Dano genérico à distância pode ser ineficiente contra armadura."
      ]
    },
    {
      "question": "Seu grupo de Samurai Montado perdeu a deflexão no primeiro choque contra lanceiros. Qual decisão?",
      "options": [
        "Permanecer em contato por quinze segundos esperando restauração garantida.",
        "Recuar por rota segura, verificar recuperação fora de combate e usar apoio para abrir passagem.",
        "Atacar com o estandarte sozinho para recuperar a aura."
      ],
      "why": [
        "A nota oficial especifica recuperação fora de combate.",
        "A deflexão não elimina o counter anticavalaria.",
        "Expõe uma unidade de apoio e não resolve a linha de lanças."
      ]
    }
  ],
  "Aiúbidas": [
    {
      "question": "Você precisa sobreviver à pressão imediata e pensa em Growth porque três aldeões hipoteticamente rendem 105 recursos/min. Qual decisão?",
      "options": [
        "Escolher Growth sempre, porque retorno futuro compensa qualquer perda.",
        "Avaliar defesa presente; escolher uma ala e produção que resolvam a ameaça antes do retorno econômico.",
        "Escolher Advancement e ignorar produção até Castelos."
      ],
      "why": [
        "O cálculo exige trabalhadores vivos e tempo.",
        "Escolha condicionada à ameaça e à capacidade de defesa.",
        "Avançar sem unidades não elimina a pressão."
      ]
    },
    {
      "question": "Seis Saqueadores em arco encontram cavalaria e vários arqueiros inimigos. Como agir?",
      "options": [
        "Trocar para espada e atacar todos sem olhar a escolta.",
        "Manter arco a qualquer custo, mesmo se os cavaleiros alcançarem o grupo.",
        "Avaliar retirada e posição; usar espada contra cavalaria separada e evitar fogo concentrado dos arqueiros."
      ],
      "why": [
        "O bônus anticavalaria não protege de toda composição.",
        "A postura de arco pode deixar a unidade vulnerável ao contato.",
        "Postura e seleção do combate importam juntas."
      ]
    },
    {
      "question": "Você iniciou a partida de treino diretamente em Castelos e faltam alas. Qual ação?",
      "options": [
        "Concluir que a civilização não possui as opções.",
        "Repetir nas Trevas, pois o suporte documenta limitação em partidas iniciadas em eras avançadas.",
        "Alterar o manual com base em uma única partida."
      ],
      "why": [
        "Ignora o problema conhecido.",
        "Controle a configuração.",
        "Observação isolada sob erro conhecido não comprova uma regra geral."
      ]
    }
  ],
  "Joana d'Arc": [
    {
      "question": "O inimigo protege ouro com muitos lanceiros; você joga de Joana e tem cavaleiros. Qual ação?",
      "options": [
        "Carregar todos com a heroína para acelerar experiência.",
        "Acrescentar arqueiros, avaliar forma à distância e procurar outro alvo ou retirada.",
        "Deixar Joana sozinha lutando para o resto coletar experiência."
      ],
      "why": [
        "Lanças são counter e a experiência não paga perdas automaticamente.",
        "Preserve a força e retire a proteção antes da carga.",
        "A heroína isolada corre risco de morrer e perder tempo de apoio."
      ]
    },
    {
      "question": "Joana chegou ao nível 3 e você escolheu Campeões. O guia antigo diz que só podem ser treinados em fortaleza. O que fazer?",
      "options": [
        "Esperar construir fortaleza sem verificar a árvore.",
        "Consultar o quartel e requisitos atuais, pois a nota 12.1.2454 confirma produção dos companheiros em quartel e estábulo.",
        "Treinar Riders em massa sem considerar a escolha."
      ],
      "why": [
        "Segue descrição antiga.",
        "Notas posteriores prevalecem.",
        "Companheiros dependem da escolha e do requisito real."
      ]
    },
    {
      "question": "Você enfrenta Joana e ela se aproxima de um grupo grande de lanceiros com forma de espada e escolta de arqueiros. Qual decisão?",
      "options": [
        "Agrupar todos os lanceiros no mesmo ponto e perseguir a heroína.",
        "Evitar concentração excessiva, proteger coleta e usar apoio à distância; lutar quando a posição for favorável.",
        "Abandonar o ouro mesmo quando poderia defendê-lo."
      ],
      "why": [
        "Facilita dano em área e exposição à escolta.",
        "Negue luta favorável sem entregar território gratuitamente.",
        "Retirada pode ser necessária, mas abandonar coleta defensável concede vantagem econômica."
      ]
    }
  ],
  "Legado de Zhu Xi": [
    {
      "question": "O inimigo cerca o depósito ampliado pelos Jardins. O que a expansão do estoque garante?",
      "options": [
        "O ouro extra entra integralmente na conta mesmo sem coleta.",
        "O depósito pode conter mais recursos, mas o acesso e os pagamentos condicionais importam.",
        "O marco gera automaticamente o mesmo fluxo contínuo de sua versão inicial."
      ],
      "why": [
        "Confunde estoque com liquidez.",
        "O benefício exige considerar a reforma e o controle do recurso.",
        "A nota 16.1.9737 retirou a antiga renda por minuto."
      ]
    },
    {
      "question": "Sua arquearia supervisionada está parada por falta de madeira. Qual decisão?",
      "options": [
        "Construir outras duas arquearias.",
        "Manter supervisão e ignorar coleta.",
        "Corrigir o fluxo de madeira e usar o oficial em tarefa útil até financiar a fila."
      ],
      "why": [
        "Capacidade adicional não resolve falta de insumo.",
        "Supervisão sem fila é improdutiva.",
        "Resolva o gargalo de recursos."
      ]
    },
    {
      "question": "O rival começa a usar homens de armas contra Zhuge Nu. Qual resposta?",
      "options": [
        "Aumentar exclusivamente a mesma unidade.",
        "Preservar o grupo para alvos leves, investigar armadura e preparar resposta adequada.",
        "Ativar Song porque isso automaticamente ignora armadura."
      ],
      "why": [
        "Rajadas sofrem com armadura.",
        "Adapte a composição.",
        "Dinastia não elimina essa interação."
      ]
    }
  ],
  "Casa de Lancaster": [
    {
      "question": "Duas propriedades cobrem os mesmos oito aldeões. A contribuição variável duplica?",
      "options": [
        "Sim, toda aura de edifício acumula.",
        "Não, a nota da reforma especifica ausência de acumulação; procure outro grupo de trabalhadores.",
        "Sim, se os aldeões estiverem em dois tipos de recurso."
      ],
      "why": [
        "Contraria a regra documentada.",
        "A renda-base de cada prédio é distinta da aura.",
        "O tipo de recurso não justifica duplicar a aura."
      ]
    },
    {
      "question": "O adversário chega com cavalaria e você está juntando pedra para outra propriedade. Qual decisão?",
      "options": [
        "Terminar todas as propriedades antes de fazer tropas.",
        "Recuar coletores ameaçados, produzir lanças e reavaliar a expansão após defender.",
        "Produzir exclusivamente Yeomen, pois têm alcance."
      ],
      "why": [
        "Retorno depende de sobreviver.",
        "Defesa resolve o problema imediato.",
        "Alcance não substitui proteção anticavalaria."
      ]
    },
    {
      "question": "Um guia diz que cada Manor acrescenta Demilancers grátis à primeira mobilização. Como interpretar?",
      "options": [
        "Adotar como regra atual sem conferir.",
        "Ignorar o Castelo de Lancaster por completo.",
        "Consultar o painel e a reforma de 15.2.7380: desconto por Manor ativo substituiu a quantidade adicional."
      ],
      "why": [
        "Reproduz mecânica anterior.",
        "Descarta uma ferramenta útil.",
        "Confira também o aumento posterior do tamanho do grupo."
      ]
    }
  ],
  "Cavaleiros Templários": [
    {
      "question": "Você tem 350 ouro e 650 pedra, mas o adversário aproxima aríetes e sua defesa não está pronta. Qual decisão?",
      "options": [
        "Construir fortaleza avançada porque os recursos já estão reservados.",
        "Priorizar defesa e escolher uma posição protegida ou adiar a fortaleza.",
        "Gastar tudo em uma segunda expansão econômica."
      ],
      "why": [
        "Ter o custo não garante sobrevivência da construção.",
        "Posição e exército justificam o investimento.",
        "Aumenta vulnerabilidade sem resolver o ataque."
      ]
    },
    {
      "question": "Você escolheu Antioquia e enfrenta arqueiros em Castelos. Qual alternativa é coerente?",
      "options": [
        "Contar com Hospitalários e Chevaliers desbloqueados na mesma Feudal.",
        "Escolher Castela se a necessidade for Genitours e manter proteção contra lanças.",
        "Produzir exclusivamente Serjeants porque a armadura corpo a corpo protege de flechas."
      ],
      "why": [
        "Comendas são escolhas exclusivas por era.",
        "A nova unidade complementa a escolha anterior.",
        "Confunde armadura corpo a corpo com armadura à distância."
      ]
    },
    {
      "question": "Seu ouro de peregrinos cai, apesar de o número de grupos enviados continuar igual. O que investigar?",
      "options": [
        "Somente o número de peregrinos que partem.",
        "Chegadas, rota, distância e interrupções; mantenha mineração se necessário.",
        "Assumir que capturar local sagrado resolve toda peregrinação."
      ],
      "why": [
        "Partidas não equivalem a entregas.",
        "A renda depende de completar jornadas.",
        "Captura e peregrinação são mecanismos distintos."
      ]
    }
  ],
  "Sengoku Daimyo": [
    {
      "question": "Um Yatai atingiu o requisito de 215 alimento e enviou um comerciante. O que ainda deve ser verificado?",
      "options": [
        "Nada, toda entrega já entrou no estoque.",
        "A rota e chegada ao Matsuri, pois envio e entrega não são a mesma coisa.",
        "Se uma fortaleza templária está ativa."
      ],
      "why": [
        "Confunde etapas distintas da economia.",
        "Proteção da cadeia importa.",
        "Mistura sistemas de civilizações diferentes."
      ]
    },
    {
      "question": "Você escolheu Oda e o inimigo revela vários cavaleiros. Qual resposta?",
      "options": [
        "Produzir somente Yumi para aproveitar o bônus do clã.",
        "Adicionar lanceiros em proteção local e usar Yumi contra alvos apropriados.",
        "Construir mais feudos sem produzir tropas."
      ],
      "why": [
        "Bônus não elimina o counter.",
        "Composição complementa especialização.",
        "Investimento não resolve ameaça imediata."
      ]
    },
    {
      "question": "Você joga com Castle of the Crow e pretende reforçar o alcance de aríetes. Qual interpretação?",
      "options": [
        "O bônus se aplica automaticamente a todo cerco.",
        "O bônus é para cerco à distância, conforme esclarecimento 17.0; confira o equipamento elegível.",
        "O marco aumenta alcance de todos os aldeões."
      ],
      "why": [
        "Generaliza indevidamente.",
        "Leia a classe antes de planejar.",
        "Não tem relação com o efeito documentado."
      ]
    }
  ],
  "Dinastia Tughlaq": [
    {
      "question": "Você tem alimento para um Healer ou uma pesquisa cara, mas chega pressão Feudal. Qual decisão?",
      "options": [
        "Pesquisar sempre porque termina rapidamente.",
        "Avaliar unidades necessárias para sobreviver e pesquisar quando o saldo permitir.",
        "Ignorar a pressão e construir um forte avançado."
      ],
      "why": [
        "Rapidez não significa gratuidade.",
        "O orçamento precisa resolver ameaça atual.",
        "Construção exposta pode agravar a perda."
      ]
    },
    {
      "question": "Qual função do Ballista Elephant?",
      "options": [
        "Substitui o cavaleiro leve e deve perseguir arqueiros sozinho.",
        "Cerco montado de disparo que atravessa alvos, com escolta e espaço de população.",
        "Depósito móvel de alimento e madeira."
      ],
      "why": [
        "Esse papel pertence ao Raider.",
        "Custo e população exigem proteção.",
        "É função do Worker Elephant."
      ]
    },
    {
      "question": "Seu TC fica parado por falta de alimento. Vale aumentar produção com governador sem mudar coleta?",
      "options": [
        "Sim, porque velocidade cria alimento.",
        "Não necessariamente; restaure fluxo alimentar para utilizar capacidade extra.",
        "Sim, desde que o forte esteja mais longe."
      ],
      "why": [
        "Confunde capacidade e insumo.",
        "Resolva o gargalo.",
        "Distância não fornece alimento automaticamente."
      ]
    }
  ],
  "Dinastia Jin": [
    {
      "question": "Você tem três pastagens cheias e pode consumir cavalos para produzir instantaneamente. Quando vale?",
      "options": [
        "Sempre, porque os cavalos não têm outro uso.",
        "Quando reforço imediato resolve ameaça ou oportunidade suficiente para compensar a redução temporária de vida.",
        "Nunca, mesmo se a base estiver prestes a cair."
      ],
      "why": [
        "Ignora bônus de cavalos armazenados.",
        "Compare tempo, estoque e objetivo.",
        "Defesa urgente pode valer mais que bônus futuro."
      ]
    },
    {
      "question": "Dois tributários aumentam o limite de aldeões montados. O que acontece?",
      "options": [
        "Seis aldeões surgem gratuitamente.",
        "O limite de referência aumenta em seis; ainda é preciso pagar e produzir os trabalhadores.",
        "Todo aldeão comum vira montado."
      ],
      "why": [
        "Confunde capacidade com concessão.",
        "Preserve orçamento e tempo de TC.",
        "Não é transformação automática."
      ]
    },
    {
      "question": "O rival concentra lanceiros para impedir Iron Pagodas. Qual resposta?",
      "options": [
        "Carregar através das lanças porque ataque em área ignora counters.",
        "Pressionar com Mohe e Bed Crossbow quando apropriado, manter visão e buscar outra rota.",
        "Produzir exclusivamente mais Iron Pagodas e ignorar defesa."
      ],
      "why": [
        "Área não anula anticavalaria.",
        "Apoio e posição abrem oportunidades.",
        "Repete a composição combatida e expõe a economia."
      ]
    }
  ],
  "Escoceses": [
    {
      "question": "Você convocou Pikemen e ainda tem duas cargas no Hall. Pode convocar Pikemen novamente?",
      "options": [
        "Sim, cargas significam uso ilimitado de cada tipo.",
        "Não: cada tipo é de uso único; use produção normal ou outra mobilização disponível.",
        "Sim, desde que pesquise uma tecnologia das Highlands."
      ],
      "why": [
        "Confunde carga com permissão de repetir tipo.",
        "Planeje a reserva e reposição convencional.",
        "Desconto regional não revoga limite de uso."
      ]
    },
    {
      "question": "A Pedra devolve 30% do custo elegível em ouro. Você tem 90 madeira e deseja construir um prédio de 150 madeira. Qual decisão?",
      "options": [
        "Construir imediatamente, pois o custo líquido seria 105 madeira.",
        "Esperar madeira suficiente; o reembolso posterior é em ouro, não madeira.",
        "Comprar um prédio sem função para ganhar madeira."
      ],
      "why": [
        "O pagamento original não muda de recurso.",
        "Financie o preço integral antes do retorno.",
        "O reembolso não entrega madeira."
      ]
    },
    {
      "question": "Você enfrenta Escoceses com Franceses e encontra gado junto à casa-torre, Pikemen na frente e arqueiros atrás. O que fazer?",
      "options": [
        "Carregar todos os cavaleiros diretamente contra as lanças.",
        "Buscar outro alvo, preservar cavalaria, e usar apoio para abrir passagem se for vantajoso.",
        "Desistir de toda pressão e produzir apenas mais cavaleiros."
      ],
      "why": [
        "A proteção anticavalaria torna a carga arriscada.",
        "A pressão deve explorar a região menos defendida.",
        "A composição não resolve a ameaça observada."
      ]
    }
  ]
};
