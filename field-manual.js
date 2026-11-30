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
