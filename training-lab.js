/* v0.5: ferramentas didáticas e manuais operacionais. Sem dependências. */
const extraLessons = [
["A economia da madeira","Transforme renda em produção.","Madeira financia casas, edifícios e muitas tropas. Se acumula alimento e ouro mas falta madeira, não resolva com mais mineradores. Confira filas e custos das próximas unidades; realoque trabalhadores conforme o gargalo.","Jogue até 10:00 e anote três gargalos. Em cada um, realoque trabalhadores e observe o resultado.","Consegue explicar a causa dos três gargalos e corrigir pelo menos dois.","Falta madeira para casas e quartel. Qual ação é mais direta?","Realocar trabalhadores para madeira","Fazer mais mineiros de ouro","Parar o TC","Distribuição econômica deve acompanhar o próximo gasto."],
["Melhorias que se pagam","Avalie retorno e oportunidade.","Uma melhoria de coleta aumenta a renda somente dos trabalhadores afetados. Quanto mais tempo e trabalhadores a aproveitarem, maior o retorno. Pesquisar enquanto precisa urgentemente de tropas pode ser ruim, mesmo se o retorno futuro for positivo.","Compare duas partidas semelhantes: em uma pesquise uma melhoria econômica cedo; na outra invista em defesa ou produção. Anote a diferença no minuto 10.","Explica quando o investimento fez sentido e qual gasto foi adiado.","Uma melhoria melhora coleta de madeira, mas você tem dois lenhadores e está sob ataque. Qual prioridade?","Avaliar defesa imediata antes de investir","Pesquisar sempre","Abandonar todos os lenhadores","O benefício futuro não substitui sobrevivência imediata."],
["Linha de frente e retaguarda","Faça suas unidades trabalhar juntas.","Lanceiros impedem que a cavalaria alcance arqueiros; unidades de longo alcance causam dano de trás da linha. Use grupos separados e terreno estreito quando favorável. Não coloque toda a força num bloco quando enfrentar dano em área.","Treine duas batalhas com mesma composição, uma sem grupos e outra com grupos separados. Compare perdas.","Consegue mover a retaguarda sem deslocar toda a linha de frente.","Cavalaria aproxima-se dos seus arqueiros. Qual resposta?","Colocar lanças entre cavalaria e arqueiros","Mandar arqueiros em direção à carga","Separar cada aldeão para lutar","A formação transforma counters em proteção efetiva."],
["Ouro, relíquias e o mapa","Prepare a economia do fim de jogo cedo.","Relíquias geram ouro quando depositadas em edifícios apropriados; recursos naturais acabam. Explore minas, florestas e rotas comerciais antes que sua base fique sem opção. Não envie unidade religiosa sozinha a um território controlado pelo adversário.","Ao chegar a Castelos, identifique duas relíquias e uma mina externa, e organize visão e escolta.","Consegue disputar uma relíquia sem abandonar defesa.","Qual é o melhor momento para buscar uma nova mina?","Antes de esgotar a atual, com visão e proteção","Quando já não existe ouro","Somente após a Imperial","Antecipar gargalos reduz o tempo de coleta perdido."],
["Cercos com objetivo","Pare de atacar pedras com flechas.","Cerco exige proteção, escolha adequada à era e reforços. Arietes ameaçam estruturas em fases anteriores; trabuquetes permitem pressão de maior distância; bombardas são opções posteriores. Observe as unidades inimigas capazes de eliminar seu cerco.","Derrube uma posição defensiva usando cerco e duas classes de tropas de proteção.","Conclui o objetivo mantendo pelo menos parte do cerco vivo.","Seu cerco está isolado e cavalaria aproxima-se. O que fazer?","Recuar ou posicionar escolta anticavalaria","Continuar atacando sem proteção","Mandar aldeões distantes para lutar","Uma arma de cerco perdida sem efeito desperdiça investimento."],
["Reforços e capacidade de produção","Não deixe sua vitória morrer por falta de filas.","O exército atual é estoque; a capacidade de reposição é fluxo. Se possui renda sobrando, avalie se precisa de edifícios adicionais, população ou uma mudança de composição. Filas enormes podem prender recursos úteis.","Em uma partida longa, compare o tamanho da força dois minutos após cada combate e o motivo das filas paradas.","Consegue repor perdas mantendo coleta e sem filas paradas por falta de casas.","Você tem recursos e nenhuma fila ativa após vencer uma batalha. Prioridade?","Reativar produção e organizar reforços","Esperar o adversário","Construir apenas muralhas","Uma vantagem precisa ser sustentada."],
["Mapas mudam o plano","Reconheça geometria e riscos.","Mapas abertos favorecem pressão por várias rotas; gargalos permitem defesa concentrada; pesca pode alterar a renda em mapas híbridos ou aquáticos. Não copie uma build terrestre para uma ilha sem adaptar.","Jogue uma abertura em dois tipos de mapa e identifique três alterações necessárias.","Explica como a geometria mudou suas prioridades.","Há uma grande área de pesca acessível e segura. O que fazer?","Avaliar investimento em doca, pesca e proteção","Ignorar sempre","Construir somente navios sem defesa terrestre","O valor da água depende de economia, segurança e objetivos."],
["Decisões sob crise","Recupere a partida sem tentar resolver tudo de uma vez.","Primeiro preserve trabalhadores e restaure coleta segura. Depois faça counters e recupere filas; só então retome planos caros. Uma derrota tática pode ser recuperável, mas perder o último centro produtivo sem alternativa pode encerrar a partida.","Após sofrer uma incursão em jogo de treino, registre o primeiro erro e três ações de recuperação.","Volta a produzir e identifica uma posição segura de coleta.","Você perdeu o acesso ao ouro. Qual primeira ação?","Encontrar fonte segura e ajustar produção imediata","Avançar de era a qualquer custo","Enviar todos os aldeões de volta ao ouro atacado","Uma fonte alternativa pode estabilizar a economia."],
["Coordenação em equipe","Dois exércitos, um objetivo.","Avise alvo, horário aproximado e ameaça. Uma composição de cavalaria e outra de arqueiros podem complementar-se, mas cada jogador precisa de economia e resposta local. Não atravesse o mapa para atacar sozinho se a base do aliado está caindo.","Em equipe com IA ou amigo, anuncie um alvo e execute uma ação coordenada; observe a distância dos reforços.","Consegue descrever seu papel, o do aliado e o momento de atacar.","Seu aliado tem arqueiros e o rival cavalaria. Como complementar?","Produzir anticavalaria e coordenar posição","Produzir só mais arqueiros","Ignorar o aliado","Complementar funções é melhor que duplicar uma fraqueza."],
["Replays: treinamento de verdade","Corrija uma causa, não vinte sintomas.","Revise o primeiro momento em que perdeu controle: produção parada, scouting atrasado, combate sem counters ou recursos desprotegidos. Separe decisões ruins de execução ruim e escolha uma única mudança para a próxima partida.","Revise os primeiros dez minutos de duas partidas; anote minuto, evidência, consequência e próxima ação.","Identifica uma causa verificável e testa uma correção na partida seguinte.","Você perdeu um combate, mas tinha a composição certa e nenhuma melhoria. Qual diagnóstico?","Investigar melhorias, posição e número antes de concluir","Trocar de civilização imediatamente","Culpar o mapa","A causa deve ser verificável no replay."]
];
const mapManual=[
["Aberto","Várias rotas e coleta exposta","Explore lados da base; priorize visão e proteção local. Pressione ouro e alimento sem entrar em TC.","Lanças em pontos de passagem, mobilidade e produção antecipada.","Muralhar todo o perímetro antes de ter defesa.","Trace duas rotas de ataque e uma de retirada."],
["Semifechado","Gargalos parciais e rotas alternativas","Identifique o gargalo útil e as rotas de flanco. Controle recursos externos com tropas.","Muralhas curtas e visão; cerco ou mobilidade conforme posição.","Defender apenas a passagem principal.","Localize uma rota alternativa antes do primeiro ataque."],
["Fechado","Passagens estreitas, defesa fácil","Cresça se seguro; investigue antes de investir em expansão. Prepare cerco e reservas.","Defenda gargalos com composição mista; dispute recursos e posições fora da base.","Acumular tropas sem plano para romper defesas.","Conquiste uma passagem usando cerco protegido."],
["Híbrido","Terra e água acessíveis","Avalie o retorno da pesca e custo de doca. Se investir, proteja a pesca sem abandonar a produção terrestre.","Visão costeira, frota adequada e defesa terrestre. Se perder água, ajuste alimentação.","Investir tudo em água quando a base terrestre está aberta.","Compare uma abertura com pesca e outra terrestre, anotando riscos."],
["Aquático","Água separa posições ou domina a logística","Priorize doca e economia de pesca quando seguro; explore costas e possíveis desembarques. Não copie build terrestre.","Frota variada conforme classes e bônus atuais; transporte protegido, visão costeira e defesa de desembarque.","Enviar transporte desprotegido ou ignorar pesca inimiga.","Faça um desembarque protegido e mantenha renda de alimento."],
["Recursos disputados","Ouro, relíquias ou locais sagrados em áreas centrais","Identifique quais objetivos sustentam sua composição; ocupe cedo se tiver força e reforços.","Visão, posições defensivas seletivas e rotas de reposição.","Tentar controlar todos os objetivos simultaneamente.","Escolha um objetivo e explique por que vale o investimento."]
];
const formatManual=[
["1v1","Controle direto","Investigue a abertura rival; ataque ou defenda de acordo com sua janela de poder.","Mantenha pressão sem perder a economia. Não conte com ajuda externa.","Um ataque simultâneo em dois pontos só vale se você conseguir controlar ambos."],
["2v2","Complementaridade","Escolham uma composição móvel e outra de suporte; combinem alvo e horário aproximado.","Se um aliado for atacado, avise e avalie defesa conjunta ou contra-ataque com benefício claro.","Não façam dois ataques isolados contra forças superiores."],
["3v3","Frente e apoio","Definam os jogadores de frente e quem tem posição mais segura para crescer; funções mudam com o mapa.","Concentrem forças em um setor, mantenham visão das outras rotas e protejam comércio.","Não assumam que o jogador central está seguro."],
["4v4","Logística e coordenação","Combine defesa dos flancos, reforços, alvos e rotas comerciais. Especialização é útil, não obrigatória.","Use pings e objetivos concretos: defender ouro, romper passagem, reforçar aliado.","Evite quatro exércitos lutando quatro batalhas sem comunicação."],
["FFA","Sobrevivência e equilíbrio de poder","Confira as condições de vitória e regras da sala. Explore vizinhos e observe quem cresce sem oposição.","Escolha guerras com ganho claro; preserve defesa, rotas e capacidade de repor perdas.","Não ataque dois adversários fortes simultaneamente nem deixe um rival crescer indefinidamente."]
];
const crisisManual=[
["Cavalaria na economia","Abrigue apenas os trabalhadores ameaçados; coloque lanceiros nos pontos de entrada.","Restabeleça coleta segura e distribua proteção por recurso.","Scout confirma saída da cavalaria; retome produção e considere contra-incursão."],
["Tower rush","Identifique escolta. Interrompa construção apenas se seguro; realoque coletores.","Use alternativa de ouro ou madeira, prepare tropas e planeje remover a torre.","Recupere a área quando tiver força suficiente, sem perder mais aldeões."],
["Perdi meu exército","Evite enviar reforços isolados; proteja trabalhadores e rotas de retirada.","Identifique composição vencedora, produza counters e reúna força em posição segura.","Recupere visão e só ataque após estabilizar capacidade de reposição."],
["Fiquei sem alimento","Localize ovelhas, veados, frutas, pesca ou fazendas seguras conforme sua civilização.","Realocar trabalhadores, construir pontos de coleta e manter TC quando possível.","Planeje nova fonte antes de esgotar a atual."],
["Fiquei sem ouro","Proteja mineiros e explore mina alternativa; evite retornar cegamente à mina atacada.","Use unidades disponíveis que não dependam de ouro, quando adequadas; considere relíquias ou comércio seguro.","Restabeleça a renda antes de investir em era ou unidades caras."],
["Estou travado na população","Construa casas ou infraestrutura populacional específica e preserve unidades úteis.","Retome filas e estabeleça margem antes de novo bloqueio.","Observe população durante transições e combates."],
["Meu aliado está caindo","Confirme ameaça e se ajuda chega a tempo; comunique objetivo.","Reforce, proteja rota de retirada ou contra-ataque se isso aliviar a pressão.","Reorganize fronteira e economia conjunta; confira condição de vitória da sala."],
["Inimigo chegou à Imperial antes","Identifique a força disponível, não apenas a era; evite luta ruim.","Defenda recursos e prepare counters, melhorias ou avanço se seguro.","Explore investimentos ainda sem retorno e negue ouro ou cerco desprotegido."]
];
/* Funções puras: valores didáticos configuráveis, sem dependência de patch. */
function villagerProjection(initial,minutes,cycle,idle){return initial+Math.floor(minutes*60*(1-idle/100)/cycle+1e-9)}
function tcProjection(seconds,cost,cycle,rate,price,utilization){
 const effectiveCycle=cycle/(utilization/100),n=Math.floor(seconds/effectiveCycle+1e-9);
 const gain=rate/60*Math.max(0,n*seconds-effectiveCycle*n*(n+1)/2);
 const spend=cost+n*price;return {n,gain,spend,net:gain-spend};
}
function tcBreakEven(cost,cycle,rate,price,utilization,maxSeconds=7200){
 for(let t=0;t<=maxSeconds;t++){const x=tcProjection(t,cost,cycle,rate,price,utilization);if(x.net>=0)return t}return null
}
function budgetBalance(workers,rates,demand){return workers.map((n,i)=>n*rates[i]-demand[i])}

/* v0.8.7: mapas terrestres; revisão documental em 01/12/2026. */
const mapDeepSources={
  "patch": [
    "Notas oficiais 17.0.12260 e hotfix 17.0.12303 de 12/11/2026",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/"
  ],
  "index": [
    "Índice oficial de atualizações consultado em 01/12/2026",
    "https://www.ageofempires.com/news/category/releases/?game=aoeiv&paged=1"
  ],
  "mapsSixteen": [
    "Patch 16.2.10604: ovelhas, mercados e florestas",
    "https://www.ageofempires.com/news/age-of-empires-iv-patch-16-2-10475/"
  ],
  "seasonTwo": [
    "Atualização histórica 17718: exemplos de mapas de gargalo",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17718/"
  ],
  "types": [
    "Layla Coach: arquétipos de mapa, série 17.0",
    "https://www.laylacoach.com/pt/learn/maps/map-types-guide"
  ],
  "closed": [
    "Layla Coach: mapas fechados e colinas, 21/11/2026, série 17.0; custos comunitários",
    "https://www.laylacoach.com/pt/learn/maps/hill-and-closed-maps"
  ]
};
const mapDeepGuides={
  "Aberto": {
    "summary": "Em terreno com vários acessos amplos, proteja recursos por visão e unidades móveis, explore flancos e ajuste a economia antes de assumir compromisso com expansão ou avanço rápido.",
    "essential": [
      "Comece pelo reconhecimento das ovelhas, ouro, madeira e alimento externo; encontre dois acessos ao inimigo e um caminho seguro de volta.",
      "Defenda coletores ameaçados com counters locais e visão. Um muro curto pode ser útil; fechar todo o perímetro costuma desviar madeira e tempo.",
      "Escolha pressão móvel ou exército misto quando a coleta adversária está exposta; se não consegue manter sua própria economia, reduza a agressão."
    ],
    "sections": [
      [
        "1. Classificar pela geração, não pelo nome",
        "Use Dry Arabia como exemplo de referência: um mapa terrestre com múltiplas possibilidades de aproximação. High View acrescenta florestas furtivas, que escondem ameaças em terreno aparentemente aberto. O guia de tipos inclui também Lipany e Hill and Dale na categoria aberta, mas as gerações e elevações podem oferecer proteção parcial. [types] Neste projeto, semifechado é uma categoria didática intermediária, não filtro oficial. Ao carregar a partida, procure um caminho largo para cada lado do centro, o ouro mais exposto e se as florestas realmente se conectam. Um obstáculo visto no minimapa não garante fechamento. Se há mais de uma passagem capaz de receber um exército sem grande desvio, prepare defesa de mapa aberto. Não adapte a composição exclusivamente ao nome da sala."
      ],
      [
        "2. Primeira volta do batedor e alimento",
        "Explore perto de casa antes de disputar ovelhas distantes. A atualização 16.2.10604 reduziu o número de ovelhas neutras em Dry Arabia 1v1 de dez para seis e restringiu mercados neutros na retaguarda do TC. Também aproximou a distribuição de ovelhas de bases em vários mapas, incluindo High View. [mapsSixteen] Essas mudanças tornam inadequado repetir rotas de replays antigos sem observar a versão. Planeje segunda fonte de comida enquanto ainda há ovelhas: se a caça fica exposta, prepare escolta, moinho protegido ou outra fonte. Hipótese: oito coletores trabalhando a 35 alimento/min precisam de 280 por minuto. Uma reserva de 700 dura 2,5 minutos sem perdas ou novas fontes. Se o acesso alternativo exige um minuto de preparo, comece antes de acabar. Não trate taxa de coleta do modelo como atributo fixo do aldeão."
      ],
      [
        "3. Defesa econômica por acessos",
        "Com o scout, identifique o caminho de cavalaria até ouro e madeira; posicione lanceiros próximos às tarefas ameaçadas e mantenha uma reserva. Se dois grupos de seis aldeões estão em lados opostos e a reserva demora 35 s entre eles, uma incursão que chega após aviso de 15 s não será interceptada a tempo. Coloque visão mais à frente ou proteção local no acesso mais curto. Em um cenário hipotético, fechar 18 segmentos de paliçada a sete madeira por segmento custaria 126 madeira antes de portões; fechar seis custaria 42. O preço de referência de sete está no guia da série 17.0; [closed] o número de segmentos depende do mapa e das regras da civilização. A diferença pode financiar produção, mas não deixe uma abertura crítica só para economizar madeira. Mongóis não devem copiar planos de muralha de outras civilizações."
      ],
      [
        "4. Aberturas e composição com jogo base",
        "Com Franceses, use cavaleiro real para ameaçar ouro e comida, protegendo-se de contra-incursões com lanceiros. Se aparecem lanças em todos os alvos, adicione arqueiros ou mantenha mobilidade sem lutar frontalmente. Ingleses podem avançar com arcos longos e lanças, mas precisam deixar cobertura doméstica: tropas a pé não voltam instantaneamente. Abássidas com dois centros urbanos precisam verificar se ambos terão alimento seguro e se a expansão pode ser defendida por força concentrada. Déli pode disputar locais sagrados conforme os requisitos de sua tecnologia; não abandone coleta e escolta para ocupar todos ao mesmo tempo. Contra a Horda Dourada e Mongóis, espere mobilidade e verifique rotas de reforço; contra Ordem do Dragão, avalie classe e força das unidades em vez de contar modelos. O terreno favorece escolhas, não determina vitória por civilização."
      ],
      [
        "5. Do primeiro ataque ao meio de jogo",
        "Pressione recursos que impedem o plano rival, especialmente durante expansão. Se você força a retirada de coletores, mantenha seus próprios aldeões ativos e procure nova posição. Em 17.0, High View teve corrigido o aparecimento de uma quinta relíquia em 1v1 e uma geração incorreta de posição em equipes. [patch] Ainda assim, confirme as relíquias presentes; um contador de objetivos não diz se há caminho seguro. Em Castelos, coloque produção perto de rota defendível, planeje outra mina e observe comércio. Se perdeu a primeira luta, não envie reforços isolados para reconquistar o centro; recupere visão e escolha primeiro a fonte que sustenta sua próxima composição. A base pode parecer aberta mas conter regiões defendíveis. Use isso para reunir força e sair por rota diferente."
      ],
      [
        "6. Plano entre amigos e revisão",
        "Em 2v2, identifique os flancos de cada aliado e informe de qual direção sai a primeira cavalaria adversária. Dividir funções pode ajudar: uma força móvel ameaça economia, outra segura posição e prepara apoio. Não suponha que o inimigo atacará sempre o jogador mais próximo. Registre aos 4, 6, 8 e 10 minutos o número de acessos observados, ociosidade do TC, aldeões perdidos e primeiro recurso externo utilizado. Esses tempos são checkpoints de treinamento, não timings garantidos. Se seu plano requer mais atenção do que consegue administrar, reduza para uma incursão curta e uma defesa local antes de experimentar duas frentes."
      ]
    ],
    "decisions": [
      [
        "Ouro frontal e dois flancos",
        "Visão nos acessos e lanças locais",
        "Não concentrar toda defesa na frente"
      ],
      [
        "Caça externa sem escolta",
        "Adiar coleta ou usar fonte protegida",
        "Preparar transição antes de acabar alimento"
      ],
      [
        "Segundo TC distante e pressão inimiga",
        "Adiar ou escolher local defendível",
        "Preservar construtores"
      ],
      [
        "Rival concentra lanças numa mina",
        "Ameaçar outro recurso ou trazer apoio",
        "Não carregar contra counter"
      ],
      [
        "Perda do campo",
        "Reunir exército perto da economia",
        "Retomar uma fonte por vez"
      ]
    ],
    "practice": [
      "Em três gerações de Dry Arabia, desenhe duas rotas de ataque, uma retirada e dois recursos que exigem proteção. Marque quais rotas foram realmente reconhecidas antes de executar.",
      "Com Franceses ou Ingleses, faça uma incursão curta e mantenha defesa própria. Registre perdas, ociosidade e retorno da força. Critério: não abandonar TC e coleta para perseguir.",
      "Compare defesa com muro curto e apenas unidades em partidas semelhantes; anote segmentos, custos, tempo fora da coleta e acesso efetivamente negado. Não declare superioridade universal a partir de uma geração."
    ],
    "quiz": [
      {
        "q": "O mapa tem três acessos amplos à sua base. Sua reserva leva 35 s, mas você só vê o ataque 15 s antes do contato. O que fazer?",
        "a": [
          "Confiar na reserva porque há visão.",
          "Antecipar visão ou colocar defesa local nos recursos críticos.",
          "Fechar somente o centro e ignorar os flancos."
        ],
        "correct": 1,
        "why": [
          "A reação já chega atrasada.",
          "O ajuste resolve o tempo de chegada e protege a tarefa.",
          "Os outros acessos continuam abertos."
        ]
      },
      {
        "q": "Uma rota antiga de ovelhas em Dry Arabia não funciona como esperado. Qual é a melhor reação?",
        "a": [
          "Repetir exatamente o trajeto até encontrar todas.",
          "Reconhecer a geração atual e verificar a mudança de distribuição da versão.",
          "Concluir que a partida está perdida."
        ],
        "correct": 1,
        "why": [
          "O mapa e o patch podem mudar a disponibilidade.",
          "A informação real orienta a coleta e a próxima fonte.",
          "Aberturas podem ser adaptadas."
        ]
      }
    ],
    "refs": [
      "patch",
      "index",
      "mapsSixteen",
      "types",
      "closed"
    ]
  },
  "Semifechado": {
    "summary": "Aproveite obstáculos naturais para reduzir o custo de defesa sem esquecer passagens laterais. Planeje o combate em gargalos e o acesso aos recursos como problemas separados.",
    "essential": [
      "Identifique a passagem mais curta, a rota de flanco e a posição da sua próxima fonte de alimento ou ouro.",
      "Use muralhas curtas e visão para atrasar invasões; deixe portões e reserve unidades para responder à rota alternativa.",
      "Não confunda uma frente protegida com toda a base segura. A decisão entre expansão, Castelos e pressão depende da geração e do exército adversário."
    ],
    "sections": [
      [
        "1. Uma categoria intermediária operacional",
        "Semifechado descreve um terreno em que alguns obstáculos reduzem caminhos de ataque, mas ainda existem rotas alternativas utilizáveis. O nome é uma escolha pedagógica deste manual. Hill and Dale e Lipany podem apresentar esse problema conforme posição de elevações, florestas e recursos; o guia comunitário os classifica entre os abertos. [types] Não há contradição se o terreno efetivo oferece uma defesa parcial. O patch 16.2.10604 impediu que as florestas em Hill and Dale criassem uma divisão integral do centro. [mapsSixteen] Portanto não conclua que um corredor defendido bloqueia todo o mapa. Em equipe, tamanho e posições também alteram a quantidade de acessos. Antes de escolher estratégia, classifique a sua área de coleta e a passagem adversária separadamente."
      ],
      [
        "2. Diagnóstico de abertura em três zonas",
        "Divida o reconhecimento em zona doméstica, passagem central e flanco. Na primeira, localize alimento e ouro que podem ser protegidos por TC, tropas ou obstáculos. Na central, verifique largura, altura, local sagrado e caminhos de reforço. No flanco, descubra onde um grupo móvel pode passar sem ser visto. Se a passagem central é fácil de defender e o flanco exige um grande desvio, uma abertura com expansão pode ser razoável. Se a próxima mina está além de um gargalo controlado pelo rival, expansão econômica não resolve acesso. Use scout para acompanhar o marco e a produção inimiga antes de acumular pedra. Não deixe a própria saída bloqueada por casas, depósito ou segmento de muralha."
      ],
      [
        "3. Escolher o fechamento que compra tempo",
        "O guia de mapas fechados apresenta paliçada comum por sete madeira e portão por 25, sujeitos a civilização e patch. [closed] Exemplo hipotético: uma passagem com oito segmentos e um portão exige 81 madeira se todos os oito são segmentos separados do portão. Outra com cinco segmentos exige 35 madeira, antes de portão ou escolta. Somar preços só mostra gasto nominal; construção também tira aldeões da coleta. Um construtor fora da economia por 90 s a 40 recursos/min representa 60 recursos de oportunidade. Se o adversário consegue atravessar pela segunda passagem em apenas 15 s extras, proteger só a primeira pode ter retorno baixo. Posicione a defesa onde o atraso permite sua reserva chegar. A muralha não precisa destruir atacantes; ela precisa revelar, atrasar ou direcionar. Preserve visão nos extremos e atualize quando corte de madeira abrir caminho."
      ],
      [
        "4. Combate em estreitamento e terreno elevado",
        "Em terreno amplo, cavalaria pode contornar a linha de lanceiros; num corredor estreito, menos unidades corpo a corpo conseguem alcançar a retaguarda ao mesmo tempo. Não tente empurrar toda força num único ponto se arqueiros inimigos estão protegidos. Use lanceiros para fechar acesso de montados, arqueiros e besteiros conforme alvo, e cerco protegido quando necessário. O guia de colinas recomenda reconhecer posição elevada e aproveitar vantagem para tropas à distância; [closed] não adote percentual universal de dano sem confirmar a regra do cliente. Se o inimigo segura a altura e existe caminho lateral seguro, ameace a retaguarda ou recurso em vez de subir pela rota principal. Se não existe, procure visão e apoio antes do contato. A distância da produção determina se uma retirada local pode ser recuperada."
      ],
      [
        "5. Escolher entre Castelos, expansão e pressão",
        "Ingleses com pressão Feudal podem usar o centro como ponto de reunião, mas não devem deixar o flanco desprotegido. HRE pode favorecer Castelos rápido se a comida e o ouro permanecem seguros e existe objetivo de relíquias; faça defesa se adversário já ocupa saída. Abássidas podem expandir junto a recursos, verificando se a segunda base não ficará isolada do primeiro TC. Contra Macedônicos, não prolongue combate diante de marco defensivo quando uma rota lateral permite negar coleta. Contra Mongóis e Horda Dourada, bloqueie atalhos que dão acesso à economia e mantenha tropas locais. Se o terreno muda, troque o plano: por exemplo, adie pedra para financiar unidades se o scout identifica estábulos e uma rota de flanco aberta. Segurança relativa não significa imunidade a agressão."
      ],
      [
        "6. Atualizar a leitura durante o jogo",
        "A série 17.0 alterou a disposição de Carmel em partidas grandes, reduzindo a chance de obstáculos bloquearem todo o centro e deslocando locais sagrados para a região entre equipes. [patch] Esse caso demonstra por que tamanho e geração são parte da decisão. Em meio de jogo, reavalie as rotas após retirar árvores, perder posição ou construir expansão. Se a passagem central está bloqueada, mantenha visão e considere comércio lateral somente se consegue defender o caminho completo. Em equipe, informe onde fica a reserva e quanto demora a chegar ao flanco; não mande dois aliados protegerem o mesmo acesso enquanto o outro fica vazio. Para recuperar campo, conquiste posição intermediária, use produção segura e avance com força mista. O objetivo é proteger renda e abrir uma opção de ataque, não gastar toda madeira em passagens irrelevantes."
      ]
    ],
    "decisions": [
      [
        "Gargalo central protegido, flanco aberto",
        "Scout e reserva no flanco",
        "Não assumir segurança total"
      ],
      [
        "Próxima mina além do gargalo",
        "Disputar acesso antes de deslocar aldeões",
        "Preservar fonte atual"
      ],
      [
        "Rival domina posição elevada",
        "Buscar flanco ou cerco com proteção",
        "Evitar avanço frontal sem vantagem"
      ],
      [
        "Floresta cortada abre passagem",
        "Rever visão e fechamento",
        "Não confiar em mapa antigo"
      ],
      [
        "Aliado cobre centro",
        "Combinar reserva e defesa lateral",
        "Evitar duplicar a mesma função"
      ]
    ],
    "practice": [
      "Em Hill and Dale ou Lipany, reconheça três zonas e classifique a geração pela largura e número de acessos reais. Compare com outra geração. Critério: justificar quando trata o terreno como aberto.",
      "Construa um fechamento curto mantendo saída própria; meça gasto, tempo de construção e trajeto adicional dos aldeões. Verifique se não há abertura nos extremos.",
      "Treine ataque a uma posição central defendida: primeiro reconheça, depois procure rota lateral ou reúna cerco e escolta. Registre por que escolheu uma opção e quando desistiu."
    ],
    "quiz": [
      {
        "q": "A passagem principal está murada, mas uma floresta lateral não conecta com a borda. Você quer investir em 2TC. Qual ação?",
        "a": [
          "Considerar a base completamente fechada.",
          "Verificar o flanco, proteger a rota e confirmar se pode sustentar expansão.",
          "Investir toda madeira em torres na entrada central."
        ],
        "correct": 1,
        "why": [
          "Existe caminho alternativo.",
          "Segurança do investimento depende dos acessos reais.",
          "A defesa fica concentrada no acesso errado."
        ]
      },
      {
        "q": "Uma muralha economiza madeira, mas obriga seis aldeões a fazer um desvio em cada entrega. O que medir?",
        "a": [
          "Somente o preço dos segmentos.",
          "Tempo de deslocamento e coleta efetiva, além da proteção conseguida.",
          "Apenas o número de torres inimigas."
        ],
        "correct": 1,
        "why": [
          "Preço não mede custo de oportunidade.",
          "É necessário comparar efeito econômico e defensivo.",
          "As torres não explicam o desvio dos próprios coletores."
        ]
      }
    ],
    "refs": [
      "patch",
      "index",
      "mapsSixteen",
      "types",
      "closed"
    ]
  },
  "Fechado": {
    "summary": "Use poucos gargalos para proteger economia e construir força sustentável, mantendo visão sobre cerco, recursos externos e condições de vitória. Prepare uma ruptura antes de ficar sem opções.",
    "essential": [
      "Black Forest, Mountain Pass e French Pass são exemplos históricos de gargalos; confirme passagens na geração real e não suponha que toda partida é segura.",
      "Feche apenas acessos úteis e mantenha defesa, saída, renda e scouts. Escolha 2TC ou Castelos rápido conforme ameaça.",
      "Prepare cerco e escolta para romper posição; se o rival tem renda e objetivos externos, ficar fechado indefinidamente pode entregar a partida."
    ],
    "sections": [
      [
        "1. Reconhecer uma fortaleza natural",
        "A atualização oficial 17718 da segunda temporada usou Black Forest, Mountain Pass, Confluence, Mongolian Heights e French Pass como exemplos de mapas de gargalo. [seasonTwo] Trata-se de referência histórica, não lista de mapas exclusivamente terrestres, nem catálogo ranqueado atual. O tamanho, a água e a geração podem mudar a defesa. Se poucas passagens estreitas concentram as ameaças, é possível cobrir recursos com menos tropas e menos segmentos de muro. Confirme os extremos do obstáculo, a distância até a próxima fonte e se uma rota aquática ou lateral contorna a posição. Um mapa fechado para infantaria pode abrir opções de ataque a distância ou transporte. Não declare sua base segura só porque o scout ainda não viu o inimigo."
      ],
      [
        "2. Defesa em profundidade e escolha de estrutura",
        "Use visão antes da passagem, obstáculo para ganhar tempo, tropas de counter e reserva atrás da linha. O guia de 21/11 registra sete madeira e oito segundos como referência de paliçada comum, 25 pedra e 16 segundos por segmento de muralha de pedra; confirme preços, requisitos e exceções no cliente. [closed] Em hipótese de dez segmentos independentes, a paliçada custa 70 madeira e a pedra 250, sem portões e sem descontos. O investimento em pedra compete com expansão e fortalezas. Rus tem opções próprias de paliçada, Vikings usam sua evolução particular de muralha e Mongóis não dispõem de muralhas convencionais; verifique o manual da civilização. Uma muralha atrasará invasão, não elimina cerco. Mantenha portão protegido, espaço de reparo e uma rota de saída, sem atrapalhar deslocamento de trabalhadores. Se o rival está longe, não construa fortificação pesada só porque o mapa favorece defesa."
      ],
      [
        "3. Economia segura e limite da ganância",
        "Um segundo TC comum requer 400 madeira e 300 pedra e teve tempo-base de construção elevado de 150 para 165 segundos na série 17.0. [patch] Dois TCs comuns com aldeões de 50 alimento a cada 20 segundos exigem 300 alimento/min, antes de tropas. O guia fechado apresenta abertura inglesa com segundo TC e Torre Branca de Castelos, além de exemplos HRE Regnitz e Rus Kremlin; [closed] esses roteiros são referências comunitárias, não testes deste projeto. Escolha uma meta principal. Se só tem força para defender um gargalo, reserve comida e madeira para counters antes de investir simultaneamente em segundo TC e Castelos. Em cenário hipotético, 12 trabalhadores adicionais a 35 recursos/min geram 420/min após todos estarem trabalhando, mas a renda chega escalonada e exige treinamento. A defesa deve durar até o investimento produzir resultado."
      ],
      [
        "4. Romper a passagem sem perder o exército",
        "O gargalo limita flanco e favorece posição defensiva. Se o adversário reúne arqueiros atrás de lanças e muro, não empilhe cavalaria na frente. Use batedor para visão, unidades adequadas contra a escolta e cerco compatível com estrutura e era. Aríete serve contra estruturas, não contra tropas. Se o objetivo está além de muralha de pedra, confira a regra de ataque da máquina e evite depender de tochas da infantaria. O guia de mapas descreve necessidade de cerco para pedra e importância de controlar altura. [closed] Se a primeira máquina cai, não envie a segunda antes de reorganizar escolta e reforços. Em modelo de deslocamento, 60 s de viagem desde produção contra 15 s do defensor dão 45 s de vantagem logística local ao rival. Aproximar produção pode ajudar quando a região está defendida, mas não coloque toda produção onde uma ruptura adversária possa destruí-la."
      ],
      [
        "5. Disputar o que existe fora das muralhas",
        "Contra jogador que escala sem atacar, pressione antes do retorno quando houver acesso seguro, ou ocupe recursos externos e objetivos. Relíquias exigem transporte e edifício elegível; locais sagrados exigem controle e podem representar condição de vitória conforme regras. Contra Abássidas, observe expansão e alimento; contra Ordem do Dragão, não alimente tropas isoladas a uma posição com elite concentrada. Contra Macedônia, reconheça o marco e evite insistir em área de reforços quando há alternativa. Contra Vikings, investigue bosques, coleta e acessos; contra Mongóis ou Horda Dourada, não dê comércio livre só porque a passagem principal está murada. A série 17.0 também alterou Oasis com caminhos furtivos ao lago central e objetivos nas entradas. [patch] Mesmo terreno anteriormente percebido como fechado pode ter nova rota. Confirme o que existe no jogo, e consulte o manual híbrido quando água for importante."
      ],
      [
        "6. Plano de saída, recuperação e equipes",
        "Defina uma condição de saída: grupo misto reunido, tecnologia concluída, equipamento protegido ou ajuda do aliado. Se a mina interna vai acabar, prepare acesso externo antes de gastar o último ouro. Se o adversário empurra com cerco, preserve aldeões e estruturas críticas, ceda uma posição secundária se necessário e mantenha produção em outra área segura. Em 2v2 e 3v3, dividir papéis entre economia, linha de frente e cerco pode aproveitar gargalos, mas não deixe um único jogador pagar toda defesa enquanto os demais avançam sem coordenação. Antes de iniciar sala, confirme tamanho, equipes e condições de vitória, inclusive se objetivos sagrados estão habilitados. Ao revisar, anote custo de fechamento, primeira tentativa de ruptura, economia preservada e momento em que recuperou acesso. Ganhar não exige destruir cada torre; exige cumprir condição de vitória e manter capacidade de agir."
      ]
    ],
    "decisions": [
      [
        "Gargalos identificados e pouco exército inimigo",
        "Escolher expansão ou avanço com defesa mínima adequada",
        "Não financiar ambos sem renda"
      ],
      [
        "Muralha de pedra e escolta rival",
        "Preparar cerco compatível e counters",
        "Não enviar infantaria sozinha"
      ],
      [
        "Recurso interno esgotando",
        "Reconhecer e preparar acesso externo",
        "Não aguardar estoque zerar"
      ],
      [
        "Rival fechado e objetivo neutro livre",
        "Disputar objetivo com escolta e reserva",
        "Não abandonar defesa doméstica"
      ],
      [
        "Primeira máquina destruída",
        "Reunir força e reavaliar a ruptura",
        "Evitar segunda perda automática"
      ]
    ],
    "practice": [
      "Em Mountain Pass ou outro mapa com gargalo, identifique passagens e compare custo de fechar apenas entradas contra um fechamento maior. Confirme os custos no cliente e preserve portão e saída.",
      "Com Ingleses ou HRE, compare duas aberturas em gerações semelhantes: segundo TC ou Castelos com objetivo. Registre ataque inimigo, economia e primeira força utilizável; não tome os horários comunitários como garantia.",
      "Pratique ruptura com cerco e escolta em partida personalizada; registre tempo de chegada de reforços, perdas e posição conquistada. Critério: preservar a capacidade de repetir a ação se a primeira tentativa falhar."
    ],
    "quiz": [
      {
        "q": "Você está protegido por muro e tem recursos para segundo TC, mas a comida não sustenta duas filas e o rival prepara cerco. Qual prioridade?",
        "a": [
          "Construir o TC imediatamente porque mapa fechado garante segurança.",
          "Financiar defesa e renda alimentar antes de assumir a expansão.",
          "Fazer mais muralhas sem investigar cerco."
        ],
        "correct": 1,
        "why": [
          "O mapa apenas reduz alguns riscos.",
          "Expansão precisa sobreviver e funcionar.",
          "Estruturas não resolvem sozinhas o ataque e a falta de alimento."
        ]
      },
      {
        "q": "O adversário está fechado, e você controla relíquias e recursos externos. O que fazer?",
        "a": [
          "Atacar o primeiro muro com toda cavalaria.",
          "Converter acesso em economia e preparar objetivos ou ruptura com cerco e escolta.",
          "Esperar sem produzir até o adversário abandonar a partida."
        ],
        "correct": 1,
        "why": [
          "Uma troca ruim pode devolver o mapa.",
          "O controle permite crescer e criar outra condição de vitória.",
          "O rival pode aproveitar a espera para escalar."
        ]
      }
    ],
    "refs": [
      "patch",
      "index",
      "seasonTwo",
      "types",
      "closed"
    ]
  }
};

/* v0.8.8: mapas híbridos, aquáticos e recursos disputados; consulta 01/12/2026. */
Object.assign(mapDeepSources, {
  "water": [
    "Layla Coach: mapas de água, série 17.0, 13/11/2026; valores comunitários",
    "https://www.laylacoach.com/pt/learn/maps/water-maps-guide"
  ],
  "navalRework": [
    "Atualização oficial 24916: reforma naval e triângulo de counters",
    "https://www.ageofempires.com/news/age_of_empires_iv_update_24916_season3/"
  ],
  "fishingHistory": [
    "Atualização oficial 11.0.782: pesca e mudanças navais históricas",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-11-0-782/"
  ],
  "sacredTimer": [
    "Atualização oficial 9.1.109: pausa do cronômetro sagrado",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-9-1-109/"
  ],
  "relics": [
    "Layla Coach: relíquias, série 17.0, 13/11/2026",
    "https://www.laylacoach.com/learn/mechanics/relics-guide"
  ],
  "sacred": [
    "Layla Coach: locais sagrados, série 17.0, 13/11/2026; distinguir contestação de captura",
    "https://www.laylacoach.com/learn/mechanics/sacred-sites"
  ],
  "gold": [
    "Layla Coach: alternativas ao ouro de minas, consultado 01/12/2026",
    "https://www.laylacoach.com/learn/mechanics/when-gold-runs-out"
  ],
  "hotfix": [
    "Suporte oficial: registro do hotfix 17.0.12303, 12/11/2026",
    "https://support.ageofempires.com/hc/en-us/articles/4408424670484-Age-of-Empires-IV-Known-Issues-Solutions"
  ]
});
Object.assign(mapDeepGuides, {
  "Híbrido": {
    "summary": "Combine duas economias e duas frentes sem assumir que a posse de um lago vale perder a base. Decida entre pesca protegida, disputa naval e pressão terrestre pelo retorno e pelas ameaças observadas.",
    "essential": [
      "Reconheça se a água conecta os jogadores ou se cada um possui pesca separada. A distância até a doca e a exposição terrestre mudam a abertura.",
      "A pesca cria trabalhadores adicionais consumindo madeira; reserve alimento para TC, ouro para avanço e madeira para defesa.",
      "Se a água fica insustentável, interrompa novas embarcações, salve a pesca possível e organize comida terrestre antes que a fila de aldeões pare."
    ],
    "sections": [
      [
        "1. Duas frentes, uma economia",
        "Um mapa híbrido oferece terra utilizável e água relevante, sem exigir que toda interação passe por navios. Exemplos didáticos incluem Danube River e Oasis, conforme geração. [types] No primeiro, a travessia terrestre e as margens podem determinar acesso à pesca; no segundo, chegar ao lago central exige observar obstáculos. Um lago privado sem ligação com o do adversário não demanda automaticamente a mesma frota que um rio compartilhado. Identifique três coisas: distância da madeira à margem, conexão da água entre as bases e o caminho terrestre mais rápido até seu TC. O scout deve investigar o possível desembarque e a primeira estrutura militar inimiga. Se a margem tem boa pesca mas está fora da cobertura, seu investimento será mais caro de proteger. Não trate toda água visível como recurso seguro."
      ],
      [
        "2. A abertura com doca é uma alocação de madeira",
        "A referência comunitária de 13/11 indica doca comum a 150 madeira, tempo-base de 30 segundos e barco de pesca a 75 madeira, 30 segundos e uma população. [water] A atualização histórica 11.0.782 mudou o ciclo comum de pesca de 25 para 30 s; confirme a civilização e o patch instalado. [fishingHistory] Doca e três barcos exigem nominalmente 375 madeira, sem contar casas, depósito e construtor. Em hipótese de fila contínua, os três saem aos 30, 60 e 90 s após a doca. Não são três trabalhadores ativos desde o primeiro segundo. Reserve também 400 alimento e 200 ouro para uma transição Feudal comum, com exceções. Se a doca deixa você sem madeira para casa ou quartel diante de cavalaria, o saldo de alimento futuro não evita a ameaça imediata. Abássidas têm desconto de doca citado no guia (75 madeira); não transfira o preço aos demais."
      ],
      [
        "3. Medir a vantagem econômica da pesca",
        "Modelo hipotético: três barcos coletam 50 alimento/min cada após saírem da fila, sem deslocamento ou interrupções. Aos 3 minutos depois da doca, trabalharam 2,5, 2 e 1,5 minutos: seis barco-minutos, ou 300 alimento. Isso não repõe 375 madeira diretamente, nem inclui o tempo do construtor. Se o peixe está distante, o retorno cai; se um barco passa um minuto abrigado, perdem-se 50 alimento no modelo. Compare duas aberturas com o mesmo mapa e configuração: uma com pesca, outra sem. Registre alimento disponível após pagar aldeões, madeira para defesa e horário da primeira tropa utilizável. Uma taxa de coleta alta não é suficiente quando a margem pode ser atacada. Não invente taxa real de peixe: meça entregas e consumo no painel e ajuste ao tipo de pesca."
      ],
      [
        "4. Quando contestar água e quando pressionar terra",
        "Em água conectada, identifique a primeira doca inimiga e a classe de navios produzida. O triângulo naval introduzido na atualização 24916 distingue arqueiros, espringaldas e incendiários; [navalRework] detalhes e variantes são tratados no manual Aquático. Se o rival financia muitos barcos de pesca sem escolta, uma pequena frota pode negar renda. Se ele investe em frota pesada enquanto sua própria base terrestre está exposta, uma pressão terrestre com proteção em casa pode ser mais eficiente do que repetir navios que perdem o confronto. De Franceses, considere mobilidade de cavaleiros em terra se o acesso é seguro; de Ingleses, arcos longos e lanças podem contestar a margem acessível, sem presumir que resolvem qualquer frota. Contra Horda Dourada ou Mongóis, mantenha cobertura terrestre porque mobilidade permite alternar frentes. Não ataque uma doca só porque é visível: observe escolta e risco de contra-ataque."
      ],
      [
        "5. Adaptar-se à água modificada por patch",
        "A atualização 17.0 mudou Danube River para incluir travessia adicional em tamanhos maiores e reposicionou postos comerciais; Oasis recebeu caminhos furtivos até o lago central. [patch] Isso muda a leitura de segurança de uma doca e o caminho para objetivos. Em vez de memorizar um roteiro de replay antigo, marque cada passagem que existe agora e atualize a visão depois de qualquer mudança de posição. Se a geração oferece acesso terrestre à sua margem, posicione tropas para evitar que construtores e coletores sejam isolados. Em equipe, combine quem disputa água e quem segura a travessia; não deixe os dois aliados treinando frota enquanto a base fica aberta. Confirme se compartilham o mesmo corpo de água antes de combinar reforços."
      ],
      [
        "6. Protocolo de perda da pesca",
        "Se sua primeira frota cai, retire barcos para área segura ou doca se houver capacidade, confira a rota inimiga e suspenda barcos novos. Calcule quanto alimento a pesca entregava e qual despesa precisa continuar. Se três barcos rendiam hipoteticamente 150 alimento/min e sua fila comum de aldeões consome 150/min, a perda pode eliminar todo o orçamento do TC. A uma taxa terrestre hipotética de 35 alimento/min, seriam necessários cinco coletores para cobrir o fluxo, antes de tropas. Realocar aldeões de madeira reduz construção e produção naval, portanto mude prioridades simultaneamente. Use comida segura e counters terrestres, reúna força e só tente recuperar a água se a doca, a composição e o orçamento permitirem. Se o rival domina a água mas não consegue chegar à sua economia terrestre, procure outra condição de vitória. A perda da água em mapa híbrido é uma crise econômica, não derrota automática."
      ]
    ],
    "decisions": [
      [
        "Lago privado sem ameaça naval imediata",
        "Investir pesca gradualmente e observar terra",
        "Não comprar frota inútil"
      ],
      [
        "Água compartilhada e doca rival",
        "Preparar visão e counter naval",
        "Manter produção terrestre"
      ],
      [
        "Margem exposta a cavalaria",
        "Escoltar construtores e defender acesso",
        "Adiar doca se necessário"
      ],
      [
        "Perda da pesca",
        "Suspender barcos, reorganizar alimento e preservar TC",
        "Não alimentar o mesmo combate"
      ],
      [
        "Rival concentra investimento na água",
        "Avaliar pressão terrestre e defesa própria",
        "Não abandonar frente sem scout"
      ]
    ],
    "practice": [
      "Em duas gerações do mesmo mapa híbrido, desenhe conexões da água, travessias e distância da madeira. Explique por que a abertura com doca é viável ou não em cada caso.",
      "Compare 1TC com pesca e 1TC sem pesca sob configuração igual. Registre doca, primeiros três barcos, comida entregue, avanço, aldeões e força terrestre aos 5 e 8 min. Critério: distinguir renda alimentar de custo em madeira.",
      "Simule perda da pesca em partida personalizada e mude trabalhadores para fonte terrestre. Registre ociosidade do TC, alimento antes e depois e tempo de recuperação. Não conte essa simulação como teste já executado."
    ],
    "quiz": [
      {
        "q": "Você tem madeira para três barcos, mas cavalaria inimiga pode alcançar a doca pelo acesso terrestre. Qual decisão?",
        "a": [
          "Treinar os três imediatamente porque pesca paga toda defesa.",
          "Reservar defesa e visão, investir em pesca apenas se puder proteger a margem.",
          "Abandonar todos os aldeões de madeira para colher alimento."
        ],
        "correct": 1,
        "why": [
          "A receita chega depois e não garante segurança.",
          "Protege as duas frentes e evita perda do investimento.",
          "Sem madeira pode faltar produção, casas e defesa."
        ]
      },
      {
        "q": "Três barcos entram em produção em sequência de 30 s. Todos podem ser contados como coletores ativos desde a construção da doca?",
        "a": [
          "Sim, porque a fila já está preenchida.",
          "Não, cada barco começa a produzir depois de sair e alcançar o peixe.",
          "Sim, desde que haja peixe suficiente."
        ],
        "correct": 1,
        "why": [
          "Fila é compromisso de recursos, não trabalhador em atividade.",
          "A renda acumula gradualmente e depende do deslocamento.",
          "Disponibilidade de peixe não elimina tempo de treino."
        ]
      },
      {
        "q": "Você perdeu a frota em um mapa com acesso terrestre e alimento seguro. Qual prioridade?",
        "a": [
          "Repor a frota inteira imediatamente com toda madeira.",
          "Manter TC e defesa, recuperar alimento em terra e reavaliar a água.",
          "Desistir, pois água perdida sempre determina o vencedor."
        ],
        "correct": 1,
        "why": [
          "Pode repetir uma troca ruim.",
          "A frente terrestre ainda permite economia e reação.",
          "Híbrido não exige necessariamente vitória naval."
        ]
      }
    ],
    "refs": [
      "patch",
      "index",
      "hotfix",
      "types",
      "water",
      "fishingHistory",
      "navalRework"
    ]
  },
  "Aquático": {
    "summary": "Construa capacidade naval e logística de transporte em mapas nos quais a água separa bases. Proteja a economia de pesca, componha navios por função e prepare desembarques sustentados por reforços.",
    "essential": [
      "Reconheça a costa, a água navegável, os locais de pesca e as praias acessíveis antes de investir em uma rota.",
      "Triângulo naval comum: arqueiros vencem incendiários; incendiários ameaçam espringaldas; espringaldas vencem arqueiros. Verifique classes reais e exceções.",
      "Controle marítimo deve proteger pesca e permitir objetivos em terra. Transporte precisa de escolta e área de desembarque segura."
    ],
    "sections": [
      [
        "1. Quando a água é a principal logística",
        "Archipelago, Warring Islands e Team Islands são exemplos comunitários de mapas com separação aquática relevante. [types] Não são declaração do pool atual. Procure costa útil, madeira segura, peixe e ilha ou margem alternativa. Uma doca na costa mais próxima pode ser ruim se toda madeira precisa atravessar a base. Faça scouting terrestre e, quando disponível, naval. Se a água conecta oponentes, uma frota pode atingir pesca e transporte mesmo que a base terrestre permaneça intacta. Se existem pontes ou travessias, trate-as também como fronteira. Determine qual condição de vitória está habilitada e em que ponto a força naval precisa criar acesso a terra. O objetivo não é fabricar o maior número de navios, mas proteger fluxo de recursos e converter a superioridade em posição."
      ],
      [
        "2. Pesca, filas de doca e capacidade",
        "Com doca comum de 150 madeira e barco de 75, referências comunitárias, [water] duas docas e quatro barcos representam 600 madeira. Uma doca compartilhada entre pesca e navios militares não produz os dois ao mesmo tempo, salvo mecânica específica. Num modelo sem bônus, quatro barcos em uma fila de 30 s levam 120 s; dois por doca levam 60 s, após construção. A doca adicional custa madeira que poderia proteger a frota. Se você precisa de resposta militar dentro de 45 s, confira a fila, não espere automaticamente terminar quatro trabalhadores. Abássidas possuem doca mais barata na referência; Chineses têm construção acelerada, que muda tempo de implantação e não elimina custo dos barcos. Reserve casas: população naval compete com terrestre. Se o peixe se esgota, mova barcos em grupos protegidos ou mude a fonte antes de abandonar o orçamento de comida."
      ],
      [
        "3. Identificar classe, não aparência do navio",
        "A reforma oficial da temporada três estabeleceu o ciclo arqueiro > incendiário > espringalda > arqueiro, disponibilizando as classes comuns de combate na Feudal. [navalRework] Galley (galé) costuma pertencer à classe arqueira, Hulk à espringalda e Demolition Ship à incendiária. Nomes e armamentos variam. O guia comunitário cita Galley de 80 alimento e 150 madeira, e Demolition Ship de 80 madeira e 80 ouro; [water] não generalize esses preços nem assuma que números de dano são atuais para todas as variantes. Se o rival reúne espringaldas, não produza só galés para persegui-las. Incendiários ameaçam frotas agrupadas; arqueiros podem interceptá-los antes de contato. Mantenha visão, evite concentrar toda frota em uma pilha e use escolta para evitar que um counter isolado seja destruído. Consulte o painel quando uma unidade exclusiva não pertencer às três classes comuns."
      ],
      [
        "4. Escolher composição por orçamento e ameaça",
        "Hipótese de treino: você tem 450 madeira, 160 alimento e 160 ouro e usa os preços de referência acima. Duas galés consomem 300 madeira e todo alimento; um incendiário consome mais 80 madeira e 80 ouro, sobrando 70 madeira e 80 ouro. Isso não significa que a combinação vence qualquer frota, nem inclui casa e fila. Se aparecem apenas navios arqueiros inimigos, acrescente espringaldas conforme ficha da sua civilização em vez de fixar essa compra. Se o adversário traz incendiários, separe navios valiosos e mantenha arqueiros protegendo entrada. Recue unidades feridas para área de reparo se existir. Em 17.0 os atributos de TC e cerco terrestre mudaram; [patch] uma vitória no mar não elimina a necessidade de preparar combate terrestre. Não atribua bônus de navio por semelhança de nome entre civilizações."
      ],
      [
        "5. Transporte e desembarque planejado",
        "A referência comunitária registra transporte comum de 100 madeira, ciclo de 20 s e duas populações, com variações; [water] confira capacidade de carga no cliente. Antes de embarcar, localize margem de saída e destino acessível, observe frota rival e prepare escolta. Não coloque todo exército em um único transporte vulnerável. Reúna primeira onda com objetivo restrito, por exemplo proteger uma área para novas tropas. Desembarque, ganhe visão, retire o transporte de perigo e estabeleça reforço se conseguir manter posição. Em hipótese de viagem de 50 s, desembarque e retorno de 50 s, a segunda onda não pode chegar imediatamente após a primeira. Se o inimigo concentra força antes do próximo reforço, retire ou defenda posição intermediária. Mongóis e Horda Dourada possuem variantes de transporte no guia; velocidade e vida diferentes não garantem passagem segura. Faça o teste com o próprio elenco."
      ],
      [
        "6. Economia de comércio e bloqueio costeiro",
        "Se há rota naval comercial, confira origem, destino, ouro e madeira efetivamente depositados. A nota 17.0 corrigiu um cálculo de recursos adicionais de navios comerciais associado a Grand Bazaar. [patch] Não use taxa terrestre como fórmula marítima. Um bloqueio de margem pode reduzir pesca e comércio ao mesmo tempo; mantenha fontes de renda alternativas e priorize recuperação que paga a frota. Se você tem renda naval, mas não consegue desembarcar, ocupe posição que permita escolta e produção protegida em vez de navegar sem objetivo. Contra Abássidas, examine docas e comércio; contra Ordem do Dragão, veja se há relíquias empregadas em estruturas ou docas conforme mecânica, e não conte renda antes de confirmar. O guia de relíquias descreve uso defensivo em estruturas compatíveis. [relics] Não trate todos os bônus terrestres de uma civilização como bônus de seus navios."
      ],
      [
        "7. Recuperação e jogo em equipe",
        "Quando perde a primeira frota, preserve barcos econômicos disponíveis, cesse produção que repete counter desfavorável e confirme onde o adversário mantém visão. Considere outra doca em costa segura somente se houver acesso, proteção e madeira; uma nova doca sob controle inimigo pode virar perda adicional. Se a água é a única rota entre bases, sobreviver em terra ainda pode permitir reconstrução naval, mas não abandone o objetivo de recuperar passagem. Em equipes, informe composição, destino de reforços e tempo de chegada, pois duas frotas isoladas podem perder para uma concentrada. Divida funções entre proteção econômica, combate e transporte conforme necessidade, não por regra fixa de civilização. Registre produção, perdas por classe, comida interrompida e desembarque realizado. A missão final é manter um caminho seguro para reforços, não só levar a primeira tropa até a ilha inimiga."
      ]
    ],
    "decisions": [
      [
        "Rival tem espringaldas concentradas",
        "Misturar incendiários e escolta conforme ameaça",
        "Não agrupar navios caros"
      ],
      [
        "Pesca segura, doca com fila longa",
        "Verificar necessidade de segunda doca e orçamento",
        "Reservar defesa antes de ampliar"
      ],
      [
        "Transporte sem escolta",
        "Aguardar visão e força naval",
        "Não embarcar toda força em risco"
      ],
      [
        "Costa sob fogo e pesca perdida",
        "Salvar sobreviventes, reorganizar alimento e procurar costa segura",
        "Não reconstruir na mesma posição sem controle"
      ],
      [
        "Vitória naval sem acesso terrestre",
        "Preparar transporte e objetivo de desembarque",
        "Manter reforços e produção"
      ]
    ],
    "practice": [
      "Em partida personalizada, produza representantes das três classes comuns da mesma era; leia a ficha e teste confrontos em condições iguais, registrando vida, perdas e versão. Depois experimente uma composição mista. Critério: explicar o counter sem depender do nome visual.",
      "Compare uma doca compartilhando pesca e combate com duas docas. Registre custo de madeira, conclusão, primeiro navio de defesa, alimento e população. Não use dados de treino como medição de outra civilização.",
      "Planeje desembarque com dois grupos: primeiro protege área, segundo reforça. Registre capacidade exibida, tempo de viagem, escolta e resultado. Se a rota não estiver segura, pratique retirada sem sacrificar o transporte.",
      "Simule perder o domínio naval. Mantenha uma fonte terrestre de alimento, reúna counter e tente retomar somente uma região de pesca. Registre a razão de recuperar ou abandonar."
    ],
    "quiz": [
      {
        "q": "O inimigo concentra navios de espringalda e você possui apenas arqueiros navais. O que o ciclo comum recomenda?",
        "a": [
          "Adicionar apenas mais arqueiros.",
          "Preparar incendiários com proteção e ajustar posição, conferindo classes e variantes.",
          "Enviar transportes carregados diretamente contra a frota."
        ],
        "correct": 1,
        "why": [
          "Espringaldas são counters de arqueiros no ciclo comum.",
          "A ameaça incendiária explora a classe pesada, mas exige acesso e escolta.",
          "Transporte vulnerável não resolve a luta naval."
        ]
      },
      {
        "q": "Sua única doca está treinando barcos de pesca, e a frota inimiga chega em breve. O que verificar?",
        "a": [
          "Se há tempo e recursos para concluir uma resposta antes do ataque, ajustando a fila.",
          "Se a fila pode produzir pesca e combate simultaneamente sem bônus.",
          "Se consegue investir toda madeira em casas antes do combate."
        ],
        "correct": 0,
        "why": [
          "A prontidão depende da fila real, custo e deslocamento.",
          "Filas comuns não treinam dois tipos ao mesmo tempo.",
          "Casas só são prioridade quando população impede a resposta."
        ]
      },
      {
        "q": "Você ganhou a primeira luta naval e quer desembarcar. Qual condição falta?",
        "a": [
          "Apenas construir qualquer transporte.",
          "Reconhecer destino, proteger a travessia e garantir reforços para a força em terra.",
          "Eliminar toda pesca própria para liberar população."
        ],
        "correct": 1,
        "why": [
          "Um transporte pode ser interceptado.",
          "Superioridade naval precisa virar logística e posição sustentável.",
          "Pesca financia a continuação da campanha."
        ]
      }
    ],
    "refs": [
      "patch",
      "index",
      "hotfix",
      "types",
      "water",
      "navalRework",
      "fishingHistory",
      "relics"
    ]
  },
  "Recursos disputados": {
    "summary": "Priorize regiões neutras que alteram a economia ou condição de vitória, garantindo visão, força de reação e logística. Recuse trocas caras por pontos que ainda não consegue utilizar.",
    "essential": [
      "Identifique o recurso que limita seu plano: ouro, alimento, pedra, relíquia, local sagrado ou rota comercial. Não trate todos como equivalentes.",
      "Estime quando precisará da próxima fonte e quando sua escolta poderá chegar; ocupe posição antes do esgotamento, se houver força.",
      "Se a vitória sagrada estiver habilitada e o cronômetro inimigo ativo, contestar um local com tropas pode pausá-lo; captura exige unidade elegível."
    ],
    "sections": [
      [
        "1. Geografia de valor e disputa",
        "Recursos disputados é uma categoria didática transversal, não classificação oficial de mapa. Pode aparecer em mapas abertos, fechados e híbridos: minas centrais, relíquias entre bases, comércio exposto ou locais sagrados perto de travessias. A informação inicial não precisa revelar todo mapa; identifique primeiro o que sua composição exigirá. Um cavaleiro consome ouro, uma expansão comum consome pedra e madeira, e uma massa de arqueiros exige madeira e alimento. Não copie o objetivo de outra civilização sem considerar demanda. O guia de ouro recomenda combinar fontes de renda e deslocar mineradores sem interromper todo fluxo. [gold] Se o rival já ocupa a mina central, reconheça outra fonte antes de construir produção que depende dela."
      ],
      [
        "2. Priorizar pela urgência e possibilidade de defesa",
        "Imagine três regiões: A contém ouro para sua composição atual, B uma relíquia e C pedra para um futuro TC. Se você tem 240 ouro e gasta 120/min sem nova renda, o estoque cobre dois minutos. Uma relíquia de rendimento hipotético 80/min só reduz o déficit depois de entregue; pedra não resolve o ouro atual. Se A exige luta desfavorável e existe fonte lateral, use a alternativa. Para escolher entre objetivos, estime prazo até escassez, custo de acesso, reforços e benefício após posse. Se sua reserva leva 25 s a A e 70 s a B, não divida força automaticamente. Marque qual região pode ceder. O valor do objetivo é condicionado ao exército, às rotas de reposição e às necessidades do adversário."
      ],
      [
        "3. Relíquias: ida, volta e destino",
        "Religiosos elegíveis recolhem relíquias normalmente a partir de Castelos e as entregam em edifício compatível. [relics] HRE tem incentivo ligado a Regnitz e Ordem do Dragão dispõe de opções defensivas de guarnição; não assuma o mesmo bônus nem custo em todas as civilizações. Em modelo hipotético, duas relíquias entregues gerando 80 ouro/min cada por cinco minutos dariam 800 ouro. A mesma renda, se o transporte atrasar dois minutos, gera 480 na janela inicial de cinco minutos. Esses valores servem para avaliar atraso, não afirmar taxa de patch. Contra Horda Dourada, a referência comunitária descreve pesquisa Relic Ovoos e consumo de relíquia para erguer Ovoo especial; [relics] confira requisitos, porque negar o objeto pode impedir uma fonte distinta de renda. Contra Vikings, o uso de bosques altera a tarefa; não trate bosque como relíquia entregue em mosteiro comum. Escolte religiosos e mantenha caminho de volta livre."
      ],
      [
        "4. Locais sagrados: captura, controle e contestação",
        "Locais sagrados geram renda e, sob regras padrão com vitória sagrada habilitada, podem iniciar condição de vitória quando todos são mantidos. [sacred] Déli tem ferramenta de captura antecipada; verifique pesquisa e idade antes de enviar Scholar. Não confunda captura com contestação. A atualização oficial 9.1.109 estabeleceu pausa do cronômetro enquanto unidades adversárias estão dentro de local, mesmo com defensores presentes. [sacredTimer] A orientação comunitária de que somente religiosos capturam não significa que tropas sejam incapazes de pausar a contagem. Se o inimigo tem 60 s restantes, e você estima 35 s de viagem mais 15 s para penetrar a defesa, restam 10 s de margem hipotética. Use a força disponível no ponto mais acessível e confirme o indicador; preparar captura religiosa pode ser tarefa posterior. Se você mantém os locais, não espalhe força em pequenos grupos impossíveis de reforçar. Tenha reserva e visão para reação."
      ],
      [
        "5. Ler mudanças de geração antes de investir",
        "As notas 17.0 registram correção da quinta relíquia em High View 1v1 e mudanças de Carmel em mapas maiores, com locais sagrados na região entre equipes. Oasis recebeu novos acessos ao lago com locais sagrados. [patch] Essas informações são mudanças documentadas, não promessa de que toda partida tem o mesmo número ou posição. Em uma sala entre amigos, confirme tamanho, geração, modo e objetivos habilitados. Use scout para identificar qual lado da região neutra favorece sua produção e se a força adversária tem rota curta de reforço. Em equipe, escolha primeiro um objetivo compartilhado e um aliado responsável pela visão; se ambos abandonam as bases para pegar relíquias, cavalaria pode punir coleta doméstica. Não tente controlar tudo apenas porque há vários ícones neutros."
      ],
      [
        "6. Transformar posse em renda e posição",
        "Quando ganha a disputa, não deixe aldeões inativos perto da mina nem religiosos aguardando sem destino. Construa depósito quando necessário, garanta proteção e adapte a distribuição de coleta. Se o próximo recurso está distante, prepare reserva e ponto de reunião. Em cenário hipotético, oito aldeões a 35 ouro/min por três minutos entregam 840 ouro; se ficam 90 s sem coletar porque não há escolta, perdem metade desse fluxo. Um posto avançado que fornece visão mas não consegue enfrentar ataque precisa de unidades de reação. Se a fortificação custa mais do que o benefício esperado antes de o depósito acabar, considere posição temporária ou outra mina. Contra Abássidas, conteste comida necessária à expansão; contra Macedônicos, escolha área onde não precise enfrentar reforços de marco; contra Mongóis e Horda Dourada, observe comércio e caminhos móveis. Contra Ordem do Dragão, preserve massa adequada contra elite concentrada."
      ],
      [
        "7. Recuperar um objetivo sem jogar fora o restante",
        "Se perde posição central, proteja a economia e verifique fontes alternativas. Escolha objetivo intermediário que restaure capacidade, por exemplo acesso a mina lateral, e reúna scouts, counters e reforços. Não envie trabalhadores antes de ganhar passagem. Se o adversário domina ouro mas não ocupa comida externa, talvez uma composição com menor demanda de ouro permita disputar terreno enquanto restaura a renda. O guia de esgotamento de ouro descreve alternativas de mina, comércio, relíquias e locais sagrados, sem estabelecer uma fórmula única de retorno. [gold] Cada fonte exige tempo e condições próprias. Se o rival está próximo de vitória sagrada, a urgência muda: interromper a contagem tem precedência sobre investimentos econômicos longos. Depois, reavalie a posição e retome produção. O domínio é a capacidade de usar e defender a região; não a simples presença momentânea de uma unidade."
      ]
    ],
    "decisions": [
      [
        "Ouro acabando, mina central defendida",
        "Procurar mina lateral ou composição temporária",
        "Não sacrificar exército por depósito"
      ],
      [
        "Relíquia fora da visão",
        "Reconhecer ida, volta e edifício de entrega",
        "Não enviar religioso isolado"
      ],
      [
        "Cronômetro sagrado adversário ativo",
        "Contestar local acessível com tropas e conferir indicador",
        "Não esperar captura quando precisa pausar"
      ],
      [
        "Vários objetivos simultâneos",
        "Priorizar prazo, renda e defesa",
        "Manter reserva concentrável"
      ],
      [
        "Posição conquistada mas sem coleta",
        "Ativar tarefa e reforços",
        "Não fortificar sem finalidade"
      ]
    ],
    "practice": [
      "Em três gerações de um mapa com recursos centrais, selecione dois objetivos e uma fonte alternativa. Registre localização, tempo de deslocamento, ameaça e prioridade conforme sua composição. Critério: explicar o que pode ceder.",
      "Em partida personalizada, transporte uma relíquia com escolta, registre tempo de ida, entrega, receita observada e custo. Compare com tentativa em que caminho fica bloqueado; não assuma taxa universal.",
      "Com amigo, configure vitória sagrada e observe pausa ao colocar tropas inimigas dentro de um local. Teste separadamente captura com unidade elegível. Registre patch e configurações, não declare teste já realizado.",
      "Simule esgotamento de ouro: antes de zerar, organize fonte alternativa, tropas e transição econômica. Registre tempo sem produção e primeiro recurso retomado."
    ],
    "quiz": [
      {
        "q": "Seu ouro acaba em dois minutos, a mina central está defendida e há uma mina lateral reconhecida. Qual decisão?",
        "a": [
          "Atacar o centro automaticamente porque é o objetivo principal.",
          "Comparar acesso e escolta da mina lateral com custo de tomar o centro, priorizando renda sustentável.",
          "Investir todo ouro em comerciantes sem rota segura."
        ],
        "correct": 1,
        "why": [
          "O depósito não vale uma derrota militar automática.",
          "A necessidade de renda pode ser resolvida por outra região.",
          "A primeira entrega pode não chegar antes da escassez."
        ]
      },
      {
        "q": "O rival mantém todos os locais sagrados e o cronômetro está quase no fim. Você tem tropa próxima de um local, mas nenhum religioso.",
        "a": [
          "Aguardar religioso em qualquer situação.",
          "Entrar na área com força suficiente para contestar e conferir a pausa.",
          "Atacar uma mina que não interfere na contagem."
        ],
        "correct": 1,
        "why": [
          "A regra oficial de pausa não exige religioso.",
          "Contestação urgente e captura são tarefas diferentes.",
          "Negar ouro não interrompe por si a condição de vitória."
        ]
      },
      {
        "q": "Você levou uma relíquia para perto da base, mas ela ainda está com o religioso. Pode contar cinco minutos de renda já recebida?",
        "a": [
          "Sim, desde o momento da coleta.",
          "Não, a renda depende de entrega em edifício compatível ou mecânica específica.",
          "Sim, desde que o religioso esteja vivo."
        ],
        "correct": 1,
        "why": [
          "Posse e depósito não são equivalentes.",
          "É necessário ativar o benefício da civilização.",
          "Sobreviver protege o objeto, mas não garante renda."
        ]
      }
    ],
    "refs": [
      "patch",
      "index",
      "hotfix",
      "types",
      "relics",
      "sacred",
      "sacredTimer",
      "gold"
    ]
  }
});
