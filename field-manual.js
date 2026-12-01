/* Orientações editoriais originais; fontes oficiais por civilização. Revisão 30/11/2026. Aberturas conceituais, não builds testadas. */
const fieldGuides = [
  [
    "Ingleses",
    "english",
    "Baixa",
    "Fazendas eficientes e rede defensiva.",
    "Ovelhas e ouro; Salão do Conselho; madeira para quartel e casas.",
    "Arcos longos e lanceiros; besteiros contra blindados.",
    "Pressione coleta exposta e preserve os arqueiros.",
    "Flanqueie com cavalaria leve quando não houver lanças; evite a rede defensiva.",
    "Repita cinco aberturas e volte de uma incursão com os arcos longos vivos."
  ],
  [
    "Franceses",
    "french",
    "Baixa",
    "Cavalaria pesada precoce e mobilidade.",
    "Alimento e ouro para Escola de Cavalaria; madeira para arquearia e casas.",
    "Cavaleiros reais e arqueiros; besteiros contra blindados.",
    "Ataque coletores em lados diferentes; recue contra lanças.",
    "Distribua lanceiros perto de recursos vulneráveis e ataque a escolta de arqueiros.",
    "Faça três incursões com o mesmo cavaleiro."
  ],
  [
    "Sacro Império Romano",
    "holy-roman-empire",
    "Média",
    "Prelados inspiram trabalhadores; economia sustenta infantaria e relíquias.",
    "Posicione prelado e Capela de Aachen perto de recursos; prepare defesa antes de Castelos.",
    "Homens de armas e apoio à distância; Landsknechte protegidos contra grupos.",
    "Dispute relíquias e transforme renda em reforços.",
    "Pressione ouro, recursos fora da inspiração e relíquias; use besteiros contra armadura.",
    "Chegue a Castelos mantendo o TC ativo e capture uma relíquia."
  ],
  [
    "Otomanos",
    "ottomans",
    "Média",
    "Escolas militares geram tropas; vizires e Mehters complementam a força.",
    "Colete pedra para escolas quando seguro; avance e construa produção paga.",
    "Sipahis e arqueiros; janízaros contra montados, cerco protegido.",
    "Combine produção gratuita e paga, sem esperar acumular tropas passivamente.",
    "Ameace escolas isoladas; explore vulnerabilidade dos janízaros a ataques à distância.",
    "Mantenha escolas e produção paga funcionando cinco minutos."
  ],
  [
    "Dinastia Abássida",
    "abbasid-dynasty",
    "Média",
    "Casa da Sabedoria, alas e Idade de Ouro.",
    "Escolha ala conforme objetivo; reserve madeira e pedra para segundo TC apenas se seguro.",
    "Lanceiros, arqueiros e camelos situacionais; depois tropas pesadas e cerco.",
    "Defenda expansão e converta novos aldeões em produção.",
    "Investigue ala e pedra; ameace construtores e recursos externos antes do retorno do TC.",
    "Mantenha dois TCs ativos durante cinco minutos sob pressão."
  ],
  [
    "Rus",
    "rus",
    "Média",
    "Economia associada a caça, cabanas e mobilidade.",
    "Explore fauna e ovelhas; planeje ouro conforme regras de recompensa do patch.",
    "Cavaleiros e arqueiros; lanceiros na defesa; Streltsy mais tarde.",
    "Controle alimento externo e use tropas móveis em rotas distintas.",
    "Conteste caça e proteja coletores; antecipe anticavalaria.",
    "Explore sem parar o TC e execute duas incursões em rotas diferentes."
  ],
  [
    "Mongóis",
    "mongols",
    "Alta",
    "Ovoo, produção especial com pedra e mobilidade.",
    "Posicione Ovoo e produção; escolha pressão inicial ou avanço Feudal.",
    "Keshiks com apoio; Mangudai para incursões, não contra qualquer exército.",
    "Ataque pontos expostos e proteja comércio se investir nele.",
    "Observe Ovoo e construções avançadas; use lanceiros localmente e arqueiros contra Mangudai quando adequado.",
    "Faça uma incursão e realoque trabalhadores ameaçados sem interromper produção."
  ],
  [
    "Chineses",
    "chinese",
    "Alta",
    "Oficiais imperiais, supervisão e dinastias.",
    "Avance, supervisione coleta ou produção; avalie Song apenas se houver segurança.",
    "Zhuge Nu contra leves; lanceiros contra montados; pólvora e cerco depois.",
    "Converta dinastias em poder militar sem comprar bônus inúteis.",
    "Pressione recursos externos durante investimento em marcos; blindados contra dano leve quando viável.",
    "Ative uma dinastia sem parar produção de aldeões."
  ],
  [
    "Sultanato de Déli",
    "delhi-sultanate",
    "Alta",
    "Pesquisas sem custo de recursos, eruditos e locais sagrados.",
    "Construa mesquita, inicie pesquisas e prepare tropas para disputar o mapa.",
    "Lanceiros, arqueiros e cavaleiros leves; elefantes situacionais depois.",
    "Use tecnologias concluídas e locais sagrados para dominar território.",
    "Dispute locais sagrados e ameace eruditos expostos; não abandone mapa.",
    "Capture e defenda um local sagrado enquanto mantém pesquisas."
  ],
  [
    "Malianos",
    "malians",
    "Alta",
    "Minas a céu aberto, gado e tropas especializadas.",
    "Planeje mina e casas; avance e faça tropas antes de expandir gado se ameaçado.",
    "Donso contra cavalaria; Musofadi contra armadura; Sofá e arqueiros situacionais.",
    "Proteja renda passiva e financie pressão contínua.",
    "Ataque fontes passivas expostas; não use cavalaria contra Donso preparados.",
    "Defenda uma mina e adapte sua composição a duas ameaças."
  ],
  [
    "Bizantinos",
    "byzantines",
    "Alta",
    "Cisternas, azeite e mercenários.",
    "Planeje cobertura de cisternas; escolha contrato de mercenários para preencher uma lacuna.",
    "Limítanes, apoio à distância e mercenários conforme rival; catafractos situacionais.",
    "Converta azeite em reforços complementares.",
    "Investigue contratos e tropas reais; pressione recursos externos.",
    "Use mercenários complementares à força regular e proteja cisternas."
  ],
  [
    "Japoneses",
    "japanese",
    "Média",
    "Samurais, Bannermen e bônus de infraestrutura.",
    "Planeje melhorias do TC se úteis, sem atrasar toda produção militar.",
    "Samurais com lanceiros ou arqueiros; estandartes junto à força.",
    "Aproveite melhorias e estandartes em lutas favoráveis.",
    "Use besteiros contra armadura e mobilidade contra recursos dispersos.",
    "Mantenha estandarte junto a uma composição mista."
  ],
  [
    "Aiúbidas",
    "ayyubids",
    "Média",
    "Alas da Casa da Sabedoria oferecem bônus de avanço distintos.",
    "Escolha ala econômica apenas se seguro, ou militar para pressão imediata.",
    "Ghulams, camelos e apoio à distância conforme alvo.",
    "Ataque enquanto seu bônus de avanço representa superioridade.",
    "Identifique ala e pico de poder; pressione transições econômicas.",
    "Compare duas alas e anote o momento em que geram vantagem."
  ],
  [
    "Joana d'Arc",
    "jeanne-darc",
    "Média a alta",
    "Heroína evolui e apoia tropas.",
    "Avance, estabeleça cavalaria e preserve Joana nas primeiras ações.",
    "Cavaleiros e arqueiros com habilidades da heroína.",
    "Busque lutas favoráveis sem sacrificar a heroína.",
    "Não alimente combates ruins; use anticavalaria e proteja coletores.",
    "Faça duas incursões mantendo Joana e o TC ativos."
  ],
  [
    "Ordem do Dragão",
    "order-of-the-dragon",
    "Média",
    "Unidades douradas caras, fortes e com maior consumo populacional.",
    "Priorize alimento e ouro; escolha marco e produção conforme ameaça.",
    "Lanceiros dourados contra montados; homens de armas e besteiros situacionais.",
    "Preserve unidades feridas e mantenha capacidade de reposição.",
    "Compare valor investido, não contagem; use counters e concentre dano.",
    "Retire unidade ferida e vença confronto com tipos complementares."
  ],
  [
    "Legado de Zhu Xi",
    "zhu-xis-legacy",
    "Alta",
    "Oficiais e dinastias com foco próprio de eficiência.",
    "Escolha rota de marcos e supervisão sem atrasar defesa.",
    "Zhuge Nu e lanceiros; blindados ou besteiros conforme rival.",
    "Transforme eficiência em um timing e adapte após a resposta.",
    "Investigue marcos, unidades e janelas de investimento.",
    "Compare duas aberturas e registre quando surge força utilizável."
  ],
  [
    "Casa de Lancaster",
    "house-of-lancaster",
    "Média",
    "Manors sustentam renda e melhorias exclusivas.",
    "Planeje propriedade senhorial e marco, reservando produção defensiva.",
    "Arqueiros e linha de frente; tropas pesadas e cerco depois.",
    "Converta renda em controle e reforços.",
    "Pressione Manors isolados; flanqueie arqueiros desprotegidos.",
    "Mantenha uma propriedade produtiva enquanto defende um ataque."
  ],
  [
    "Cavaleiros Templários",
    "the-knights-templar",
    "Alta",
    "Ordens e escolhas de avanço definem especialização.",
    "Leia bônus das ordens antes de escolher e financie defesa.",
    "Cavalaria ou infantaria especializada conforme ordem; counters complementares.",
    "Explore pico de poder da ordem escolhida.",
    "Identifique ordem e tropas; não aplique resposta única.",
    "Compare duas ordens e explique o efeito na composição."
  ],
  [
    "Horda Dourada",
    "golden-horde",
    "Média a alta",
    "Tenda Dourada, éditos e postos fortificados.",
    "Planeje primeiro posto útil e mantenha economia e tropas.",
    "Cavalaria com apoio à distância; anticavalaria conforme rival.",
    "Expanda rede territorial com escolta e objetivos claros.",
    "Proteja coleta com lanças, conteste áreas fora dos postos e use cerco protegido.",
    "Estabeleça posto útil e dispute duas fontes de recursos."
  ],
  [
    "Dinastia Macedônica",
    "macedonian-dynasty",
    "Alta",
    "Prata, Arsenal e reforços varangianos.",
    "Organize mineração e depósitos; escolha marco conforme plano.",
    "Varangianos e apoio adequado ao alvo; resposta a blindados e lanças.",
    "Combine melhorias e reforços em timing militar.",
    "Identifique marco e tropas; pressione mineração exposta e evite trocas ruins contra unidades melhoradas.",
    "Escolha uma melhoria e execute ofensiva com reforços."
  ],
  [
    "Sengoku Daimyo",
    "sengoku-daimyo",
    "Alta",
    "Clãs daimyo especializam a estratégia.",
    "Escolha clã após estudar benefícios; estabeleça defesa.",
    "Composição conforme clã, com anticavalaria e resposta a blindados.",
    "Explore a especialização em objetivo concreto.",
    "Identifique clã e unidades; não confunda com Japoneses.",
    "Compare dois clãs em partidas curtas e descreva fraquezas."
  ],
  [
    "Dinastia Tughlaq",
    "tughlaq-dynasty",
    "Alta",
    "Elefantes trabalhadores, fortes e governadores.",
    "Organize elefante como apoio logístico e planeje forte conforme necessidade.",
    "Infantaria e apoio à distância; elefantes com economia e proteção.",
    "Escolha governador que resolva gargalo e defenda regiões produtivas.",
    "Ameace logística fora dos fortes; confira tags de cavalaria e armadura dos elefantes antes do counter.",
    "Reduza deslocamento de coletores e defenda uma região."
  ],
  [
    "Dinastia Jin",
    "jin-dynasty",
    "Alta",
    "Aldeões montados caros, móveis e produtivos.",
    "Equilibre alimento e ouro e proteja o investimento nos trabalhadores.",
    "Tropas móveis disponíveis e counters conforme era.",
    "Explore recursos externos com visão e retirada segura.",
    "Force deslocamento de coletores; use anticavalaria contra tropas montadas.",
    "Retire trabalhadores montados de uma incursão sem perder todos."
  ],
  [
    "Escoceses",
    "scots",
    "Média a alta",
    "Feudalização, marcos e Mustering Hall.",
    "Planeje construções dentro de áreas de bônus e produção defensiva.",
    "Infantaria e apoio à distância ou montado conforme ameaça.",
    "Combine melhorias e mobilização numa ofensiva com reforços.",
    "Observe marcos e melhorias; escolha arqueiros contra leves ou besteiros contra blindados.",
    "Organize construções ao redor do marco sem bloquear produção."
  ],
  [
    "Vikings",
    "vikings",
    "Média a alta",
    "Sagas, casas longas e Völur; Bondi e Berserkers.",
    "Organize casas longas e coleta; escolha saga conforme objetivo.",
    "Bondi para proteção, Berserkers para pressão; Jylland Knights situacionais.",
    "Use sagas e habilidades em lutas escolhidas.",
    "Identifique armadura e lanceiros; explore alcance e prepare anticavalaria contra Jylland Knights.",
    "Use Bondi e Berserkers em papéis distintos e recue de combate ruim."
  ]
];
const doctrineGuides = [
  [
    "Dark Age Rush",
    "Primeira era",
    "Alvo exposto e civilização com ameaça precoce.",
    "Produza força pequena, negue coleta e mantenha avanço possível.",
    "Proteja coletores e use cobertura do TC.",
    "Aborte se o rival estabilizou."
  ],
  [
    "Feudal Rush",
    "Pressão Feudal",
    "Abertura com tropas cedo.",
    "Prepare reforços e ameace ouro, alimento ou expansão.",
    "Identifique composição, produza counters e proteja coleta.",
    "Transicione se perdas não geram retorno."
  ],
  [
    "Feudal All-in",
    "Ofensiva concentrada",
    "Janela clara e disposição para adiar Castelos.",
    "Invista em produção, melhorias e cerco apropriado.",
    "Sobreviva com counters e posições defensivas.",
    "Preserve tropas se não consegue dano suficiente."
  ],
  [
    "Tower Rush",
    "Negação por torres",
    "Recurso exposto e construtor protegido.",
    "Posicione torre para negar coleta sem sacrificar escolta.",
    "Negue construção se seguro ou realoque coletores.",
    "Não construa mais torres se o alvo deixou de importar."
  ],
  [
    "Fast Castle",
    "Castelos rápido",
    "Segurança e objetivo imediato na terceira era.",
    "Reserve alimento e ouro, faça defesa mínima e planeje primeira unidade.",
    "Pressione ouro e marco durante transição.",
    "Adie se ameaça militar superar defesa."
  ],
  [
    "2TC Boom",
    "Expansão econômica",
    "Segurança para pagar TC adicional.",
    "Reserve madeira e pedra, escolha local útil e proteja construção.",
    "Investigue mineração, pressione expansão e recursos.",
    "Interrompa nova expansão se faltar tropas."
  ],
  [
    "Fast Imperial",
    "Imperial rápido",
    "Economia forte, segurança e objetivo claro.",
    "Reserve recursos e planeje melhorias ou cerco.",
    "Pressione antes do retorno e controle ouro.",
    "Não avance se não consegue defender."
  ],
  [
    "Turtle",
    "Defesa concentrada",
    "Pode absorver pressão e crescer.",
    "Proteja pontos críticos e mantenha coleta e counters.",
    "Controle recursos externos e prepare cerco.",
    "Saia quando houver oportunidade."
  ],
  [
    "Raiding",
    "Incursões econômicas",
    "Tropas móveis e recursos vulneráveis.",
    "Ataque com grupos pequenos e recue antes de counters.",
    "Visão, lanças locais e abrigo seletivo.",
    "Mude alvo quando zona estiver protegida."
  ],
  [
    "Timing Push",
    "Pico de poder",
    "Melhoria ou avanço gera superioridade temporária.",
    "Concentre tropas e chegue antes da resposta.",
    "Observe preparo e fortaleça defesa.",
    "Recue se pico passou."
  ],
  [
    "Attrition",
    "Desgaste",
    "Economia e reposição superiores.",
    "Mantenha filas, recursos e reforços; escolha trocas úteis.",
    "Ataque logística e preserve unidades caras.",
    "Reavalie se rival repõe mais rápido."
  ],
  [
    "Containment",
    "Confinamento",
    "Pode controlar saídas sem invadir fortificações.",
    "Controle ouro, comida e rotas com tropas e visão.",
    "Abra rota alternativa ou concentre força para romper.",
    "Não disperse grupos vulneráveis."
  ],
  [
    "Map Domination",
    "Controle territorial",
    "Força permite disputar recursos e objetivos.",
    "Ocupe posições, dispute relíquias e locais sagrados.",
    "Priorize objetivos e concentre tropas.",
    "Não tente defender tudo."
  ],
  [
    "Trade Boom",
    "Comércio",
    "Rota segura e tempo para retorno.",
    "Escolha rota longa defensável e adicione comerciantes gradualmente.",
    "Investigue e pressione rotas comerciais.",
    "Reduza investimento se rota insustentável."
  ]
];

/* v0.8.3: doutrinas aprofundadas; consulta 01/12/2026. */
const doctrineDeepSources={
  "patch": [
    "Notas oficiais 17.0.12260 e hotfix 17.0.12303",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/"
  ],
  "mongols": [
    "Mongóis: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/mongols/"
  ],
  "english": [
    "Ingleses: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/english/"
  ],
  "french": [
    "Franceses: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/french/"
  ],
  "abbasid": [
    "Abássidas: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/abbasid-dynasty/"
  ],
  "build": [
    "Layla Coach: abertura, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/pt/learn/start/build-order-basics"
  ],
  "scout": [
    "Layla Coach: reconhecimento, série 17.0",
    "https://www.laylacoach.com/pt/learn/start/scouting-guide"
  ],
  "feudal": [
    "Layla Coach: Feudal ou Castelos rápido, série 17.0",
    "https://www.laylacoach.com/pt/learn/start/feudal-or-fast-castle"
  ],
  "siege": [
    "Layla Coach: defesa contra cerco",
    "https://www.laylacoach.com/learn/mechanics/defending-siege-pushes"
  ],
  "ram": [
    "Explorer: aríete, dados indexados; abertura incompleta",
    "https://www.aoe4world.com/explorer/units/battering-ram"
  ],
  "engineering": [
    "Explorer preview: engenharia de cerco, índice dinâmico",
    "https://explorer-preview.aoe4world.com/technologies/siege-engineering"
  ],
  "tower": [
    "Layla Coach: defesa de tower rush; ressalva sobre guarnição",
    "https://www.laylacoach.com/pt/learn/matchups/beat-tower-rush"
  ],
  "outpost": [
    "AoE4 Helper: posto avançado inglês, custos e histórico",
    "https://www.aoe4.club/en/civs/english/buildings/outpost"
  ],
  "garrison": [
    "Wiki comunitária: guarnição e armamento do posto avançado",
    "https://ageofempires.fandom.com/wiki/Outpost_(Age_of_Empires_IV)"
  ]
};
const doctrineDeepGuides={
  "Dark Age Rush": {
    "summary": "Ataque ainda nas Trevas para negar uma tarefa econômica, obter informação e atrasar a transição adversária, sem confundir pressão precoce com compromisso de vencer antes da Feudal.",
    "essential": [
      "Escolha unidade realmente disponível nas Trevas e um alvo vulnerável; a maior parte das civilizações não tem todo o elenco nessa era.",
      "Mantenha o centro urbano (TC) produzindo aldeões. Defina antes de atacar qual recurso quer negar e quando deve retirar.",
      "Se o adversário protege a coleta ou chega à Feudal com counters, recue, use visão e converta para abertura normal."
    ],
    "sections": [
      [
        "1. Objetivo: comprar tempo, não caçar mortes",
        "Um rush é um ataque antecipado; nesta doutrina, a primeira ameaça chega ainda na Idade das Trevas. O objetivo pode ser impedir ouro para o avanço, forçar deslocamento de coleta, proteger o próprio acesso a ovelhas ou obrigar o adversário a investir em defesa. A morte de aldeões é possível, mas não é requisito. O Mongol possui Ovoo e produção militar acelerável por pedra; Ingleses têm acesso precoce a homens de armas. [mongols] [english] Antes de construir quartel, determine o custo de desviar alimento e madeira do avanço. Contra recurso protegido pelo TC, não trate a estratégia como obrigatória."
      ],
      [
        "2. Ler o mapa e o relógio",
        "Faça reconhecimento (scouting) procurando ouro, madeira, ovelhas e a distância da base inimiga. Um trajeto longo pode consumir a vantagem de treinar cedo. O guia comunitário da série 17.0 situa a ameaça mongol em torno de 2 a 4 minutos, não um prazo universal. [scout] Identifique também a sua rota de volta e o recurso que ficou sem proteção. Se o rival tem ouro traseiro e uma segunda mina acessível, atacar a primeira pode gerar pouco retorno. Se está exposto, pressione de modo a poder recuar antes de chegar a defesa. Não envie um trabalhador avançado sem uma finalidade separada e proteção: isso transforma um ataque simples em investimento adicional."
      ],
      [
        "3. Executar com jogo base",
        "Com Mongóis, posicione produção na influência do Ovoo quando a coleta de pedra sustentar produção dupla; use lanceiros para ameaçar ouro e explorar a visão do Khan. Não gaste pedra destinada a outra necessidade só porque há opção de duplicar. Com Ingleses, a infantaria blindada precoce pode ameaçar grupos pequenos; sua lentidão exige alvo acessível. Não faça o mesmo roteiro contra todo mapa. Enquanto ataca, use grupos de controle para o TC, tropas e scout. Confira a fila de aldeões, população e recursos antes de cada novo grupo. Se a pressão fracassa, os sobreviventes podem escoltar o avanço ou defender sua mineração. O primeiro quartel não obriga a produzir dele indefinidamente."
      ],
      [
        "4. Quantificar o custo de oportunidade",
        "Em hipótese simplificada, quatro trabalhadores inimigos ficam 45 segundos sem coletar a 40 recursos/min. São 120 recursos de coleta perdida. Se, para isso, você desviou dois trabalhadores por dois minutos, também perdeu 160 recursos de coleta própria, antes do custo e das perdas de tropas. O ataque ainda pode valer se negar especificamente ouro e atrasar um avanço, mas não conclua que foi eficiente apenas porque houve ociosidade inimiga. Acompanhe separadamente alimento, ouro e madeira, pois não são intercambiáveis no momento crítico. Compare o horário do avanço com o de uma tentativa sem rush, além das tropas sobreviventes."
      ],
      [
        "5. Defender e recuperar",
        "Ao ver quartel e tropas cedo, retire somente os coletores ameaçados para um recurso seguro. Não pare o TC para microgerenciar toda a base. Lanceiros defendem montados; contra infantaria precoce, procure proteção do TC e planeje apoio à distância após Feudal. Não persiga unidade blindada com aldeões sem segurança. Se a mina inicial está bloqueada, identifique alternativa e preserve ouro já coletado. Se você chegou à Feudal primeiro, utilize a vantagem de elenco para expulsar a ameaça e retomar o recurso. O guia de reconhecimento destaca que Feudal tardia mongol pode significar agressão, não inatividade. [scout]"
      ],
      [
        "6. Abandono e transição",
        "Interrompa reforços se o ouro já foi protegido, a viagem dos reforços é longa ou o rival pode interceptar seus grupos. Reorganize alimento e ouro para avançar; a referência de abertura comum é 400 alimento e 200 ouro, com exceções por civilização. [build] Não faça mais soldados só para justificar os anteriores. Em jogo em equipe, comunique a ameaça e proteja a própria retaguarda; a pressão de um jogador não prova que o outro adversário está igualmente fraco. O critério é manter a opção de transição, obter informação e negar uma tarefa relevante, não vencer obrigatoriamente nas Trevas."
      ]
    ],
    "decisions": [
      [
        "Ouro exposto e pouca escolta",
        "Ameace coleta sem entrar sob TC",
        "Se aparece defesa, mude alvo ou recue"
      ],
      [
        "Ouro protegido e rota longa",
        "Preserve unidades, prepare Feudal",
        "Não force investimento em quartéis"
      ],
      [
        "Oponente abre estábulo precoce",
        "Lanças protegendo recursos",
        "Não persiga montados com toda a defesa"
      ],
      [
        "Avanço próprio atrasado sem retorno",
        "Suspenda reforços e recupere coleta",
        "Revise no replay quanto tempo perdeu"
      ]
    ],
    "practice": [
      "Faça duas partidas com mesma civilização, mapa e IA: uma abertura normal e outra com pressão nas Trevas. Registre Feudal, aldeões vivos, primeira força e tempo de coleta negado.",
      "Treine duas retiradas sem perder o grupo inteiro: diante de TC e diante de counter. Critério: preservar tropas e manter fila do TC.",
      "Assista à própria partida e pause quando o inimigo protege o ouro. Escreva uma alternativa de alvo e o momento em que deveria parar de reforçar."
    ],
    "quiz": [
      {
        "q": "Quatro aldeões inimigos pararam por 45 s, mas dois dos seus ficaram dois minutos fora da coleta. O ataque foi automaticamente lucrativo?",
        "a": [
          "Sim, porque mais aldeões inimigos foram afetados.",
          "Não; compare ociosidade própria, perdas, recurso negado e atraso da era.",
          "Sim, desde que tenha construído quartel."
        ],
        "correct": 1,
        "why": [
          "Quantidade de trabalhadores sem duração não mede retorno.",
          "A resposta depende de ambos os custos e do objetivo atingido.",
          "Construir produção é custo, não resultado."
        ]
      },
      {
        "q": "O rival já alcançou Feudal e fechou o ouro com defesa superior. Qual decisão?",
        "a": [
          "Reforçar até recuperar o investimento passado.",
          "Recuar, proteger economia e preparar a transição.",
          "Mandar aldeões atacar a defesa."
        ],
        "correct": 1,
        "why": [
          "Gasto passado não justifica novas perdas.",
          "Preserva exército e possibilidade de avançar.",
          "Aumenta exposição sem resolver a defesa."
        ]
      }
    ],
    "refs": [
      "patch",
      "mongols",
      "english",
      "scout",
      "build"
    ]
  },
  "Feudal Rush": {
    "summary": "Explore o acesso precoce a tropas fortes na Feudal, mantenha pressão repetível e use a informação obtida para decidir entre continuar, expandir ou avançar.",
    "essential": [
      "Rush Feudal é pressão inicial; não exige gastar tudo nem desistir da terceira era.",
      "Ingleses podem combinar arcos longos e lanças; Franceses podem ameaçar com cavaleiros reais e acrescentar arqueiros contra lanças.",
      "Avalie a primeira incursão antes de comprar cerco ou novas estruturas. Preserve a força para uma segunda ação."
    ],
    "sections": [
      [
        "1. Escolher a ameaça e a janela",
        "A Feudal abre o elenco militar de muitas civilizações. Os Ingleses podem obter arcos longos pelo Salão do Conselho; Franceses têm cavaleiros reais precoces. [english] [french] São ameaças diferentes: arqueiros avançam de forma relativamente lenta e exigem escolta anticavalaria; montados mudam rapidamente de alvo, mas não devem carregar contra lanças. Escolha um primeiro objetivo com base no reconhecimento: negar ouro para Castelos, interromper comida externa, atacar uma expansão ainda incompleta. Não escolha o centro urbano como alvo obrigatório. Uma força pequena que sobrevive e ameaça dois recursos pode ser mais eficiente que uma força maior que morre sob defesa."
      ],
      [
        "2. Abertura como roteiro adaptável",
        "A referência comunitária de Feudal inglesa indica saída perto de 5:00 com cinco arcos longos e dois ou três lanceiros, seguida de reavaliação e eventual Castelos por volta de 10:30. [feudal] São horários de um roteiro, não metas testadas pelo projeto. Prepare população e madeira durante avanço; confira onde estão ouro e estábulos inimigos antes de escolher escolta. Com Franceses, a referência de scout situa primeira incursão entre 3:40 e 4:30 e grupo misto entre 6 e 8 minutos. [scout] Não junte os horários de civilizações distintas em uma build. Ao chegar, observe se há lanças, arcos, torre guarnecida ou segundo TC. Se o alvo fechou, use mobilidade ou retorne."
      ],
      [
        "3. Dimensionar produção e reforço",
        "Em um modelo hipotético, uma unidade de 60 alimento e 40 madeira treinada em 20 s exige 180 alimento e 120 madeira/min para fila contínua. Duas filas exigem 360 e 240. Se ainda há TC produzindo aldeões de 50 alimento a cada 20 segundos, a demanda alimentar sobe a 510/min, sem casas ou melhorias. Não é a ficha de arco longo. O objetivo é prever gargalos: ouro acumulado não sustenta uma arquearia que consome madeira. Reserve coleta antes de acrescentar produção. Coloque ponto de encontro seguro, fora do alcance inimigo, e reúna reforços antes de entrar em luta. Caso contrário, uma vantagem de produção vira uma sequência de soldados isolados."
      ],
      [
        "4. Microgerenciamento e conversão",
        "Dê ordens de ataque a alvos relevantes e mantenha lanceiros entre cavaleiros e arqueiros. Se o rival se abriga, não permaneça imóvel recebendo flechas do TC. Mude para outro recurso ou mantenha visão do próximo movimento. Uma incursão curta pode forçar 20 segundos de ociosidade em seis aldeões; a 36 recursos/min hipotéticos, isso representa 72 recursos não coletados. Não troque dois soldados caros por esse resultado sem benefício adicional. Se o adversário faz muitos counters, você pode obter espaço para segundo TC ou avançar; mas observe se ele consegue contra-atacar enquanto você investe. Pressão é vantagem apenas quando você sabe utilizá-la."
      ],
      [
        "5. Defender pressão Feudal",
        "Identifique se o adversário mostra arqueiros, cavalaria, infantaria pesada ou mistura. Contra cavaleiros, produza lanceiros e mantenha grupos junto a ouro e alimento; contra arcos longos, prepare cavalaria leve se houver acesso à retaguarda e retire coletores expostos. Não produza um counter isolado diante da escolta que o derrota. Contra blindados antes de ter besteiros, prefira defesa local, massa adequada e evitar combate aberto desfavorável. Proteja o primeiro ponto de produção e faça scout para verificar se há segundo TC, mais quartéis ou reserva para Castelos. Uma única força vista não prova all-in. [feudal]"
      ],
      [
        "6. Decisão de saída",
        "Se sua força impede coleta externa, mas não ameaça prédios e o rival está preparando Castelos, escolha entre reforço específico, cerco após verificar capacidade e transição. Se os soldados já não geram dano, preserve-os para conter incursões. Se o inimigo revela segundo TC indefeso, aumente pressão apenas se consegue manter produção e comida. Não confunda Feudal Rush com Feudal All-in: o rush admite uma saída planejada, o all-in concentra investimento e exige um objetivo decisivo. Em partidas entre amigos, pratique primeiro o rush com retirada; ele ensina leitura do mapa sem exigir execução perfeita de cerco."
      ]
    ],
    "decisions": [
      [
        "Cavaleiros contra lanças",
        "Arqueiros e alvos alternativos",
        "Não carregue frontalmente"
      ],
      [
        "Arcos longos contra montados",
        "Lanceiros e formação protegida",
        "Retire se a escolta acabou"
      ],
      [
        "Segundo TC inimigo exposto",
        "Pressione construção e recursos",
        "Cerco só se houver força suficiente"
      ],
      [
        "Castelos adversário iminente",
        "Reveja armadura e composição",
        "Avance ou aproveite janela sem suicidar tropas"
      ]
    ],
    "practice": [
      "Com Ingleses, execute abertura de arcos longos e lanças, anotando Feudal, primeira saída, perdas e ociosidade do TC aos 6 e 8 min. Critério: retornar com força utilizável.",
      "Com Franceses, pratique duas incursões curtas com retirada diante de lanças; acrescente arqueiros se necessário. Registre alvo alternativo.",
      "Compare uma partida em que continua Feudal com outra em que retira e avança. Registre primeira unidade de Castelos, aldeões vivos e força restante."
    ],
    "quiz": [
      {
        "q": "O rival protegeu o ouro com lanças e você tem cavaleiros reais. O que muda?",
        "a": [
          "Mais cavaleiros em carga frontal.",
          "Apoio de arqueiros, outra rota ou retirada conforme posição.",
          "Abandonar o TC para controlar todos os cavaleiros."
        ],
        "correct": 1,
        "why": [
          "Lanças punem cavalaria; quantidade sozinha não resolve.",
          "Complementa composição e preserva mobilidade.",
          "Ociosidade do TC pode superar o dano obtido."
        ]
      },
      {
        "q": "A primeira pressão forçou defesa, mas não matou aldeões. Qual decisão?",
        "a": [
          "Avaliar recursos negados, posição e opções de transição.",
          "Transformar automaticamente em all-in.",
          "Considerar derrota e abandonar a partida."
        ],
        "correct": 0,
        "why": [
          "Pressão pode criar vantagem sem mortes; confirme retorno.",
          "Compromisso adicional depende da janela.",
          "A falta de mortes não determina o resultado."
        ]
      }
    ],
    "refs": [
      "patch",
      "english",
      "french",
      "scout",
      "feudal",
      "build"
    ]
  },
  "Feudal All-in": {
    "summary": "Concentre recursos em exército, melhorias e cerco durante uma janela clara, estabelecendo antes a condição de vitória e o limite de perdas que exige interromper o plano.",
    "essential": [
      "All-in significa compromisso econômico elevado, não deixar de produzir aldeões. Defina alvo decisivo e condição de saída.",
      "Aríetes atacam estruturas, não soldados. Escolta e controle de campo vêm antes do cerco.",
      "Se o rival estabiliza com counters e reforços, não envie grupos isolados; reorganize economia ou transicione."
    ],
    "sections": [
      [
        "1. O compromisso é maior que no rush",
        "A estratégia concentra a renda da Feudal em produção militar, tecnologias e cerco, adiando um avanço ou expansão que seria útil em jogo longo. Sua justificativa é uma janela observada: segundo TC em construção, economia vulnerável ou Castelos com poucos soldados. O guia de comparação entre Feudal e Castelos descreve o intervalo em que recursos estão presos no marco como ponto vulnerável. [feudal] Escolha o objetivo antes de aumentar filas: destruir expansão, negar alimento suficiente para interromper exército ou retirar controle de uma posição. Não confunda compromisso com ataque suicida. Se a informação é insuficiente, pressione com força menor e mantenha opções."
      ],
      [
        "2. Planejar o orçamento de cerco",
        "A ficha indexada do Explorer registra aríete comum de 200 madeira e histórico de redução de 250 para 200; a abertura direta não revelou atributos completos. [ram] Use 200 como referência, verifique no cliente e considere exceções. Em um modelo de duas máquinas, 400 madeira equivalem a dez unidades hipotéticas que gastam 40 madeira cada, mas estas ainda exigiriam alimento. Além do preço, há tempo de construir, possível pesquisa e ociosidade dos soldados construtores. Engenharia de Cerco habilita construção em campo para infantaria elegível; Abássidas têm acesso especial à construção de cerco sem a pesquisa convencional, conforme árvore própria e apresentação oficial. [engineering] [abbasid] Confira a era e os requisitos. Não compre tecnologia sem conseguir financiar o primeiro aríete."
      ],
      [
        "3. Compor antes de romper",
        "Com Ingleses, arcos longos e lanceiros podem proteger aríetes quando a composição inimiga é leve ou montada. Se o rival tem infantaria pesada, a eficiência muda; avalie apoio e a possibilidade de recuar. Com Abássidas, a capacidade de cerco em campo permite converter controle militar em pressão sobre prédios, mas não elimina necessidade de madeira. Antes de construir, conte a força que pode impedir trabalhadores ou cavalaria de alcançar os aríetes. Posicione-os para atacar o prédio relevante; sua escolta deve enfrentar unidades e evitar dispersão. Um segundo aríete sem escolta pode ser menos útil que mais soldados para proteger o primeiro."
      ],
      [
        "4. Reforços e tempo de chegada",
        "Suponha que sua primeira força inicia combate com 20 soldados e o rival tem 15. Se sua produção entrega seis por minuto, mas a caminhada leva 60 segundos, nenhum novo soldado chega no primeiro minuto; se o rival recebe quatro por minuto junto à base, ele aproxima 19 antes dos seus reforços. O modelo ignora perdas e classes, mas mostra por que superioridade na saída não garante superioridade no contato. Organize ponto de reunião e proteja a rota. Escolha um objetivo que consiga atingir antes de chegar a defesa; se o segundo TC já está concluído e bem protegido, negue recursos externos em vez de perseguir a estrutura a qualquer custo."
      ],
      [
        "5. Defender a ofensiva concentrada",
        "O aríete não ataca tropas e é vulnerável a ataques corpo a corpo; o risco para trabalhadores é sua escolta. [siege] Se o rival traz arcos, afaste coletores e use unidades de combate para abrir acesso antes de mandar aldeões bater. Não exponha trabalhadores a uma chuva de flechas para salvar um prédio secundário. Concentre a produção na classe que resolve a ameaça, proteja alimento e mantenha TC ativo. Se está tentando Castelos, compare a conclusão e a primeira tropa utilizável com o tempo de queda da defesa. Cancelar ou adiar avanço pode ser necessário, mas verifique o custo e regras da sua civilização. Ao repelir, não contra-ataque sem observar reforços inimigos."
      ],
      [
        "6. Parar antes de comprometer a partida",
        "Defina dois momentos de reavaliação: após perder a primeira máquina e após ver a resposta militar. Se não há controle de campo, não compre automaticamente outra. Se o rival está na terceira era e os counters tornam sua composição ineficiente, retire sobreviventes, retome mineração e invista em transição. Em hipótese de duas máquinas a 400 madeira e oito soldados perdidos a 100 recursos nominais cada, o investimento consumido é 1.200 recursos, distribuídos por tipos; o gasto passado não é justificativa para mais perdas. Se a ofensiva teve retorno, use controle de mapa para bloquear expansão em vez de correr atrás de todos os aldeões. Nenhum horário garante vitória."
      ]
    ],
    "decisions": [
      [
        "Segundo TC em construção e campo controlado",
        "Ameaçar construtores; preparar aríete",
        "Reavaliar se reforços inimigos chegam"
      ],
      [
        "Primeiro aríete sem escolta",
        "Reunir soldados antes de atacar",
        "Adiar segunda máquina"
      ],
      [
        "Rival chega Castelos com counters",
        "Retirar força e ajustar composição",
        "Não repetir a mesma troca"
      ],
      [
        "Você defende aríetes com arqueiros de escolta",
        "Limpar escolta e atacar máquina corpo a corpo",
        "Preservar aldeões ameaçados"
      ]
    ],
    "practice": [
      "Com jogo base, pratique construir aríete após reunir escolta. Registre madeira, tempo de construção, perdas e alvo; compare com tentativa sem cerco.",
      "Em partida personalizada com amigo ou IA agressiva, defenda aríetes primeiro contra a escolta e só depois com unidades corpo a corpo. Registre aldeões vivos.",
      "Revise a primeira máquina perdida e calcule o custo nominal por recurso. Escreva qual sinal determinaria parar de produzir cerco."
    ],
    "quiz": [
      {
        "q": "Você pode pagar outro aríete, mas perdeu a escolta. Qual decisão?",
        "a": [
          "Comprar imediatamente para recuperar a primeira perda.",
          "Reorganizar exército e controle de campo antes de comprar.",
          "Mandar aríete sozinho atacar soldados."
        ],
        "correct": 1,
        "why": [
          "A perda passada não garante retorno de nova máquina.",
          "Sem proteção, cerco caro pode ser destruído.",
          "Aríete não ataca unidades."
        ]
      },
      {
        "q": "O rival inicia Castelos durante sua pressão Feudal. O que precisa medir?",
        "a": [
          "Somente a hora em que clicou a era.",
          "Tempo até primeira força de Castelos, sua escolta, distância e objetivo alcançável.",
          "Assumir que todo avanço permite vitória imediata."
        ],
        "correct": 1,
        "why": [
          "Clique não equivale a força militar.",
          "A janela termina quando a resposta consegue combater.",
          "O rival pode defender com tropas existentes."
        ]
      }
    ],
    "refs": [
      "patch",
      "english",
      "abbasid",
      "feudal",
      "siege",
      "ram",
      "engineering"
    ]
  },
  "Tower Rush": {
    "summary": "Use postos avançados para contestar uma região de coleta e manter presença territorial, distinguindo ameaça de guarnição, armamento automático e cobertura real.",
    "essential": [
      "Torre avançada precisa de trabalhador, madeira, tempo, visão e escolta. Escolha um recurso importante sem alternativa fácil.",
      "Posto comum vazio não possui disparo automático antes do armamento; guarnição pode disparar. Não confunda a torre desocupada com a ocupada.",
      "Se o alvo mudou ou a construção está ameaçada, pare de acrescentar torres e converta a vantagem em economia ou avanço."
    ],
    "sections": [
      [
        "1. Negação territorial, não dano automático",
        "Tower rush significa levar trabalhador para construir posto avançado perto de recurso adversário, geralmente ouro. A vantagem é permanecer na região e dificultar a retomada. Mongóis combinam essa estratégia com produção precoce e mobilidade. [mongols] O posto comum tem custo de referência de 100 madeira, 60 segundos de construção com um aldeão e cinco vagas de guarnição na ficha inglesa. [outpost] O custo e tempo da variante devem ser verificados; a wiki registra mudança histórica de custo mongol de 70 para 100 madeira. [garrison] Se a mina é traseira, a rota longa ou há segunda mina segura, o investimento pode não criar a negação pretendida."
      ],
      [
        "2. Guarnição e seteiras: uma distinção essencial",
        "O guia comunitário de defesa afirma que a torre não atira nas Trevas. [tower] Essa descrição não distingue suficientemente armamento autônomo de flechas de guarnição. A ficha de posto registra ataque-base zero e histórico de intervalo de ataque de guarnição, e a wiki distingue o disparo permanente acrescentado pelo armamento. [outpost] [garrison] Portanto não trate a torre ocupada como inofensiva. Seteiras aparecem na Feudal, com referência de 25 ouro e 50 pedra na ficha inglesa, e acrescentam arma defensiva. Confirme no cliente a variante e os requisitos. Uma torre vazia pode ter visão, e uma torre ocupada ou equipada pode ameaçar a coleta. Não mande aldeões sem verificar o alcance e as unidades inimigas."
      ],
      [
        "3. Montar o ataque sem perder o construtor",
        "Com Mongóis, faça scout da mina e do caminho, e selecione lanceiros para escolta se o plano permitir. O guia de reconhecimento coloca a janela de ameaça entre 2 e 4 minutos. [scout] Antes de mover o trabalhador, confira se a própria base tem comida, ouro e proteção. Escolha posição que alcance o recurso pretendido, evite ficar sob TC e mantenha retirada. Lanceiros devem impedir que o inimigo ataque o construtor, não perseguir trabalhadores até uma posição perigosa. Se o rival chega com força superior, retire antes de perder aldeão e escolta. Não existe obrigação de concluir fundação já paga. Se a torre ficou pronta, acompanhe guarnição, armamento e recurso realmente negado."
      ],
      [
        "4. Avaliar custo e resultado",
        "Em hipótese de um trabalhador fora da coleta por 150 segundos, a 40 recursos/min, o custo de oportunidade é 100 recursos. Some 100 madeira da torre de referência e tropas adicionais. Se quatro coletores adversários ficam 90 segundos parados a 40/min, a coleta negada seria 240 recursos. Isso não prova retorno positivo: o inimigo pode deslocá-los e recuperar renda, e você pode perder escolta ou atrasar avanço. Se a pressão obriga o rival a comprar outra estrutura, separe esse gasto da coleta negada. Não conte toda a renda da mina como perdida enquanto os trabalhadores coletam ouro em outro lugar. Registre o horário em que o alvo deixou de importar."
      ],
      [
        "5. Defesa por estágio",
        "Antes de a construção começar, intercepte o construtor com tropa adequada se não houver escolta superior. Durante a construção, ataque fundação ou trabalhadores apenas se a troca for segura. Quando concluída, confira guarnição e arma; se não consegue destruir sem perdas, retire o grupo ameaçado e use mina alternativa. Na Feudal, aríete e escolta podem remover posto quando há controle do campo. [siege] Não use seis aldeões porque um guia estimou tempo de destruição: dano, ocupação e escolta alteram o risco. Se o inimigo investiu madeira e tempo longe de casa, investigue sua economia, mas não envie toda força deixando o TC e os recursos desprotegidos."
      ],
      [
        "6. Converter ou abandonar",
        "Depois da primeira torre, pergunte se outra nega um recurso novo ou apenas estende uma região que o rival já abandonou. Se está controlando ouro, use a janela para avançar, negar segunda mina ou proteger uma rota importante com tropas. Se o adversário realocou e manteve avanço, não repita a mesma torre sem benefício. Em jogo em equipe, o defensor pode receber tropas do aliado antes de você concluir a segunda estrutura; comunique e mantenha saída. Para aprender, compare o retorno de uma única torre com duas e anote os custos e tempo de coleta. A vitória não depende de quantas torres foram construídas."
      ]
    ],
    "decisions": [
      [
        "Fundação sem escolta superior",
        "Intercepte com força segura",
        "Preserve seus coletores"
      ],
      [
        "Posto concluído e guarnecido",
        "Confirme alcance; realoque coleta",
        "Não trate como inofensivo"
      ],
      [
        "Alvo já abandonado",
        "Não construa segunda torre por hábito",
        "Use vantagem para avançar"
      ],
      [
        "Defesa Feudal e controle de campo",
        "Aríete com escolta se valer",
        "Não exponha aldeões ao fogo"
      ]
    ],
    "practice": [
      "Com Mongóis, tente um único posto avançado em partida personalizada. Registre custo, viagem do trabalhador, momento de conclusão e recurso negado; retire se a escolta perde controle.",
      "Compare posto vazio, guarnecido e equipado com seteiras em partida de teste. Observe disparos e alcance indicado, não use estimativa de uma wiki como teste próprio.",
      "Defenda pressão de torre com uma mina alternativa e TC ativo; anote tempo de coleta interrompida. Depois compare remoção com aríete e escolta."
    ],
    "quiz": [
      {
        "q": "Um posto comum nas Trevas tem ataque-base zero, mas há unidades guarnecidas. Como reagir?",
        "a": [
          "Mandar aldeões diretamente, pois nenhum posto atira antes de Feudal.",
          "Verificar guarnição e alcance, escolher ataque seguro ou realocação.",
          "Assumir que seteiras já foram pesquisadas."
        ],
        "correct": 1,
        "why": [
          "Ataque autônomo e guarnição são distintos.",
          "A ameaça real determina a defesa.",
          "Seteiras têm requisito de era; não deduza upgrade pela presença de flechas."
        ]
      },
      {
        "q": "Seu primeiro posto negou ouro, mas o rival passou a coletar em outra mina. Construir outro no mesmo local?",
        "a": [
          "Sim, sempre que sobrar madeira.",
          "Não sem novo objetivo; procure informação e transição.",
          "Sim, porque cada torre garante vitória."
        ],
        "correct": 1,
        "why": [
          "Saldo disponível não demonstra retorno.",
          "A negação deve afetar um recurso ainda relevante.",
          "Estruturas não garantem resultado."
        ]
      }
    ],
    "refs": [
      "patch",
      "mongols",
      "scout",
      "tower",
      "outpost",
      "garrison",
      "siege"
    ]
  }
};
