/* Planos direcionais editoriais, não resultados empíricos. Revisão: 30/11/2026, patch de referência 17.0.12260. */
const matchupPlans = {
  "Ingleses": {
    "Dinastia Abássida": [
      "Salão do Conselho; arcos longos com lanceiros se houver montados.",
      "Pressione construtores do segundo TC ou ouro fora da cobertura; não mergulhe no TC.",
      "Se a expansão terminou, controle alimento externo e faça arietes apenas com superioridade; besteiros contra armadura."
    ],
    "Dinastia Macedônica": [
      "Salão do Conselho; mantenha comida e ouro disponíveis para transição.",
      "Ameace mineradores com arcos longos; se surgir infantaria blindada, pare de aumentar cegamente a massa de arcos.",
      "Castelos com besteiros e linha de frente; trabuquetes se a defesa impedir acesso ao ouro."
    ],
    "Mongóis": [
      "Feudal com quartel antecipado se houver torre avançada.",
      "Lanceiros guardam ouro e madeira, arcos longos atacam Mangudai expostos; não persiga.",
      "Pressione Ovoo ou comércio quando houver visão; use rede defensiva para proteger reforços."
    ],
    "Horda Dourada": [
      "Salão do Conselho + quartel; não saia sem proteção contra cavalaria.",
      "Arcos longos eliminam apoio leve, lanças cobrem aproximações; evite lutar sob postos inimigos.",
      "Besteiros e lanças contra montados pesados; cerco protegido para remover postos."
    ],
    "Ordem do Dragão": [
      "Salão do Conselho; scout determina a primeira unidade inimiga.",
      "Use alcance contra unidades leves e concentração de fogo, não force arcos contra homens de armas dourados.",
      "Besteiros e linha de frente, dispute relíquias e retire tropas antes de trocas desfavoráveis."
    ],
    "Vikings": [
      "Salão do Conselho; prepare quartel se houver ameaça montada.",
      "Arcos longos atacam infantaria leve isolada; não ofereça sua linha de frente a Berserkers sem investigar armadura.",
      "Besteiros contra blindados, lanças contra Jylland Knights, manganelas contra massas à distância."
    ]
  },
  "Franceses": {
    "Dinastia Abássida": [
      "Escola de Cavalaria; primeiro cavaleiro explora segundo TC e ouro.",
      "Cavaleiros ameaçam coletores enquanto arqueiros eliminam lanceiros; evite combater camelos sem apoio.",
      "Se não consegue penetrar, controle mapa com cavalaria e adicione besteiros ou cerco conforme armadura."
    ],
    "Dinastia Macedônica": [
      "Escola de Cavalaria; reserve madeira para arqueiros.",
      "Ataque mineradores e depósitos acessíveis; não carregue contra Varangianos protegidos por lanças.",
      "Use mobilidade para negar reforços, besteiros contra blindados e cerco para posições fortificadas."
    ],
    "Mongóis": [
      "Escola de Cavalaria ou quartel primeiro se houver pressão na primeira era.",
      "Proteja ouro; use cavaleiros contra unidades isoladas, arqueiros contra Mangudai e lanças, sem perseguir indefinidamente.",
      "Ataque comércio e Ovoo com grupos móveis; mantenha defesa contra contra-incursões."
    ],
    "Horda Dourada": [
      "Escola de Cavalaria e quartel se confirmar cavalaria inimiga.",
      "Não duela cavaleiro contra massa de montados sem apoio; use lanças e ataque áreas fora dos postos.",
      "Besteiros com cavaleiros para flanquear e cerco contra rede fortificada."
    ],
    "Ordem do Dragão": [
      "Escola de Cavalaria; identifique se ele abre quartel ou estábulo.",
      "Cavaleiros ameaçam coletores, não lanceiros dourados; arqueiros removem infantaria leve se a troca for favorável.",
      "Besteiros contra homens de armas ou cavaleiros dourados; procure múltiplos alvos, não batalha única."
    ],
    "Vikings": [
      "Escola de Cavalaria; arquearia cedo se houver Bondi.",
      "Use arqueiros contra lanceiros leves e cavaleiros para atacar áreas sem cobertura; evite cargas na parede de lanças.",
      "Combine besteiros contra armadura, cavalaria móvel e lanças contra Jylland Knights."
    ]
  },
  "Sacro Império Romano": {
    "Dinastia Abássida": [
      "Aachen cobre alimento e ouro; mantenha quartel para ameaça inicial.",
      "Se confirmar boom, dispute relíquias com avanço seguro ou pressione com infantaria em vez de segundo TC automático.",
      "Use renda de relíquias para produzir homens de armas, besteiros e cerco; ataque recursos fora da defesa."
    ],
    "Dinastia Macedônica": [
      "Aachen e defesa mínima; não force Castelos contra ofensiva em curso.",
      "Proteja economia inspirada; lanceiros contra cavaleiros e infantaria pesada apenas em luta favorável.",
      "Besteiros contra Varangianos blindados e relíquias para sustentar reposição; evite duelo de upgrades sem economia."
    ],
    "Mongóis": [
      "Proteja prelado e ouro; quartel cedo se houver torre.",
      "Use lanceiros perto dos coletores, arqueiros contra ameaças leves; realoque ouro se necessário.",
      "Castelos seguro, relíquias e forças de reposição; ataque comércio sem abandonar base."
    ],
    "Horda Dourada": [
      "Aachen em recursos seguros; quartel antes de avançar se cavalaria ameaçar.",
      "Lanceiros guardam economia inspirada; não persiga montados com homens de armas.",
      "Use besteiros e lanças, proteja prelados e cerco ao remover postos; dispute relíquias."
    ],
    "Ordem do Dragão": [
      "Aachen para vantagem econômica; scout vigia avanço e produção dourada.",
      "Não aceite duelo de infantaria pelo número; mantenha lanças contra montados e pressão sobre ouro.",
      "Dispute relíquias com prelado protegido, use besteiros e Landsknechte protegidos contra grupos adequados."
    ],
    "Vikings": [
      "Aachen com defesa e scout atento a infantaria precoce.",
      "Homens de armas podem servir de linha, mas evite troca ruim com habilidades inimigas; arco contra leves.",
      "Besteiros atrás de linha pesada, lanças contra cavalaria, Landsknechte apenas com proteção."
    ]
  },
  "Otomanos": {
    "Dinastia Abássida": [
      "Escola militar se segura, produção paga e arqueiros na Feudal.",
      "Sipahis ameaçam coleta; arqueiros e lanças sustentam pressão contra expansão e camelos conforme tipo.",
      "Mantenha escolas produtivas e prepare cerco para impedir boom; janízaros se houver montados."
    ],
    "Dinastia Macedônica": [
      "Escolas não devem atrasar defesa; arqueiros e quartel conforme scout.",
      "Sipahis atacam mineração exposta, mas não varangianos protegidos; não desperdice massa de arqueiros em blindados.",
      "Besteiros contra infantaria pesada, Mehter protegido e cerco para quebrar defesa."
    ],
    "Mongóis": [
      "Se tower rush provável, quartel e tropas pagas antes de mais escolas.",
      "Lanceiros defendem mineração; arqueiros ameaçam Mangudai e Sipahis flanqueiam apoio exposto.",
      "Pressione comércio com Sipahis; janízaros protegidos contra montados e cerco contra estruturas."
    ],
    "Horda Dourada": [
      "Escola militar com lanças quando houver montados; mantenha produção paga.",
      "Defenda coletores e use Sipahis para atacar rotas fora dos postos; arcos contra apoio leve.",
      "Janízaros com linha de frente e besteiros se necessário; bombardas protegidas na Imperial."
    ],
    "Ordem do Dragão": [
      "Escolhas militares conforme composição dourada, não só unidades gratuitas.",
      "Evite sacrificar Sipahis em lanças douradas; pressione coletores e aumente produção.",
      "Besteiros, janízaros contra montados e cerco protegido; ganhe na reposição."
    ],
    "Vikings": [
      "Produção paga e gratuita de arqueiros e lanças conforme scout.",
      "Sipahis atacam unidades leves à distância expostas, não a parede Bondi; arqueiros contra infantaria leve.",
      "Besteiros contra blindados, janízaros contra Jylland Knights e manganelas contra massas."
    ]
  },
  "Dinastia Abássida": {
    "Dinastia Abássida": [
      "Escolha ala conforme ameaça; espelho econômico exige scouting de pedra.",
      "Se ambos expandem, compare segurança e tempo de retorno; pressão com arqueiros e lanças pode negar recursos externos.",
      "Use Idade de Ouro para reposição, camelos situacionais e cerco; controle ouro antes de expandir novamente."
    ],
    "Dinastia Macedônica": [
      "Escolha ala militar ou econômica com defesa adequada.",
      "Pressione ouro e pedra com forças leves se seguro, sem lutar contra blindados com arcos comuns.",
      "Besteiros e linha de frente, use bônus econômico para repor perdas; camelos se houver montados."
    ],
    "Mongóis": [
      "Casa da Sabedoria com avanço; não faça segundo TC cego.",
      "Quartel contra montados; arqueiros contra ameaças leves; realoque coleta ameaçada por torres.",
      "Retome expansão após defesa; ameace comércio e mantenha posições com lanças e besteiros."
    ],
    "Horda Dourada": [
      "Ala escolhida por segurança; produção anticavalaria antes de expansão.",
      "Lanceiros e camelos apropriados ameaçam montados, arqueiros contra apoio leve; proteja novos TCs.",
      "Besteiros e camelos especializados conforme composição; cerco contra postos, preserve comércio próprio."
    ],
    "Ordem do Dragão": [
      "Ala econômica se segura ou militar para defesa; identifique blindagem dourada.",
      "Arqueiros contra leves, lanças contra montados; evite camelos apenas por serem exclusivos.",
      "Besteiros contra armadura e reposição de economia expandida; cerco quando houver vantagem."
    ],
    "Vikings": [
      "Casa da Sabedoria e produção sem boom desprotegido.",
      "Arqueiros contra Bondi ou outros leves; proteja-os com lanças se houver montados.",
      "Besteiros contra infantaria blindada; camelos situacionais contra Jylland Knights e cerco."
    ]
  },
  "Rus": {
    "Dinastia Abássida": [
      "Use scout para fauna e recursos, avance com plano de pressão montada.",
      "Cavaleiros ameaçam construtores de TC, arqueiros removem lanças; controle caça.",
      "Converta economia de cabanas e mapa em reforços; besteiros e cerco contra expansão protegida."
    ],
    "Dinastia Macedônica": [
      "Abertura de cavalaria se economia permite, scout identifica mineração e marco.",
      "Incursões contra ouro e pedra; não aceite combate montado contra lanças.",
      "Besteiros contra armadura e Streltsy na Imperial protegidos; controle fontes externas."
    ],
    "Mongóis": [
      "Explore fauna sem perder ouro de vista; quartel se houver torre.",
      "Lanceiros protegem coletores; cavaleiros ameaçam Ovoo e rotas sem perseguir Mangudai.",
      "Use mobilidade para atacar comércio e besteiros contra Keshiks; preserve visão."
    ],
    "Horda Dourada": [
      "Cavalaria com quartel quando identificar postos e estábulos.",
      "Ataque recursos fora da rede; lanças e arqueiros complementam os cavaleiros.",
      "Besteiros e lanças contra montados pesados; Streltsy com proteção e cerco para postos."
    ],
    "Ordem do Dragão": [
      "Scout revela tipo dourado; prepare cavaleiros para incursões, não duelo.",
      "Ataque coleta e evite grupos de lanças; arqueiros apenas contra alvos adequados.",
      "Besteiros contra unidades douradas blindadas, Streltsy protegidos e controle de recursos."
    ],
    "Vikings": [
      "Cavalaria móvel e arquearia se houver Bondi.",
      "Arqueiros atacam lanças leves e cavaleiros ameaçam economia em outra rota.",
      "Besteiros contra armadura, lanças contra Jylland Knights; Streltsy protegidos no fim."
    ]
  },
  "Mongóis": {
    "Dinastia Abássida": [
      "Ovoo e produção cedo; planeje pressão ou Feudal conforme posição.",
      "Ameace pedra e madeira antes da conclusão do TC; Keshiks evitam camelos e lanças protegidas.",
      "Mude alvo se a expansão estabilizar; comércio seguro, besteiros e cerco sustentam pressão."
    ],
    "Dinastia Macedônica": [
      "Ovoo e produção móvel; scout identifica marco e mineração.",
      "Keshiks ou Mangudai atacam coletores expostos, não infantaria pesada com escolta.",
      "Besteiros contra blindados; aproveite mobilidade para negar reforços e comércio."
    ],
    "Mongóis": [
      "Espelho: localize Ovoo e construções avançadas antes de se comprometer.",
      "Lanças locais e arqueiros contra Mangudai; use Keshiks para ameaçar economia desprotegida.",
      "Dispute comércio e recursos, preserve mobilidade e não force batalhas simétricas sem vantagem."
    ],
    "Horda Dourada": [
      "Ovoo; produza lanças cedo se detectar montados.",
      "Use mobilidade para evitar zonas de postos; ataque rotas de coleta ou comércio fora de cobertura.",
      "Besteiros com lanças e cerco contra postos; realoque produção ameaçada."
    ],
    "Ordem do Dragão": [
      "Ovoo e pressão seletiva, preserve unidades em vez de aceitar confronto direto.",
      "Mangudai ou Keshiks ameaçam coleta onde não há defesa; não perca tropas contra dourados de alto dano.",
      "Besteiros contra armadura, comércio se seguro e múltiplos pontos de pressão."
    ],
    "Vikings": [
      "Ovoo e scout; arqueiros ou montados conforme tipo de infantaria.",
      "Use mobilidade contra recursos expostos, arqueiros contra leves, evite Bondi com cavalaria.",
      "Besteiros contra blindados, lanças contra Jylland Knights e ataques em rotas distintas."
    ]
  },
  "Chineses": {
    "Dinastia Abássida": [
      "Supervisione produção ou coleta; Song só se houver segurança.",
      "Se confirmar boom, escolha pressão de Zhuge Nu contra leves ou expansão defendida; não compre dinastia automaticamente.",
      "Use economia e infraestrutura para produzir besteiros e cerco; pólvora depois, controle ouro."
    ],
    "Dinastia Macedônica": [
      "Supervisão e defesa antes de investir em dinastia.",
      "Zhuge Nu contra leves apenas; contra blindados proteja recursos e avalie Castelos.",
      "Besteiros e linha de frente; pólvora e cerco com economia sustentada."
    ],
    "Mongóis": [
      "Scout vigia ouro e torre; quartel antes de Song se ameaçado.",
      "Lanças e arqueiros locais, supervisão acelera produção defensiva; não exponha oficiais.",
      "Após estabilizar, use economia e cerco para pressionar Ovoo ou comércio; preserve defesa móvel."
    ],
    "Horda Dourada": [
      "Quartel e supervisão antes de expansão desprotegida.",
      "Lanças defendem coletores, Zhuge Nu contra apoio leve; evite postos fortificados.",
      "Besteiros, lanças e cerco protegido; pólvora quando acessível."
    ],
    "Ordem do Dragão": [
      "Supervisione economia e investigue tipo dourado antes de Song.",
      "Evite investir Zhuge Nu contra homens de armas; defenda coleta e use pressão onde leve.",
      "Besteiros com linha de frente e produção supervisionada; cerco e pólvora no fim."
    ],
    "Vikings": [
      "Prepare quartel e arquearia, Song apenas se seguro.",
      "Zhuge Nu contra leves; não deixe Berserkers atingir a retaguarda; lanças se houver cavalaria.",
      "Besteiros e manganelas contra alvos apropriados, proteção à distância e cerco."
    ]
  },
  "Sultanato de Déli": {
    "Dinastia Abássida": [
      "Mesquita e pesquisas cedo, eruditos e produção para disputar locais sagrados.",
      "Pressione segundo TC quando houver força; capture locais sagrados se o rival investiu em economia.",
      "Defenda objetivos com melhorias concluídas, besteiros e cerco contra fortificações."
    ],
    "Dinastia Macedônica": [
      "Mesquita e pesquisas; prepare produção antes de avançar.",
      "Conteste locais sagrados e ameace mineração quando seguro; não force arqueiros contra blindados.",
      "Besteiros com linha de frente, eruditos protegidos; elefantes só com composição e economia."
    ],
    "Mongóis": [
      "Mesquita e quartel se scout indicar torre ou montados.",
      "Proteja eruditos e recursos, arqueiros contra Mangudai; não se disperse cedo demais.",
      "Capture locais após estabilizar; pressione comércio, use besteiros e lanças contra montados."
    ],
    "Horda Dourada": [
      "Mesquita e lanças para defender coleta antes de disputar locais.",
      "Defenda objetivos com força concentrada e arqueiros contra apoio leve; evite postos protegidos.",
      "Besteiros, lanças e cerco para contestar rede de postos; elefantes apenas com suporte."
    ],
    "Ordem do Dragão": [
      "Pesquisas e produção conforme unidades douradas.",
      "Evite enfrentar elite com tipos errados; pressione objetivos quando força estiver pronta.",
      "Use besteiros, melhorias concluídas e eruditos protegidos; negue relíquias e locais."
    ],
    "Vikings": [
      "Pesquisas e arqueiros/lanceiros conforme scout; não exponha eruditos.",
      "Ataque leves com arqueiros, controle locais e evite confrontos ruins contra Berserkers.",
      "Besteiros contra blindados, lanças contra cavalaria, cerco protegido."
    ]
  },
  "Malianos": {
    "Dinastia Abássida": [
      "Mina a céu aberto defendida; avance antes de investir em todo o gado.",
      "Sofá ameaça coleta e expansão, arqueiros contra lanças; Musofadi conforme blindagem.",
      "Use renda passiva para manter produção, cerco contra TC protegido e disputa de recursos."
    ],
    "Dinastia Macedônica": [
      "Mina e produção; scout confirma infantaria ou cavalaria.",
      "Musofadi contra blindados quando adequados, Donso contra montados; ameace ouro exposto com Sofá.",
      "Combine counters especializados e renda passiva, cerco para posições defensivas."
    ],
    "Mongóis": [
      "Proteja mina e madeira; Donso se houver pressão montada.",
      "Arqueiros contra Mangudai, Donso perto de coletores; Sofá ataca rota livre, não caça infinita.",
      "Ameace comércio e Ovoo; renda passiva financia reforços sem sacrificar mina."
    ],
    "Horda Dourada": [
      "Donso cedo se houver cavalaria; não deixe mina isolada.",
      "Use Donso e arqueiros contra montados e apoio; Sofá ameaça recursos fora dos postos.",
      "Musofadi ou besteiros disponíveis conforme blindagem, Donso e cerco protegido."
    ],
    "Ordem do Dragão": [
      "Mina segura e identificação da unidade dourada.",
      "Musofadi contra armadura adequada, Donso contra montados; evite troca de Sofá com lanças douradas.",
      "Renda passiva sustenta reposição; concentre dano e use cerco quando defender adequadamente."
    ],
    "Vikings": [
      "Mina e arqueiros contra infantaria leve; Donso se houver montados.",
      "Musofadi contra blindados, Sofá ameaça coleta longe da parede Bondi.",
      "Donso contra Jylland Knights e Musofadi contra armadura, apoio à distância e cerco."
    ]
  }
};

/* v0.9.1.1: resumos de defesa, sem alterar índices. */
for(const group of Object.values(matchupPlans)){group['Mongóis'][1]+=' A tecnologia Steppe Lancers pode melhorar Keshiks desde a Feudal; não é unidade nova.';group['Vikings'][0]+=' No 17.1, menos ovelhas iniciais e Bondi com custo alterado: confirme o ritmo real.';}
