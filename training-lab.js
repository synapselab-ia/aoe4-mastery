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
