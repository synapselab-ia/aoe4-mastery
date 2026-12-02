/* Orientações editoriais originais; fontes oficiais por civilização. Revisão 30/11/2026. Aberturas conceituais, não builds testadas. */
const fieldGuides = [
  [
    "Ingleses",
    "english",
    "Baixa",
    "Fazendas eficientes e rede defensiva.",
    "Ovelhas e ouro; Salão do Conselho; madeira para quartel e casas.",
    "Arcos longos e lanceiros; Salão do Conselho concede desconto de 10% nas unidades disponíveis no 17.1. Besteiros contra blindados.",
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
    "Keshiks com apoio; Mangudai para incursões; Steppe Lancers é tecnologia de Keshiks disponível na Feudal desde 17.1.",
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
    "Ovoos para pedra, Khan e guarda-costas Torguuds, produção em lotes e controle territorial.",
    "Planeje posição dos Ovoos e produção; mantenha economia e tropas.",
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
    "Organize casas longas e coleta com três ovelhas iniciais no 17.1; Bondi exige 85 alimento + 15 madeira. Escolha saga conforme objetivo.",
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

/* v0.8.4: avanço, expansão e defesa; consulta 01/12/2026. */
Object.assign(doctrineDeepSources, {
  "castleChoice": [
    "Layla Coach: Feudal, Fast Castle ou 2TC, série 17.0",
    "https://www.laylacoach.com/learn/start/feudal-or-fast-castle"
  ],
  "villagers": [
    "Layla Coach: produção de aldeões e segundo TC, novembro de 2026",
    "https://laylacoach.com/learn/start/villager-production"
  ],
  "landmarks": [
    "Layla Coach: custos e efeitos dos marcos, dados de 06/11/2026",
    "https://laylacoach.com/landmarks?lang=pt"
  ],
  "hreGuide": [
    "Layla Coach: Sacro Império Romano, guia comunitário",
    "https://www.laylacoach.com/learn/civs/how-to-play-holy-roman-empire"
  ],
  "tcData": [
    "Explorer: TC do Sacro Império, histórico indexado; ficha dinâmica incompleta",
    "https://www.aoe4world.com/explorer/civs/hre/buildings/town-center"
  ],
  "swabia": [
    "Explorer: Palácio da Suábia, histórico indexado; ficha dinâmica incompleta",
    "https://www.aoe4world.com/explorer/buildings/palace-of-swabia"
  ],
  "whiteTower": [
    "Explorer: Torre Branca, índice de era III; ficha dinâmica incompleta",
    "https://www.aoe4world.com/explorer/civs/english/buildings/the-white-tower"
  ],
  "terrain": [
    "Layla Coach: tipos de mapa e gargalos, novembro de 2026",
    "https://www.laylacoach.com/pt/learn/maps/map-types-guide"
  ],
  "releaseIndex": [
    "Índice oficial de atualizações consultado em 01/12/2026",
    "https://www.ageofempires.com/news/category/releases/?game=aoeiv&paged=1"
  ]
});
Object.assign(doctrineDeepGuides, {
  "Fast Castle": {
    "summary": "Troque parte da força Feudal por acesso antecipado a unidades, relíquias e marcos de Castelos, mas trate o primeiro benefício utilizável como a meta, não a hora do avanço isoladamente.",
    "essential": [
      "Reserve 1.200 alimento e 600 ouro como custo comum do avanço, com exceções. Mantenha produção de aldeões e orçamento de defesa.",
      "Defina o que pretende obter em Castelos: relíquias, besteiros, cavaleiros, produção de infantaria ou posição defensiva.",
      "Se a pressão chega antes de sua resposta, faça defesa Feudal e adie o avanço; a hora de conclusão não garante sobrevivência."
    ],
    "sections": [
      [
        "1. Quando a terceira era realmente resolve a partida",
        "Fast Castle é o avanço rápido a Castelos. Não é uma corrida de cronômetro independente da composição. Um jogador de Sacro Império pode querer a Catedral de Regnitz para explorar relíquias ou o Palácio de Burgrave para produzir infantaria; Ingleses podem preferir a Torre Branca para defender uma região; Abássidas podem priorizar uma ala que complementa sua economia. O guia comunitário de planos cita 6:30 a 10:00 como intervalo de referência de Castelos rápido em aberturas distintas. [castleChoice] Não transforme esse intervalo em garantia. O plano funciona melhor quando alimento e ouro estão protegidos e a primeira unidade da terceira era tem um objetivo concreto. Se o inimigo tem mais força Feudal e acesso à sua coleta, o avanço pode prolongar justamente a janela em que você está fraco."
      ],
      [
        "2. Orçamento real, além dos recursos do marco",
        "Para muitas civilizações o marco custa 1.200 alimento e 600 ouro. [landmarks] Imagine que faltam 300 alimento e 150 ouro e que sua renda líquida, após aldeões e defesa, seja 240 alimento e 100 ouro/min. O saldo de alimento exige 75 segundos e o de ouro 90; o primeiro momento teórico de pagamento é 90 segundos. Agora suponha que seja necessário gastar 120 alimento e 60 ouro em defesa: com a mesma renda, os tempos sobem para 105 e 126 segundos. Não inclua construção nessa conta. O atraso de 36 segundos pode ser aceitável se a defesa impedir perdas. Planeje também casas, edifício militar, unidade nova e melhoria veterana quando pertinente. A reserva para a era não paga automaticamente essa primeira força."
      ],
      [
        "3. Rota de referência com Sacro Império",
        "A Capela de Aachen usa o prelado para inspirar trabalhadores; a série 17.0 registra +40% de velocidade de coleta, não +40% garantidos de renda líquida. [patch] [hreGuide] Coloque a capela em posição de coleta duradoura e mantenha o prelado protegido. Se o mapa está seguro, concentre alimento e ouro e prepare religiosos e escolta para relíquias ao concluir Regnitz. Se o inimigo está exposto e a infantaria pode chegar com reforços, considere Burgrave. Não presuma que toda partida HRE exige o mesmo marco. Se o scout encontra cavaleiros, faça lanceiros e proteja ouro; se encontra múltiplas arquearias e aríetes, aumente defesa antes de avançar. Não use uma abertura de relíquias como se fosse um all-in de infantaria."
      ],
      [
        "4. Cronograma de prontidão",
        "Em uma hipótese, o marco termina às 8:00, mas falta madeira para a primeira arquearia, que termina às 8:50; um besteiro hipotético de 25 segundos fica pronto às 9:15 e leva 35 segundos ao combate. Sua resposta chega às 9:50, não às 8:00. Se já havia arquearia e recursos reservados, a mesma unidade poderia sair às 8:25 e chegar às 9:00. A diferença é 50 segundos, sem considerar pesquisa, construção acelerada ou perdas. Este exemplo não afirma tempo real de besteiro. Use a mesma conta para o religioso: conclusão da era, disponibilidade de unidade, deslocamento à relíquia e viagem de volta. A vantagem termina quando o adversário consegue contestar a tarefa, não quando ele simplesmente muda de era."
      ],
      [
        "5. Enfrentar quem economiza para Castelos",
        "Procure muito alimento e ouro, pouco investimento militar e marco em construção. Não trate mineração de ouro isoladamente como prova de Castelos rápido: também pode financiar cavaleiros e tecnologias. [castleChoice] De Franceses, ameace ouro com mobilidade sem atravessar lanças. De Ingleses, pressione comida externa com arqueiros protegidos e acompanhe construtores. Se o marco é defensivo, evite lutar dentro de seu alcance depois de concluído; conteste recursos e relíquias. Se não consegue impedir a transição, prepare sua própria resposta contra armadura e não comprometa toda a Feudal por teimosia. Contra Regnitz, impedir uma relíquia pode valer mais que disparar contra um prédio que não cairá."
      ],
      [
        "6. Decisão de saída",
        "Antes de clicar, pergunte se a defesa atual pode sustentar a construção e a demora até a primeira unidade útil. Se não, financie counters. Durante o avanço, proteja construtores, alimento e produção de aldeões; cancelar depende da situação e das regras de reembolso, que devem ser conferidas no cliente. Após chegar, execute o objetivo escolhido e revise se o adversário mudou de composição. Se perdeu acesso a ouro, não use a nova era como razão para produzir exclusivamente unidades caras em ouro. Um Castelos tardio com economia íntegra pode ser melhor que um Castelos precoce cercado."
      ]
    ],
    "decisions": [
      [
        "Ouro seguro e pouca produção inimiga",
        "Preparar avanço e primeira força",
        "Scouting frequente; não abandonar defesa"
      ],
      [
        "Duas estruturas militares adversárias e ameaça próxima",
        "Investir em defesa Feudal",
        "Recalcular prazo de prontidão"
      ],
      [
        "Regnitz e relíquias contestadas",
        "Escoltar prelados e disputar visão",
        "Não enviar religiosos isolados"
      ],
      [
        "Marco concluído sem insumo militar",
        "Restaurar renda e filas",
        "Evitar combate só por ter era superior"
      ]
    ],
    "practice": [
      "Repita uma abertura HRE com Aachen e Regnitz três vezes, registrando clique, conclusão de Castelos, primeira relíquia depositada e ociosidade do TC. Compare com roteiro adaptado, não com um recorde.",
      "Em partida personalizada, enfrente pressão Feudal e permita atrasar Castelos para produzir defesa. Compare aldeões vivos e horário da primeira força útil com a tentativa sem defesa.",
      "Use um replay próprio: anote o momento do marco inimigo, tempo de chegada do counter e oportunidade de negar ouro ou relíquia. Critério: identificar uma janela de ação anterior à resposta."
    ],
    "quiz": [
      {
        "q": "Você pode concluir Castelos às 8:00, mas não terá madeira para produção e enfrenta aríetes. Qual é o critério correto?",
        "a": [
          "Concluir a era a qualquer custo.",
          "Comparar a sobrevivência até a primeira resposta utilizável e financiar defesa se necessário.",
          "Assumir que a nova era aumenta automaticamente o dano de todas as tropas."
        ],
        "correct": 1,
        "why": [
          "O horário não protege uma base indefesa.",
          "O benefício precisa estar disponível antes da perda crítica.",
          "Melhorias e unidades podem exigir produção e pesquisa."
        ]
      },
      {
        "q": "O adversário HRE acabou Regnitz e você não pode destruir o marco. Qual alternativa?",
        "a": [
          "Contestar relíquias e rotas de ouro com visão e força adequada.",
          "Mandar todos os soldados atacar o marco protegido.",
          "Ignorar a economia adversária porque a era já passou."
        ],
        "correct": 0,
        "why": [
          "Nega parte do benefício econômico sem exigir destruir o prédio.",
          "Pode desperdiçar a janela diante de defesa.",
          "O retorno do avanço ainda pode ser contestado."
        ]
      }
    ],
    "refs": [
      "patch",
      "castleChoice",
      "landmarks",
      "hreGuide",
      "whiteTower",
      "releaseIndex"
    ]
  },
  "2TC Boom": {
    "summary": "Invista em um segundo centro urbano quando puder construir, defender e alimentar duas filas, e converta a vantagem acumulada de trabalhadores em produção militar antes que seja tarde.",
    "essential": [
      "Um segundo TC comum custa 400 madeira e 300 pedra na referência da série 17.0; há custos e tempos diferentes por civilização.",
      "O retorno começa quando aldeões adicionais trabalham, não quando termina a construção. Duas filas comuns de 20 s gastam 300 alimento/min.",
      "Priorize alimento defendível e espaço para produção. Se a expansão não é segura, atrase-a em vez de perder TC e trabalhadores."
    ],
    "sections": [
      [
        "1. O investimento e sua janela vulnerável",
        "Boom significa ampliar a capacidade econômica para obter vantagem futura. Um TC adicional típico custa 400 madeira e 300 pedra; o tempo-base de construção passou de 150 a 165 segundos em 17.0. [patch] [villagers] A descrição indexada do Explorer registra redução histórica do custo de pedra de 350 para 300; a abertura da ficha não apresentou todos os atributos. [tcData] Não use valores de uma versão de prévia como confirmação do jogo vigente. O custo de construir ainda inclui tempo dos aldeões e unidades que poderiam ser financiadas com madeira. O adversário pode atacar durante coleta de pedra, construção e primeiros minutos de produção dupla. Não trate a conclusão do prédio como fim do risco. A expansão deve defender um recurso que você efetivamente utilizará."
      ],
      [
        "2. Modelar o retorno sem prometer amortização",
        "Considere dois TCs com ciclo hipotético de 20 s, aldeão adicional de 50 alimento, coleta de 40 recursos/min e nenhuma perda. Cinco minutos após o segundo TC ficar pronto, existem 15 aldeões extras, mas o último acabou de sair. O tempo total de trabalho dos adicionais é 0+20+40 até 280 segundos, totalizando 2.100 segundos ou 35 aldeão-minutos. A coleta bruta seria 1.400 recursos, e o alimento gasto nos 15 trabalhadores, 750. O saldo nominal de 650 ainda não repõe os 700 iniciais, sem contar construção, casas, ociosidade e composição das moedas. Não é um cálculo de lucro real. O Laboratório Econômico do site permite alterar essas hipóteses. Se o novo TC fica ocioso por falta de comida, a curva prevista muda; compare aldeões realmente produzidos, não apenas capacidade."
      ],
      [
        "3. Posicionamento e abastecimento",
        "Escolha local que cubra comida e outra fonte relevante, com visão e caminho de retirada. Um TC muito distante pode proteger cervos, mas o tempo dos construtores e o reforço lento ampliam risco. Um TC junto ao primeiro protege pouco terreno adicional, mas pode ser aceitável contra cavalaria. Evite construir somente para alcançar um minuto-alvo. Duas filas de 50 alimento a cada 20 s exigem 300 alimento/min, contra 150 do TC único. Com coleta hipotética líquida de 40 alimento/min por aldeão, seriam pelo menos oito trabalhadores só para os TCs, sem exército. Se a comida segura não suporta essa demanda, não comprometa toda madeira e pedra antes de organizar transição alimentar."
      ],
      [
        "4. Civilizações e exceções",
        "O guia de produção informa Mongóis e Horda Dourada pagando madeira, Malianos usando ouro no lugar de pedra e tempos de construção próprios para Chineses, Zhu Xi e Ordem do Dragão. [villagers] Não copie o modelo comum para cada variante. Para Abássidas, a segunda base deve servir à economia e ao plano da ala escolhida; confira descontos vigentes na ficha e no painel, sem usar automaticamente regras antigas. Para Ingleses, o Palácio do Rei é alternativa de TC na transição a Castelos; não é o mesmo compromisso de construir segundo TC na Feudal. [landmarks] Na prática, compare abrir segundo TC cedo com chegar a Castelos e expandir depois. O melhor roteiro depende de ameaça, acesso alimentar e possibilidade de transformar a expansão em exército."
      ],
      [
        "5. Reconhecer e punir expansão inimiga",
        "Mineração de pedra precoce, pouco exército e trabalhadores saindo para local de construção sugerem expansão; confirme com scout. A referência comunitária menciona ataques ao segundo TC entre 4:50 e 6:00 contra Abássidas como janela de observação, não horário obrigatório. [castleChoice] De Franceses, pressione construtores e comida exposta sem enfrentar guarnição ou lanças. De Ingleses, ataque coletores afastados com arqueiros e escolta. Se o TC já está concluído e protegido, decida entre cerco com controle de campo, negação de comida ou Castelos. Destruir o prédio não é a única forma de limitar retorno; forçar ociosidade de ambas as filas e falta de alimento também afeta a expansão."
      ],
      [
        "6. Converter população em vantagem",
        "Se você lidera em trabalhadores mas perde a primeira batalha, examine se coletou recursos inúteis à composição e se as estruturas militares estão prontas. Mude coleta antes de acumular grandes saldos sem função. Uma expansão que não produz tropas pode entregar o mapa a um adversário com um TC. Defina checagens aos 6, 8 e 10 minutos como pontos de treino, ajustadas à partida. Registre aldeões vivos, tempo de fila ociosa, exército, acesso a comida e visão. Se ameaçado, suspenda terceiro TC e pesquisas não essenciais, produza defesa e preserve a base já construída. Não mantenha dois TCs a qualquer preço se isso impedir a sobrevivência imediata; retome produção quando seguro."
      ]
    ],
    "decisions": [
      [
        "Pedra e madeira disponíveis, comida segura",
        "Construir em região defendível",
        "Reservar alimento para duas filas"
      ],
      [
        "Rival reúne aríetes antes da conclusão",
        "Defender, adiar ou mudar posição",
        "Não sacrificar construtores"
      ],
      [
        "TC pronto, mas fila parada",
        "Realocar para alimento e população",
        "Não ampliar produção sem insumos"
      ],
      [
        "Adversário com dois TCs protegidos",
        "Contestar comida, mapa ou preparar Castelos",
        "Não insistir em cerco sem escolta"
      ]
    ],
    "practice": [
      "Com jogo base, faça duas partidas de mesma configuração, uma com 1TC e outra com 2TC. Registre conclusão da expansão, aldeões vivos, ociosidade, alimento e força militar aos 6, 8, 10 e 12 min.",
      "Use Laboratório Econômico para comparar coleta de 30 e 40/min, custo nominal de 700 e níveis diferentes de utilização. Explique por que retorno nominal não repõe automaticamente pedra.",
      "Em partida com amigo ou IA, defenda a construção contra pressão. Critério: identificar quando deve parar coleta de pedra, salvar construtores e retomar expansão."
    ],
    "quiz": [
      {
        "q": "Um segundo TC ficou pronto, mas a comida líquida disponível para aldeões é 180/min. O que acontece no modelo de duas filas comuns?",
        "a": [
          "As duas filas funcionam continuamente sem mudanças.",
          "Faltam 120 alimento/min para as duas filas; ajuste renda ou prioridades.",
          "O TC produz aldeões gratuitamente até recuperar o preço."
        ],
        "correct": 1,
        "why": [
          "A capacidade excede o orçamento.",
          "Duas filas comuns exigem 300 alimento/min, antes de tropas.",
          "O custo de trabalhadores permanece."
        ]
      },
      {
        "q": "Você tem 15 aldeões extras após cinco minutos, mas o último acabou de nascer. Como medir retorno?",
        "a": [
          "Multiplicar todos os 15 por cinco minutos completos de trabalho.",
          "Somar o tempo efetivo trabalhado por cada um e descontar custos.",
          "Contar somente a quantidade de TCs."
        ],
        "correct": 1,
        "why": [
          "Superestima a coleta dos aldeões treinados mais tarde.",
          "Distingue produção acumulada de capacidade e custo.",
          "Prédios não garantem fila nem coleta."
        ]
      }
    ],
    "refs": [
      "patch",
      "villagers",
      "tcData",
      "landmarks",
      "castleChoice",
      "releaseIndex"
    ]
  },
  "Fast Imperial": {
    "summary": "Antecipe a quarta era quando houver segurança e uma melhoria, unidade ou marco que transforme rapidamente a vantagem em resultado; não troque toda a força de Castelos por um rótulo de era.",
    "essential": [
      "Imperial normalmente custa 2.400 alimento e 1.200 ouro; some o preço das tecnologias, unidades e produção que tornam a era útil.",
      "Suábia do Sacro Império é exemplo de avanço com retorno econômico próprio; não transfira seus descontos a outras civilizações.",
      "Se o rival tem exército de Castelos capaz de romper sua defesa antes do benefício, faça tropas e adie o avanço."
    ],
    "sections": [
      [
        "1. Diferenciar avanço rápido de Imperial prematura",
        "Fast Imperial é concentrar recursos no avanço à quarta era antes do que seria comum para o plano adotado. Não há minuto universal: mapa aberto, equipe, perdas e civilização mudam o momento viável. Para muitas civilizações o custo é 2.400 alimento e 1.200 ouro. [landmarks] Isso pode equivaler a deixar de produzir uma força importante em Castelos. Só priorize quando a posição permite e você consegue nomear o benefício pretendido: reconstrução econômica, melhoria elite em um exército existente, unidade de pólvora, equipamento de cerco ou posição defensiva. A idade por si só não cria unidades. Se precisa desesperadamente de besteiros ou lanceiros agora, Imperial não é uma solução imediata."
      ],
      [
        "2. Orçamento de comparação militar",
        "Em exemplo puramente hipotético, uma tropa de Castelos custa 100 alimento e 50 ouro. Os 2.400/1.200 do marco comprariam 24 dessas unidades, antes de tempo de produção, população e melhorias. Se o seu adversário usa recursos equivalentes para reforçar, sua defesa precisa suportar uma diferença potencial enquanto constrói. Com saldo inicial de 1.800 alimento e 900 ouro e renda líquida de 300 alimento e 100 ouro/min, faltam dois minutos de alimento e três de ouro. O marco só pode começar após três minutos no modelo, sem construção. Acrescentar uma melhoria hipotética de 300 alimento e 300 ouro exige mais orçamento; não conte a tecnologia como disponível no clique. Registre qual moeda limita cada fase e preserve madeira para produção."
      ],
      [
        "3. Exemplo: Palácio da Suábia",
        "O Sacro Império possui uma exceção de custo: a ficha comunitária da série 17.0 indica 2.160 alimento e 1.080 ouro para Suábia, desconto de 10% em relação ao avanço comum. [landmarks] O histórico indexado do Explorer confirma que houve redução do desconto de 20% para 10%; a ficha aberta não mostrou dados completos. [swabia] A mesma referência comunitária indica produção de aldeões +200% mais rápida e custo 66% menor. [hreGuide] Se um aldeão comum hipotético exige 20 s e 50 alimento, triplicar velocidade resulta em cerca de 6,67 s e reduzir custo em 66% dá 17 alimento antes de arredondamento. Isso corresponderia a nove aldeões e 153 alimento/min em média. Compare com o limite populacional, recursos reais e modificadores. O marco recupera economia apenas se houver espaço e trabalho; não gera vantagem militar instantânea. Elzbach tem outro objetivo, defesa territorial, e não concede a mesma fila econômica."
      ],
      [
        "4. Preparar o ganho militar",
        "Se o objetivo é uma tecnologia de elite, mantenha as unidades que a aproveitarão vivas e confirme o edifício, custo e tempo de pesquisa. Se a intenção é pólvora ou cerco, prepare produção e proteção. Uma simulação de cronograma: marco termina às 17:00, equipamento hipotético termina às 18:00 e demora 40 s para chegar; o benefício militar chega às 18:40. Caso o adversário possa derrubar seu ouro às 17:20, o plano exige defesa adicional. Não confunda o relógio de pesquisa com o relógio de combate. De Franceses, Colégio de Artilharia e Palácio Vermelho oferecem objetivos distintos de ofensiva e posição. [landmarks] Escolha segundo a composição inimiga, não pela ideia de que todo marco Imperial resolve qualquer situação."
      ],
      [
        "5. Como punir Imperial antecipada",
        "Se já controla o mapa em Castelos e vê concentração de ouro e alimento, investigue exército, marco e rotas de reforço. Pressione recursos externos ou construtores se tiver acesso seguro. Se o adversário ergue um marco defensivo, mude alvo antes de expor todo o exército. Em jogo 2v2, verifique se o aliado adversário está financiando proteção; enfrentar dois exércitos para impedir uma era pode ser pior que negar o comércio. Se o marco termina, não conclua que perdeu: observe unidades melhoradas, cerco, ouro e população. Uma Suábia recém-concluída ainda precisa produzir e empregar aldeões. Procure interromper a coleta e obrigar o rival a gastar renda em defesa, ou prepare sua própria transição."
      ],
      [
        "6. Critérios para interromper e converter",
        "Defina uma reserva militar antes de juntar os últimos recursos: quantidade de counters para defender posições e proteção para recursos. Se precisa abandonar ouro para sobreviver, a projeção de avanço deixa de valer; reavalie. Se chegou à Imperial e não possui recursos para nenhuma melhoria útil, mantenha a força em terreno seguro, recupere fluxo e não compre todas as tecnologias simultaneamente. Em mapa fechado, gargalos podem oferecer tempo adicional, mas o adversário ainda pode acumular cerco ou dominar recursos. [terrain] Em partida de equipe, combine o momento com aliados e confirme que a defesa deles não depende da sua força ausente. O sucesso é uma vantagem sustentável após a transição, não apenas ser o primeiro a alcançar a quarta era."
      ]
    ],
    "decisions": [
      [
        "Economia segura e objetivo militar definido",
        "Reservar avanço e pesquisa/unidade subsequente",
        "Manter defesa enquanto constrói"
      ],
      [
        "Castelos inimigo pressiona sua comida",
        "Financiar defesa antes de Imperial",
        "Recalcular renda líquida"
      ],
      [
        "Suábia pronta com população bloqueada",
        "Construir espaço e empregar aldeões",
        "Não tratar velocidade como renda automática"
      ],
      [
        "Rival avança com pouca força",
        "Pressionar coleta e preparar counters",
        "Evitar marco defensivo sem cerco"
      ]
    ],
    "practice": [
      "Com HRE, compare uma tentativa de Suábia antecipada e outra com investimento militar de Castelos. Registre conclusão do avanço, aldeões aos 15 e 20 min, perdas, capacidade populacional e primeira tecnologia ou força útil.",
      "Em partida personalizada, escolha uma melhoria Imperial e registre custo do marco, custo da pesquisa, duração e primeiro combate após conclusão. Critério: distinguir idade de prontidão.",
      "Observe uma partida própria contra adversário que avança cedo. Anote duas rotas alternativas de pressão e a decisão de recuar se o marco defensivo terminar."
    ],
    "quiz": [
      {
        "q": "Seu marco Imperial terminará antes do inimigo, mas não há ouro para a primeira melhoria militar. O que isso prova?",
        "a": [
          "Que seu exército já tem todas as melhorias de elite.",
          "Apenas que alcançará a era; precisa financiar e concluir o benefício pretendido.",
          "Que o oponente perdeu automaticamente."
        ],
        "correct": 1,
        "why": [
          "A maior parte das melhorias exige pesquisa.",
          "O objetivo real precisa de orçamento e tempo.",
          "A força adversária e o mapa continuam relevantes."
        ]
      },
      {
        "q": "Suábia tem produção de aldeões acelerada, mas você está no limite populacional. Qual prioridade?",
        "a": [
          "Ignorar população porque o marco elimina o limite.",
          "Criar espaço, proteger coleta e usar a produção quando houver capacidade.",
          "Abandonar todos os trabalhadores comuns."
        ],
        "correct": 1,
        "why": [
          "O bônus não elimina o limite.",
          "Só a produção realizada pode ampliar a economia.",
          "Trabalhadores existentes ainda geram renda."
        ]
      }
    ],
    "refs": [
      "patch",
      "landmarks",
      "swabia",
      "hreGuide",
      "terrain",
      "releaseIndex"
    ]
  },
  "Turtle": {
    "summary": "Defenda regiões produtivas com obstáculos, visão e tropas suficientes, preservando renda e preparando uma saída coordenada antes de ficar confinado sem recursos.",
    "essential": [
      "Turtle é defesa concentrada com objetivo de sobreviver e crescer, não construir muralhas ao redor de tudo.",
      "Escolha gargalos e proteja alimento, ouro e produção; mantenha scout e tropas móveis para reconhecer ameaças.",
      "Saia quando puder disputar recursos ou impedir cerco; uma base intacta mas sem renda pode perder a partida."
    ],
    "sections": [
      [
        "1. Defender para criar vantagem",
        "Turtle significa concentrar defesa em posições que tornam ataques adversários caros enquanto você acumula economia, tecnologia ou força. Ingleses possuem fazendas mais baratas, rede de estruturas defensivas que beneficia tropas próximas e marcos de fortificação. [english] Isso favorece o plano, mas não autoriza passividade. HRE pode usar reparos emergenciais em estruturas elegíveis; a habilidade não é permanente e exige condição de influência. [hreGuide] Antes de investir em muralha, identifique quais fontes sustentam aldeões, tropas e futuras melhorias. Proteger toda a base igualmente consome recursos e tempo. Em mapa aberto, pode ser melhor usar pequenos grupos de lanças e visão em vez de fechar um perímetro enorme."
      ],
      [
        "2. Desenho de defesa em camadas",
        "Primeira camada: scout, visão de acessos e informação sobre a composição adversária. Segunda: paliçadas, gargalos e obstáculos que direcionam movimento. Terceira: unidades de counter e estruturas perto da coleta e produção. Quarta: reserva móvel para reforçar outro acesso ou atacar cerco. O guia de mapas recomenda proteger gargalos em vez de murar toda a base. [terrain] Não posicione a linha principal tão longe que os aldeões fiquem entre inimigo e defesa. Reserve saídas para contra-ataque, não bloqueie caminhos de produção e não deixe a madeira se esgotar dentro da proteção sem plano alternativo. Torres comuns exigem distinguir armamento e guarnição; uma estrutura vazia não substitui exército. A Torre Branca é marco de Castelos, conforme ficha indexada, e não prédio disponível gratuitamente na Feudal. [whiteTower]"
      ],
      [
        "3. Custos de defesa e concentração",
        "Imagine duas regiões a proteger, cada uma com oito aldeões coletando 35 recursos/min. Se uma incursão interrompe uma região por 60 segundos, são 280 recursos de coleta perdida. Uma defesa hipotética de 200 madeira que evita a interrupção pode ser útil, mas não é lucro de 80: o custo é imediato em madeira, a perda evitada poderia ser alimento ou ouro, e a ameaça pode mudar. Se construir quatro estruturas de 200 madeira para proteger uma região que logo ficará vazia, investiu 800 sem garantir renda. Compare com unidades que podem se deslocar. Se usar oito aldeões construindo durante 30 segundos, perdeu quatro aldeão-minutos de coleta, ou 140 recursos nesse modelo. Prefira estruturas que defendam mais de uma tarefa e tenham reforço rápido."
      ],
      [
        "4. Responder a cerco sem sair desordenadamente",
        "A série 17.0 aumentou vida de aríetes comuns de 370 para 410. [patch] Uma defesa que antes dependia de destruir rapidamente a máquina pode exigir mais tempo. Se a escolta adversária tem arqueiros, não envie todos os aldeões para bater no aríete sem abrir acesso seguro. Lanceiros podem defender montados; arqueiros combatem infantaria leve; unidades corpo a corpo com acesso podem atingir a máquina. Se o oponente traz equipamento de longo alcance em Castelos, proteja visão e prepare contra-cerco ou flanco, conforme elenco. Não conte com reparo como solução infinita; madeira e trabalhadores também são necessários. Decida qual prédio é crítico e qual pode ser sacrificado para preservar a economia e reorganizar a linha."
      ],
      [
        "5. Enfrentar quem joga fechado",
        "Não invada fortificações sem um objetivo concreto e controle de campo. Investigue se o rival está investindo em fazendas, segundo TC ou avanço. Se os muros bloqueiam acesso imediato, dispute minas, comida externa, relíquias e locais sagrados, e prepare produção e cerco antes de tentar ruptura. De Franceses, use mobilidade para contestar expansões fora da cobertura; de Abássidas, transforme controle militar em cerco e economia quando for seguro. De Ingleses, pressione de posição própria, sem trocar arcos longos contra alcance superior de estruturas. Um adversário fechado pode estar preparando uma ofensiva, portanto mantenha visão de saídas e reserva em casa. Não conceda acesso gratuito a comércio e ouro apenas porque ele não atacou durante dez minutos."
      ],
      [
        "6. O plano de saída deve existir desde o início",
        "Defina o que permitirá sair: melhoria concluída, grupo misto suficiente, equipamento protegido, abertura em outro acesso ou aliado pronto. Se ouro e alimento estão acabando, a necessidade de romper pode preceder a vantagem ideal. Não envie a primeira pequena força isolada; reúna tropas em ponto defendido e avance para objetivo intermediário como mina ou local sagrado. Se o adversário está acumulando cerco fora da muralha, use scout e grupo móvel para ameaçar reforços e exigir reposicionamento. Se não pode romper sozinho em equipe, solicite apoio antes de perder a economia. Após conquistar uma região, acrescente visão e posição defensiva, sem gastar todo o ganho numa segunda muralha. O critério é preservar renda e ampliar opções, não terminar a partida com o maior número de torres."
      ]
    ],
    "decisions": [
      [
        "Mapa fechado com duas entradas",
        "Proteger gargalos e recursos",
        "Manter saída e visão"
      ],
      [
        "Aríete com escolta de arqueiros",
        "Afastar trabalhadores, limpar escolta, atingir máquina",
        "Não sacrificar aldeões por prédio secundário"
      ],
      [
        "Mina interna prestes a esgotar",
        "Planejar expansão protegida e força de saída",
        "Não esperar estoque zerar"
      ],
      [
        "Rival fechado e sem pressão",
        "Disputar mapa, relíquias e economia",
        "Cerco com escolta, não ataque frontal por hábito"
      ]
    ],
    "practice": [
      "Com Ingleses, compare defesa por gargalos e perímetro completo em mapa semelhante. Registre madeira, tempo de construção, aldeões vivos e recurso externo acessível aos 10 min. Critério: justificar cada segmento.",
      "Defenda um ataque com aríetes em partida personalizada: observe escolta, preserve coletores e use força corpo a corpo quando houver acesso. Anote prédio perdido e tempo de recuperação.",
      "Faça um treino de saída: reúna força mista, scout e reforços, e conquiste uma fonte externa após estabilizar defesa. Registre quanto tempo ficou sem ouro ou alimento e explique o momento de sair."
    ],
    "quiz": [
      {
        "q": "Sua base está intacta, mas ouro interno está acabando e o rival controla as saídas. Qual é a prioridade?",
        "a": [
          "Construir mais muralhas sem investigar o mapa.",
          "Planejar ruptura ou nova fonte segura com visão, exército e reforços.",
          "Esperar até faltar completamente ouro."
        ],
        "correct": 1,
        "why": [
          "Mais muralhas não criam recursos.",
          "A defesa precisa sustentar economia e acesso territorial.",
          "Sem ouro, sua capacidade de resposta pode cair antes da saída."
        ]
      },
      {
        "q": "Um rival fechado está investindo em economia e você domina o campo. Qual opção evita uma troca ruim?",
        "a": [
          "Atacar fortificação sem equipamento.",
          "Controlar recursos externos, preparar cerco e proteger sua economia.",
          "Parar toda produção militar."
        ],
        "correct": 1,
        "why": [
          "Pode perder força diante de defesa concentrada.",
          "Converte mapa em vantagem e prepara ruptura.",
          "Concede iniciativa e pode abrir espaço para contra-ataque."
        ]
      }
    ],
    "refs": [
      "patch",
      "english",
      "hreGuide",
      "terrain",
      "whiteTower",
      "releaseIndex"
    ]
  }
});

/* v0.8.5: incursões, timing, desgaste e confinamento; consulta 01/12/2026. */
Object.assign(doctrineDeepSources, {
  "raidDefense": [
    "Layla Coach: defesa de incursões, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/defending-raids"
  ],
  "armyControl": [
    "Layla Coach: controle militar e melhorias, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/army-control"
  ],
  "reviewMetrics": [
    "Layla Coach: indicadores de revisão; uso qualitativo, sem assumir validade dos limiares",
    "https://www.laylacoach.com/aoe4-match-review?lang=pt"
  ],
  "sacred": [
    "Layla Coach: locais sagrados, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/sacred-sites"
  ],
  "relics": [
    "Layla Coach: relíquias, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/relics-guide"
  ],
  "macCounter": [
    "Layla Coach: enfrentamento da Dinastia Macedônica",
    "https://www.laylacoach.com/learn/matchups/beat-macedonian-dynasty"
  ],
  "hordeOfficial": [
    "Horda Dourada: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/golden-horde/"
  ],
  "dragonOfficial": [
    "Ordem do Dragão: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/order-of-the-dragon"
  ],
  "dragonExpansion": [
    "Documentação oficial: custo, tempo e população de unidades douradas",
    "https://www.ageofempires.com/news/the-sultans-ascend-everything-in-the-expansion/"
  ],
  "vikOfficial": [
    "Vikings: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/vikings/"
  ],
  "delhiOfficial": [
    "Déli: mecânicas oficiais",
    "https://www.ageofempires.com/games/age-of-empires-iv/civilizations/delhi-sultanate/"
  ],
  "hotfixSupport": [
    "Suporte oficial: hotfix 17.0.12303 registrado em 12/11/2026",
    "https://support.ageofempires.com/hc/en-us/articles/4408424670484-Age-of-Empires-IV-Known-Issues-Solutions"
  ]
});
Object.assign(doctrineDeepGuides, {
  "Raiding": {
    "summary": "Use grupos móveis para interromper coleta e forçar deslocamentos, preservando tropas e economia própria. A incursão termina quando o alvo deixa de ser rentável, não quando toda a força morre.",
    "essential": [
      "Raid é uma incursão curta, normalmente contra economia, e não uma obrigação de destruir o TC.",
      "Antes de entrar, escolha alvo, caminho de retirada e força suficiente para defender a própria base.",
      "Meça tempo de coleta negado, trabalhadores perdidos e custo das próprias perdas; não use mortes como única métrica."
    ],
    "sections": [
      [
        "1. A ameaça deve mudar a decisão econômica",
        "Uma incursão busca obrigar o rival a parar, deslocar ou proteger trabalhadores. Use mobilidade para alternar recursos, não para perseguir a primeira unidade avistada. Os Franceses têm cavaleiros reais com carga; os Mongóis usam mobilidade, Khan e Mangudai para atacar e retirar. [french] [mongols] Contra Abássidas, procure fonte alimentar externa ou construtores de expansão, mas respeite camelos e lanças. Contra Horda Dourada, observe Stockyards e cobertura dos postos fortificados; a concentração da coleta pode criar alvo importante ou uma região muito defendida. [hordeOfficial] Não entre nela apenas por ser valiosa. A escolha depende da defesa e das rotas alternativas."
      ],
      [
        "2. Preparar incursão e defesa simultaneamente",
        "Use um grupo de controle para a força principal, outro para montados de incursão e mantenha scout livre. Comece com um grupo que não comprometa a defesa doméstica. O guia de defesa de incursões apresenta primeira ameaça francesa na faixa 3:40 a 4:30 em roteiros comunitários e presença mongol ainda nas Trevas; são janelas de referência, não prazo garantido. [raidDefense] Planeje posição de lanças antes de enviar sua força, verifique população e fila de aldeões. Enquanto o grupo viaja, confira produção; ao chegar, observe se há guarnição, paliçada ou counter. Não ataque às cegas por meio de floresta furtiva. Se a rota fecha, volte por caminho seguro em vez de empurrar todas as unidades por um gargalo."
      ],
      [
        "3. Valor econômico em segundos, não só em mortes",
        "Modelo hipotético: seis aldeões deixam a coleta por 30 s a uma taxa líquida de 40 recursos/min. Isso nega 120 recursos. Duas incursões iguais somam 240 se os períodos não se sobrepõem. Se perde um cavaleiro hipotético de 140 alimento e 100 ouro, o custo nominal dessa perda também é 240; não implica empate econômico, porque os recursos, tempo de reposição e dano futuro diferem. Um trabalhador morto deixa de coletar até reposição e o substituto consome recursos e fila que poderiam aumentar a população. Não some indefinidamente a renda de um trabalhador que já foi reposto. Compare diferença de trabalhadores vivos no mesmo instante, tarefa negada, perdas militares e objetivos obtidos. Se o rival simplesmente mudou para outra mina e continuou trabalhando, conte apenas o deslocamento, não toda a coleta da mina antiga."
      ],
      [
        "4. Microgerenciamento e escolha de alvo",
        "Com cavalaria, evite cargas em lanceiros preparados; se a defesa concentra lanças na mina, procure madeira ou comida. Com Mangudai, use tiro em movimento e mantenha distância de arqueiros capazes de concentrar fogo; não prolongue perseguição de alvo rápido que o leva a uma emboscada. Contra Ordem do Dragão, não confunda menor número de tropas com defesa fraca: unidades douradas são caras e resistentes. [dragonOfficial] Uma incursão pode deslocar essa força para longe da frente principal. Preserve os montados feridos e reúna-os em local seguro quando necessário; cura depende da civilização e das tecnologias. Faça duas ações curtas, não uma ordem de ataque que atravessa a base inteira."
      ],
      [
        "5. Defender sem interromper toda a economia",
        "Quando aparece o alerta, localize o grupo ameaçado e retire só quem está em risco. Lanceiros devem ficar entre o caminho dos montados e coletores; não persiga todos os cavaleiros até a base rival. Paliçada curta, torre e visão podem limitar acesso, mas confirme guarnição e armamento. [raidDefense] Contra arqueiros montados, lanças protegem a região e restringem passagem, enquanto apoio à distância ameaça quem evita contato. Se a coleta mudou de local, dê ordem de trabalho novamente e confira ociosos. Se o adversário retira sua força principal para perseguir incursão, avalie contra-ataque com reserva, sem desproteger o recurso que acabou de salvar."
      ],
      [
        "6. Critérios de continuação e saída",
        "Ao fim de cada incursão, registre unidades vivas, posição adversária, recurso negado e tempo de TC parado. Se a próxima ação exige enfrentar counter ou abandonar defesa própria, reúna os montados com o exército principal. Se o adversário desloca defesa de ouro para madeira, volte ao primeiro alvo somente após scout confirmar abertura. Em equipe, comunique para que o aliado pressione outra região, mas não suponha ausência de reforços. O resultado desejado é uma força móvel reutilizável que converte a ameaça em avanço, expansão ou controle territorial. O guia de revisão recomenda observar ociosidade, perdas e antecedência de reconhecimento; use essas medidas como diagnóstico, não como nota universal. [reviewMetrics]"
      ]
    ],
    "decisions": [
      [
        "Ouro coberto por lanças",
        "Mudar alvo ou aguardar apoio à distância",
        "Não carregar pela mesma rota"
      ],
      [
        "Coletores retirados e recurso abandonado",
        "Verificar alternativa do rival",
        "Contar somente coleta realmente interrompida"
      ],
      [
        "Força principal inimiga marcha à sua base",
        "Recuar ou defender com reserva suficiente",
        "Não trocar sua economia inteira por pequena incursão"
      ],
      [
        "Montados feridos e counter chegando",
        "Retirar, reagrupar e procurar cura se disponível",
        "Preservar capacidade de incursão futura"
      ]
    ],
    "practice": [
      "Com Franceses, faça duas incursões curtas com o mesmo grupo. Registre tempo de ociosidade observado, trabalhadores e montados perdidos, alvo alternativo e TC próprio parado.",
      "Em partida personalizada, defenda dois ataques a recursos diferentes com lanças locais. Critério: manter trabalhadores não ameaçados coletando e reativar os que se abrigaram.",
      "Assista ao replay de uma partida própria quando disponível; pause antes de entrar sob defesa e descreva uma retirada melhor. Sem replay, use anotação feita durante treino e identifique a limitação."
    ],
    "quiz": [
      {
        "q": "Você negou 120 recursos de coleta, mas perdeu um montado de custo nominal 240. Qual conclusão?",
        "a": [
          "A incursão sempre deu prejuízo exato de 120.",
          "O saldo nominal imediato é desfavorável, mas ainda deve avaliar moeda, tempo, mortes e objetivo.",
          "Toda interrupção vale mais que qualquer tropa."
        ],
        "correct": 1,
        "why": [
          "Os custos e benefícios não são perfeitamente equivalentes.",
          "O cálculo é um diagnóstico parcial, não resultado completo.",
          "Uma perda cara pode eliminar a vantagem da incursão."
        ]
      },
      {
        "q": "O rival protegeu ouro com lanças, mas tem madeira afastada. Você ainda tem cavaleiros.",
        "a": [
          "Carregar nas lanças para manter o plano original.",
          "Verificar madeira e caminho de saída, atacar se seguro.",
          "Parar aldeões próprios para controlar melhor a cavalaria."
        ],
        "correct": 1,
        "why": [
          "O alvo original perdeu atratividade.",
          "Mobilidade permite explorar a mudança de defesa.",
          "A ociosidade própria reduz retorno do ataque."
        ]
      }
    ],
    "refs": [
      "patch",
      "french",
      "mongols",
      "hordeOfficial",
      "dragonOfficial",
      "raidDefense",
      "reviewMetrics"
    ]
  },
  "Timing Push": {
    "summary": "Concentre força quando uma mudança de tecnologia, composição ou produção gera vantagem temporária e chegue ao objetivo antes de o counter adversário estar efetivamente disponível.",
    "essential": [
      "Timing é a janela entre seu benefício utilizável e a resposta inimiga, não simplesmente um minuto de partida.",
      "Calcule conclusão, reunião, caminhada e tempo de ação. Melhoria em pesquisa ainda não aumenta o poder da força.",
      "Escolha objetivo que cabe na janela; se ela fechou, não ataque só porque o roteiro dizia para atacar."
    ],
    "sections": [
      [
        "1. O pico é relativo ao adversário",
        "Uma melhoria de ataque, acesso a besteiros, primeira máquina de cerco ou lote adicional pode elevar a eficiência de seu exército. Timing Push combina essa mudança com ação concentrada. Difere de Fast Castle: o avanço rápido é a preparação; a ofensiva de timing é o uso do benefício quando ele cria superioridade. O guia comunitário de controle de exército recomenda alinhar conclusão de melhorias e combate. [armyControl] A Dinastia Macedônica tem opções de produção vinculadas a marcos; contra uma torre que concede besteiros, permanecer na região por muito tempo pode entregar reforços gratuitos ao defensor. [macCounter] Não presuma tempo exato de lote sem verificar versão e marco escolhido."
      ],
      [
        "2. Cronograma regressivo da ofensiva",
        "Hipótese: sua melhoria termina às 8:30, exército está reunido às 8:50 e caminhada leva 40 s. A chegada é 9:30. Se a resposta inimiga chega às 10:10, existem cerca de 40 s antes dela, sem considerar visão e combate. Se a tropa demora mais 25 s para reunir, sobram 15 s. Um plano que depende de destruir uma estrutura resistente nesse intervalo pode ser inviável. Você pode aproximar a força antes da conclusão, desde que não entre em combate prematuro e não seja interceptado. Conte tempo até o alvo, não apenas até o centro do mapa. Reserve população e produção durante a pesquisa; um exército melhorado que não recebe reforços perde a vantagem ao sofrer baixas."
      ],
      [
        "3. Quantificar efeito sem transformar modelo em simulador",
        "Imagine doze arqueiros com um ataque hipotético de 6 contra armadura 2: cada acerto causaria 4 no modelo de subtração simples. Uma melhoria de +1 elevaria para 5, aumento de 25% no dano por acerto, embora o ataque nominal aumente apenas cerca de 16,7%. Contra armadura 0, iria de 6 a 7. O benefício depende do alvo. Não aplique esse cálculo a cargas, bônus de classe, área ou regras especiais sem confirmar a mecânica; dano mínimo e arredondamentos também importam. A série 17.0 reduziu o alcance de ataque do Sipahi de 0,75 a 0,6 quadrícula. [patch] Isso ilustra que um timing antigo não prova a mesma eficiência de contato. Confira as unidades e a posição, não apenas a quantidade."
      ],
      [
        "4. Exemplos de jogo base e adversários prioritários",
        "Com Ingleses, use força de arcos longos e lanças para aproveitar uma melhoria pertinente contra leves; escolha terreno onde a linha de tiro funciona. Com HRE, uma transição com infantaria e melhoria pode exigir resposta antes dos besteiros inimigos. O guia de scout indica pressão de homens de armas HRE com Meinwerk entre 5 e 8 minutos e de homens de armas dourados por volta de 5 a 6, como roteiros de referência. [scout] Contra Ordem do Dragão, conte armadura e classe, não número de modelos. Contra Horda Dourada, observe Khan, lotes de recrutamento e capacidade do posto de fortalecer uma carga; a habilidade temporária pode alterar a janela. [hordeOfficial] Contra Abássidas, o momento de conclusão de um segundo TC não é o momento em que o investimento já se pagou; pressione se o campo permite."
      ],
      [
        "5. Defender um pico de poder",
        "Procure sinais: concentração de exército, marco, ferreiro, produção nova ou reforços. Uma estrutura vista não revela qual pesquisa está em andamento. Se os adversários têm melhoria e você não, evite confronto aberto quando puder recuar para defesa. Produza counter que chega antes da luta, mesmo se isso atrasa a própria era. Se um grupo de aríetes ou cerco ameaça posição crítica, avalie escolta antes de atacar. Não entregue todo o exército tentando proteger um prédio secundário. Se o rival está fora de sua base e tem força lenta, ameaça econômica em outra região pode atrasar reforços, mas mantenha defesa suficiente. Depois de estabilizar, procure recuperar visão e não contra-atacar automaticamente."
      ],
      [
        "6. Converter antes que a janela acabe",
        "Defina objetivo mínimo: impedir construção, ganhar posição, retirar relíquia do rival ou destruir produção exposta. Se consegue o objetivo antes da resposta, não precisa perseguir mais dano. Se descobre que a resposta já chegou, compare classes e terreno; retire, mantenha unidades melhoradas e reorganize recursos. Déli pesquisa sem pagar recursos, mas demora e depende de Scholars para acelerar; [delhiOfficial] acompanhar tecnologias e locais sagrados é mais útil que aplicar relógio de civilização comum. Não conte com um rival lento em toda partida. A missão é sincronizar decisão e força, anotando o sinal de início e o de encerramento do pico."
      ]
    ],
    "decisions": [
      [
        "Melhoria termina antes de chegar ao alvo",
        "Reunir força e manter visão",
        "Evitar contato antecipado"
      ],
      [
        "Counter adversário chega antes de você",
        "Mudar composição, objetivo ou recuar",
        "Não insistir por causa do minuto planejado"
      ],
      [
        "Vantagem de alcance em terreno aberto",
        "Usar formação e apoio",
        "Evitar corredor que impede linha de tiro"
      ],
      [
        "Objetivo mínimo obtido",
        "Converter para posição ou economia",
        "Preservar força antes da resposta"
      ]
    ],
    "practice": [
      "Em partida personalizada, escolha uma melhoria de ferreiro e registre começo, fim, reunião, chegada e primeira luta. Compare com uma tentativa que ataca antes de terminar.",
      "Com jogo base, observe uma transição de Castelos e planeje ação com primeira unidade de counter. Critério: escolher alvo que cabe no intervalo previsto.",
      "Treine uma defesa que recua até concluir a própria melhoria ou receber counter. Anote quando a janela inimiga fechou e qual recurso foi preservado."
    ],
    "quiz": [
      {
        "q": "Sua melhoria acaba 8:30, reunião acaba 8:50, caminhada dura 40 s e o counter inimigo chega 10:10. Qual janela estimada?",
        "a": [
          "1 min e 40 s, desde a melhoria.",
          "40 s, desde chegada estimada às 9:30.",
          "Nenhuma, pois a melhoria já acabou."
        ],
        "correct": 1,
        "why": [
          "Desconsidera reunião e caminhada.",
          "É a diferença entre prontidão no alvo e resposta, sem outras incertezas.",
          "A conclusão de uma melhoria pode criar vantagem temporária."
        ]
      },
      {
        "q": "O inimigo revelou a resposta antes de seu exército chegar. Qual decisão?",
        "a": [
          "Atacar porque o minuto da build chegou.",
          "Reavaliar composição, objetivo e retirada.",
          "Comprar outra melhoria aleatória sem observar."
        ],
        "correct": 1,
        "why": [
          "O relógio não substitui scouting.",
          "A janela pode ter fechado; preserve opções.",
          "Melhoria irrelevante não resolve necessariamente o counter."
        ]
      }
    ],
    "refs": [
      "patch",
      "armyControl",
      "scout",
      "macCounter",
      "hordeOfficial",
      "delhiOfficial"
    ]
  },
  "Attrition": {
    "summary": "Ganhe uma sequência de trocas sustentáveis mantendo fluxo de recursos, capacidade de reposição e logística superior. Avalie o valor das unidades, não apenas a proporção de mortes.",
    "essential": [
      "Desgaste é uma série de trocas, não uma ordem para sacrificar exércitos continuamente.",
      "Compare custos por recurso, filas, tempo de chegada, população e recuperação dos dois lados.",
      "Preserve unidades caras ou difíceis de repor; interrompa trocas que esgotam sua economia ou entregam mapa."
    ],
    "sections": [
      [
        "1. Vencer a guerra depois de uma batalha",
        "Attrition (desgaste) explora diferenças de renda, produção e reposição. Uma luta aparentemente equilibrada pode favorecer quem recompõe força antes. Mas uma luta perdida com exército essencial destruído pode terminar o jogo antes de o retorno acontecer. A Ordem do Dragão é exemplo de força de elite: documentação oficial indica unidades douradas mais caras e com maior consumo de tempo e população que as convencionais. [dragonExpansion] [dragonOfficial] Matar cinco unidades douradas não equivale necessariamente a matar cinco unidades comuns. Compare o papel perdido: eliminar cerco que sustenta a ruptura pode valer mais que eliminar vários lanceiros quando o cerco não pode ser substituído rapidamente."
      ],
      [
        "2. Modelo de custo e composição",
        "Imagine uma troca em que perde dez unidades hipotéticas de 60 alimento e 30 madeira e elimina quatro de 120 alimento e 100 ouro. Seu custo é 600 alimento e 300 madeira; o do rival é 480 alimento e 400 ouro. Em soma nominal são 900 contra 880, apesar da proporção de mortes desfavorável ao primeiro. Se o ouro inimigo está quase esgotado, perder 400 ouro pode ser especialmente grave, mas não prova vitória. Se a sua madeira é necessária a casas e cerco, 300 também pode ser gargalo. Registre valores por moeda e classe. Em 17.0, o Gilded Landsknecht teve custo alimentar reduzido de 120 para 100, mantendo 200 ouro. [patch] Em quatro unidades dessa classe, a diferença entre tabelas seria 80 alimento; use versão correta antes de avaliar troca."
      ],
      [
        "3. Produção disponível não é reposição efetiva",
        "Modelo hipotético: três quartéis com unidades de 20 s têm capacidade de nove/min. Se cada unidade custa 60 alimento e 30 madeira, o fluxo exige 540 alimento e 270 madeira/min. Se renda líquida após outras despesas é 420 e 300, o máximo sustentável pelo alimento é sete/min, antes de estoques e ociosidade. Acrescentar quartel sem comida não aumenta esse fluxo. Se perde oito unidades/min, o saldo militar é negativo apesar de três prédios. Use o laboratório econômico para testar saldos de cada recurso. Quando a produção está bloqueada por população, casas e espaço têm precedência. A Horda Dourada recruta grande parte das tropas em grupos; [hordeOfficial] calcule custo e tempo do grupo inteiro, não assuma uma unidade por fila."
      ],
      [
        "4. Logística, cura e chegada",
        "A força que sai de produção ainda precisa alcançar a batalha. Se reforço caminha 45 s e o rival 10, ele pode recuperar massa local antes de você, mesmo com menor capacidade de produção. Organize ponto de reunião fora do perigo e, se a região estiver segura, aproxime edifícios. Não os coloque tão perto que sejam destruídos com a primeira derrota. Retire unidades feridas se conseguem sobreviver e voltar, especialmente cavalaria pesada e cerco; não presuma cura fora de combate sem tecnologia correspondente. Escolha lutas onde sua composição funciona. O guia de controle de exército descreve proteção por estruturas, formação e retirada como fatores anteriores ao microgerenciamento. [armyControl] Uma luta em terreno desfavorável pode anular toda vantagem de reposição."
      ],
      [
        "5. Desgaste não afeta toda civilização da mesma maneira",
        "Vikings possuem aldeões recrutados automaticamente até sua capacidade, Longhouses que ampliam o limite e bosques que produzem Berserkers periodicamente. [vikOfficial] Numa guerra longa, destruir soldados sem observar essas fontes pode subestimar reposição; pressione Longhouses expostas ou bosques contestáveis quando for seguro. Não use o custo nominal de treinamento para uma unidade concedida automaticamente como se fosse despesa real, embora ainda tenha valor militar e custo de oportunidade. Contra Mongóis, observe Ovoo, produção dupla, comércio e mobilidade. Contra Abássidas, impedir acesso a comida e expansão pode importar mais que trocar constantemente em frente ao TC. Não conte renda potencial de qualquer estrutura se ela não estiver ativa ou protegida."
      ],
      [
        "6. Romper um ciclo de trocas ruins",
        "Se perdeu duas lutas consecutivas, pause ofensiva e compare força remanescente, produção, moedas e mapa; não siga uma regra automática de duas derrotas, use como ponto de revisão. Reposicione para defesa, produza counters e restaure renda. Contra um rival que repõe mais rápido, procure uma ação que reduz capacidade: interceptar reforços, negar recurso ou disputar relíquias, não apenas repetir combate. O guia de revisão usa mortes por perda e recursos acumulados como indicadores; [reviewMetrics] nenhum deles mede sozinho custo por classe, trabalho das filas ou controle territorial. O objetivo é recuperar superioridade sustentável ou forçar uma decisão antes que sua própria reserva acabe."
      ]
    ],
    "decisions": [
      [
        "Muitas mortes inimigas, suas perdas caras",
        "Comparar custo por moeda e papel militar",
        "Não usar razão de mortes isoladamente"
      ],
      [
        "Quartéis vazios com pouco alimento",
        "Reorganizar coleta e demanda",
        "Não construir mais por hábito"
      ],
      [
        "Reforços inimigos chegam antes",
        "Reunir força, aproximar produção segura",
        "Evitar tropas isoladas"
      ],
      [
        "Rival recebe unidades sem treinamento pago",
        "Identificar fonte de concessão e ameaçar quando possível",
        "Não presumir custo de reposição convencional"
      ]
    ],
    "practice": [
      "Em partida própria, registre três lutas: unidades perdidas por classe e custo de referência, saldo de cada moeda, tempo até recuperar composição. Critério: explicar qual troca foi sustentável.",
      "No laboratório econômico, use nove unidades/min a 60 F e 30 M e renda 420 F/300 M. Identifique déficit de alimento e proponha correção sem novo quartel.",
      "Treine recuar com unidades feridas, reunir reforços e retomar luta em posição defendida. Compare perdas e tempo de retorno com tentativa sem reunião."
    ],
    "quiz": [
      {
        "q": "Três quartéis conseguem nove unidades/min, mas sua renda permite pagar sete. Qual capacidade sustentável?",
        "a": [
          "Nove, porque existem três prédios.",
          "Sete no modelo, até aumentar renda ou reduzir custo.",
          "Doze, se construir outro quartel."
        ],
        "correct": 1,
        "why": [
          "Capacidade física não paga insumos.",
          "O orçamento alimentar limita a reposição.",
          "Outra fila não resolve alimento insuficiente."
        ]
      },
      {
        "q": "Você matou quatro unidades caras e perdeu dez baratas. Como medir a troca?",
        "a": [
          "Considerar derrota automática por 4/10.",
          "Comparar recursos, classe, tempo de reposição e objetivo.",
          "Considerar vitória automática porque elas eram caras."
        ],
        "correct": 1,
        "why": [
          "Número de mortes não mede valor econômico.",
          "A troca tem componentes distintos e depende do que sobrou.",
          "Unidades caras não garantem que o objetivo foi alcançado."
        ]
      }
    ],
    "refs": [
      "patch",
      "dragonOfficial",
      "dragonExpansion",
      "hordeOfficial",
      "vikOfficial",
      "armyControl",
      "reviewMetrics"
    ]
  },
  "Containment": {
    "summary": "Restrinja a circulação do rival e seu acesso a fontes externas sem precisar destruir imediatamente todas as defesas. Transforme posições em renda, informação e opções de vitória.",
    "essential": [
      "Confinamento é controle de saídas relevantes e recursos, não um círculo de tropas ao redor de toda a base.",
      "Observe caminhos alternativos, estoques internos, rotas comerciais e objetivos. Mantenha força concentrável e reserva.",
      "Para romper confinamento, reúna força com objetivo intermediário e visão; não envie grupos separados a cada saída."
    ],
    "sections": [
      [
        "1. O objetivo é negar acesso, não ocupar cada quadrícula",
        "Containment (confinamento) ocorre quando o adversário consegue defender a base, mas tem dificuldade de sair para comida, ouro, relíquias ou comércio. Diferencia-se de Map Domination, que procura superioridade no conjunto do mapa, inclusive objetivos não ligados à base inimiga. Confinar exige que a ameaça permaneça eficaz; se o rival tem renda suficiente dentro da área, ficar imóvel pode beneficiá-lo. O guia de mapas enfatiza que acessos e fontes variam segundo geração e tipo de mapa. [terrain] Identifique duas ou três rotas realmente úteis e observe a força que poderia atravessá-las. Não posicione exército sob uma torre inimiga só para parecer que controla a entrada."
      ],
      [
        "2. Sistema de posições e reação",
        "Faça uma linha de visão adiante da força principal, proteja pontos de reunião e deixe reserva que possa chegar a diferentes acessos. Em cenário hipotético, dois caminhos estão a 35 segundos do grupo central; se um scout detecta o rival 25 segundos antes de atingir a mina, a reserva chega 10 segundos tarde, sem considerar combate. A solução pode ser avançar visão, aproximar reserva ou abandonar aquela posição, não dividir igualmente as tropas. Se mantém quatro grupos de cinco unidades, um rival com quinze pode vencer cada grupo separadamente. Use obstáculos e scouts para ganhar tempo e concentre combate no acesso escolhido. Não confunda visão de um posto avançado com capacidade de impedir passagem."
      ],
      [
        "3. Relógio econômico do confinamento",
        "Suponha que o rival tenha 900 ouro interno e seis mineradores com taxa líquida hipotética de 35/min. O depósito duraria cerca de 4,3 minutos a 210/min se não houver interrupção. Se há 300 de ouro em estoque e gasta 240/min, o saldo cai 30/min enquanto a mina produz, e cai 240/min após esgotar. São hipóteses, pois não se conhece o estoque real rival e ele pode ter relíquias, comércio ou outras fontes. O cálculo serve para decidir quando pressionar a segunda mina e não para prometer que o inimigo ficará sem ouro em um minuto específico. Use scout para confirmar depósitos, trabalhadores e expansão. Se possui mapa, utilize recursos externos em vez de deixar suas próprias filas vazias."
      ],
      [
        "4. Converter controle em objetivos",
        "Relíquias produzem ouro quando usadas em edifícios elegíveis; locais sagrados são outra mecânica, geralmente capturada por religiosos e com possibilidade de vitória se todos forem mantidos nas regras padrão. [relics] [sacred] Escolte o religioso, proteja a área, verifique configurações da partida. Se captura todos, o rival precisa interromper pelo menos um; você precisa sustentar todos. Não disperse sua força só porque cada local está marcado no mapa. Contra Vikings, Völur cria bosques em relíquias e o Gullinn Temple permite bosques em locais sagrados segundo referência comunitária. [vikOfficial] [sacred] Isso não equivale automaticamente a capturar um local para a contagem de vitória. Contra Macedônia, a recomendação comunitária é disputar relíquias e ouro longe da torre, preparando cerco de alcance adequado quando necessário. [macCounter]"
      ],
      [
        "5. Adaptar aos adversários prioritários",
        "Mongóis podem deslocar edifícios e forças, portanto observe saída e nova coleta; não conte com base fixa como único alvo. [mongols] Horda Dourada usa postos fortificados com éditos e Stockyards; cortar expansão não elimina automaticamente renda já ativa. [hordeOfficial] Abássidas podem estabelecer segundo TC: confirme se controla acesso dos trabalhadores ou só a frente de um prédio. Ordem do Dragão pode reunir grupo pequeno e forte para romper: tenha counters próximos e não deixe cada posto isolado. De jogo base, Franceses ameaçam caminhos com mobilidade, Ingleses defendem posições com infantaria à distância e lanças e Déli pode ocupar objetivos cedo se requisitos forem cumpridos. Essas funções se complementam em equipe, mas cada jogador precisa manter economia e visão."
      ],
      [
        "6. Romper, defender e abandonar",
        "Se confinado, procure saída com menor força adversária e objetivo que restaure renda, por exemplo uma mina secundária. Prepare grupo misto e escolta, observe a rota e coordene aliado se houver. Não mande aldeões sozinhos para descobrir se a região é segura. Se inimigo divide exército, concentre força para quebrar uma posição e proteger trabalhadores depois. Se você está confinando e percebe que rival estabilizou em renda interna, reúna força para objetivos sagrados, cerco ou expansão; não permaneça imóvel gastando recursos para manter postos sem utilidade. Preserve rotas de retirada quando surgir cerco ou exército mais forte. A vitória exige transformar controle em resultado, não apenas ter unidades espalhadas no mapa."
      ]
    ],
    "decisions": [
      [
        "Rival tem mina externa única acessível",
        "Proteger acesso com visão e reserva",
        "Usar recursos próprios enquanto nega"
      ],
      [
        "Força inimiga aparece em rota secundária",
        "Concentrar reação ou ceder posição menos valiosa",
        "Evitar grupos pequenos isolados"
      ],
      [
        "Confinado e ouro interno acabando",
        "Preparar ruptura para fonte específica",
        "Não enviar coletores sem escolta"
      ],
      [
        "Rival mantém renda interna apesar do bloqueio",
        "Disputar objetivos e preparar cerco/expansão",
        "Não manter postos inúteis"
      ]
    ],
    "practice": [
      "Em mapa aberto com jogo base, escolha dois acessos a uma mina e compare tempo de reação a scout e distância da reserva. Critério: impedir acesso sem separar força em grupos incapazes de se apoiar.",
      "Treine captura de local sagrado ou transporte de relíquia com escolta; observe se a configuração de partida habilita o objetivo e registre onde protege o religioso.",
      "Em partida personalizada, simule ficar sem ouro interno. Planeje saída, reunindo tropas e abrindo uma região antes de deslocar aldeões. Registre tempo até retomar coleta."
    ],
    "quiz": [
      {
        "q": "Sua reserva demora 35 s até a mina, e o scout vê a ameaça só 25 s antes. O que fazer?",
        "a": [
          "Assumir que o scout garante defesa.",
          "Antecipar visão, aproximar reserva ou aceitar ceder a posição.",
          "Dividir tropas igualmente em todas as saídas."
        ],
        "correct": 1,
        "why": [
          "Visão não reduz automaticamente distância.",
          "Há atraso previsto de dez segundos; ajuste a reação.",
          "Divisão pode deixar cada grupo vulnerável."
        ]
      },
      {
        "q": "Você mantém o rival dentro da base, mas ele tem relíquias e comida interna. Qual passo?",
        "a": [
          "Esperar indefinidamente sem investir em mais nada.",
          "Disputar objetivos e recursos externos, preparar cerco ou outra condição de vitória.",
          "Enviar todas as tropas contra a fortificação mais próxima."
        ],
        "correct": 1,
        "why": [
          "Renda interna pode sustentar crescimento rival.",
          "Converte posição em vantagem e força decisão.",
          "Ataque frontal sem preparação pode devolver controle."
        ]
      }
    ],
    "refs": [
      "patch",
      "terrain",
      "relics",
      "sacred",
      "vikOfficial",
      "macCounter",
      "mongols",
      "hordeOfficial"
    ]
  }
});

/* v0.8.6: domínio territorial e comércio; consulta 01/12/2026. */
Object.assign(doctrineDeepSources, {
  "tradeGuide": [
    "Layla Coach: comércio, série 17.0; custos e roteiros comunitários",
    "https://www.laylacoach.com/pt/learn/mechanics/trade-guide"
  ],
  "tradeData": [
    "Explorer: mercador, descrição indexada; abertura incompleta",
    "https://www.aoe4world.com/explorer/units/trader"
  ],
  "caravanData": [
    "Explorer: caravana comercial, descrição indexada; abertura incompleta",
    "https://www.aoe4world.com/explorer/units/trade-caravan"
  ],
  "mongolTrader": [
    "AoE4 Helper: mercador mongol e influência Yam; ficha comunitária",
    "https://www.aoe4.club/en/civs/mongols/units/trader"
  ],
  "victoryPatch": [
    "Notas oficiais 9.1.109/9.1.176: pausa do cronômetro sagrado e paredes",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-9-1-109/"
  ],
  "goldPlan": [
    "Layla Coach: esgotamento de ouro, 21/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/when-gold-runs-out"
  ],
  "sanctityData": [
    "Explorer: Sanctity, descrição indexada; abertura incompleta",
    "https://www.aoe4world.com/explorer/civs/delhi/technologies/sanctity"
  ]
});
Object.assign(doctrineDeepGuides, {
  "Map Domination": {
    "summary": "Transforme superioridade militar e informação em acesso sustentável a recursos, objetivos e rotas. Não confunda área explorada, posição ocupada e território efetivamente defendido.",
    "essential": [
      "Escolha regiões pelo que entregam: alimento, ouro, relíquias, locais sagrados, comércio ou caminho de reforços.",
      "Use visão, força de reação e produção acessível; não disperse todo o exército para defender pontos sem valor.",
      "Se houver ameaça de vitória sagrada, conteste um ponto acessível imediatamente. Capturar para si e interromper a contagem inimiga são ações distintas."
    ],
    "sections": [
      [
        "1. Controle é capacidade de agir, não cor do minimapa",
        "Map Domination (domínio do mapa) significa poder utilizar regiões importantes enquanto limita o acesso adversário. Diferentemente de Containment, que se concentra nas saídas do inimigo, esta doutrina inclui sua própria expansão, objetivos neutros e caminhos entre aliados. Uma região explorada há três minutos pode já estar ocupada pelo rival; um posto avançado pode enxergar cavaleiros, mas não consegue necessariamente impedi-los. Comece enumerando o que precisa nos próximos minutos: nova comida, segunda mina, relíquia ou rota de comércio. Faça reconhecimento antes de mover trabalhadores. De Franceses, a cavalaria permite ameaçar regiões separadas; de Ingleses, arqueiros e lanças defendem melhor uma posição preparada do que perseguem montados por todo o mapa. Não use a mesma distribuição militar para ambas as civilizações."
      ],
      [
        "2. Prioridade econômica: a próxima fonte antes da atual acabar",
        "Suponha que oito mineradores extraiam 35 ouro/min cada, sem interrupção. Uma mina com 1.400 restantes duraria cinco minutos. Se uma nova mina exige 60 segundos para reunir escolta, 30 para deslocar trabalhadores e mais tempo para erguer depósito, aguardar o esgotamento cria uma interrupção evitável. Planeje acesso enquanto ainda há estoque. O guia de ouro da série 17.0 distingue minas, comércio, relíquias e locais sagrados como fontes com riscos diferentes. [goldPlan] No modelo, dois depósitos de 1.400 não equivalem a 2.800 de ouro disponível se o segundo está sob controle adversário. Compare a região com alternativas: comida externa pode ser mais urgente que ouro quando dois TCs e o exército dependem dela. Se não há escolta, prepare posição e composição antes de enviar aldeões."
      ],
      [
        "3. Construir uma rede de visão e reação",
        "Escolha acessos que conectam sua base à próxima fonte e o campo de batalha às estruturas de produção. Em uma hipótese de ameaça detectada 50 segundos antes de atingir os trabalhadores, com reserva a 35 segundos da posição, há margem de 15 segundos para reação, sem contar atraso do jogador e combate. Se muda a rota e a visão só fornece 20 segundos, a margem vira déficit de 15. Antecipe o reconhecimento, aproxime a reserva ou transfira coletores. Use torres e paliçadas curtas onde ganham tempo, mantendo passagem própria. Contra Mongóis, observe mobilidade de edifícios, cavalaria e rotas alternativas; [mongols] não trate uma linha estática como garantia. Contra a Ordem do Dragão, concentre counters para impedir que um grupo pequeno de unidades caras rompa postos isolados. Dividir todas as tropas por número de posições é frequentemente pior do que manter uma reserva concentrável."
      ],
      [
        "4. Relíquias e locais sagrados têm funções distintas",
        "Relíquia é objeto transportado por religioso elegível até edifício compatível; o benefício econômico depende da entrega e permanência, não da simples posse no mapa. [relics] Local sagrado permanece no terreno e pode gerar renda e condição de vitória conforme configuração da partida. [sacred] Planeje escolta para ida e volta de uma relíquia; para local sagrado, planeje controle após captura. A tecnologia Sanctity de Déli permite aos Scholars capturar antes de Castelos, conforme descrição indexada; [sanctityData] isso não antecipa automaticamente transporte de relíquias. Não adote números universais de rendimento ou requisitos de variantes a partir de uma única ficha. A série 17.0 corrigiu a duplicação de relíquia próxima à construção de bosque sagrado Viking. [patch] Bosque e local sagrado não devem ser contados como o mesmo objetivo de vitória. Se possui apenas força para um objetivo, escolha o que pode efetivamente manter."
      ],
      [
        "5. Interromper vitória sagrada sem esperar religioso",
        "As notas oficiais da atualização 9.1.109, publicada com número final 9.1.176, estabelecem pausa do cronômetro de vitória sagrada quando unidades inimigas ocupam um local, inclusive com defensores presentes. [victoryPatch] O guia comunitário mistura contestação com captura ao indicar necessidade de religioso para contestar. A nota oficial distingue as ações: use tropas para entrar na área e interromper a contagem; para conquistar o ponto para si, prepare unidade elegível e condições de captura. Matar o religioso inimigo fora da área não é suficiente. Imagine 75 segundos restantes no cronômetro, 40 de caminhada e 20 estimados para conseguir entrar na área: margem de apenas 15 segundos. Não aguarde pesquisa ou religioso se a prioridade é pausar o cronômetro. Verifique o indicador no cliente, pois os números do exemplo não são garantia de acesso nem tempo real de neutralização."
      ],
      [
        "6. Geografia e mudanças de mapa no patch",
        "Em mapas abertos, controle de recursos exige visão de flancos e força móvel; em fechados, gargalos podem facilitar proteção, mas também impedir acesso a objetivos. Em água ou híbridos, controlar terra não garante acesso naval. [terrain] A série 17.0 mudou Carmel: locais sagrados em mapas maiores passaram a surgir entre equipes, e cervos de partidas em equipe ficaram em zona mais neutra. Danube River recebeu cruzamento adicional em tamanhos maiores e deslocamento de postos comerciais; Oasis ganhou caminhos em floresta furtiva até o lago, com locais sagrados. [patch] Essas mudanças invalidam a ideia de que uma rota de replay antigo sempre existe. Na abertura, procure o terreno da partida real, não apenas a imagem de um mapa. Em equipe, combine fronteiras, objetivos e proteção da retaguarda; um aliado que expande comércio precisa de tempo e espaço, não apenas de aviso quando já perdeu a rota."
      ],
      [
        "7. Converter domínio ou recuperar terreno",
        "Se domina recursos externos, mantenha produção ativa e transforme renda em composição apropriada, relíquias, expansão ou cerco. Não construa fortalezas em toda região sem tarefa: cada estrutura compete por recursos. Se o rival se fecha mas mantém renda, escolha condição de vitória ou ataque econômico capaz de alterar isso; não espere indefinidamente. Se perdeu domínio, selecione um objetivo intermediário próximo, como ouro lateral; reúna exército, scout e trabalhadores protegidos e só depois desloque a produção. Em partida em equipe, pedir apoio para uma região específica é melhor que pedir ajuda genérica. Ao perder uma posição, preserve o exército e a coleta crítica antes de tentar recuperá-la. O critério é conseguir sustentar acesso e negar uma ação relevante, não possuir todos os pontos ao mesmo tempo."
      ]
    ],
    "decisions": [
      [
        "Mina inicial perto de acabar",
        "Reconhecer e proteger próxima fonte",
        "Mover trabalhadores somente com rota segura"
      ],
      [
        "Mapa aberto e dois acessos distantes",
        "Manter visão e reserva móvel",
        "Ceder posição secundária se não puder reagir"
      ],
      [
        "Contagem de vitória sagrada ativa",
        "Entrar com força no local acessível e verificar pausa",
        "Captura posterior exige unidade elegível"
      ],
      [
        "Controle territorial sem retorno econômico",
        "Ativar coleta, objetivos e produção",
        "Não gastar em estrutura sem finalidade"
      ],
      [
        "Rival rompe uma posição",
        "Reunir força e proteger renda crítica",
        "Não alimentar reforços isolados"
      ]
    ],
    "practice": [
      "Em mapa aberto, marque três objetivos e priorize-os por necessidade econômica. Registre a hora em que a próxima mina é reconhecida, protegida e utilizada. Critério: transição sem interrupção evitável de ouro.",
      "Com jogo base, treine entrega de uma relíquia e captura de um local sagrado. Registre ida, volta, escolta e destino. Explique por que as duas mecânicas exigem proteção diferente.",
      "Em partida personalizada com vitória sagrada habilitada, peça a um amigo que mantenha um local e observe a contagem com tropa adversária dentro da área. Teste separadamente contestação e captura religiosa; registre versão, condição e resultado.",
      "Em equipe, defina reserva móvel e duas regiões prioritárias; anote tempo de reação e qual posição foi cedida para preservar força. Se jogar sozinho, simule duas rotas em partida contra IA."
    ],
    "quiz": [
      {
        "q": "A vitória sagrada inimiga está próxima e seu exército pode alcançar um local antes do religioso. Qual ação?",
        "a": [
          "Esperar o religioso antes de enviar qualquer tropa.",
          "Entrar na área com força suficiente, verificar a pausa e preparar captura separadamente.",
          "Matar um religioso longe do local e assumir que a contagem parou."
        ],
        "correct": 1,
        "why": [
          "A pausa do cronômetro não depende de possuir religioso.",
          "As notas oficiais distinguem contestação de captura.",
          "É necessário afetar o estado do local, não apenas eliminar uma unidade."
        ]
      },
      {
        "q": "Você tem visão sobre uma mina, mas a reserva leva 35 s e o aviso só chega 20 s antes do ataque. O que isso significa?",
        "a": [
          "A mina está defendida porque está visível.",
          "Existe déficit de reação; aproxime a reserva, melhore visão ou use outra fonte.",
          "Basta enviar mais aldeões para a mina."
        ],
        "correct": 1,
        "why": [
          "Visão não é capacidade de combate.",
          "O modelo prevê chegada tardia, antes mesmo de contar combate.",
          "Mais trabalhadores aumentam exposição."
        ]
      },
      {
        "q": "Você controla dois locais sagrados e tem acesso a uma mina externa, mas falta ouro e suas filas estão vazias. Qual prioridade?",
        "a": [
          "Construir torres em todas as outras posições.",
          "Ativar a fonte segura e financiar a força necessária para manter controle.",
          "Deslocar todo exército para a base inimiga sem scout."
        ],
        "correct": 1,
        "why": [
          "Estruturas sem tarefa não resolvem o fluxo.",
          "Converte domínio do mapa em capacidade de reposição.",
          "Pode entregar posições e renda já conquistadas."
        ]
      }
    ],
    "refs": [
      "patch",
      "releaseIndex",
      "hotfixSupport",
      "terrain",
      "goldPlan",
      "relics",
      "sacred",
      "sanctityData",
      "victoryPatch",
      "mongols"
    ]
  },
  "Trade Boom": {
    "summary": "Crie uma rota comercial capaz de entregar recursos continuamente, financie seu crescimento sem sacrificar defesa e calcule retorno pelo ciclo completo, pelas perdas e pelo custo de proteção.",
    "essential": [
      "Mercador comum: referência comunitária de 60 madeira + 60 ouro, 30 segundos e uma população; confirme exceções por civilização.",
      "A distância entre origem e destino aumenta o valor por entrega, mas o tempo de viagem e risco determinam rendimento efetivo. Meça o que chega.",
      "Comece antes de faltar ouro, com visão e defesa da rota. Suspenda novas filas se o caminho foi cortado."
    ],
    "sections": [
      [
        "1. Comércio é investimento com atraso de caixa",
        "Trade Boom é uma expansão econômica baseada em unidades comerciais que realizam viagens repetidas. O mercador parte do mercado de origem, visita posto neutro ou mercado de outro jogador e retorna para entregar recursos. A distância entre os dois pontos influencia o valor da entrega. [tradeData] [tradeGuide] Não confunda comércio com comprar ouro no mercado: o primeiro exige unidades e rota, enquanto a compra troca recursos acumulados com preços variáveis. A referência comunitária indica mercado comum de 100 madeira e mercador de 60 madeira, 60 ouro, 30 segundos e uma população. [tradeGuide] Cinco mercadores e um mercado exigem 400 madeira e 300 ouro, antes da proteção, das casas e de quaisquer descontos. O recurso gasto agora deixa de financiar tropa ou era; o retorno depende da conclusão das viagens. Em 1v1 com pressão próxima, não use comércio como resposta imediata a uma invasão."
      ],
      [
        "2. Montar rota e conferir funcionamento",
        "Encontre posto neutro ou mercado aliado antes de escolher origem. Construa o mercado em área defendível, distante do destino, com saída livre e caminho que não atravesse força inimiga. Selecione mercadores e dê ordem ao destino; confira mercado de origem e recursos de entrega na interface. Um caminho que contorna terreno ou portões pode demorar mais sem aumentar proporcionalmente a distância usada para calcular o valor. Não presuma fórmula exata do jogo: o guia comunitário não a confirma e as páginas dinâmicas do Explorer abriram incompletas. [tradeGuide] [tradeData] Observe as duas primeiras entregas, tempo entre depósitos e desvios. Em equipe, compare posto neutro com mercado aliado; confira o rendimento exibido e a segurança em vez de presumir mesmo pagamento. A rota é uma decisão revisável. Se o caminho ficou exposto, mude origem ou destino quando disponível, conferindo efeito sobre a viagem em curso."
      ],
      [
        "3. Ouro por minuto importa mais que ouro por viagem",
        "Modelo hipotético: rota A entrega 100 ouro a cada dois minutos, equivalente a 50/min em operação contínua. Rota B entrega 150 a cada quatro minutos, ou 37,5/min. A maior entrega não é automaticamente a melhor renda. Com cinco mercadores, seriam 250 contra 187,5 ouro/min, antes de interrupções. Se A perde duas unidades antes de entregarem, e B mantém cinco, a comparação muda. Não é a fórmula interna do jogo nem valores testados. Para medir, anote depósito inicial, tempo da primeira entrega e intervalo entre duas entregas completas da mesma unidade. Faça média de várias viagens e inclua períodos sem entrega. Se uma rota de 250/min funciona apenas metade do tempo, no modelo rende 125/min. Escolha pela renda efetivamente entregue e pela possibilidade de manter a rota."
      ],
      [
        "4. Amortização por moeda e cronograma",
        "Com cinco mercadores comuns e mercado já contabilizado, custo nominal inicial de 700 recursos, sendo 400 madeira e 300 ouro. Se todos entregam 50 ouro/min em média depois de estabilizar, a taxa agregada é 250/min. Dividir 700 por 250 dá 2,8 minutos de operação em regime, não tempo real desde construção. O ouro necessário para repor os 300 gastos retornaria em 1,2 minuto nesse modelo contínuo; madeira não é reposta diretamente. Um mercado com ciclo de 30 s leva 150 s para produzir cinco mercadores sem modificadores, mais viagem de cada um; não conte os cinco como ativos desde o início. Se o primeiro só entrega três minutos depois de produzido, as primeiras receitas chegam ainda mais tarde. Acrescente postos, escolta, população e perdas ao avaliar. Renda futura não paga defesa que precisa estar pronta hoje."
      ],
      [
        "5. Civilizações base e adversários comerciais",
        "Abássidas podem escolher ala comercial; a apresentação oficial confirma essa especialização. [abbasid] O guia da série 17.0 indica caravana de 40 madeira e 40 ouro, vida de 60 e velocidade de referência 1,5625; são valores comunitários, não medições próprias. [tradeGuide] [caravanData] Cinco caravanas custariam 200 madeira e 200 ouro, antes de concessões e estruturas. Contra Abássidas, não confunda caravanas mais baratas com invulneráveis; pressione a rota se tiver acesso. Franceses podem selecionar recursos de retorno e Câmara de Comércio favorece o plano; [french] compare com o custo de renunciar ao outro marco. Mongóis têm Árvore de Prata e influência Yam, que pode acelerar mercadores perto de postos elegíveis. [mongolTrader] A ficha comunitária apresenta +15% de velocidade por dez segundos; não presuma cobertura integral. Mongóis e Horda Dourada possuem bônus comerciais por quantidade de mercadores segundo o guia, mas confira limiares no painel. Otomanos têm caso especial de Sultanhani: renda de mercador guarnecido, não ciclo de rota; a nota 17.0 aumentou 26 para 28 por unidade guarnecida. [patch] O guia expressa a taxa por minuto. Não transfira automaticamente essa taxa a mercadores em trânsito."
      ],
      [
        "6. Escolher momento e escala",
        "Antes de treinar, compare saldo da mina, demanda do exército e chegada da primeira entrega. Se a renda líquida de ouro está perto de zero e a próxima tropa exige 120 ouro imediatamente, comprar muitos mercadores pode agravar a falta. Em equipe, um jogador protegido pode investir cedo enquanto aliado mantém campo, desde que ambos concordem sobre objetivo e defesa. Comece com lote pequeno e observe viagens; acrescente unidades se a rota permanece segura e não esgota a madeira de produção. Em mapa aquático, navios mercantes retornam ouro e madeira; [tradeGuide] dependem de defesa naval, e seu custo e população não são os do mercador terrestre. A nota 17.0 corrigiu cálculo de recursos extras de navios comerciais com Grand Bazaar. [patch] Não estime renda naval usando fórmula terrestre. Quando o comércio cresce, ajuste aldeões para alimentos e madeira necessários, sem abandonar minas seguras antes de as entregas sustentarem o fluxo."
      ],
      [
        "7. Defender, interromper e atacar o comércio",
        "Observe todo o trajeto, não apenas a origem. Coloque visão nos acessos vulneráveis, defesa local contra cavalaria e reserva capaz de reagir. Proteja mercado, passagem e destino; não gaste toda renda construindo torre em cada segmento. Contra Mongóis, Horda Dourada ou Abássidas, identifique se a rota é fonte principal ou complemento. Incursão que elimina mercador também remove entregas futuras até reposição. Em hipótese de três mercadores comuns perdidos, a reposição custa 180 madeira e 180 ouro, além de 90 s de uma fila e deslocamento. Se você não consegue derrotar escolta, ameaçar outra região pode afastá-la; não atravesse lanças só para atingir mercado. Se sua rota foi cortada, suspenda novas unidades, retire sobreviventes e procure alternativa. Use ouro restante para counters ou melhoria decisiva, e recursos sem ouro para composição adequada quando disponível. [goldPlan] Retome a escala apenas quando houver fluxo demonstrado. Comércio é meio para sustentar exército, não objetivo isolado."
      ]
    ],
    "decisions": [
      [
        "Rota longa atravessa território inimigo",
        "Comparar destino protegido ou adiar",
        "Medir renda por minuto, não só entrega"
      ],
      [
        "Mina acabando antes da primeira viagem",
        "Usar fonte alternativa e ajustar composição",
        "Não comprometer todo ouro em mercadores"
      ],
      [
        "Mercadores acumulam sem entregar",
        "Conferir origem, destino, acesso e ordens",
        "Suspender novas filas até funcionar"
      ],
      [
        "Rota atacada repetidamente",
        "Retirar unidades, mudar caminho ou defender",
        "Não repor automaticamente sem segurança"
      ],
      [
        "Comércio estável e defesa suficiente",
        "Expandir em lotes e ajustar coleta",
        "Manter população e produção militar"
      ]
    ],
    "practice": [
      "Com civilização base, compare duas rotas em partida personalizada. Use mesmo número de mercadores e marque origem, destino, primeiro depósito, intervalo entre entregas e perdas. Critério: justificar escolha pela renda efetiva.",
      "Treine cinco mercadores em um mercado comum e registre saldo de madeira e ouro desde construção até cinco entregas. Compare com modelo hipotético e explique por que moeda e início escalonado importam.",
      "Com Abássidas ou Mongóis, compare preço, tempo e efeitos de bônus exibidos no painel com mercador comum de outra civilização base. Registre versão e não transfira descontos entre variantes.",
      "Simule ataque à rota com amigo ou IA. Retire mercadores, reordene destino se possível e preserve produção militar. Registre tempo de interrupção, unidades salvas e custo de reposição."
    ],
    "quiz": [
      {
        "q": "Rota A entrega 100 ouro em 2 min; B entrega 150 em 4 min, ambas sem perdas. Qual rende mais por minuto no modelo?",
        "a": [
          "B, pois cada entrega é maior.",
          "A, 50/min contra 37,5/min.",
          "As duas rendem igual porque a distância sempre compensa."
        ],
        "correct": 1,
        "why": [
          "Ignora tempo por ciclo.",
          "Compara rendimento contínuo pelas hipóteses; segurança real pode alterar.",
          "Não há garantia de igualdade de rendimento."
        ]
      },
      {
        "q": "Cinco mercadores comuns e mercado custam 400 madeira e 300 ouro. Após receber 700 ouro, o que pode concluir?",
        "a": [
          "A madeira foi automaticamente recuperada.",
          "O retorno nominal somado alcançou 700, mas madeira e ouro são moedas diferentes e faltam custos de proteção.",
          "Todas as perdas futuras já estão pagas."
        ],
        "correct": 1,
        "why": [
          "Entrega de ouro não recompõe diretamente madeira.",
          "O cálculo não é amortização integral de cada recurso.",
          "Ainda existem custos e riscos posteriores."
        ]
      },
      {
        "q": "Você perdeu três mercadores e a rota continua controlada pela cavalaria inimiga. Qual ação?",
        "a": [
          "Treinar três imediatamente pelo mesmo caminho.",
          "Suspender a fila, salvar sobreviventes e restaurar acesso ou escolher outra fonte.",
          "Abandonar todas as unidades militares para financiar comércio."
        ],
        "correct": 1,
        "why": [
          "Reposição sem segurança pode repetir perdas.",
          "Resolve a causa da interrupção antes de crescer.",
          "Sem defesa, comércio e economia ficam vulneráveis."
        ]
      }
    ],
    "refs": [
      "patch",
      "releaseIndex",
      "hotfixSupport",
      "tradeGuide",
      "tradeData",
      "caravanData",
      "mongolTrader",
      "abbasid",
      "french",
      "goldPlan"
    ]
  }
});
