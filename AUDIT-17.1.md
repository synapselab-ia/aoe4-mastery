# Auditoria dirigida de impacto | 17.1.12388

Consulta: 02/12/2026. Base auditada: commit cc5ed1818392f9284dc648964b9a53eb44ccdb08 (v0.9.0). Fonte primária: [notas oficiais](https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/); índice de [lançamentos](https://www.ageofempires.com/news/category/releases/). Data do build Steam: 01/12/2026 ([SteamDB](https://steamdb.info/patchnotes/26886331/)). Não confundir data de consulta com data de lançamento.

## Escopo e estado

Inventário e correções dirigidas, não revisão integral de 95 mil palavras. Foram lidos os dados e buscadas ocorrências em sete módulos. 19 guias receberam metadados de impacto específicos; os outros 6 não foram homologados. 58/60 pares recebem aviso por participantes; os 60 roteiros e suas estatísticas continuam históricos. Os seis mapas e 14 doutrinas receberam notas específicas; 9/20 lições receberam notas específicas, as restantes exibem aviso de triagem. Crises e formatos têm metadados prévios de 17.1. Não houve partida, teste de build ou replay.

## Correções de dados existentes

| Guia | Campo | Antes | Depois |
|---|---|---|---|
| Vikings | units.0.2 | 75 F + 25 M (referência comunitária) | 85 F + 15 M (17.1.12388) |
| Dinastia Jin | units.0.2 | 65 F + 50 O; 35 s (ficha comunitária) | 70 F + 50 O (17.1); 35 s (referência 17.0) |
| Dinastia Jin | sections.1.1 | A ficha comunitária AoE4 Helper informa 65 alimento, 50 ouro, 35 segundos e 85 HP, com limite inicial de 20, aumentado em três por tributário. [jinVillager] O guia confirma custo e duração, mas diverge na armadura | O patch 17.1 fixa 70 alimento e 50 ouro. [auditPatch] A ficha comunitária anterior informa 35 segundos e 85 HP, com limite inicial de 20, aumentado em três por tributário. [jinVillager] O guia histórico diverge na armadura |
| Dinastia Jin | sections.1.1 | 75 alimento e 250 ouro adicionais | 100 alimento e 250 ouro adicionais |
| Dinastia Jin | sections.2.1 | Grasslands são construídas em locais oferecidos a cada avanço. | Grasslands podem ser construídas livremente a partir da Feudal, sem o antigo posto concedido pelo marco; o limite aumenta em uma unidade em Castelos e outra na Imperial. [auditPatch] |
| Dinastia Jin | sections.6.1 | 390 alimento, 300 ouro | 420 alimento, 300 ouro |
| Dinastia Jin | sections.7.1 | A nota 16.2 fixou o Karma inicial do Mountain Hall em 100 e corrigiu respostas dos defensores a monges e unidades não agressivas. [tugJinBalance] | A nota 16.2 corrigiu respostas dos defensores a monges e unidades não agressivas. [tugJinBalance] O 17.1 eleva Karma inicial a 300, aumenta geração por trabalhadores em 10% e reduz a penalidade por morte a três. [auditPatch] |
| Dinastia Jin | build.2.1 | observe locais de pastagem | planeje pastagens construíveis desde Feudal |
| Dinastia Tughlaq | units.2.2 | 150 F + 220 O antes de desconto (referência) | 120 F + 220 O antes de desconto (17.1) |
| Dinastia Tughlaq | units.3.2 | 250 F + 350 O; 40 s (16.2.10604) | 250 F + 350 O; 40 s (16.2); 3 população (17.1) |
| Dinastia Tughlaq | sections.6.1 | oito espaços populacionais conforme alteração de 15.3. [tugBalance] | seis espaços populacionais, pois o 17.1 reduziu o custo de quatro para três por unidade. [auditPatch] |
| Dinastia Tughlaq | sections.7.1 | o desconto de pedra passou de 20% a 25% em 16.2.10604. [tugJinBalance] Aplicando 25% hipoteticamente ao custo de 400 pedra de um forte elegível, ele passaria a 300, economia de 100 pedra | o desconto de pedra passou de 25% a 35% no 17.1. [auditPatch] Aplicando 35% hipoteticamente a um forte elegível de 400 pedra, ele passaria a 260, economia de 140 pedra |
| Escoceses | units.0.2 | 75 F + 25 O; 25 s (referência) | 70 F + 25 O (17.1); 25 s (referência 17.0) |
| Escoceses | units.4.2 | Custo a conferir | 50 F + 100 O (17.1); duração a conferir |
| Escoceses | sections.0.1 | A referência da série 17.0 informa custo de 75 alimento e 25 ouro por animal, 25 segundos de produção, 75 HP (pontos de vida), 30 alimento/min e nenhuma população. [scotsGuide] O custo e a vida também aparecem na árvore comunitária. [scotsTree] Quatro animais adicionais custam 300 alimento e 100 ouro e rendem nominalmente 120 alimento/min se todos estiverem pastando. A recuperação dos 300 de alimento leva 2,5 minutos | O custo oficial de 17.1 é 70 alimento e 25 ouro por animal. [auditPatch] A referência 17.0 registra 25 segundos de produção, 75 HP (pontos de vida), 30 alimento/min e nenhuma população; confirme os atributos não revisados no cliente. [scotsGuide] [scotsTree] Quatro animais adicionais custam 280 alimento e 100 ouro e renderiam nominalmente 120 alimento/min se a taxa histórica permanecer aplicável. A recuperação dos 280 de alimento leva cerca de 2,33 minutos |
| Escoceses | sections.3.1 | A ficha de Kirkman apresenta custo e tempo incompletos na árvore comunitária, divergindo do guia; consulte o painel em vez de tratar números como confirmados. [scotsGuide] | O custo oficial do Kirkman é 50 alimento e 100 ouro, e a geração de ouro do viveiro passou a 45/min. [auditPatch] O tempo de treinamento continua a conferir, pois a ficha comunitária é incompleta. [scotsGuide] |
| Sengoku Daimyo | sections.3.1 | A árvore comunitária e o guia indicam 125 madeira e 125 pedra por feudo. [sengokuTree] Três custariam nominalmente 375 de cada recurso, sem população ou tropas. | No 17.1 os três níveis de Daimyo Estate custam, respectivamente, 100, 200 e 400 de madeira e a mesma quantidade de pedra. [auditPatch] Adquirir os três por esses preços nominais soma 700 de cada recurso, sem tropas; não use o antigo custo uniforme indicado na árvore histórica. Confirme a progressão efetiva exibida antes de construir. |

Além das correções, as notas por civilização foram incorporadas no início dos manuais, com referência oficial. Os dados não modificados permanecem referências históricas. Modelos de retorno atualizados preservam hipóteses: Jin cinco montados +100 F/+250 O; seis 420 F/300 O; gado escocês quatro custam 280 F/100 O, 2,33 min apenas para recuperar alimento sob taxa hipotética histórica; Ballista duas ocupam seis vagas; forte hipotético de 400 P com desconto de 35% custa 260 P; três níveis de feudo somam 700 M/700 P se os preços progressivos se aplicarem.

## Inventário de impacto por civilização

- **Ingleses:** Salão do Conselho: desconto de 10% para todas as unidades produzíveis no edifício. Revise o orçamento da abertura e confira custo final no painel; a build histórica não foi cronometrada novamente.
- **Franceses:** As opções de recursos dos comerciantes passaram ao mercado e à doca, compartilhadas entre edifícios; ativar múltiplas divide a coleta. O Red Palace deixa de conceder armamento a fortalezas e TCs quando destruído. Observe esse efeito antes de investir em cerco.
- **Otomanos:** Escola Militar: taxa-base nominal de 72 recursos equivalentes/min, não renda no estoque. Mehter agora custa 100 alimento + 60 ouro, treina em 25 s e tem 180 HP. A aura de marcha beneficia também unidades dentro da área. Recalcule tempo de reforços por unidade e proteja o suporte.
- **Sacro Império Romano:** Forlorn Hope, no quartel em Castelos, custa 150 alimento e 350 ouro e amplia em 25% o raio de área de efeito dos Landsknechte. Inspired Warriors também pode ser aplicado pela aura de Aachen e do mosteiro. Contra infantaria agrupada, considere espaçamento; raio maior não é percentual idêntico de dano.
- **Dinastia Abássida:** Camel Archers voltam a aplicar corretamente bônus de dano contra Border Reivers. Esta correção é específica de alvo, não aumento universal do dano de camelos. Não extrapole o efeito a todas as classes.
- **Mongóis:** ERRATA v0.9.1.1: A tecnologia Steppe Lancers dos Keshiks passa à Feudal e custa 100 alimento + 250 ouro por pesquisa; Improved Steppe Lancers custa 350 pedra. Não é uma nova unidade. A documentação histórica descreve cura por ataque e cadência; confirme efeitos atuais. Incendiar prédio volta a acionar recompensa imediatamente. Evite trocas prolongadas contra Keshiks reforçados, sem presumir pesquisa concluída.
- **Chineses:** TCs geram impostos por entregas de recursos, treinamento e pesquisa. Academia Imperial: desconto de oficiais passa a 15% (a nota oficial escreve o sinal de forma inconsistente); bônus de imposto em entrega +50%, e em treinamento/pesquisa +100%. Grenadier passa a 13 de dano-base. Reavalie rotas de cobrança, não transforme imposto gerado em ouro já disponível.
- **Sultanato de Déli:** Infantaria constrói muralhas 50% mais lentamente que aldeões; Compound of the Defender aumenta desconto de pedra a 35%. Planeje tempo de fechamento e não assuma retorno instantâneo. IA voltou a produzir eruditos corretamente.
- **Malianos:** Pit Mine passa a 1750 HP; efeito de veneno dura 8 s com o mesmo dano total. Gado abrigado no rancho não deve morrer pelo bug anterior. Reavalie exposição e duração do ataque sem confundir duração do veneno com aumento de dano total.
- **Dinastia Macedônica:** Pattern Welding e Blade Inlaying custam 200, 400 e 800 prata por nível. Planeje reserva por moeda e atrase a melhoria se a resposta militar for mais urgente. Não aplique preço antigo às próximas tecnologias.
- **Vikings:** Começam com três ovelhas; Farmstead concede +45% de coleta e permite entrega de alimento na Longhouse. Bondi: 85 alimento + 15 madeira; Hirdman Feudal tem 3 de armadura corpo a corpo. Turnshoes: +20% dano de carga; flechas extras Hagl Brodda sofrem redução de dano de 4. Dreki concede +10% de velocidade de produção de Berserker; Jofurr exige 3000 alimento. Baugr acelera pesquisas de melhoria do Bondi; Shield Maidens mobilizadas pelo Konungr não contam no limite específico e passam a 3 armadura à distância. Valdemar concede 15 ouro por morte de Jylland Knight. Sunstones custa 75 madeira + 125 ouro. Reavalie a abertura com menos ovelhas, scout de infantaria e economia, sem impor timings antigos.
- **Japoneses:** Atakebune tem 700 HP. Confira o novo orçamento naval; maior vida não altera por si só a necessidade de escolta nem a composição adequada.
- **Joana d'Arc:** Perder o Red Palace desativa o benefício de armamentos das fortalezas e TCs. Não presuma que a defesa permanece igual depois de destruir o marco; a mudança vale também para Franceses.
- **Legado de Zhu Xi:** TCs passaram a gerar impostos nas três atividades indicadas pela nota. Jiangnan: primeiro exército exige 2500 recursos investidos; teto de exigência 8500. Jardins: ativação total de 270 s, acréscimo de recursos de 6% a cada 30 s. Grenadier tem 13 de dano. O exemplo anterior de crescimento de 60% continua como hipótese de estoque, não taxa verificada do patch; registre crescimento e pagamentos reais.
- **Cavaleiros Templários:** Navio de peregrino: velocidade 0,75; aura de vida de doca +10%; Battle Glory dos Teutonic Knights limitado a 100 acúmulos. Não planeje renda naval com velocidade antiga ou bônus de combate ilimitado.
- **Sengoku Daimyo:** Atakebune tem 700 HP; Castle of the Crow concede +20% de dano ao cerco elegível. Koka: projétil de granada Shinobi 10% mais rápido e reconhecimento recarrega em 90 s. Temple of Equality: Ikko-Ikki em 25 s, Mountain Top Training, Kampo Medicine e Nebutsu custam 150 ouro cada. Feudos revisados no corpo do manual.
- **Dinastia Tughlaq:** Raider Elephant (Feudal/Castelos/Imperial): HP 225/275/380, dano 16/21/26. Healer: 120 alimento + 220 ouro antes de desconto. Ballista: 3 população, bônus contra infantaria corpo a corpo 15/17, armadura corpo a corpo 4/5 em Castelos/Imperial. Benefactor Fort custa 50 ouro + 100 pedra; Woven Baskets 50 F + 50 M + 200 O, Carrying Frame 100 F + 100 M + 300 O, Elephant Harness 200 F + 200 M + 500 O. Desconto de pedra 35%; infantaria demora mais para construir muralhas.
- **Dinastia Jin:** Pastagens livres desde Feudal; +1 limite em cada era posterior. Aldeão montado 70 F + 50 O. Dragon Pavilion não concede emissário gratuito ao concluir. Mountain Hall: Karma inicial 300, geração por trabalhadores +10%, penalidade por morte 3; bônus de fazendas 65%, ouro de relíquias +250%, velocidade de ataque defensiva +40%. Recalcule a expansão e não conte uma concessão que deixou de existir.
- **Escoceses:** Mobilização de Border Reivers: 10 tropas; armadura à distância 3 em Castelos, 4 na Imperial. Gado 70 F + 25 O; Fermtouns and Pastures +33% de coleta; abrigo inicial da Tower House para 3 animais, Barmkins acrescenta 3. Kirkman 50 F + 100 O; viveiro 45 O/min. Basket Hilted Broadsword 150 F + 350 O. Saint’s Relic pode ir ao Mustering Hall; gado pode ser visado por defesas ociosas. Destruir Dhun Eideann desativa bônus de cerco. Reavalie proteção do gado, custo religioso e retorno, sem presumir tempos históricos.

## Triagem transversal

As contagens abaixo são linhas candidatas por expressão de busca no commit anterior, não número de erros; uma linha pode entrar em várias categorias, e a busca pode omitir sinônimos. Não há substituição cega de números em exemplos ou estatísticas.

| Arquivo | cavalaria | vikings | jin | escoceses | economia | elefantes | cerco | mapas | expansoes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| index.html | 4 | 2 | 0 | 5 | 2 | 1 | 7 | 3 | 0 |
| field-manual.js | 26 | 7 | 0 | 17 | 3 | 5 | 48 | 7 | 0 |
| deep-civilizations.js | 118 | 26 | 18 | 61 | 48 | 31 | 107 | 37 | 28 |
| deep-matchups.js | 254 | 175 | 0 | 45 | 17 | 9 | 158 | 8 | 0 |
| deep-lessons.js | 28 | 0 | 0 | 24 | 8 | 0 | 46 | 23 | 0 |
| training-lab.js | 17 | 3 | 0 | 39 | 5 | 1 | 36 | 60 | 0 |
| matchup-plans.js | 24 | 16 | 0 | 1 | 7 | 2 | 34 | 0 | 0 |

## Pendências e critérios para fechar a auditoria

1. Revisar as ocorrências candidatas, sobretudo os 60 matchups e as aberturas de treinamento. Confirmar números de unidade no cliente ou Explorer com versão identificada; não reinterpretar dados de versões anteriores como novos.
2. Auditar fichas resumidas, consultas rápidas e quizzes antigos por consistência com os manuais. Confirmar identificação de civilizações em seções oficiais cuja extração não trouxe títulos (Expilatores/Yatai, madeira inicial/Triumph, Campfire e outras). Não atribuir números a uma variante sem evidência. Conferir também se as referências comunitárias anteriores abrem e se a versão declarada corresponde ao texto.
3. Medir builds, scouting e efeitos em partida/replay compatível. Replays anteriores ao patch podem não carregar. Sem teste, preservar indicação de hipótese e datas históricas.
4. Executar teste real de navegador (rotas, quizzes, localStorage, responsividade, acessibilidade). Verificar publicação e CI separadamente. A atualização de impacto não autoriza rotular todo o conteúdo como validado.

## v0.9.1.1 | Segunda passagem (02/12/2026)

Base: 7378b68339c99851ed4865ebea5859effe16c2d3. Errata: a v0.9.1 interpretou erroneamente Steppe Lancers como unidade. A [nota histórica 7.0.5861](https://www.ageofempires.com/news/age-of-empires-iv-season-five-update-7-0-5861/) identifica tecnologias dos Keshiks; a [17.1](https://www.ageofempires.com/news/age-of-empires-iv-17-1-12388/) altera era e custo de pesquisa. Corrigidos manual, crises, doutrinas, resumos e confrontos; efeitos exatos devem ser conferidos no cliente. Não adicionar unidade ao catálogo.

Orçamento inglês nominal: 40 F + 50 M base; Salão 10% = 36 F + 45 M. Cinco arcos = 180 F + 225 M, mais dois lanceiros comuns = 300 F + 265 M. Quatro arcos/min no Salão = 144 F + 180 M. Ajustados manual, lição e treinador; horários históricos não testados. Horda Dourada: retiradas referências genéricas a Tenda Dourada e éditos; priorizar Ovoos, Khan e Torguuds. Notas de lições alinhadas aos temas. Mehter, Forlorn Hope e Campfire integrados. HRE × Vikings recebeu conteúdo pertinente.

### Matriz

60 pares inspecionados por campos de scouting e quiz e ocorrências dirigidas; 30 respostas de scouting (dez para cada adversário Mongóis, Vikings e Macedônia) e 20 resumos ajustados. As 60 respostas corretas estavam na posição central: redistribuição estável 20/20/20, sem modificar a resposta correta, enunciado ou explicação. Estatísticas e roteiros cronometrados preservados. Não equivale à leitura e validação integral de todos os atributos.

### Fontes prioritárias abertas em 02/12/2026

| Fonte | Estado |
|---|---|
| [Ingleses](https://www.laylacoach.com/learn/civs/how-to-play-english) | Abriu; 17.0, build histórica ~4:00 |
| [Abássidas](https://www.laylacoach.com/learn/civs/how-to-play-abbasid-dynasty) | Abriu; 17.0, 13/11 |
| [Macedônia](https://www.laylacoach.com/learn/civs/how-to-play-macedonian-dynasty) | Abriu; 17.0, 21/11 |
| [Mongóis](https://www.laylacoach.com/learn/civs/how-to-play-mongols) | Abriu; 17.0, 13/11 |
| [Horda Dourada](https://www.laylacoach.com/learn/civs/how-to-play-golden-horde) | Abriu; 17.0, 21/11 |
| [Ordem do Dragão](https://www.laylacoach.com/learn/civs/how-to-play-order-of-the-dragon) | Abriu; 17.0, 21/11 |
| [Vikings](https://www.laylacoach.com/learn/civs/how-to-play-vikings) | Abriu; 17.0, armadura histórica |
| [Leitura de builds](https://www.laylacoach.com/learn/start/build-order-basics) | Abriu; 17.0, desconto antigo 5% |
| [Defesa contra Mongóis](https://www.laylacoach.com/learn/matchups/beat-mongol-aggression) | Abriu; 17.0, 13/11 |
| [Explorer tecnologia](https://www.aoe4world.com/explorer/civs/mongols/technologies/steppe-lancers) | Indexação identifica tecnologia; abertura trouxe shell sem atributos; nota oficial histórica confirma. |
| [Explorer arco longo](https://www.aoe4world.com/explorer/civs/english/units/archer) | Indexação indica base 40/50; abertura sem ficha completa. |

Validador: zero erros e zero avisos. Três testes negativos (linha removida, respostas concentradas, classificação errada); equivalência de 60 respostas e estatísticas confirmada. 138 tópicos e 243 questões mantidos. Próxima fase proposta v0.9.2: auditoria técnica; revisão factual integral, demais referências, atribuições ambíguas e medições no jogo continuam pendentes. Sem navegador real nesta rodada.
