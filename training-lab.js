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

/* v0.8.9: quatro protocolos de crise, consulta 02/12/2026. */
const crisisDeepSources={
  "patch": [
    "Notas oficiais 17.1.12388, consulta 02/12/2026",
    "https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/"
  ],
  "raids": [
    "Layla Coach: defesa de incursões, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/defending-raids"
  ],
  "tower": [
    "Layla Coach: defesa de tower rush, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/matchups/beat-tower-rush"
  ],
  "army": [
    "Layla Coach: controle de exército, 13/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/army-control"
  ],
  "villagers": [
    "Layla Coach: produção de aldeões, série 17.0",
    "https://www.laylacoach.com/learn/start/villager-production"
  ],
  "food": [
    "Layla Coach: transição alimentar, 21/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/farms-and-food"
  ]
};
const crisisDeepGuides={
  "Cavalaria na economia": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Sobreviva à incursão (raid) mantendo o máximo de trabalhadores produtivos. A meta não é matar todos os cavaleiros: é negar alvos vulneráveis, sustentar as filas e recuperar coleta com segurança.",
    "essential": [
      "Identifique o tipo de tropa e o recurso ameaçado; retire somente o grupo em perigo.",
      "Proteja a rota de fuga com lanceiros ou defesa apropriada; não persiga cavalaria com infantaria lenta.",
      "Mantenha o Centro da Cidade (TC) produzindo quando possível e revise aldeões ociosos após a retirada.",
      "Reabra o recurso somente com visão, escolta e rota segura."
    ],
    "sections": [
      [
        "1. Aviso e primeiros segundos",
        "Olhe o minimapa e localize as tropas, em vez de reagir ao primeiro som de ataque deslocando todo seu exército. Selecione os trabalhadores na área ameaçada e dê ordem de movimento para uma posição protegida ou guarnição compatível. Não mande o grupo atravessar a cavalaria para chegar ao TC; uma torre próxima ou outra rota pode ser melhor. Se o inimigo está do outro lado da madeira e não consegue chegar ao alimento central, esses coletores continuam trabalhando. O guia de defesa da série 17.0 descreve esse isolamento da ameaça e uso seletivo de abrigos. [raids] Treine os atalhos na configuração instalada, pois não existe uma tecla universal."
      ],
      [
        "2. Defesa por classe e terreno",
        "Contra cavaleiro pesado ou ginete corpo a corpo, lanceiros próximos ao acesso desestimulam a carga. Contra arqueiros montados que recuam enquanto disparam, lanças sozinhas podem proteger um corredor mas não alcançar o adversário; acrescente alcance, visão e barreiras se disponíveis. Não posicione todas as lanças exatamente sobre um depósito: a cavalaria pode trocar de lado. Distribua a proteção conforme distância e valor dos coletores, deixando reserva em posição central. Se o atacante trouxer arqueiros, suas lanças podem morrer sem apoio; use composição complementar e cobertura defensiva, sem entrar no campo aberto automaticamente. Não há proporção universal de lanceiros por cavaleiro: era, melhorias, vida, alcance e geometria mudam o resultado."
      ],
      [
        "3. Economia que continua funcionando",
        "Faça uma verificação rápida de TC, quartel e trabalhadores fora de perigo. Em um modelo hipotético, oito aldeões com renda efetiva de 35 recursos/min afastados por 40 segundos deixam de produzir cerca de 187 recursos. Se apenas três estavam ameaçados, retirar somente esses três reduz a perda aproximada a 70. A diferença de 117 não inclui caminhada, tempo de reconstrução ou mortes; ilustra o custo de reagir demais. Um aldeão morto também deixa de contribuir nos minutos seguintes, por isso aceitar uma perda de coleta temporária pode ser racional. Enquanto a mina está negada, transfira os mineiros para comida ou madeira protegidas e planeje a volta."
      ],
      [
        "4. Sinais de escalada e mudanças de versão",
        "O guia comunitário registra aberturas francesas com cavaleiros reais e incursões mongóis precoces, mas esses horários são históricos, não garantia para sua partida. [raids] No 17.1, a tecnologia Steppe Lancers dos Keshiks passou à Feudal e custa 100 alimento e 250 ouro por pesquisa. [patch] [steppeHistory] Não é uma unidade nova. Keshiks podem ter sustentação e cadência melhoradas mais cedo; não presuma que a pesquisa terminou. O erro de recompensa de incursão mongol ao incendiar edifício também foi corrigido: prédios desprotegidos podem fazer parte do objetivo econômico. Contra Horda Dourada, observe grupos efetivos e reforços, não apenas o primeiro cavaleiro. Contra Malianos, a segurança do gado também importa; seus edifícios e produção não são equivalentes a uma economia de fazendas."
      ],
      [
        "5. Volta ao trabalho sem segunda armadilha",
        "Quando a cavalaria sair da visão, não presuma que foi embora. Use o batedor por rota segura, deixe uma unidade de visão no corredor e teste a coleta com um grupo pequeno sob proteção. Reative os trabalhadores abrigados e atribua tarefas aos ociosos; verifique a fila do TC. [villagers] Se a defesa já impede a entrada, considere uma contra-incursão apenas com força que não seja indispensável em casa. Caso o adversário tenha aríetes ou esteja demolindo produção, trate como ataque principal, não como simples raid. Registre trabalhadores mortos, segundos de coleta perdidos e tempo até retomar produção. Compare tentativas no mesmo cenário; a vitória em uma escaramuça não basta para declarar a defesa dominada."
      ]
    ],
    "decisions": [
      [
        "Cavaleiros na mina, alimento seguro",
        "Retirar mineiros e manter comida/TC",
        "Não soar retirada geral por reflexo"
      ],
      [
        "Arqueiros montados contornam lanças",
        "Proteger acessos e acrescentar alcance",
        "Evitar perseguição longa"
      ],
      [
        "Cavalaria com aríete e escolta",
        "Reunir defesa, proteger produção e priorizar ameaça estrutural",
        "Não tratar all-in como raid isolada"
      ],
      [
        "Ataque saiu da visão",
        "Reconhecer corredor e reabrir coleta gradualmente",
        "Não enviar todos de volta às cegas"
      ]
    ],
    "practice": [
      "Em escaramuça ou sala de treino com parceiro, peça duas incursões em recursos diferentes; pratique seleção localizada e retirada sem parar a coleta segura.",
      "Repita com lanceiros divididos e depois concentrados; anote segundos de deslocamento e perdas, sem afirmar causalidade a partir de uma partida.",
      "Após cada ameaça, conte trabalhadores ociosos e verifique a fila do TC durante 60 segundos; registre o tempo para reabrir o recurso."
    ],
    "criterion": "Em duas tentativas comparáveis, retirar o grupo ameaçado antes do contato quando houver aviso, preservar os demais coletores e retomar a coleta segura em até 30 segundos após confirmar a retirada inimiga. Meta didática, não limite universal.",
    "quiz": [
      {
        "q": "Dois cavaleiros aparecem junto a seis mineiros; os dez coletores de ovelhas estão sob o TC e sem ameaça. O que fazer?",
        "a": [
          "Abrigar os 16 trabalhadores.",
          "Retirar os seis ameaçados, posicionar defesa e manter os demais produzindo.",
          "Enviar mineiros para atacar os cavaleiros."
        ],
        "correct": 1,
        "why": [
          "Paralisa renda que não está ameaçada.",
          "Reduz a perda econômica sem abandonar segurança.",
          "Trabalhadores não são a resposta padrão contra cavaleiros."
        ]
      },
      {
        "q": "As lanças não alcançam arqueiros montados que recuam. Qual resposta?",
        "a": [
          "Perseguir até o outro lado do mapa.",
          "Abandonar toda defesa e avançar de era.",
          "Proteger os acessos, acrescentar alcance e evitar perseguição."
        ],
        "correct": 2,
        "why": [
          "A perseguição abre outros recursos.",
          "O investimento pode não chegar a tempo.",
          "A defesa deve negar alvos e adaptar a composição."
        ]
      },
      {
        "q": "O ataque desapareceu do minimapa. Qual o próximo passo?",
        "a": [
          "Confirmar a rota e liberar os trabalhadores com proteção.",
          "Mandar todos à mina sem visão.",
          "Deixar todos guarnecidos indefinidamente."
        ],
        "correct": 0,
        "why": [
          "Recupera renda com risco controlado.",
          "Pode repetir a emboscada.",
          "Transforma a retirada em dano prolongado."
        ]
      }
    ],
    "refs": [
      "patch",
      "raids",
      "villagers"
    ]
  },
  "Tower rush": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Neutralize a tentativa de bloquear seus recursos com postos avançados. Distinguir construção, torre guarnecida e torre com armamento evita sacrificar aldeões para recuperar um depósito que pode ser substituído.",
    "essential": [
      "Reconheça construtor, escolta, posição e recursos que a torre pretende bloquear.",
      "Interrompa a obra somente se puder fazê-lo sem perder mais trabalhadores.",
      "Se a posição já está defendida, use outro depósito, preserve o TC e produza resposta.",
      "Recupere a área com força e visão suficientes; prepare defesa contra a transição militar."
    ],
    "sections": [
      [
        "1. Identifique a intenção antes de combater",
        "Um tower rush é a construção ofensiva de posto avançado para controlar coleta, acesso ou espaço. O problema não é só a torre: é a possibilidade de negar o ouro antes da Feudal, separar sua madeira e instalar reforços. Contra Mongóis, quartel perto do Ovoo e aldeão cruzando o mapa são sinais documentados de uma abertura de pressão da série 17.0. [tower] O horário descrito em guias é uma referência de execução, não relógio do inimigo. Observe o caminho do construtor e verifique recursos expostos com seu batedor. Não deixe a economia inteira parada procurando uma torre que talvez nem exista."
      ],
      [
        "2. Decida pela segurança da interrupção",
        "Se o construtor está sozinho e a fundação acessível, uma intervenção breve pode impedir o investimento; se está escoltado por várias lanças, mandar seis aldeões lutar pode produzir mais perdas do que a própria torre. Selecione primeiro uma rota de saída, conte as tropas próximas e avalie quem realmente consegue chegar. Separe ataque ao construtor de ataque ao edifício: um pode impedir a obra, o outro pode exigir tempo sob dano inimigo. Uma torre comum sem armamento não é automaticamente inofensiva, pois guarnição e unidades próximas podem criar ameaça; confira ocupação, melhorias, alcance e regras da civilização. O guia comunitário simplifica o disparo inicial e não deve ser usado como autorização universal para aproximar trabalhadores. [tower]"
      ],
      [
        "3. Estabilize a renda antes de cercar",
        "Se o ouro principal fica inacessível, procure mina lateral com caminho protegido e custo de instalação tolerável. Se ainda não precisa de ouro, realoque os mineiros para comida e madeira e ajuste sua abertura. Exemplo hipotético: faltam 120 ouro para seu próximo investimento, cinco mineiros coletam 35 por minuto cada. Com 30 segundos de mudança, o prazo aproximado para reunir ouro é 30 + 120/175 × 60 = 71 segundos, sem contar custos de construção ou ataques. Já esperar 90 segundos pela remoção da torre antes de minerar exigiria cerca de 131 segundos. A comparação muda se a nova mina também estiver ameaçada. Reserve madeira para o depósito e resposta militar; não gaste tudo em torres defensivas sem propósito."
      ],
      [
        "4. Remoção e próxima onda",
        "Prepare tropas adequadas para expulsar a escolta e, se necessário, meios de demolir edifícios. Ataque de tocha com infantaria só funciona se a aproximação e retirada forem aceitáveis; um aríete em Feudal depende de requisitos da civilização e exige escolta, recursos e tempo. Não empilhe trabalhadores sob fogo para apressar a remoção. Mantenha visão entre a torre e a base inimiga: a resposta pode chegar depois de sua primeira vitória. No patch 17.1 foi corrigido o registro imediato da recompensa mongol ao incendiar edifícios; a tecnologia Steppe Lancers para Keshiks também pode ser pesquisada na Feudal. [patch] [steppeHistory] Uma torre perdida pelo inimigo não significa que a ameaça de cavalaria terminou. Prepare proteção para a segunda mina e não mova toda a defesa para demolir um posto isolado."
      ],
      [
        "5. Recupere primeiro o que sustenta o plano",
        "Se a torre não impede mais coleta ou passagem necessária, pode ser melhor contorná-la do que investir em remoção imediata. Se domina o único corredor de reforços ou a fonte que alimenta sua composição, o ganho de recuperá-la é maior. Reabra a mineração após confirmar a saída da escolta, não simplesmente quando o posto perde vida. Em 2v2, peça ao parceiro visão ou reforço em um ponto específico em vez de ajuda genérica; não comprometa duas economias com a mesma torre. Anote minutos sem ouro, trabalhadores perdidos, primeiro edifício de produção pronto e momento em que a segunda posição ficou segura. O TC deve voltar a trabalhar continuamente assim que a situação permitir. [villagers]"
      ]
    ],
    "decisions": [
      [
        "Fundação sem escolta e fuga livre",
        "Interromper brevemente com força próxima",
        "Recuar se reforços chegarem"
      ],
      [
        "Torre pronta com escolta superior",
        "Abandonar depósito e produzir resposta",
        "Não sacrificar mineiros"
      ],
      [
        "Segundo depósito seguro",
        "Transferir renda antes de remover torre",
        "Verificar custo do novo ponto"
      ],
      [
        "Torre isolada não bloqueia nada essencial",
        "Adiar remoção e manter plano",
        "Vigiar chegada de reforços"
      ]
    ],
    "practice": [
      "Em partida personalizada com parceiro, pratique identificar uma fundação desprotegida e outra escoltada; interrompa somente a primeira se houver rota de fuga.",
      "Simule ouro negado transferindo cinco trabalhadores para uma mina alternativa; compare tempo até recuperar a renda e ociosidade do TC.",
      "Treine remover um posto defendido com escolta e posição segura; registre custo da resposta e ameaça seguinte."
    ],
    "criterion": "Em duas situações de treino, explicar por que interrompeu ou abandonou a fundação, não perder trabalhadores por insistência em depósito dispensável e estabelecer uma fonte alternativa antes da nova pressão. Não exige vitória na partida.",
    "quiz": [
      {
        "q": "Um aldeão inimigo constrói uma torre perto do ouro, protegido por cinco lanças. Sua força militar ainda não existe. O que priorizar?",
        "a": [
          "Enviar todos os mineiros para demolir a obra.",
          "Transferir os ameaçados e preparar resposta protegida.",
          "Ignorar a escolta porque a torre não terminou."
        ],
        "correct": 1,
        "why": [
          "Pode causar perdas maiores que a negação do ouro.",
          "Preserva economia e capacidade de recuperar o recurso.",
          "A escolta já constitui ameaça."
        ]
      },
      {
        "q": "A torre domina a antiga mina, mas você tem outra segura e precisa de ouro. Qual ação?",
        "a": [
          "Instalar coleta alternativa e decidir depois se vale remover a torre.",
          "Esperar sem minerar até destruir a torre.",
          "Investir todo recurso em outro centro urbano exposto."
        ],
        "correct": 0,
        "why": [
          "Resolve a restrição que importa sem luta obrigatória.",
          "Adia o investimento necessário.",
          "Cria um novo alvo e consome recursos de defesa."
        ]
      },
      {
        "q": "Você expulsou a escolta inicial mongol. O que muda?",
        "a": [
          "A partida está automaticamente ganha.",
          "Pode abandonar os acessos da base.",
          "Deve verificar nova escolta, cavalaria e rota de reforços."
        ],
        "correct": 2,
        "why": [
          "A abertura ainda pode transitar.",
          "A pressão seguinte pode atingir outro recurso.",
          "A segurança depende do próximo estado, não só do anterior."
        ]
      }
    ],
    "refs": [
      "patch",
      "tower",
      "villagers"
    ]
  },
  "Perdi meu exército": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Transforme uma derrota militar em perda limitada. Preserve produção e trabalhadores, interrompa reforços isolados, identifique o motivo da derrota e reconstrua uma força com função clara.",
    "essential": [
      "Mude o ponto de reunião das tropas para uma posição defensável.",
      "Preserve sobreviventes e trabalhadores; reconheça a força que venceu.",
      "Produza contra a composição observada, considerando era, melhorias e recursos disponíveis.",
      "Só retome o campo quando puder reunir força e manter uma rota de recuo."
    ],
    "sections": [
      [
        "1. Pare de alimentar a batalha",
        "Ao perceber que a luta foi perdida, mova a reunião das unidades novas para trás da linha defensiva. Use ordem simples de movimento para os sobreviventes que ainda conseguem escapar, em vez de mandá-los continuar atacando durante o recuo. A orientação de retirada do guia de combate da série 17.0 enfatiza destino seguro e reforços reunidos. [army] Se unidades lentas estão cercadas, não exponha o segundo grupo apenas para tentar salvá-las. Proteja trabalhadores próximos à rota inimiga. Não pare de produzir por reflexo: a crise é militar, e só se torna colapso econômico se o inimigo conseguir destruir sua capacidade de reposição."
      ],
      [
        "2. Diagnóstico por evidência",
        "Identifique se perdeu por composição, número efetivo, tecnologia, posição ou chegada fragmentada. Lanceiros contra cavalaria corpo a corpo são uma resposta de classe, mas dez tropas não equivalem a dez unidades pesadas em custo ou vida. Se seus arqueiros morreram contra cavaleiros, não substitua tudo por arqueiros automaticamente. Se perdeu porque a infantaria entrou num gargalo sem poder atacar, a mesma composição em campo favorável pode funcionar; não troque de tecnologia sem razão. Observe se o rival traz cerco, se sua unidade principal é pesada ou leve e se existe ameaça simultânea à economia. Não trate simulador de combate aberto como previsão de uma partida com terreno, reforços e habilidade humana. [army]"
      ],
      [
        "3. Calcule a primeira força útil",
        "Modelo hipotético: dois quartéis fabricam uma unidade a cada 25 segundos; sem ociosidade, em 100 segundos cada um entrega quatro, totalizando oito. Se cada unidade custa 60 alimento e 30 madeira, serão 480 alimento e 240 madeira, além de custos de melhoria e deslocamento. Se sua renda é 220 alimento/min e o TC hipotético consome 150, sobram apenas 70 por minuto para essa composição. O estoque pode financiar a primeira onda, mas não uma reposição contínua. Realoque coletores ou reduza gastos opcionais em vez de erguer cinco quartéis que ficarão ociosos. Se o rival chega em 30 segundos, oito tropas em 100 segundos não defendem a primeira investida: use guarnição, obstáculos, tropas existentes e apoio do aliado."
      ],
      [
        "4. Reagrupe perto do que precisa defender",
        "Defina uma posição atrás da qual seus trabalhadores possam produzir e onde edifícios defensivos realmente contribuam. Se a força vencedora é móvel, cubra as entradas para impedir que ela ignore seu exército recém-criado. Se é lenta e tem aríetes, controle rotas de aproximação e destrua os meios de cerco quando houver oportunidade segura, sem abandonar a cobertura contra escolta. O patch 17.1 aumenta a produção-base da Escola Militar otomana de 65,5 para 72 recursos equivalentes/min; seus prazos de reforço não devem ser estimados só pela fila paga. O HRE recebe Forlorn Hope, que amplia a área de efeito dos Landsknechte; não agrupe infantaria indiscriminadamente contra esse tipo de ameaça. [patch] Leia a composição no cliente antes de aplicar exemplos."
      ],
      [
        "5. Saia da defesa por etapas",
        "Recupere primeiro a visão próxima, depois o acesso a uma fonte de recurso e por fim a posição externa. Um adversário que venceu pode estar investindo em era, cerco ou nova expansão; verifique em vez de supor que esteja fraco. Não reinicie a luta porque recuperou a mesma contagem de unidades anterior. Exija uma composição apropriada, melhoria necessária, caminho de reunião e objetivo que realmente ajude a partida. Se estiver em equipe, comunique tamanho aproximado e direção do ataque, o que pode defender e quanto tempo precisa para recompor. Registre a causa da derrota, tempo de reconstrução, produção ociosa e perdas de trabalhadores durante a crise. Uma retirada bem-sucedida pode salvar mais recursos do que a conquista de um depósito."
      ]
    ],
    "decisions": [
      [
        "Reforços avançam sozinhos",
        "Mudar rally para trás da defesa",
        "Aguardar massa útil"
      ],
      [
        "Rival tem cavaleiros e arqueiros",
        "Produzir proteção anticapalaria com apoio contra arqueiros",
        "Não repetir composição sem diagnóstico"
      ],
      [
        "Inimigo chega antes da reposição",
        "Defesa temporária e pedido de apoio",
        "Não contar tropas ainda na fila"
      ],
      [
        "Rival recua e você recupera visão",
        "Retomar uma posição útil de cada vez",
        "Não sair para revanche imediata"
      ]
    ],
    "practice": [
      "Em treino com parceiro, interrompa um combate em situação desfavorável e mova o ponto de reunião; conte quantos reforços atravessam a fronteira isoladamente.",
      "Calcule a demanda por minuto de dois edifícios para uma unidade disponível na sua civilização; compare com renda e estoque.",
      "Após uma derrota real, reveja o replay se a versão permitir: anote classe, melhorias, posição e reforços na primeira luta; não atribua causa sem observar."
    ],
    "criterion": "Em duas repetições, manter trabalhadores seguros, reunir reforços em vez de enviá-los isoladamente, apontar uma causa verificável da derrota e reconstruir força suficiente para um objetivo defensivo escolhido.",
    "quiz": [
      {
        "q": "Seu exército morreu e três unidades novas estão saindo do quartel em direção ao inimigo. Qual primeira ação?",
        "a": [
          "Comprar um avanço de era.",
          "Mudar o ponto de reunião e proteger a economia.",
          "Enviar as três para recuperar o terreno."
        ],
        "correct": 1,
        "why": [
          "Não resolve a exposição imediata.",
          "Preserva a força futura.",
          "Reforços isolados podem morrer sem contribuição."
        ]
      },
      {
        "q": "Você tem renda para uma fila contínua, mas madeira suficiente para construir quatro quartéis. O que fazer?",
        "a": [
          "Construir quatro sempre.",
          "Parar o TC para pagar todo o exército.",
          "Usar capacidade compatível com renda e estoque; adicionar filas quando necessário."
        ],
        "correct": 2,
        "why": [
          "Edifícios ociosos não reconstroem força.",
          "A produção econômica sustenta a recuperação, salvo emergência real.",
          "Identifica a restrição efetiva de reposição."
        ]
      },
      {
        "q": "A força rival volta com cerco antes de sua nova tropa ficar pronta.",
        "a": [
          "Defender trabalhadores e produção, atrasar a ameaça e reunir resposta.",
          "Atacar uma mina inimiga com todos os sobreviventes.",
          "Contar as tropas enfileiradas como se estivessem prontas."
        ],
        "correct": 0,
        "why": [
          "Ganha tempo para a reposição real.",
          "Pode deixar a base sem defesa.",
          "A fila não luta até completar."
        ]
      }
    ],
    "refs": [
      "patch",
      "army",
      "villagers"
    ]
  },
  "Fiquei sem alimento": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Restaure o fluxo alimentar necessário para aldeões e defesa. Diferencie estoque esgotado, fonte acabando, fonte inacessível e distribuição insuficiente; cada causa exige ação diferente.",
    "essential": [
      "Verifique o estoque, os coletores ativos e a fonte segura mais próxima.",
      "Redirecione trabalhadores ociosos e reserve alimento para produção necessária.",
      "Prepare comida renovável ou outra fonte antes do esgotamento; não presuma fazendas iguais em todas as civilizações.",
      "Calcule a necessidade de madeira e confira filas até estabilizar a renda."
    ],
    "sections": [
      [
        "1. Diagnóstico de três relógios",
        "Primeiro observe quanto alimento há no banco; depois, quanto resta na fonte natural; por fim, quanto tempo demora para trabalhadores começarem a depositar na próxima fonte. É possível ter centenas de alimento armazenados e uma crise iminente porque as ovelhas terminaram. Também é possível ter pouco alimento no banco mas renda suficiente e filas funcionando. Se os coletores pararam porque a caça ficou exposta, o problema é segurança, não quantidade de depósitos no mapa. Confira tarefas, distância ao ponto de entrega e inimigos próximos. O guia de fazendas da série 17.0 distingue fontes finitas de fazendas e destaca a preparação da madeira. [food]"
      ],
      [
        "2. Priorize o gasto que mantém você vivo",
        "Retire da fila ou adie investimentos opcionais ainda não necessários, considerando regras de cancelamento e recursos efetivamente devolvidos no cliente. Em condições normais, mantenha produção de trabalhadores; se uma tropa defensiva é a única forma de evitar mortes iminentes, uma interrupção breve pode ser justificável. Hipótese de TC comum: 50 alimento a cada 20 segundos, ou 150/min; uma força que consome mais 180/min exige 330/min. Com oito trabalhadores produzindo 35 alimento/min cada, entram 280/min e faltam 50/min. Um estoque de 100 duraria aproximadamente dois minutos nesse modelo contínuo, antes de considerar picos de fila. [villagers] Não aplique o custo de aldeão comum a trabalhadores especiais nem ignore bônus de produção."
      ],
      [
        "3. Comida de transição e custo de instalação",
        "Se há ovelhas protegidas, use-as como ponte; se a caça ou frutas estão próximas e defendíveis, estabeleça coleta com ponto de entrega adequado. Em mapas aquáticos, considere pesca somente com infraestrutura, tempo e segurança. Uma fazenda comum é referência de 75 madeira na fonte comunitária, com um trabalhador por parcela; confirme o custo e exceções da civilização no cliente. [food] Modelo: oito fazendas a 75 madeira custariam 600. Com cinco lenhadores a 35 madeira/min, sem estoque e sem outras despesas, isso exige cerca de 3,43 minutos. Se restam apenas dois minutos de comida, construir as oito de uma vez não resolve o intervalo: prepare fazendas em lotes, colete fonte intermediária ou ajuste a distribuição. Reserve madeira para casas e defesa; não gaste toda em fazendas se a população travará logo."
      ],
      [
        "4. Exceções e patch recém-publicado",
        "Ingleses favorecem fazendas com bônus próprios; Mongóis precisam de seu sistema de pastagens; Malianos podem usar gado, e outras civilizações têm restrições ou fontes especiais. Não copie custo ou tecnologia agrícola universalmente. O 17.1 reduziu as ovelhas iniciais dos Vikings de cinco para três e diminuiu o bônus de coleta do Longhouse Farmstead de 50% para 45%. Escoceses tiveram alterações no custo e na coleta de gado. [patch] Isso torna particularmente arriscado seguir um roteiro anterior de alimento sem inspeção da versão. A atualização também diminuiu a decomposição de cervos transportados de 1,5 para 1,2 alimento/s; essa regra não fornece a taxa de renda líquida de caça. Confirme o alimento realmente entregue, não apenas a velocidade nominal de coleta."
      ],
      [
        "5. Volta a fluxo positivo",
        "Desloque primeiro um grupo que possa começar a trabalhar cedo, com cobertura defensiva. Quando completar a primeira fazenda ou instalação, atribua o próximo coletor e confirme que não está ocioso. Observe durante um minuto se TC e fila militar desejada funcionam, se o banco cai e qual fonte está perto de acabar. Se ainda faltar comida, mude a divisão de trabalhadores ou reduza o consumo, sem negligenciar madeira e ouro necessários às unidades. Se uma incursão interrompeu a caça, não invista em fazendas expostas no mesmo local só porque há espaço. Registre o tempo de ociosidade de trabalhadores, a fila parada e o momento de retomada sustentável. Crise resolvida é fluxo estável em local defendível, não meramente um depósito cheio no mapa."
      ]
    ],
    "decisions": [
      [
        "Ovelhas acabaram e caça segura existe",
        "Transferir coletores e preparar ponto de entrega",
        "Rever madeira para transição"
      ],
      [
        "Caça está cercada por cavalaria",
        "Usar fonte interna ou escolta antes de retornar",
        "Não mandar trabalhadores sem visão"
      ],
      [
        "Pouca madeira para todas as fazendas",
        "Construir em lotes e usar fonte intermediária",
        "Manter reserva para produção e população"
      ],
      [
        "Banco alto, renda caindo",
        "Planejar próxima fonte antes da crise",
        "Não confundir estoque com fluxo"
      ]
    ],
    "practice": [
      "Em escaramuça, registre a reserva de alimento a cada 30 segundos quando as primeiras ovelhas estiverem acabando; prepare outra fonte antes do último coletor ficar ocioso.",
      "Calcule demanda do TC e da composição escolhida usando os custos e tempos exibidos no seu cliente; compare com renda aproximada durante um minuto.",
      "Repita transição com madeira limitada: construa parcelas em lotes ou use fonte alternativa adequada à civilização e registre filas interrompidas."
    ],
    "criterion": "Em duas partidas de treino, identificar o fim da fonte com antecedência, manter ou restabelecer produção econômica e militar essencial e demonstrar pelo menos um minuto de renda suficiente para as filas escolhidas, sem transferir coletores para área não reconhecida.",
    "quiz": [
      {
        "q": "Você tem 500 alimento, mas suas últimas ovelhas estão quase vazias. O que fazer?",
        "a": [
          "Esperar o banco chegar a zero.",
          "Preparar fonte seguinte e madeira enquanto ainda coleta.",
          "Comprar todas as melhorias disponíveis."
        ],
        "correct": 1,
        "why": [
          "Ignora o tempo de instalação da próxima fonte.",
          "Evita o intervalo sem renda.",
          "Pode consumir a reserva necessária à transição."
        ]
      },
      {
        "q": "Oito coletores entregam 280 alimento/min e as filas consomem 330/min. Qual diagnóstico?",
        "a": [
          "Déficit de 50/min; ajustar renda ou consumo.",
          "Superávit de 50/min.",
          "Equilíbrio porque o estoque é positivo."
        ],
        "correct": 0,
        "why": [
          "Compara corretamente entrada e saída.",
          "Inverte a conta.",
          "Estoque pode esconder déficit temporariamente."
        ]
      },
      {
        "q": "Você joga de Mongóis e um guia inglês manda construir oito fazendas. Qual decisão?",
        "a": [
          "Copiar literalmente.",
          "Não produzir alimento renovável.",
          "Verificar a mecânica de pastagens e adaptar o plano."
        ],
        "correct": 2,
        "why": [
          "Ignora a economia específica.",
          "Não resolve a escassez.",
          "Traduz o objetivo para a civilização escolhida."
        ]
      }
    ],
    "refs": [
      "patch",
      "food",
      "villagers"
    ]
  }
};

/* v0.8.10: recuperação estratégica, consulta 02/12/2026. */
Object.assign(crisisDeepSources, {
  "gold": [
    "Layla Coach: ouro, série 17.0, consulta 02/12/2026",
    "https://www.laylacoach.com/learn/mechanics/when-gold-runs-out"
  ],
  "trade": [
    "Layla Coach: comércio, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/trade-guide"
  ],
  "relics": [
    "Layla Coach: relíquias, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/relics-guide"
  ],
  "housing": [
    "Layla Coach: população e casas, 21/11/2026, série 17.0",
    "https://www.laylacoach.com/learn/mechanics/population-and-houses"
  ],
  "flank": [
    "Layla Coach: funções em equipe, consulta 02/12/2026",
    "https://www.laylacoach.com/learn/start/playing-the-flank"
  ],
  "teamVictory": [
    "Notas oficiais históricas 17718: vitória por marcos em equipe",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17718/"
  ],
  "quickstart": [
    "Guia oficial: fundamentos e condições de vitória",
    "https://www.ageofempires.com/news/quickstart-guide-age-of-empires-iv/"
  ],
  "beginner": [
    "Layla Coach: guia inicial, custos comuns da série 17.0",
    "https://www.laylacoach.com/learn/start/aoe4-beginner-guide"
  ]
});
Object.assign(crisisDeepGuides, {
  "Fiquei sem ouro": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Restaure o fluxo de ouro necessário para a próxima decisão, sem sacrificar a economia tentando recuperar uma mina dispensável.",
    "essential": [
      "Confira estoque, coletores, depósito restante e ameaça.",
      "Use a fonte segura que entrega antes do gasto indispensável.",
      "Adapte a composição e reserve ouro para counters ou tecnologia essencial.",
      "Prepare renda alternativa antes de esgotar a última mina."
    ],
    "sections": [
      [
        "1. Diagnóstico da escassez",
        "Abra as filas e identifique qual unidade ou melhoria deixou de ser financiada. Uma mina com trabalhadores ativos pode resolver a escassez em segundos; uma mina vazia ou sob cavalaria exige outra ação. Observe o depósito e reconheça outro com caminho seguro, em vez de devolver mineiros a uma posição perdida. Mova trabalhadores ociosos para atividade temporária enquanto organiza a instalação. Ter 600 ouro no banco e nenhuma renda pode ser mais perigoso que ter 100 com fluxo suficiente para as filas. O guia comunitário de escassez diferencia mineração externa, mercado, comércio e relíquias; cada alternativa tem prazo e investimento próprios. [gold]"
      ],
      [
        "2. A ponte de curto prazo",
        "Hipótese: você tem 40 ouro e precisa de 160 para uma despesa essencial. Se seis mineiros entregam 35 ouro por minuto cada, os 120 restantes levam cerca de 34 segundos de coleta. Com 25 segundos de caminhada e instalação, a previsão total é 59 segundos, sem considerar depósito discreto, perdas ou construção concorrente. Se o ataque chega em 20 segundos, essa renda não financia a defesa inicial. Use força existente, lanceiros ou arqueiros comuns quando a classe inimiga permitir, e preserve ouro para a resposta realmente necessária. Arqueiros baratos não são substituto automático de besteiros contra infantaria pesada. Consulte o custo da unidade da sua civilização. Converter excedente no mercado pode cobrir uma compra urgente; verifique cotação e preserve comida e madeira para as filas. [gold]"
      ],
      [
        "3. Planeje a renda de longo prazo",
        "Uma relíquia transportada ainda não equivale a renda: ela precisa ser depositada na estrutura apropriada e o benefício depende da civilização. [relics] Comércio precisa de mercados compatíveis, mercadores, trajeto protegido e tempo até entrega. [trade] Se a última mina termina em 40 segundos e o primeiro retorno demora dois minutos, prepare uma fonte intermediária. Não presuma fórmula exata de ouro por viagem; meça entregas, perdas de mercadores e custo de reposição. Locais sagrados podem ajudar, mas só ocupá-los não justifica abandonar a defesa da economia. Se o adversário domina toda a rota, comércio novo pode ser investimento improdutivo. Em equipe, combinar proteção e posição dos mercados é mais útil que cada jogador abrir caminho isolado."
      ],
      [
        "4. Renda específica na versão atual",
        "No patch 17.1, centros urbanos chineses passaram a gerar impostos também por treinamento, pesquisa e entrega de recursos; o bônus da Academia Imperial sobre entregas mudou, enquanto o de treinamento e pesquisa foi mantido. O viveiro escocês passou de 40 para 45 ouro por minuto, e o bônus de ouro pela morte do Jylland Knight associado ao Valdemar Castle caiu de 20 para 15. [patch] São mecanismos específicos, não renda disponível a qualquer civilização. Negar a mina adversária pode não eliminar sua capacidade militar se houver outra fonte. Sacrificar unidades para obter recompensa de morte pode custar mais que o retorno e perder controle territorial. Observe edifícios e composição para decidir o próximo objetivo."
      ],
      [
        "5. Estabeleça um orçamento sustentável",
        "Separe gasto único de melhoria do consumo recorrente das filas. Uma reserva de 300 com déficit líquido de 100 por minuto dura aproximadamente três minutos num modelo contínuo, mas uma pesquisa de 250 pode antecipar o problema. Se não consegue financiar dois edifícios, mantenha a fila com função indispensável e reveja a distribuição de coletores. Reabra uma mina apenas com proteção e visão, não porque o primeiro grupo inimigo saiu do minimapa. Em equipe, se pedir tributo, diga quanto precisa, para qual unidade ou instalação e por quanto tempo; não dependa de transferência indefinida. Após estabilizar, acompanhe pelo menos um minuto de entregas e produção. Registre a primeira entrega alternativa, o tempo de ociosidade e a despesa recuperada. O objetivo é voltar a ter uma escolha militar ou econômica viável, não necessariamente reconquistar a mina original."
      ]
    ],
    "decisions": [
      [
        "Mina esgotada e outra protegida",
        "Instalar coleta alternativa",
        "Não esperar banco zerar"
      ],
      [
        "Ouro negado e ameaça imediata",
        "Usar estoque e resposta disponível; reconhecer outra mina",
        "Não sacrificar trabalhadores"
      ],
      [
        "Comércio ainda sem entrega",
        "Manter fonte intermediária",
        "Não contar renda futura"
      ],
      [
        "Renda estabilizada",
        "Recalcular orçamento e reserva",
        "Não comprar melhorias por reflexo"
      ]
    ],
    "practice": [
      "Em escaramuça, prepare uma segunda mina antes do fim da primeira e cronometre o intervalo entre entregas.",
      "Calcule consumo de ouro por minuto de uma composição e compare com renda estimada; indique uma opção econômica de emergência e sua limitação.",
      "Cronometre a primeira entrega comercial em mapa seguro e compare com alternativa de mineração."
    ],
    "criterion": "Em duas tentativas, diagnosticar a causa, transferir coletores sem perdas evitáveis e restabelecer durante 60 segundos as filas essenciais ou demonstrar uma alternativa sustentável.",
    "quiz": [
      {
        "q": "Mina acabou, existe outra segura e faltam 120 ouro. Qual prioridade?",
        "a": [
          "Instalar coleta alternativa.",
          "Comprar comerciantes sem rota.",
          "Esperar o banco subir."
        ],
        "correct": 0,
        "why": [
          "Resolve a restrição diretamente.",
          "A entrega pode chegar tarde.",
          "Sem fonte não há reposição."
        ]
      },
      {
        "q": "Falta ouro e o rival tem infantaria pesada.",
        "a": [
          "Só arqueiros baratos.",
          "Avaliar counters e preservar ouro para resposta adequada.",
          "Parar tudo até Imperial."
        ],
        "correct": 1,
        "why": [
          "Preço baixo não garante eficácia.",
          "Considera classe e restrição.",
          "Avanço também exige ouro."
        ]
      },
      {
        "q": "Comércio entrega em dois minutos, mas precisa de ouro em 30 s.",
        "a": [
          "Contar entrega futura.",
          "Vender toda comida sem verificar.",
          "Preparar fonte de ponte."
        ],
        "correct": 2,
        "why": [
          "O ouro ainda não existe no banco.",
          "Pode parar TC e tropas.",
          "Resolve o intervalo."
        ]
      }
    ],
    "refs": [
      "patch",
      "gold",
      "trade",
      "relics"
    ]
  },
  "Estou travado na população": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Diferencie falta de habitação, teto efetivo da partida e limite exclusivo de uma unidade. Corrija a restrição certa e antecipe as próximas filas.",
    "essential": [
      "Leia população, capacidade e aviso do botão de produção.",
      "Construa capacidade compatível se estiver abaixo do teto.",
      "No teto, reveja composição e filas em vez de construir casas inúteis.",
      "Verifique margem após combate, avanço e perda de edifícios."
    ],
    "sections": [
      [
        "1. Três bloqueios diferentes",
        "O indicador de população pode mostrar falta de capacidade construída, teto efetivo da partida ou uma restrição relacionada à unidade que você tenta produzir. Leia o aviso e compare com a fila. Se existem vagas, confira idade, tecnologia, custo e limite específico antes de concluir que falta casa. No modo padrão, o guia comunitário descreve teto comum de 200, casas de dez vagas e custo de 50 madeira para a habitação padrão. [housing] Confirme civilização, regras da sala e patch instalado. O tutorial oficial inclui habitação no ciclo de coleta, construção e produção. [quickstart] Não use uma regra comum como prova de que todo edifício habitacional ou modo personalizado funciona da mesma maneira."
      ],
      [
        "2. Calcule a margem antes da fila parar",
        "Se falta capacidade construída, escolha local seguro e envie trabalhador para instalar a habitação compatível. Considere a madeira necessária a edifícios militares e pontos de coleta; não gaste tudo em casas longe da economia ameaçada. Hipótese: dois centros urbanos produzem três aldeões por minuto cada, e dois edifícios militares entregam quatro unidades de um ponto por minuto cada. São 14 vagas por minuto. Quatro vagas livres durariam cerca de 17 segundos numa aproximação contínua sem perdas. Se a casa fica pronta em 20 segundos, há risco de bloqueio. Reservas de população e conclusão de tropas são discretas, por isso leia o indicador real e não trate a conta como cronômetro garantido. Filas compridas podem comprometer vagas que outra produção precisa. [housing]"
      ],
      [
        "3. Exceções relevantes para seus adversários",
        "Mongóis e Horda Dourada têm capacidade inicial especial e não seguem o plano de casas comuns. Malianos possuem habitação com custo e capacidade diferentes. [housing] Na série 17.1, o custo populacional da Ballista Elephant da Dinastia Tughlaq caiu de quatro para três; cinco passam a ocupar 15 em vez de 20 pontos. O patch também corrigiu redução de capacidade viking ao construir determinados marcos quando já acima de 200, e alterou a contribuição de Shield Maidens mobilizadas para seu limite de treinamento. [patch] Este último é um limite da unidade, não regra geral de população. A correção viking é razão adicional para não assumir que o teto comum descreve todos os casos. Consulte os valores que sua versão realmente exibe."
      ],
      [
        "4. O que fazer quando chegou ao teto",
        "Construir capacidade além do máximo efetivo não permite aumentar indefinidamente a força. Avalie pontos ocupados por aldeões, comerciantes, unidades militares e cerco, e não apenas modelos visíveis. Hipótese: em teto 200, 105 pontos econômicos e 95 militares ocupam tudo. Substituir cinco unidades de um ponto por duas de três exige uma vaga a mais apesar de diminuir o número de modelos. Se possui tropa útil, empregue-a em objetivo que gere valor; não envie soldados para morrer só para abrir espaço. Eliminar trabalhadores deve ser decisão excepcional, baseada em estoque, renda, reposição e risco de incursão. Perder dezenas de coletores para aumentar exército pode tornar impossível financiar a segunda batalha. Reorganize filas comprometidas e substitua unidades conforme a ameaça, não por uma contagem fixa copiada de um profissional."
      ],
      [
        "5. Reponha capacidade e torne a checagem um hábito",
        "Quando uma incursão destrói habitação, não reconstrua automaticamente no mesmo local atacado. Preserve trabalhadores, cubra o novo local e confirme que a capacidade permite retomar produção. Se falta madeira, identifique coleta segura, suspenda compras opcionais ou use conversão emergencial quando justificável. Ao iniciar um marco, terminar batalha ou enfileirar um grupo militar, confira a margem de população. Após terminar a construção, olhe se o TC e os edifícios prioritários realmente voltaram a trabalhar. Anote primeira interrupção, duração e causa em duas partidas comparáveis; tente reduzir o tempo sem produzir, mas não aumente madeira imobilizada sem necessidade. Para civilizações com capacidade especial, a rotina é verificar os requisitos e o teto efetivo, e não construir habitação por hábito. O domínio consiste em antecipar o bloqueio e saber por que cada fila parou."
      ]
    ],
    "decisions": [
      [
        "80/80 abaixo do teto",
        "Construir habitação adequada e conferir filas",
        "Proteger construtor"
      ],
      [
        "No teto efetivo",
        "Rever composição e capacidade comprometida",
        "Casas extras não resolvem"
      ],
      [
        "Unidade exclusiva indisponível com vagas",
        "Ler requisitos e limite específico",
        "Não confundir com população"
      ],
      [
        "Várias filas e margem pequena",
        "Antecipar construção pela demanda total",
        "Evitar parada do TC"
      ]
    ],
    "practice": [
      "Em treino de dez minutos com casas comuns, anote quando começou cada casa e quanto tempo as filas ficaram paradas; repita antecipando a construção.",
      "Compare no cliente três unidades e calcule pontos necessários para diferentes grupos.",
      "Em escaramuça de recursos altos, chegue ao teto e identifique uma resposta que preserve renda e tropa útil."
    ],
    "criterion": "Em duas aberturas, evitar bloqueio de TC por habitação que podia ser antecipada e distinguir teto, capacidade construída e limite exclusivo, com uma exceção da civilização.",
    "quiz": [
      {
        "q": "80/80 abaixo do teto; fila bloqueada. O que fazer?",
        "a": [
          "Eliminar aldeões.",
          "Construir capacidade compatível e checar filas.",
          "Fazer mais quartéis."
        ],
        "correct": 1,
        "why": [
          "Destrói renda.",
          "Corrige o bloqueio.",
          "Não cria necessariamente vagas."
        ]
      },
      {
        "q": "No teto efetivo, há madeira sobrando.",
        "a": [
          "Construir casas indefinidamente.",
          "Eliminar todo comércio.",
          "Avaliar composição, filas e uso da força."
        ],
        "correct": 2,
        "why": [
          "Não resolve o teto.",
          "Pode destruir renda.",
          "A restrição é a alocação."
        ]
      },
      {
        "q": "Há vagas mas unidade exclusiva está indisponível.",
        "a": [
          "Verificar requisitos e limite específico.",
          "Fazer casas automaticamente.",
          "Esperar sem olhar aviso."
        ],
        "correct": 0,
        "why": [
          "Investiga o motivo real.",
          "Pode ser desperdício.",
          "Não identifica a restrição."
        ]
      }
    ],
    "refs": [
      "patch",
      "housing",
      "quickstart"
    ]
  },
  "Meu aliado está caindo": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Determine se o socorro chega a tempo e qual ação preserva a capacidade de luta da equipe. Não transforme uma crise localizada em duas bases perdidas.",
    "essential": [
      "Identifique direção, composição inimiga, trabalhadores e objetivo ameaçado.",
      "Compare tempo de chegada da ajuda com prazo da ameaça.",
      "Escolha defesa conjunta, retirada, tributo ou contra-pressão conforme efeito esperado.",
      "Preserve sua economia e combine próxima posição de recuperação."
    ],
    "sections": [
      [
        "1. Transforme o pedido de socorro em informação",
        "Quando o parceiro avisa que está perdendo a base, localize a ameaça antes de deslocar todas as tropas. Confirme se há cavalaria, infantaria, cerco ou dois adversários juntos; identifique recurso bloqueado, direção e posição segura. Um marcador no mapa acompanhado de mensagem curta como cavalaria na mina do flanco, preciso de lanças na passagem sul é mais útil que pedido genérico. Verifique se sua própria economia ficará aberta ao segundo inimigo. O guia de equipe distingue jogadores de flanco, mais expostos, e jogadores centrais, com maior oportunidade de crescimento. [flank] Essa divisão depende da geração, e crescer sem reserva ou ajuda não cumpre a função de apoio. Um jogador de frente também pode contra-atacar quando outro aliado o protege."
      ],
      [
        "2. Compare os dois relógios",
        "Hipótese: seu exército está a 40 segundos da base aliada, precisa de 12 segundos para reunir e de 15 segundos para contornar um corredor ocupado. A previsão de chegada é 67 segundos, assumindo caminho livre depois do desvio. Se trabalhadores perdem sua saída em 25 segundos, a força principal não consegue salvá-los por combate frontal a tempo. Uma tropa próxima pode atrasar a escolta enquanto o parceiro retira trabalhadores; o grupo maior pode defender o próximo ponto produtivo. Se a força inimiga traz aríetes, diferencie proteger os trabalhadores de interromper dano aos edifícios. Não envie infantaria lenta isoladamente pelo caminho ocupado. Reúna força em posição defensável, confira visão e explique ao aliado qual objetivo ainda pode ser salvo."
      ],
      [
        "3. Defesa, retirada, tributo ou pressão",
        "Se a força conjunta tem composição e posição adequadas e chega antes do colapso, concentre defesa no objetivo indicado. Se não, abra rota de retirada e organize reconstrução. Tributo, quando permitido, pode financiar madeira ou alimento para restaurar produção; verifique quanto o aliado recebe e qual o custo total no painel em vez de supor taxa fixa ou inexistente. [flank] Hipótese: ele precisa de 100 madeira, você possui 200 e necessita preservar 80 para sua própria resposta. O custo total da transferência deve caber nas 120 disponíveis. Um contra-ataque é útil se obrigar o inimigo a desviar força em tempo hábil, não simplesmente porque uma mina distante parece vulnerável. Compare o efeito provável com o prazo para perda da base e considere cancelar a operação se a defesa se deteriorar."
      ],
      [
        "4. Condições de vitória e regras da sala",
        "As notas oficiais 17718 modificaram a eliminação por marcos em partidas de equipe para considerar os marcos aliados em conjunto. [teamVictory] Portanto, não assuma que perder marcos individuais encerra automaticamente a participação em todo modo. Confira configuração, possibilidade de reconstruir e rendição. O guia oficial introdutório descreve vitória por marcos, locais sagrados e maravilha, mas antecede mudanças posteriores. [quickstart] Se uma condição com cronômetro está perto de terminar, salvar trabalhadores não substitui impedir a derrota. O 17.1 corrigiu um problema de geração 3v3 no qual um jogador podia surgir perto da equipe adversária. [patch] Distâncias e acessos reais ainda variam; não planeje defesa apenas pelo nome do mapa ou posição inicial no minimapa."
      ],
      [
        "5. Reorganize a frente depois da primeira ajuda",
        "Defina quem protege a posição de reconstrução, quem mantém visão e quem pode retomar recursos externos. Cavalaria francesa e arqueiros aliados podem complementar funções, mas contra cavaleiros pesados talvez falte anticavalaria ou besteiros; contra lanças rivais, arqueiros podem criar espaço. Observe classes, tecnologia e posição em vez de assumir que duas civilizações sempre se complementam. [army] Mantenha filas e pontos de reunião seguros, evite enviar reforços separados e confirme se outro inimigo está se deslocando. Após a partida, registre tempo do aviso, reação, chegada, trabalhadores preservados e se o objetivo combinado foi alcançado. Utilize replay compatível quando disponível; caso contrário, identifique observações e incertezas. Uma ação pode ser boa mesmo que um edifício caia, se mantiver a equipe capaz de produzir e lutar. O sucesso não deve ser medido pela tentativa de defender todos os pontos simultaneamente."
      ]
    ],
    "decisions": [
      [
        "Ajuda chega a tempo com força adequada",
        "Defender objetivo específico em conjunto",
        "Manter visão dos outros acessos"
      ],
      [
        "Ajuda chega tarde",
        "Organizar retirada e segunda linha",
        "Não enviar reforços isolados"
      ],
      [
        "Aliado precisa de recurso",
        "Conferir recebimento líquido e reserva própria",
        "Não provocar segunda crise"
      ],
      [
        "Condição terminal próxima",
        "Priorizar interrupção conforme regra",
        "Não focar só no resgate local"
      ]
    ],
    "practice": [
      "Em 2v2 personalizado, pratique chamadas com ameaça, posição e objetivo, anotando tempo até resposta.",
      "Simule perda de posição e organize escolta de trabalhadores e ponto de reunião na próxima linha.",
      "Revise uma partida de equipe, indicando uma defesa direta viável e uma situação em que retirada seria superior."
    ],
    "criterion": "Em duas situações de treino, comunicar ameaça e objetivo, comparar prazo e chegada, escolher ajuda justificável e preservar uma posição de recuperação sem abandonar a própria economia.",
    "quiz": [
      {
        "q": "Aliado perde a saída em 25 s e sua infantaria chega em 67 s.",
        "a": [
          "Prometer defesa imediata.",
          "Enviar tropas isoladas.",
          "Combinar retirada e segunda linha."
        ],
        "correct": 2,
        "why": [
          "O prazo não permite.",
          "Pode perder também a ajuda.",
          "Protege o que ainda pode ser salvo."
        ]
      },
      {
        "q": "Aliado perdeu marcos individuais. Qual conclusão?",
        "a": [
          "Conferir regras coletivas e recuperação.",
          "Equipe perdeu automaticamente em qualquer modo.",
          "Nunca mais ajudar."
        ],
        "correct": 0,
        "why": [
          "Considera condição de vitória e sala.",
          "Generaliza incorretamente.",
          "Ignora capacidade remanescente."
        ]
      },
      {
        "q": "Aliado pede tributo e você também está ameaçado.",
        "a": [
          "Enviar todo estoque.",
          "Conferir valor líquido, objetivo e reserva própria.",
          "Recusar mesmo tendo excedente."
        ],
        "correct": 1,
        "why": [
          "Cria nova crise.",
          "Equilibra as duas economias.",
          "Pode desperdiçar oportunidade útil."
        ]
      }
    ],
    "refs": [
      "patch",
      "flank",
      "teamVictory",
      "quickstart",
      "army"
    ]
  },
  "Inimigo chegou à Imperial antes": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Distinga desbloqueio de tecnologias de força realmente pronta. Use reconhecimento, orçamento e prazo para decidir se deve defender, atacar uma janela ou avançar.",
    "essential": [
      "Confira exército, melhorias, marco e produção adversários.",
      "Preserve renda, evite luta desfavorável e prepare counters.",
      "Explore investimento rival somente com vantagem e objetivo verificáveis.",
      "Calcule seu avanço com renda líquida e verifique condições de vitória."
    ],
    "sections": [
      [
        "1. O anúncio não revela a prontidão",
        "O aviso de Imperial confirma o avanço do rival, não que todas as unidades foram melhoradas ou que o próximo exército já existe. O guia oficial explica que eras desbloqueiam unidades, edifícios e tecnologias mais avançados. [quickstart] Reconheça o marco escolhido, força disponível, cerco, produção e posição. Certos benefícios podem entrar imediatamente; outros dependem de pesquisa, recursos ou treinamento. Se o oponente completou um marco defensivo e dispõe de força suficiente, atacar sua posição mais protegida pode ser pior que negar outra fonte de ouro. Se o inimigo ainda não tem tropas prontas e você domina o campo, pode existir janela de pressão. Não tome decisão apenas pela cor ou número de era no painel."
      ],
      [
        "2. Calcule o próprio prazo com orçamento líquido",
        "O guia comunitário da série 17.0 apresenta custo comum de Imperial de 2400 alimento e 1200 ouro; confirme descontos e requisitos no cliente. [beginner] Hipótese: você tem 1600 alimento, 750 ouro e excedentes líquidos de 400 alimento e 150 ouro por minuto, depois de manter filas essenciais. Faltam 800 e 450; os tempos são dois e três minutos. Como coleta simultaneamente, o gargalo é três minutos, não cinco. Esse é apenas o prazo para reunir recursos, antes da construção e das melhorias. Se o adversário alcança a mina em um minuto, não há garantia de manter a renda estimada. Comprar tropas pode atrasar avanço, mas preservar coleta e produção torna o avanço posterior possível. Não comprometa todo o banco no marco se ficará sem resposta militar e sem condições de pagar tecnologias úteis."
      ],
      [
        "3. Pressione apenas a janela que consegue explorar",
        "Se o adversário investiu em era e tem mina desprotegida enquanto você possui exército de Castelos pronto, pressão limitada pode obrigá-lo a gastar na defesa. Defina alvo, cobertura, caminho de retirada e condição de abandonar a ação. Evite atacar automaticamente fortalezas ou forças já melhoradas. Contra cerco de área, não concentre toda infantaria no mesmo corredor; mantenha visão e procure acesso seguro com força móvel. [army] Besteiros de Castelos podem continuar úteis contra unidades pesadas, mas tecnologia, número, posição e apoio determinam o resultado. Não espere que uma classe de counter ignore toda diferença de era. Se o rival já avança com exército superior, reúna tropas perto de defesa, proteja fontes e atrase o contato decisivo até poder trocar de maneira favorável. Reavalie sempre que chegam reforços."
      ],
      [
        "4. Mudanças concretas do patch 17.1",
        "O dano dos Grenadiers chineses passou de 12 para 13, e destruir o Red Palace francês agora desativa o bônus de armamento que o marco concede a fortalezas e centros urbanos. [patch] Não interprete isso como obrigação de atacar diretamente o marco: identifique primeiro quais estruturas se beneficiam, quais estão expostas e se existe força para alcançar o objetivo. No Sacro Império Romano, a nova tecnologia Forlorn Hope amplia a área de efeito dos Landsknechte, motivo para observar formações e tecnologia inimiga antes de concentrar unidades. [patch] Esses são exemplos de mudança documentada, não simulação da luta ou promessa de que qualquer composição vence. Na dúvida, confirme atributos e requisitos da unidade na versão instalada."
      ],
      [
        "5. Preserve um caminho de vitória",
        "Se ainda não pode avançar, use posição defensiva, composição eficiente e controle de recursos para diminuir a vantagem. Verifique o cronômetro de maravilha ou locais sagrados quando as condições estiverem ativas: nenhum plano de crescimento resolve uma derrota que ocorrerá antes. [quickstart] Se já tem os recursos, planeje proteção do marco e prioridades de pesquisa depois de concluir a era. Se está em Feudal, avalie avanço intermediário e sobrevivência, sem presumir acesso direto a Imperial. Após estabilizar, compare renda, força, melhorias efetivamente concluídas e reposição, não apenas a era. Registre o minuto da transição inimiga, primeira tecnologia ou unidade diferente observada e resposta escolhida. Em partidas entre amigos, um objetivo de treino útil é manter opções de luta ou recuperação após o anúncio, sem buscar um horário fixo artificial. A decisão de avançar depende do que a era vai permitir realizar e do tempo necessário para colocar esse benefício em campo."
      ]
    ],
    "decisions": [
      [
        "Rival recém-avançou e recurso exposto",
        "Pressão curta com força pronta e retirada",
        "Não supor que todas as melhorias atrasaram"
      ],
      [
        "Exército superior com cerco avança",
        "Defender fontes e reunir resposta",
        "Não clicar era sem cobertura"
      ],
      [
        "Recursos próximos e base segura",
        "Planejar avanço e orçamento pós-era",
        "Preservar filas essenciais"
      ],
      [
        "Cronômetro terminal ativo",
        "Intervir conforme condição de vitória",
        "Não ignorar prazo"
      ]
    ],
    "practice": [
      "Em escaramuça, registre anúncio de Imperial e primeiro tipo de unidade nova efetivamente visto.",
      "Use o laboratório para calcular prazo de avanço com renda líquida e compare com gasto defensivo.",
      "Pratique defesa de Castelos contra composição Imperial identificada e registre o que preservou renda e força."
    ],
    "criterion": "Em dois cenários, apresentar duas evidências além do anúncio, calcular prazo de avanço condicionado ao fluxo e escolher resposta que preserve capacidade de lutar ou interrompa condição terminal.",
    "quiz": [
      {
        "q": "Rival chegou à Imperial, exército não observado.",
        "a": [
          "Reconhecer força, marco e melhorias.",
          "Atacar fortaleza imediatamente.",
          "Render-se."
        ],
        "correct": 0,
        "why": [
          "O anúncio não revela prontidão.",
          "Pode perder força desnecessariamente.",
          "Era isolada não determina resultado."
        ]
      },
      {
        "q": "Faltam 800 alimento e 450 ouro; excedentes 400 e 150/min. Prazo?",
        "a": [
          "Cinco minutos.",
          "Três minutos antes da construção.",
          "Dois minutos."
        ],
        "correct": 1,
        "why": [
          "Coleta simultânea.",
          "Ouro é gargalo.",
          "Ouro ainda falta."
        ]
      },
      {
        "q": "Cronômetro de vitória rival está perto do fim.",
        "a": [
          "Comprar todas as melhorias.",
          "Esperar sua Imperial.",
          "Avaliar intervenção urgente."
        ],
        "correct": 2,
        "why": [
          "Não impede derrota.",
          "Pode ser tarde.",
          "Prioriza condição terminal."
        ]
      }
    ],
    "refs": [
      "patch",
      "quickstart",
      "beginner",
      "army"
    ]
  }
});

/* v0.9.0: formatos de partida, consulta 02/12/2026. */
const formatDeepSources={
  "patch": [
    "Notas oficiais 17.1.12388, 02/12/2026",
    "https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/"
  ],
  "previous": [
    "Notas oficiais 17.0.12260, 03/11/2026",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/"
  ],
  "teams": [
    "Layla Coach: flanco e pocket, série 17.0, 21/11/2026",
    "https://www.laylacoach.com/learn/start/playing-the-flank"
  ],
  "maps": [
    "Layla Coach: tipos de mapas, consulta 02/12/2026",
    "https://www.laylacoach.com/learn/maps/map-types-guide"
  ],
  "victory": [
    "Notas oficiais históricas 17718: vitória coletiva por marcos",
    "https://www.ageofempires.com/news/age-of-empires-iv-update-17718/"
  ],
  "dominion": [
    "Notas oficiais históricas 10.0.576: Nomad e Dominion",
    "https://www.ageofempires.com/news/age-of-empires-iv-season-seven-update-10-0-576/"
  ],
  "ranked": [
    "Suporte oficial: temporadas e rotação de mapas, atualização 02/07/2026",
    "https://support.ageofempires.com/hc/en-us/articles/48992885749780-Age-of-Empires-IV-Ranked-Season-Updates"
  ],
  "events": [
    "Suporte oficial: disponibilidade de modos personalizados, atualização 20/05/2026",
    "https://support.ageofempires.com/hc/en-us/articles/49445822359828-Age-of-Empires-IV-Event-Calander"
  ],
  "intro": [
    "Guia oficial introdutório de Age of Empires IV",
    "https://www.ageofempires.com/news/quickstart-guide-age-of-empires-iv/"
  ]
};
const formatDeepGuides={
  "1v1": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Você controla toda a cadeia de decisões, da primeira ovelha à condição de vitória. Aprenda uma abertura reproduzível e mude de plano quando o reconhecimento justificar.",
    "essential": [
      "Confirme configuração e escolha uma civilização base conhecida.",
      "Priorize produção de aldeões, reconhecimento e uma abertura curta.",
      "Responda à ameaça com composição e renda adequadas, não apenas com avanço de era.",
      "Converta vantagem em objetivo e revise uma causa por partida."
    ],
    "sections": [
      [
        "1. Prepare uma partida que permita aprender",
        "Para comparar duas aberturas, mantenha civilização, modo, dificuldade e tipo de mapa semelhantes; a geração aleatória ainda introduz variação. Comece em modo padrão, com os recursos e a velocidade combinados, sem alterações de mods. O guia oficial introdutório apresenta as eras e as condições de vitória por marcos, locais sagrados e maravilha. [intro] Confira quais condições estão habilitadas antes de iniciar. Uma partida de Nomad, que exige estabelecer a base, não mede a mesma habilidade de uma abertura padrão. As temporadas ranqueadas passaram a seguir calendário trimestral e rotação mensal de mapas em 2026. [ranked] Não tome um conjunto antigo de mapas como lista vigente."
      ],
      [
        "2. Escolha um plano e uma pergunta de reconhecimento",
        "Com Ingleses, uma abertura de arcos longos pode pressionar recursos expostos; se o rival tem cavalaria, proteja a força com lanças e preserve a retaguarda. Com Franceses, cavaleiros reais podem ameaçar trabalhadores, mas a presença de lanças pode exigir arqueiros ou mudança de alvo. Contra Abássidas, procure evidência de segundo centro urbano; contra Mongóis, observe posição do Ovoo, produção inicial e deslocamentos. Uma observação isolada não prova todo o plano. Se encontrar apenas um quartel, verifique a próxima evidência antes de gastar tudo em defesa. O 17.1 redistribuiu ovelhas mais perto das áreas iniciais em todo o catálogo. [patch] Faça reconhecimento local sem abandonar informação sobre ouro, madeira e alimento externo."
      ],
      [
        "3. Equilibre execução e atenção",
        "Um modelo comum de TC que entrega um aldeão a cada 20 segundos produz três por minuto; um minuto ocioso representa aproximadamente três trabalhadores não produzidos, antes de bônus ou exceções. Se esses três coletariam 35 recursos por minuto durante cinco minutos completos, a diferença potencial é 525 recursos brutos. A renda real depende de quando surgiriam, deslocamento e segurança. Use a conta para entender por que controlar duas incursões enquanto esquece a economia pode piorar seu jogo. Em treino inicial, limite-se a um objetivo militar, uma verificação de filas e uma volta de reconhecimento por ciclo. O objetivo não é atingir um número de ações por minuto, mas reduzir decisões esquecidas."
      ],
      [
        "4. Transforme informação em objetivo",
        "Se o adversário está investindo em expansão e você possui força pronta, compare ameaçar sua coleta com enfrentar estruturas protegidas. Se seu exército é menor, use defesa e composição favoráveis enquanto desenvolve renda. Em mapa aberto, reconheça acessos laterais; em fechado, não presuma que uma muralha evita todo cerco. [maps] Uma luta vencida pode permitir negar ouro, proteger relíquias, conquistar posição ou atacar produção; escolha o objetivo que sua força consegue sustentar. Se o adversário mantém cronômetro de vitória ativo, a prioridade deixa de ser uma expansão distante e passa a ser interromper a condição aplicável. Evite trocar uma posição segura por vantagem militar que não consegue repor."
      ],
      [
        "5. Compare decisões, não apenas resultados",
        "Após a partida, selecione o primeiro erro verificável que teve consequência: TC parado, reconhecimento atrasado, força isolada, avanço sem proteção ou recurso perdido. Registre minuto, evidência, alternativa e resultado esperado. Teste somente uma correção na próxima partida comparável; uma vitória contra rival mais fraco não comprova melhora. As notas 17.1 avisam que gravações de versões anteriores podem deixar de funcionar após atualização. [patch] Guarde anotações antes de atualizar e assinale quando não conseguir rever o evento. Uma derrota com execução melhor pode ser progresso de treino se você identifica a próxima restrição."
      ]
    ],
    "decisions": [
      [
        "Abertura rival desconhecida",
        "Reconhecer produção e recursos antes de compromisso caro",
        "Não adivinhar pela civilização"
      ],
      [
        "Pressão em economia exposta",
        "Defesa local e fila ativa",
        "Não parar toda a coleta"
      ],
      [
        "Vitória militar com pouca reposição",
        "Tomar objetivo próximo e seguro",
        "Não perseguir sem visão"
      ],
      [
        "Cronômetro terminal",
        "Interromper condição de vitória conforme regras",
        "Não priorizar avanço distante"
      ]
    ],
    "practice": [
      "Execute três aberturas até minuto 8 com a mesma civilização base; anote ociosidade do TC, primeira informação inimiga e primeiro gasto militar.",
      "Em dois jogos, identifique uma mudança de plano provocada pelo reconhecimento e compare com a alternativa de seguir a build.",
      "Revise a primeira perda relevante e formule uma correção testável para a próxima partida."
    ],
    "criterion": "Em três tentativas, manter uma abertura identificável, explicar uma adaptação com evidência e apontar uma causa de perda ou ganho verificável, sem exigir vitória.",
    "quiz": [
      {
        "q": "Você vê uma expansão abássida em construção e tem tropas prontas.",
        "a": [
          "Avaliar exposição, defesa e objetivo atacável.",
          "Atacar sempre o TC mesmo sob fogo.",
          "Parar toda produção até ver o resultado."
        ],
        "correct": 0,
        "why": [
          "Usa a janela sem presumir vitória.",
          "Pode entregar força a uma posição protegida.",
          "Prejudica reposição."
        ]
      },
      {
        "q": "A incursão exige atenção e seu TC fica parado.",
        "a": [
          "Continuar microgerenciamento indefinidamente.",
          "Reduzir complexidade do ataque e retomar produção.",
          "Construir só mais quartéis."
        ],
        "correct": 1,
        "why": [
          "A perda de trabalhadores futuros importa.",
          "Protege execução econômica.",
          "Não resolve fila ociosa."
        ]
      },
      {
        "q": "Ganhou uma luta mas não tem visão da base inimiga.",
        "a": [
          "Perseguir todos os sobreviventes.",
          "Avançar de era automaticamente.",
          "Reconhecer e escolher objetivo sustentável."
        ],
        "correct": 2,
        "why": [
          "Risco de emboscada e reforço.",
          "Não considera a oportunidade real.",
          "Converte vantagem com risco controlado."
        ]
      }
    ],
    "refs": [
      "patch",
      "ranked",
      "intro",
      "maps"
    ]
  },
  "2v2": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Duas economias devem formar uma força complementar no mesmo lugar e momento, mantendo proteção suficiente em ambas as bases.",
    "essential": [
      "Combinem quem ameaça e quem protege, mas ajustem papéis conforme scouting.",
      "Definam alvo, ponto de reunião e momento de chegada.",
      "Mantenham resposta local contra incursão e comunicação breve.",
      "Reavaliem a posição se um aliado for pressionado por dois inimigos."
    ],
    "sections": [
      [
        "1. Defina funções que funcionam juntas",
        "Em 2v2, cada jogador costuma ter acesso direto a uma frente, mas a geometria pode colocar um aliado mais exposto. Não escolham duas estratégias econômicas lentas simplesmente porque se complementam na Imperial; verifiquem se a defesa existe antes de chegar lá. O guia de funções distingue pressão inicial e crescimento protegido, com papéis dependentes da posição. [teams] Para jogo base, uma combinação de Franceses com Ingleses permite praticar mobilidade e alcance: cavaleiros ameaçam coleta, arcos longos pressionam lanças, mas é necessário prever lanceiros contra cavalaria inimiga. Não há composição vencedora fixa. Se os dois adversários produzirem infantaria pesada, ajustem tecnologia, counters e objetivo em vez de manter o plano inicial por obrigação."
      ],
      [
        "2. Ataque pelo horário de chegada, não de saída",
        "Hipótese: cavalaria do jogador A está a 30 segundos do alvo, infantaria do B a 75. Se ambos saem agora, A luta sozinha durante 45 segundos. Se precisam lutar juntos, A pode manter visão e esperar 45 segundos em posição segura, ou deslocar-se por rota que preserve a entrada conjunta. Caso B encontre uma muralha, atualize a previsão e não force A a atacar por cumprir horário antigo. Combinem ponto de reunião, alvo prioritário e sinal de retirada. Um ataque em duas frentes também pode funcionar se cada força tiver saída segura e objetivo limitado; dividir só para parecer coordenado pode criar duas derrotas. Usem marcadores no mapa e mensagens curtas em vez de explicações longas durante o combate."
      ],
      [
        "3. Distribuam produção sem criar dependência absoluta",
        "Se A consegue sustentar cavalaria e B arqueiros e lanças, dividam despesas conforme renda real. Modelo: A tem excedente de 300 alimento/min e usa 240 em sua fila; B tem excedente de madeira de 180/min e precisa de mais 90 para manter unidades de suporte. Aumentar uma fila de A que exige madeira extra pode bloquear sua composição mesmo com alimento sobrando. Calculem o orçamento por recurso, não pela soma de estoques. Tributo, se permitido, pode resolver uma falta pontual: confiram custo e recebimento no painel. Uma divisão eficiente não significa que A nunca produz lanças ou B nunca produz cavalaria. Cada base precisa sobreviver ao intervalo até a ajuda chegar."
      ],
      [
        "4. Defendam ou contra-ataquem com prazo explícito",
        "Quando dois adversários chegam a um aliado, perguntem qual recurso ou edifício está ameaçado e quanto tempo resta. Se a força conjunta chega antes do colapso, concentrem defesa e cubram a saída. Se não, escoltem trabalhadores, preparem posição secundária e evitem reforços isolados. A vitória por marcos em equipes foi modificada na atualização 17718 para considerar o conjunto dos marcos aliados. [victory] Isso permite distinguir a perda de uma posição individual da derrota coletiva sob essa regra; não dispensem a proteção de produção nem assumam que todas as salas usam a mesma condição. Contra-atacar só ajuda se ameaçar algo que muda a decisão inimiga a tempo; matar alguns trabalhadores do outro lado pode ser insuficiente."
      ],
      [
        "5. Treino com um parceiro e mapa real",
        "Em Carmel, as mudanças de novembro deslocaram caça para zona mais disputada em equipes e reorganizaram posições iniciais. [previous] No 17.1, ajustes adicionais corrigiram problemas de madeira em mapas de vários jogadores. [patch] Reconheçam a geração antes de planejar alimento ou marcha. Após a partida, comparem tempo entre chamada e chegada, primeira força combinada, perdas econômicas em ambas as bases e se o objetivo foi cumprido. O sistema oculto de classificação de equipes também mudou em 17.0; não usem ganho individual de rating como medida direta da contribuição tática. [previous] Escolham uma mudança concreta de comunicação ou produção para testar juntos."
      ]
    ],
    "decisions": [
      [
        "Cavalaria pronta antes da infantaria",
        "Esperar em posição segura ou fazer raid limitado",
        "Não comprometer luta conjunta cedo"
      ],
      [
        "Ambos inimigos num aliado",
        "Avaliar prazo e reunir defesa ou retirada",
        "Não enviar força em fragmentos"
      ],
      [
        "Aliado sem madeira",
        "Confirmar necessidade, excedente e tributo líquido",
        "Não bloquear própria defesa"
      ],
      [
        "Dois ataques independentes",
        "Limitar objetivos e combinar retirada",
        "Evitar duas lutas inferiores"
      ]
    ],
    "practice": [
      "Em 2v2 personalizado, cronometrem saída e chegada de duas forças diferentes; ajustem reunião até chegarem juntas.",
      "Alternem papéis de mobilidade e suporte em duas partidas mantendo civilizações conhecidas.",
      "Após ataque duplo, registrem se a resposta salvou economia, produção ou posição e qual alternativa teria sido viável."
    ],
    "criterion": "Em duas partidas, comunicar um alvo e prazo, reunir forças antes de uma luta planejada e justificar uma resposta de socorro que não abandone a outra base.",
    "quiz": [
      {
        "q": "A chega em 30 s e B em 75 s. Precisam combater juntos.",
        "a": [
          "A enfrenta sozinha.",
          "A espera com segurança e sincroniza chegada.",
          "B para de produzir."
        ],
        "correct": 1,
        "why": [
          "Entrega superioridade local.",
          "Evita intervalo de 45 s em desvantagem.",
          "Não resolve deslocamento."
        ]
      },
      {
        "q": "Dois inimigos pressionam seu aliado e você chega tarde.",
        "a": [
          "Prometer defesa que não chegará.",
          "Atacar qualquer mina sem objetivo.",
          "Combinar retirada e próxima linha defensiva."
        ],
        "correct": 2,
        "why": [
          "O prazo não permite.",
          "Pode não aliviar a ameaça.",
          "Preserva capacidade conjunta."
        ]
      },
      {
        "q": "Composição aliada tem cavaleiros e arqueiros, rival tem muita cavalaria pesada.",
        "a": [
          "Verificar necessidade de lanças, besteiros e posição.",
          "Produzir só mais arqueiros.",
          "Manter plano sem reconhecimento."
        ],
        "correct": 0,
        "why": [
          "Ajusta a cobertura de classes.",
          "Pode repetir fraqueza.",
          "Composição rival exige adaptação."
        ]
      }
    ],
    "refs": [
      "teams",
      "victory",
      "previous",
      "patch"
    ]
  },
  "3v3": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Dois jogadores de frente e um de apoio são uma hipótese inicial, não regra de formação. Coordene reserva central, reconhecimento cruzado e pressão concentrada.",
    "essential": [
      "Identifiquem flancos e jogador de apoio pela posição real.",
      "Combinem defesa mínima e prazo de primeira ajuda.",
      "Distribuam visão de rotas e avisos de deslocamento.",
      "Troquem funções quando um flanco cai ou o centro fica exposto."
    ],
    "sections": [
      [
        "1. Definam frente e apoio pela geometria",
        "O jogador de flanco é aquele mais exposto a contato; o pocket, ou jogador de interior, tem normalmente menor pressão inicial e pode investir em economia ou tecnologia desde que entregue ajuda quando necessário. [teams] Em 3v3, uma formação com dois flancos e um interior facilita distribuir tarefas, mas não é uma lei do mapa. Se o jogador central tem ouro aberto para uma passagem curta, precisa de defesa própria. O 17.1 corrigiu um erro de posicionamento em que um aliado podia aparecer muito perto da equipe rival. [patch] Ainda assim, reconheçam as distâncias de verdade, porque a correção de um erro não garante segurança. Antes de construir segundo TC, o interior deve saber qual frente pode receber pressão primeiro."
      ],
      [
        "2. Planejem a reserva pelo prazo de resposta",
        "Hipótese: a reserva central leva 35 segundos ao flanco esquerdo e 55 ao direito. Se o aviso médio ocorre 20 segundos antes de contato, ela não consegue chegar a nenhuma frente a tempo para a primeira carga. Cada flanco precisa de visão antecipada e defesa local; a reserva pode então proteger coleta, reforçar o combate seguinte ou interromper cerco. Antecipar aviso para 60 segundos pode mudar a decisão, desde que o caminho esteja livre. Compare distância, tipo de tropa e tempo de reunião. Uma reserva lenta em posição central não substitui cavalaria móvel nem lanças locais. Se os três aliados produzem a mesma classe, um adversário pode usar um counter comum para travar a frente; dividam funções sem impedir adaptação individual."
      ],
      [
        "3. Crescimento do interior precisa financiar ação",
        "Em hipótese de dois centros urbanos comuns produzindo seis aldeões por minuto no total, gastar alimento nessas filas aumenta trabalhadores futuros, mas compete com tropa de resposta. Se o jogador de interior possui 300 alimento/min de excedente antes de investir, e novas filas consomem 150, restam 150 para despesas adicionais naquele recurso. Esses números são modelo, não regra de bônus ou ciclo de toda civilização. Se o flanco solicita ajuda em 45 segundos, uma expansão cujo retorno ocorrerá minutos depois não é a resposta. Com Abássidas, planejem expansão apenas se o alimento, posições e defesa sustentarem o investimento; com Otomanos, acompanhem tropas efetivamente produzidas, não apenas capacidade nominal. Adiem uma tecnologia opcional se liberar a resposta necessária sem destruir o próprio plano."
      ],
      [
        "4. Concentrem uma frente sem entregar a outra",
        "Três jogadores podem obter superioridade local sobre dois, mas o terceiro inimigo pode explorar o flanco abandonado. Designem uma força de contenção, uma de ruptura e uma de cobertura conforme composição, não necessariamente um jogador inteiro por função. Façam reconhecimento antes de deslocar a reserva. Em Danube River, a atualização 17.0 reorganizou posições e adicionou passagem fluvial extra em mapas maiores. [previous] Uma passagem adicional altera cobertura e caminho de reforço; verifiquem também condições aquáticas. [maps] Se o objetivo é ouro ou local sagrado, deixem visão da rota de contra-ataque. Se um aliado perde marcos, a regra coletiva documentada na 17718 não significa que a frente possa ser abandonada: preservem seus trabalhadores e possibilidade de reconstrução. [victory]"
      ],
      [
        "5. Comunicação que não consome a partida",
        "Definam três mensagens operacionais: aviso de ameaça com direção, pedido de ajuda com objetivo, confirmação de chegada ou retirada. Se duas frentes pedem apoio, o interior deve anunciar qual consegue atender e em quanto tempo; a outra frente prepara contenção ou recuo. Após o jogo, registrem quem recebeu pressão, quando a reserva chegou, qual objetivo foi conquistado e quais filas ficaram paradas. Não atribuam toda derrota ao flanco que perdeu base sem investigar decisão de apoio e distribuição de força. O guia comunitário da série anterior é útil para orientar papéis, mas resultados dependem de mapa, versão e habilidade. [teams]"
      ]
    ],
    "decisions": [
      [
        "Interior exposto por passagem",
        "Produzir defesa local e redefinir papéis",
        "Não presumir posição segura"
      ],
      [
        "Duas frentes ameaçadas",
        "Escolher socorro por prazo e objetivo",
        "Avisar outra frente para recuar"
      ],
      [
        "Ataque concentrado de três forças",
        "Manter visão e reserva de contenção",
        "Não deixar flanco sem resposta"
      ],
      [
        "Flanco perde produção",
        "Preparar retirada e reconstrução",
        "Não declarar derrota automática"
      ]
    ],
    "practice": [
      "Em 3v3, cada jogador identifica dois acessos e tempo estimado de socorro antes da primeira pressão.",
      "Cronometrem a reserva para ambos os flancos e comparem com o tempo de aviso; ajustem posição e defesa local.",
      "Alternem o jogador de apoio em duas partidas e anotem primeira ajuda efetiva, economia preservada e erro de comunicação."
    ],
    "criterion": "Em dois treinos, identificar funções pela geração, justificar a prioridade da reserva e manter uma resposta prevista para a frente que não recebeu ajuda.",
    "quiz": [
      {
        "q": "O pocket tem ouro exposto e inimigo próximo.",
        "a": [
          "Continuar boom sem defesa.",
          "Mandar todos os flancos embora.",
          "Rever posição e criar defesa local."
        ],
        "correct": 2,
        "why": [
          "A posição nominal não protege.",
          "Pode abrir as duas frentes.",
          "Adapta papel à geometria."
        ]
      },
      {
        "q": "Reserva chega em 55 s e o aviso vem 20 s antes do ataque.",
        "a": [
          "Preparar defesa local e antecipar visão.",
          "Contar reserva como defesa imediata.",
          "Eliminar toda reserva."
        ],
        "correct": 0,
        "why": [
          "Resolve o intervalo de resposta.",
          "Chega depois do contato.",
          "Perde capacidade de reforço."
        ]
      },
      {
        "q": "Três forças vão atacar um lado.",
        "a": [
          "Abandonar toda visão do outro lado.",
          "Manter contenção e aviso no flanco oposto.",
          "Obrigar todos a jogar a mesma unidade."
        ],
        "correct": 1,
        "why": [
          "Cria oportunidade de contra-ataque.",
          "Preserva proteção enquanto concentra força.",
          "Aumenta vulnerabilidade a counters comuns."
        ]
      }
    ],
    "refs": [
      "teams",
      "patch",
      "previous",
      "maps",
      "victory"
    ]
  },
  "4v4": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Quatro economias precisam de logística, prioridades e comunicação distribuída. A força disponível depende de tropas que chegam juntas, recursos que sustentam filas e frentes que permanecem cobertas.",
    "essential": [
      "Dividam o mapa em setores e definam responsáveis por visão e alerta.",
      "Planejem rotas de reunião, reforço e comércio com alternativas.",
      "Escolham composição conjunta e objetivo; evitem quatro batalhas independentes.",
      "Preservem uma reserva móvel e reavaliem condições de vitória."
    ],
    "sections": [
      [
        "1. Organize setores e funções desde o início",
        "Em 4v4, a distância entre bases pode transformar ajuda em promessa vazia. Em vez de nomear um comandante que precisa controlar cada movimento, combinem responsáveis por cada lado, um ponto de reunião por frente e quem acompanha a retaguarda. O guia de papéis de equipe propõe flancos mais preparados para contato e interior capaz de crescer e socorrer. [teams] Dois jogadores internos podem cumprir funções distintas, como reforço móvel e produção de cerco, mas devem verificar a própria exposição. Na série 17.1, Boulder Bay recebeu correção de posicionamento em 4v4 e Carmel recebeu correção de escassez de madeira em partidas grandes. [patch] Reconheçam as linhas de madeira, minas, rotas aquáticas e distâncias efetivas; um mapa conhecido ainda pode gerar configuração diferente."
      ],
      [
        "2. Calcule força que realmente chega",
        "Hipótese: quatro jogadores enviam 12 unidades cada, mas os tempos de chegada são 25, 50, 70 e 90 segundos. Atacar aos 25 segundos significa que 12 iniciam a luta, não 48. Se a situação permite esperar, combinem reunião antes do contato e verifiquem se o último grupo tem caminho livre. Caso a ameaça não permita esperar, o primeiro grupo pode conter ou cobrir retirada, sem iniciar batalha decisiva. Definam também rota de reforço depois da primeira luta: edifícios que produzem perto da frente reduzem deslocamento, mas só valem se puderem ser defendidos e financiados. Se a linha avança além da visão, alterem o ponto de reunião; reforço automático não deve atravessar área controlada pelo inimigo."
      ],
      [
        "3. Economia especializada e comércio defensável",
        "Um jogador pode investir mais em alimento e outro em ouro para composições diferentes, mas cada um paga suas próprias filas salvo transferência permitida. Não some todo o estoque da equipe como se fosse um banco único. Hipótese: três aliados gastam 180 ouro/min cada e um gasta 420; a demanda conjunta é 960. Mesmo que a equipe produza 1100, um jogador individual com déficit pode ficar sem unidades enquanto outro acumula excedente. Identifiquem o gargalo local e, quando viável, redistribuam tarefas ou recursos com tributo conferido no painel. Uma rota comercial longa só ajuda se mercadores entregarem de forma segura. Definam quem observa acessos e quem responde à incursão; se o caminho é negado, procurem renda de transição em vez de insistir com mercadores desprotegidos."
      ],
      [
        "4. Escolham objetivos e não quatro batalhas",
        "Uma frente de ruptura pode usar infantaria protegendo cerco e unidades de alcance, enquanto a outra contém inimigos móveis ou ameaça sua renda. Evitem que todos persigam a mesma cavalaria deixando a produção exposta. Um terreno fechado pode concentrar força, mas também dificultar a entrada do cerco; uma rota aquática pode mudar a direção de pressão. [maps] Para locais sagrados, maravilhas ou marcos, confirmem condição habilitada e prazo. Sob vitória coletiva por marcos introduzida na 17718, a perda de edifícios individuais não equivale necessariamente ao fim da equipe. [victory] Preservar o aliado produtivo e os pontos restantes pode ser melhor que recuperar imediatamente o lugar onde ocorreu a derrota."
      ],
      [
        "5. Liderança distribuída e revisão de logística",
        "Use aviso curto com setor, ameaça, objetivo e urgência. Se o jogador responsável pelo flanco diz que perdeu a passagem, quem controla a reserva confirma sua resposta e os demais decidem se continuam o ataque. Não sobreponham quatro ordens incompatíveis; combinem sinal de retirada e quem protege o cerco. Na revisão, separem contribuição por função de dano total: o jogador que protegeu comércio pode ter evitado colapso sem liderar em mortes. Registrem chegada de cada força, tempo de espera, filas ociosas e primeiro corredor perdido. A atualização 17.0 mudou a distribuição de ajustes de MMR oculto em equipe, sem equivaler a pontuação sazonal. [previous] Portanto, avaliem treino por execução e objetivo, não só por rating."
      ]
    ],
    "decisions": [
      [
        "Quatro forças com chegadas diferentes",
        "Reunir ou conter até o momento adequado",
        "Não contar tropas em trânsito"
      ],
      [
        "Comércio de um lado atacado",
        "Acionar cobertura e fonte alternativa",
        "Não abandonar toda a outra frente"
      ],
      [
        "Gargalo de ouro individual",
        "Rever fila e tributo líquido quando permitido",
        "Não somar estoques como banco único"
      ],
      [
        "Cerco pronto e passagem estreita",
        "Proteger entrada, visão e reforço",
        "Não congestionar força inteira"
      ]
    ],
    "practice": [
      "Em 4v4 personalizado, estabeleçam dois setores, pontos de reunião e responsáveis por aviso; simulem uma mudança de frente.",
      "Cronometrem chegada dos quatro grupos e comparem luta sincronizada com chegada fragmentada, sem inferir causalidade de uma única tentativa.",
      "Revisem uma rota de comércio, registrem entregas e resposta a incursão; calculem também um gargalo individual de recurso."
    ],
    "criterion": "Em duas partidas, coordenar uma reunião de forças, identificar um gargalo de logística e demonstrar que outra frente conservou alerta ou defesa enquanto a principal atacava.",
    "quiz": [
      {
        "q": "12 unidades de cada aliado chegam em 25, 50, 70 e 90 s.",
        "a": [
          "Coordenar reunião ou contenção até chegar força necessária.",
          "Atacar com 48 unidades aos 25 s.",
          "Ordenar a última força a ignorar terreno."
        ],
        "correct": 0,
        "why": [
          "Considera presença real.",
          "Só 12 chegaram inicialmente.",
          "Pode isolar reforços."
        ]
      },
      {
        "q": "Equipe tem ouro suficiente, mas um jogador está sem ouro.",
        "a": [
          "Presumir banco compartilhado.",
          "Verificar fila, renda individual e tributo permitido.",
          "Mandar construir só casas."
        ],
        "correct": 1,
        "why": [
          "Os estoques são individuais.",
          "Resolve o gargalo real.",
          "Não produz ouro."
        ]
      },
      {
        "q": "A força principal está vencendo, outra frente perde a rota comercial.",
        "a": [
          "Todos perseguem o inimigo derrotado.",
          "Ignorar até perder toda renda.",
          "Designar reserva e comparar custo de continuar ataque."
        ],
        "correct": 2,
        "why": [
          "Pode perder sustentação econômica.",
          "A reação fica tarde.",
          "Equilibra objetivos e proteção."
        ]
      }
    ],
    "refs": [
      "teams",
      "patch",
      "maps",
      "victory",
      "previous"
    ]
  },
  "FFA": {
    "patch": "17.1.12388",
    "reviewed": "02/12/2026",
    "summary": "Em todos contra todos, sobreviver à próxima guerra e impedir que um rival cresça sem oposição importam tanto quanto vencer a primeira batalha. Distinga regras de sala, Nomad e Dominion.",
    "essential": [
      "Confirme se há monarca, condições de vitória e modo de início.",
      "Reconheça pelo menos dois vizinhos e reserve uma rota de retirada.",
      "Escolha guerras por ganho sustentável, risco de terceiros e prazo.",
      "Em Dominion, proteja o monarca e confira a capacidade populacional efetiva."
    ],
    "sections": [
      [
        "1. FFA não define sozinho todas as regras",
        "FFA significa todos contra todos; pode existir numa sala com início padrão ou Nomad, e com condições de vitória diferentes. Na atualização histórica 10.0.576, Dominion foi introduzido como condição opcional com monarca cuja perda elimina seu dono e recompensa de 50 pontos adicionais de capacidade ao eliminar um monarca inimigo. [dominion] Trate o valor como regra documentada nessa versão, não como garantia de toda sala atual; confira configuração, capacidade e eventuais exceções no cliente. A documentação de eventos de maio de 2026 confirma disponibilidade de modos sazonais em salas personalizadas, distinta da oferta de partidas rápidas. [events] Não suponha que FFA sempre tenha rei, que toda partida tenha Diplomacia configurável ou que um pacto informal altere a relação de hostilidade do jogo."
      ],
      [
        "2. Estabeleça uma base com mais de uma saída",
        "Em início padrão, proteja recursos imediatos e reconheça vizinhos em direções diferentes. Em Nomad, escolha posição do TC avaliando alimento, madeira, ouro, acesso e distância de outros jogadores; uma região com muitos recursos pode ser ruim se ficar cercada. A documentação histórica registra mudanças na distribuição inicial de trabalhadores, inclusive exceções por civilização. [dominion] Observe os trabalhadores e recursos realmente fornecidos em vez de copiar a abertura de 1v1. No 17.1 houve redistribuição de ovelhas e remoção de lobos dispersos, com presença de covis em mapas selecionados. [patch] Isso muda rotas de reconhecimento; não conte com o perigo de um lobo isolado para proteger um corredor. Preserve visão e rota de fuga do monarca quando existir."
      ],
      [
        "3. Escolha a guerra pelo custo e pelo terceiro jogador",
        "Hipótese: conquistar uma mina adversária exige gastar 700 recursos e retirar 20 tropas de defesa durante dois minutos. Se a mina fornecer 200 recursos/min líquidos adicionais, a recuperação nominal desse gasto leva 3,5 minutos após a coleta começar, sem contar perdas, deslocamento ou diferença de moedas. Se um vizinho pode atacar sua base durante os dois minutos, o ganho pode ser inviável. Em vez de tentar eliminar todo o adversário, considere negar um recurso, obter posição ou interromper ameaça terminal. Uma força inimiga enfraquecida pode ser atacada por terceiro, que recebe a recompensa sem pagar o mesmo custo. Observe vizinhos e preserve uma reserva, sobretudo durante cerco prolongado. A escolha de não lutar agora pode ser mais eficiente do que vencer uma batalha que exaure seu exército."
      ],
      [
        "4. Comunicação, monarca e crescimento rival",
        "Em sala de amigos, respeite regras combinadas sobre comunicação, pactos e colaboração. Um acordo informal de não agressão não é garantia mecânica nem licença para deixar o outro lado sem visão. Avise ameaça de condição de vitória ou concentração de poder com informações verificáveis, sem depender de promessa de socorro. Se Dominion estiver ativo, a proteção do monarca tem prioridade própria: planeje posição protegida, caminho alternativo e momento de retirada. Na regra histórica de recompensa de 50 vagas, um teto inicial de 200 passaria a 250 após uma eliminação válida; capacidade extra não entrega tropas automaticamente, exige produção e renda. [dominion] Se um rival acumula capacidade, observe se consegue preenchê-la antes de escolher enfrentamento; interromper economia ou reforços pode ser melhor que batalha direta."
      ],
      [
        "5. Final de jogo e revisão",
        "Quando restam poucos adversários, reavalie quem tem renda renovável, exército, espaço e condição de vitória mais próxima. Não confunda jogador silencioso com jogador fraco. Se todos os locais sagrados ou uma maravilha estão sob controle de rival e há cronômetro ativo, confira a regra da sala e avalie intervenção antes do prazo. [intro] Mapas de FFA receberam correções de pontes e geração de objetivos na série 17.0, como Snake River e Socotra. [previous] Verifique as posições reais em vez de presumir que o mapa garante passagem ou objetivo. Em revisão, registre primeira guerra, perdas de reposição, ameaça de terceiros, renda recuperada e momento em que mudou de alvo. O objetivo de treino é sobreviver com capacidade de decisão, sem pressupor que toda partida termina com eliminação do último inimigo."
      ]
    ],
    "decisions": [
      [
        "Sala sem Dominion",
        "Planejar pelas condições habilitadas",
        "Não procurar monarca inexistente"
      ],
      [
        "Monarca ameaçado em Dominion",
        "Priorizar saída protegida e visão",
        "Não arriscar eliminação por objetivo secundário"
      ],
      [
        "Dois vizinhos lutando",
        "Reconhecer e avaliar ganho sem abandonar defesa",
        "Não atacar cegamente o vencedor"
      ],
      [
        "Rival cresce sem oposição",
        "Verificar renda, força e prazo de vitória",
        "Não confundir população potencial com tropas prontas"
      ]
    ],
    "practice": [
      "Em sala personalizada, compare configuração de FFA padrão com Dominion, anotando condição terminal e indicador de capacidade, sem exigir DLC.",
      "Em treino com vários oponentes, reconheça dois vizinhos e trace uma saída segura antes da primeira guerra.",
      "Registre uma decisão de guerra ou adiamento, custo aproximado, ameaça de terceiros e condição de vitória; revise após a partida."
    ],
    "criterion": "Em duas partidas ou cenários de treino, identificar regras da sala, justificar uma guerra ou adiamento por evidência e preservar plano de retirada e reposição; se Dominion estiver habilitado, demonstrar proteção do monarca.",
    "quiz": [
      {
        "q": "FFA começou sem monarca.",
        "a": [
          "Assumir bug e desistir.",
          "Conferir condições de vitória e modo configurado.",
          "Procurar rei inimigo no mapa indefinidamente."
        ],
        "correct": 1,
        "why": [
          "FFA não implica Dominion.",
          "Identifica regra real.",
          "Pode desperdiçar toda abertura."
        ]
      },
      {
        "q": "No Dominion histórico, o rival ganha 50 vagas.",
        "a": [
          "Ele recebeu automaticamente 50 tropas.",
          "Seu custo de reposição desapareceu.",
          "A capacidade aumentou; investigar renda e força efetiva."
        ],
        "correct": 2,
        "why": [
          "Capacidade não é exército.",
          "Ainda há custos e filas.",
          "Separa potencial de prontidão."
        ]
      },
      {
        "q": "Você vence guerra longa, mas um terceiro entra na sua base.",
        "a": [
          "Reavaliar objetivo e preservar economia e retirada.",
          "Continuar cerco a qualquer custo.",
          "Ignorar porque ganhou a primeira luta."
        ],
        "correct": 0,
        "why": [
          "Responde à nova ameaça.",
          "Pode perder capacidade futura.",
          "FFA inclui outros adversários."
        ]
      }
    ],
    "refs": [
      "dominion",
      "events",
      "patch",
      "intro",
      "previous"
    ]
  }
};

/* Metadados de triagem de impacto v0.9.1; não alteram progresso. */
const balanceAudit={
  "patch": "17.1.12388",
  "reviewed": "02/12/2026",
  "source": "https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/",
  "mapNotes": {
    "Aberto": "Distribuição de ovelhas agora mais consistente junto ao início. Lobos dispersos removidos; covis em Ascension, Cliffside, Danube River, Golden Pit, Hideout e Fangs, com recompensa de 20 ouro por lobo. Não aplique contagem de ovelhas histórica como regra geral.",
    "Semifechado": "Altai tem uma linha grande e uma pequena de madeira por jogador e passagem maior entre penhascos; High View e Hill and Dale receberam correções de posicionamento, acessos e recursos. Reconheça os corredores efetivos.",
    "Fechado": "Gorge teve ajustes em florestas e agrupamento de recursos; Altai ganhou passagem maior entre penhascos. Glade recebeu correção de passagens em mata densa. Não dependa de fechamento presumido por uma geração anterior.",
    "Híbrido": "Baltic, Boulder Bay, Golden Heights e Himeyama receberam correções de acesso à água ou pesca. Projéteis dos navios de flechas 15% mais rápidos. Verifique a distribuição real e não trate o bônus como aumento de dano.",
    "Aquático": "Lake Side e Waterholes receberam ajustes na pesca profunda; Thickets e Himeyama em construção de docas. Navios de flechas: projéteis +15% de velocidade; navios explosivos agrupados voltam a atacar diretamente. Revise controle e escolta, não invente novo triângulo naval.",
    "Recursos disputados": "Wasteland: mina inicial de 4000 ouro, outra de 4000 adicionada por jogador fora da área inicial; florestas iniciais 2–3 tiles mais distantes e locais sagrados 10–20 tiles mais separados. Hidden Valley ganhou terceiro arbusto de bagas por jogador. Waterlanes e Mountain Lakes receberam correções de depósitos. Planeje transição e visão mais cedo."
  },
  "lessonNotes": {
    "0": "Forest Lords está disponível no jogo base, solo/co-op; matchmaking e metaprogressão do Crucible completo exigem DLC compatível. Pausa com comandos agora disponível no single-player. Replays de versões anteriores podem não carregar.",
    "1": "Distribuição de ovelhas e lobos mudou; reconfirme rotas de scout, caça e recursos. Ovelhas mais previsíveis perto do início não garantem quantidade fixa.",
    "3": "Aberturas e tempos da série 17.0 são referências históricas. Salão do Conselho recebe desconto de 10% para todas as unidades; orçamento e tempo devem ser conferidos no cliente.",
    "5": "Observe ovelhas perto da base, covis e novas passagens; exploração continua necessária. A recompensa de covil é 20 ouro por lobo.",
    "11": "Forlorn Hope do HRE amplia raio de área; não confunda com aumento percentual de dano. Formação dispersa mudou distribuição de colunas.",
    "12": "Formação dispersa da infantaria tem mais colunas antes de outra linha; torres de muralha detectam furtividade e disfarce. Revise posição e visão.",
    "13": "Cervos carregados se deterioram a 1,2 alimento/s; isso não equivale à renda final de caça. Verifique transição de comida e ouro.",
    "16": "Mapas tiveram redistribuição de ovelhas, remoção de lobos dispersos e correções de recursos e posições; confira os seis manuais de mapas.",
    "19": "Replays e partidas observáveis de versões anteriores podem não carregar no 17.1. Registre eventos antes de atualizar; não declare replay verificado sem acesso."
  },
  "doctrineNotes": {
    "Dark Age Rush": "Ovelhas iniciais vikings reduzidas a três e Bondi mudou distribuição de custo. Reconheça a abertura; não repita timing pré-patch como garantia.",
    "Feudal Rush": "Tecnologia Steppe Lancers dos Keshiks passa à Feudal; Council Hall tem desconto de 10%. Reavalie primeira ameaça e orçamento.",
    "Feudal All-in": "Nova oferta Feudal mongol e custos vikings alteram janela; não conte com força pronta baseada em roteiro histórico.",
    "Tower Rush": "Recompensa mongol ao incendiar prédio corrigida; redistribuição de recursos altera alvos. Confirme posição e acesso.",
    "Fast Castle": "Forlorn Hope, Jin, Tughlaq e outras alterações de Castelos mudam decisões após avanço. Custo e tempo de prontidão devem ser distinguidos.",
    "2TC Boom": "Menos ovelhas iniciais vikings e mudança de gado escocês exigem recalcular alimento. Jin e Chineses têm alterações de trabalhadores ou impostos.",
    "Fast Imperial": "Red Palace perde armamento concedido após destruição; tecnologias e bônus vikings mudaram. Confira o benefício realmente ativo.",
    "Turtle": "Torres de muralha detectam furtividade/disfarce. Déli/Tughlaq: infantaria constrói muralha 50% mais devagar, desconto de pedra de 35% no marco correspondente.",
    "Raiding": "Tecnologia Steppe Lancers dos Keshiks na Feudal e recompensa mongol corrigida: proteja acesso e evite trocas longas. Carga de cavaleiros tem indicador de recarga.",
    "Timing Push": "Escolas otomanas e custos de tropas alterados; a chegada efetiva precisa ser medida em vez de copiar janela anterior.",
    "Attrition": "Vikings têm recompensa de morte Jylland alterada e Malianos veneno mais longo com mesmo dano total. Recalcule reposição.",
    "Containment": "Wasteland tem menos ouro inicial e depósitos externos adicionais; não presuma as mesmas rotas de negação.",
    "Map Domination": "Locais sagrados de Wasteland mais afastados; outros mapas receberam correções de geração. Observe objetivo real.",
    "Trade Boom": "Franceses: opções de recurso passam ao mercado/doca e são globais; não tente ajustar cada mercador. Navios de peregrinos templários mais lentos."
  }
};

/* v0.9.1.1: fonte histórica e alinhamento aos temas reais das lições. */
crisisDeepSources.steppeHistory=["Notas oficiais 7.0.5861: tecnologia dos Keshiks (histórico)","https://www.ageofempires.com/news/age-of-empires-iv-season-five-update-7-0-5861/"];
for(const n of ['Cavalaria na economia','Tower rush'])crisisDeepGuides[n].refs.push('steppeHistory');
balanceAudit.lessonNotes[4]=balanceAudit.lessonNotes[11];delete balanceAudit.lessonNotes[11];balanceAudit.lessonNotes[1]+=' Cervos transportados deterioram a 1,2 alimento/s.';balanceAudit.lessonNotes[13]='Wasteland tem ouro inicial de 4000 e depósito externo adicional; confira acesso e reposição.';

/* v0.9.4: diagnóstico de treino, sem alterar as respostas corretas ou chaves existentes. */
const tacticalFeedback=[
  {
    "id": 0,
    "skill": "Informação e reconhecimento",
    "lesson": 5,
    "why": [
      "Investigar protege a janela de expansão: descubra se pode ameaçar construtores sem ser interceptado e conserve uma saída.",
      "O TC principal oferece guarnição e defesa; você ignora o investimento exposto e pode perder tropas sem atrasar a expansão.",
      "Esperar a Imperial entrega tempo para o segundo TC produzir aldeões. Se não houver alvo seguro, mantenha visão e converta sua força em controle de recursos."
    ]
  },
  {
    "id": 1,
    "skill": "Composição e armadura",
    "lesson": 4,
    "why": [
      "Arcos comuns perdem eficiência contra armadura pesada; aumentar a quantidade sem mudar a resposta pode ampliar o desperdício.",
      "Preserve os arcos, descubra a escolta inimiga e escolha uma frente ou avanço seguro. Besteiros respondem a pesados quando disponíveis.",
      "Atacar TC para forçar luta acrescenta defesa estrutural à vantagem de armadura rival. Escolha posição segura e não provoque uma troca que já parece desfavorável."
    ]
  },
  {
    "id": 2,
    "skill": "Defesa e recuperação",
    "lesson": 7,
    "why": [
      "Sem saber a escolta, enviar todos os aldeões expõe a economia. Negue construção apenas quando a superioridade local e a retirada forem viáveis.",
      "Parar o TC amplia o dano econômico da torre. Realocar mineiros ou proteger outra fonte pode permitir produção e recuperação.",
      "Verifique a escolta; se não puder negar a torre, preserve trabalhadores e procure ouro alternativo. Retome o objetivo após produzir força suficiente."
    ]
  },
  {
    "id": 3,
    "skill": "Defesa e recuperação",
    "lesson": 7,
    "why": [
      "Distribuir proteção e visão limita incursões simultâneas sem entregar seus arcos. Reúna a força se uma ameaça principal surgir.",
      "Lanças são mais lentas do que a cavalaria que perseguem. Mover todas deixa o outro recurso livre e expõe a retaguarda.",
      "Investir no marco agora consome recursos para defesa. Sobreviva à incursão e só avance quando houver proteção suficiente."
    ]
  },
  {
    "id": 4,
    "skill": "Composição e armadura",
    "lesson": 4,
    "why": [
      "Dezoito contra dez não informa custo, vida, armadura ou bônus. Você pode aceitar uma troca desvantajosa só por contar unidades.",
      "Avalie classes, investimento e proteção. Escolha counters e posição antes do combate, não uma proporção universal.",
      "Grupos isolados facilitam derrotas locais e comprometem a proteção. Divida a força apenas se houver objetivo, visão e capacidade de reunir novamente."
    ]
  },
  {
    "id": 5,
    "skill": "Composição e armadura",
    "lesson": 4,
    "why": [
      "Cavaleiros podem encontrar Bondi ou outras lanças preparadas. Identifique anticavalaria antes de gastar todos os recursos em montados.",
      "Infantaria Viking inclui unidades de classes e armaduras distintas. Arcos podem funcionar contra leves, mas não resolvem automaticamente uma frente blindada.",
      "Inspecione classe e melhorias; use alcance contra leves e prepare antipesados conforme a era. Lanças inimigas também condicionam seu uso de cavalaria."
    ]
  },
  {
    "id": 6,
    "skill": "Defesa e recuperação",
    "lesson": 7,
    "why": [
      "Proteger a economia permite repor a força. Separe defesa só quando ela for suficiente; do contrário, recue com os arcos protegidos.",
      "Continuar sem defesa pode custar trabalhadores, renda e a próxima reposição. Só mantenha pressão se houver proteção local suficiente.",
      "Arcos longos não conseguem perseguir cavaleiros com segurança. Coloque lanças nas rotas de acesso e preserve a posição de disparo."
    ]
  },
  {
    "id": 7,
    "skill": "Composição e armadura",
    "lesson": 4,
    "why": [
      "Lanceiros isolados são vulneráveis a flechas e não fecham distância com eficiência. Preserve lanças necessárias para proteger contra montados.",
      "Cavalaria leve pode fechar distância quando há poucas lanças; confirme terreno e reforços antes da carga. Acrescente apoio conforme a composição.",
      "Trabuquetes são cerco estrutural, não resposta primária a arqueiros em massa. Use uma força capaz de alcançar ou dispersar a retaguarda."
    ]
  },
  {
    "id": 8,
    "skill": "Economia e investimento",
    "lesson": 11,
    "why": [
      "Segundo TC longe da proteção expõe construtores e investimento. A expansão não compensa se perder a economia antes do retorno.",
      "Parar toda a produção deixa você sem aldeões e defesa durante a ameaça. Redirecione recursos para o que impede a derrota imediata.",
      "Adiar expansão compra capacidade defensiva. Reavalie após obter visão, segurança de construção e renda suficiente para manter os TCs."
    ]
  },
  {
    "id": 9,
    "skill": "Reposição e objetivos",
    "lesson": 15,
    "why": [
      "Reative filas, reúna reforços e use visão para escolher objetivo que pode sustentar. Vitória tática não basta sem continuidade.",
      "A pausa entrega ao rival a chance de repor tropas. Use o intervalo para restabelecer produção e investigar o próximo alvo.",
      "Casas resolvem bloqueio populacional, não todos os gargalos. Verifique fila, renda, população e posição antes de gastar o excedente."
    ]
  },
  {
    "id": 10,
    "skill": "Informação e reconhecimento",
    "lesson": 9,
    "why": [
      "Atacar o primeiro jogador visível pode prolongar uma guerra que favorece quem cresce livremente. Compare ameaças e custo de intervir.",
      "Observar o terceiro e manter defesa permite escolher alvo pelo efeito na sua posição relativa, respeitando as regras da sala.",
      "Desativar scout reduz informação sobre crescimento e mobilidade dos rivais. Faça exploração segura para evitar decisões baseadas apenas no último combate."
    ]
  },
  {
    "id": 11,
    "skill": "Reposição e objetivos",
    "lesson": 14,
    "why": [
      "Arcos longos não são cerco estrutural eficiente. Disparar indefinidamente consome tempo e permite reposição defensiva.",
      "Entrar no alcance sem capacidade de romper a posição oferece perdas sem objetivo. Mantenha saída e prepare a ferramenta adequada.",
      "Escolha cerco disponível na era, proteja com composição compatível e mantenha reposição. Se perder escolta, recue em vez de comprar equipamento isolado."
    ]
  }
];
function normalizeTactical(raw){
  const result={};
  if(!raw||typeof raw!=="object"||Array.isArray(raw))return result;
  for(const t of tacticalFeedback){
    const row=raw[t.id];
    if(!row||!Array.isArray(row.first)||row.first.length===0)continue;
    const first=row.first.filter(i=>Number.isInteger(i)&&i>=0&&i<t.why.length).slice(-20);
    if(first.length)result[t.id]={first};
  }
  return result;
}
function recordTactical(raw,id,answer){
  const result=normalizeTactical(raw);
  if(!Number.isInteger(id)||!tacticalFeedback[id]||!Number.isInteger(answer)||answer<0||answer>=tacticalFeedback[id].why.length)return result;
  result[id]={first:[...(result[id]?.first||[]),answer].slice(-20)};
  return result;
}
function tacticalDiagnosis(raw,cases){
  const history=normalizeTactical(raw),groups={};
  for(const t of tacticalFeedback){
    const first=history[t.id]?.first||[];
    const g=groups[t.skill]??={skill:t.skill,n:0,correct:0,cases:0,misses:[]};
    if(first.length)g.cases++;
    g.n+=first.length;g.correct+=first.filter(a=>a===cases[t.id][3]).length;
    const errors=first.filter(a=>a!==cases[t.id][3]).length;
    if(errors)g.misses.push({id:t.id,lesson:t.lesson,errors,n:first.length});
  }
  return Object.values(groups).map(g=>({...g,errors:g.n-g.correct,misses:g.misses.sort((a,b)=>b.errors-a.errors||a.id-b.id)}));
}
function buildDiagnosis(raw){
  const entries=(Array.isArray(raw)?raw:[]).filter(a=>a&&typeof a.f==="string"&&/^\d{1,2}:[0-5]\d$/.test(a.f)&&Number.isSafeInteger(a.i)&&a.i>=0&&Number.isSafeInteger(a.l)&&a.l>=0).slice(-3);
  const seconds=f=>{const [m,s]=f.split(":").map(Number);return m*60+s};
  const last=entries.at(-1),prev=entries.at(-2);
  return {entries,last:last||null,delta:prev?{feudal:seconds(last.f)-seconds(prev.f),idle:last.i-prev.i,loss:last.l-prev.l}:null};
}

/* v0.9.5: evidências autodeclaradas, sem homologação de jogo. */
const practiceProtocols=[
  {
    "id": "opening",
    "title": "Abertura inglesa",
    "lesson": 3,
    "enemy": null,
    "setup": "Ingleses, 1v1 terrestre, era e recursos iniciais padrão. Repita três vezes até 7:00 contra IA da mesma dificuldade, mantendo mapa e semente quando possível.",
    "steps": [
      "Inicie o relógio com a partida e mantenha fila do TC, casas e coleta.",
      "Anote Feudal e primeira força; se não avançar, não invente horário.",
      "Revise a primeira interrupção e teste uma correção na repetição."
    ],
    "metrics": [
      [
        "Ociosidade acumulada do TC até 7:00",
        "s"
      ],
      [
        "Aldeões vivos em 7:00",
        "unidades"
      ]
    ],
    "criterion": "Três tentativas comparáveis; reduzir ociosidade sem sacrificar trabalhadores. Velocidade isolada não comprova domínio.",
    "confound": "Registre causas de interrupção, ataques e bloqueios de população."
  },
  {
    "id": "defense",
    "title": "Defesa e recuperação",
    "lesson": 7,
    "enemy": null,
    "setup": "Ingleses em 1v1 terrestre; observe uma incursão montada real, sem sabotar sua economia.",
    "steps": [
      "Identifique classe, minuto e recursos ameaçados.",
      "Retire coletores em risco e posicione proteção.",
      "Anote retorno à coleta após a ameaça sair; se não ocorrer, marque inconclusivo."
    ],
    "metrics": [
      [
        "Aldeões perdidos durante a incursão",
        "unidades"
      ],
      [
        "Tempo do alerta ao retorno à coleta",
        "s"
      ]
    ],
    "criterion": "Compare perdas e recuperação entre duas incursões semelhantes; justifique retirada e proteção.",
    "confound": "Composição, tamanho, localização e duração da ameaça alteram o resultado."
  },
  {
    "id": "combat",
    "title": "Combate de duas linhas",
    "lesson": 4,
    "enemy": null,
    "setup": "Ingleses em mapa terrestre, com lanças e arcos. Observe uma luta real ou trecho de replay.",
    "steps": [
      "Registre as duas composições antes do contato e separe grupos.",
      "Proteja arcos e escolha engajar ou recuar conforme a posição.",
      "Conte arcos iniciais e perdas do grupo original, sem incluir reforços."
    ],
    "metrics": [
      [
        "Arcos originais antes da luta",
        "unidades"
      ],
      [
        "Arcos originais perdidos",
        "unidades"
      ]
    ],
    "criterion": "Justifique a escolha com classe, posição e proteção; compare frações de perdas em duas lutas semelhantes.",
    "confound": "Preservar tropas não garante ganhar o objetivo; anote o efeito territorial."
  },
  {
    "id": "abbasid",
    "title": "Confronto: Dinastia Abássida",
    "lesson": 5,
    "enemy": "Dinastia Abássida",
    "setup": "Ingleses contra Abássidas; observe expansão de segundo TC, se ocorrer.",
    "steps": [
      "Confirme construção e escolta; mineração sozinha não comprova expansão.",
      "Escolha recurso acessível ou retirada, sem insistir no TC guarnecido.",
      "Durante 120 s após confirmar expansão, conte suas perdas e trabalhadores inimigos distintos claramente afastados da coleta."
    ],
    "metrics": [
      [
        "Tropas próprias perdidas em 120 s",
        "unidades"
      ],
      [
        "Trabalhadores inimigos distintos afastados da coleta",
        "unidades"
      ]
    ],
    "criterion": "Justifique seleção de alvo sustentável e compare duas observações semelhantes.",
    "confound": "Sem visão dos trabalhadores, não invente quantidade; marque inconclusivo."
  },
  {
    "id": "macedonian",
    "title": "Confronto: Dinastia Macedônica",
    "lesson": 4,
    "enemy": "Dinastia Macedônica",
    "setup": "Ingleses contra Macedônicos; observe Guardas ou outra frente pesada identificada.",
    "steps": [
      "Confirme armadura e escolta; anote instante de identificação.",
      "Escolha defesa, retirada ou transição adequada.",
      "Registre instante da resposta pronta e perdas no intervalo."
    ],
    "metrics": [
      [
        "Tempo da identificação à resposta pronta",
        "s"
      ],
      [
        "Tropas próprias perdidas no intervalo",
        "unidades"
      ]
    ],
    "criterion": "Justifique adaptação à armadura em duas observações comparáveis; não exija Castelos em todo jogo.",
    "confound": "Resposta útil pode ser recuo, defesa ou antipesados; anote qual ocorreu."
  },
  {
    "id": "mongol",
    "title": "Confronto: Mongóis",
    "lesson": 7,
    "enemy": "Mongóis",
    "setup": "Ingleses contra Mongóis; observe torre avançada ou primeira incursão.",
    "steps": [
      "Identifique construtor e escolta ou cavalaria.",
      "Defenda se seguro; senão preserve coletores e procure fonte alternativa.",
      "Conte perdas e ociosidade do TC nos 120 s após reconhecimento."
    ],
    "metrics": [
      [
        "Aldeões perdidos em 120 s",
        "unidades"
      ],
      [
        "TC ocioso na janela de 120 s",
        "s"
      ]
    ],
    "criterion": "Mantenha capacidade econômica e justifique defender ou realocar; repita sob ameaça comparável.",
    "confound": "Não combine amostras de torre e incursão montada como se fossem a mesma situação."
  },
  {
    "id": "golden",
    "title": "Confronto: Horda Dourada",
    "lesson": 7,
    "enemy": "Horda Dourada",
    "setup": "Ingleses contra Horda Dourada; observe pressão em duas rotas. Uma única rota é inconclusiva para este protocolo.",
    "steps": [
      "Identifique rotas e recursos ameaçados, não apenas Khan.",
      "Aloque defesa local e proteja trabalhadores e retaguarda.",
      "Nos 120 s após identificar a segunda rota, conte perdas e tipos de recurso cuja coleta parou por 30 s ou mais."
    ],
    "metrics": [
      [
        "Aldeões perdidos em 120 s",
        "unidades"
      ],
      [
        "Tipos de recurso com coleta interrompida por 30 s ou mais",
        "tipos"
      ]
    ],
    "criterion": "Justifique distribuição de defesa e retorno à coleta em duas observações semelhantes.",
    "confound": "O segundo indicador vai de zero a quatro; não mede quantidade de recursos perdida."
  },
  {
    "id": "dragon",
    "title": "Confronto: Ordem do Dragão",
    "lesson": 4,
    "enemy": "Ordem do Dragão",
    "setup": "Ingleses contra Ordem do Dragão; observe frente pesada dourada em uma troca real.",
    "steps": [
      "Registre classes, armadura e melhorias conhecidas.",
      "Escolha contato ou recuo com objetivo explícito.",
      "Conte tropas originais antes da troca e perdidas, sem reforços posteriores."
    ],
    "metrics": [
      [
        "Tropas próprias originais",
        "unidades"
      ],
      [
        "Tropas próprias originais perdidas",
        "unidades"
      ]
    ],
    "criterion": "Explique se composição e posicionamento atenderam ao objetivo; repita em condições comparáveis.",
    "confound": "Fração perdida não representa equivalência de custo nem superioridade universal."
  },
  {
    "id": "viking",
    "title": "Confronto: Vikings",
    "lesson": 4,
    "enemy": "Vikings",
    "setup": "Ingleses contra Vikings; observe mudança de infantaria leve para pesada ou proteção de bosque.",
    "steps": [
      "Identifique unidades visíveis e instante da mudança.",
      "Adapte composição ou posição e preserve a força; investigue bosque se seguro.",
      "Anote tempo até adaptação executada e perdas nesse intervalo."
    ],
    "metrics": [
      [
        "Tempo da mudança à adaptação executada",
        "s"
      ],
      [
        "Tropas próprias perdidas no intervalo",
        "unidades"
      ]
    ],
    "criterion": "Mostre adaptação à classe observada em duas situações semelhantes.",
    "confound": "Mudança de posição e produção antipesada são respostas diferentes; descreva qual usou."
  },
  {
    "id": "review",
    "title": "Revisão de replay ou anotação",
    "lesson": 19,
    "enemy": null,
    "setup": "Partida já jogada e tentativa posterior comparável; replay compatível ou anotação contemporânea.",
    "steps": [
      "Identifique primeira falha verificável e separe observação de hipótese.",
      "Escolha uma correção e mantenha a janela de observação.",
      "Compare a recorrência da mesma falha; se não ocorreu, não invente minuto."
    ],
    "metrics": [
      [
        "Instante da primeira falha desde início da partida",
        "s"
      ],
      [
        "Repetições da falha na janela definida",
        "ocorrências"
      ]
    ],
    "criterion": "Uma observação inicial e uma repetição; relacione correção à métrica sem inferir causalidade isolada.",
    "confound": "Se não houver falha, deixe instante vazio e explique a ausência; janela e definição precisam ser iguais."
  }
];
function practiceRun(raw){
 if(!raw||typeof raw!=="object"||Array.isArray(raw))return null;
 const p=practiceProtocols.find(x=>x.id===raw.protocol);if(!p)return null;
 const clean=(s,max)=>typeof s==="string"?s.trim().slice(0,max):"";
 const patch=clean(raw.patch,40),map=clean(raw.map,80),opponent=clean(raw.opponent,80),conditions=clean(raw.conditions,240),observation=clean(raw.observation,1000),correction=clean(raw.correction,500),reference=clean(raw.reference,150),date=clean(raw.date,10),source=raw.source,outcome=raw.outcome;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!patch||!map||!opponent||!conditions||observation.length<10||correction.length<5||!["live","replay"].includes(source)||!["observado","inconclusivo"].includes(outcome))return null;
 if(p.enemy&&opponent!==p.enemy||!Array.isArray(raw.values)||raw.values.length!==2)return null;
 const values=raw.values.map(x=>x===null||x===""?null:typeof x==="number"&&Number.isSafeInteger(x)&&x>=0?x:NaN);
 if(values.some(Number.isNaN)||outcome==="observado"&&values.some(x=>x===null)&&p.id!=="review")return null;
 if(p.id==="review"&&outcome==="observado"&&(values[1]===null||values[1]>0&&values[0]===null))return null;
 if(["combat","dragon"].includes(p.id)&&values[0]!==null&&values[1]!==null&&(values[0]===0||values[1]>values[0]))return null;
 if(p.id==="mongol"&&values[1]!==null&&values[1]>120||p.id==="golden"&&values[1]!==null&&values[1]>4||p.id==="opening"&&values[0]!==null&&values[0]>420)return null;
 return {protocol:p.id,date,patch,map,opponent,conditions,source,outcome,values,observation,correction,reference};
}
function practiceHistory(raw){return (Array.isArray(raw)?raw:[]).map(practiceRun).filter(Boolean)}
function practiceComparison(raw,protocol){
 const entries=practiceHistory(raw).filter(x=>x.protocol===protocol),last=entries.at(-1);
 if(!last||last.outcome!=="observado")return null;
 const previous=entries.slice(0,-1).filter(x=>x.outcome==="observado"&&["patch","map","opponent","conditions","source"].every(k=>x[k]===last[k])).at(-1);
 return previous?{last,previous,delta:last.values.map((x,i)=>x===null||previous.values[i]===null?null:x-previous.values[i])}:null;
}
