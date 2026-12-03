# AoE4 Mastery

Manual prático de Age of Empires IV em português brasileiro. Do primeiro contato ao jogo competitivo entre amigos, com foco em decisões e execução.

## Comece aqui

- Abra `index.html` no navegador para usar a academia localmente.
- Leia uma lição, execute a missão no jogo e registre o resultado.
- Consulte as fichas de civilização conforme necessário; não tente decorar tudo.

## Escopo

Trilha principal curta, treinamento de sete dias, doutrinas ofensivas e defensivas, guias de todas as civilizações e matchups. Jogo base primeiro; DLCs como opções futuras. O primeiro conjunto de adversários prioritários é Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings.

## Estado atual

v0.9.5: dez protocolos reproduzíveis, 20 métricas e diário local de evidências autodeclaradas. 138/138 tópicos, 96.000 palavras teóricas, 243 questões e oito chaves preservados. [CI Chromium aprovado](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46920220395), versão integrada à main. Zero partidas/replays observados pelo projeto; homologação prática pendente. A reformulação 2.0 segue [PRODUCT-2.0.md](PRODUCT-2.0.md). P1 aprovada (47124095163). Nesta branch P2 consolida Campo/Atlas, home e navegação. Consulte [DESIGN-P2.md](DESIGN-P2.md). CI e revisão visual P2 pendentes; main permanece na v0.9.5. Consulte [VALIDATION-PRACTICE.md](VALIDATION-PRACTICE.md) e [HANDOFF.md](HANDOFF.md).

## Tecnologia

HTML, CSS e JavaScript sem dependências. Progresso local no navegador; sem conta, servidor ou coleta de dados. Site preparado para GitHub Pages, cuja publicação depende de habilitação no repositório.

Projeto independente, sem afiliação com Microsoft ou World's Edge.

## Arquivos

- `index.html`: interface, lições, treinadores e progresso.
- `field-manual.js`: fichas de civilizações e doutrinas, separadas para facilitar revisão editorial.
- `AGENTS.md`: critérios de qualidade e validação.

## Referências verificadas em 30/11/2026

- [Civilizações e expansões](https://www.ageofempires.com/civilizations/)
- [FAQ de expansões](https://support.ageofempires.com/hc/en-us/articles/18699125259540-Age-of-Empires-IV-Expansions-FAQ)
- [Patch 17.0.12260](https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/)

A sintaxe dos scripts e a correspondência das 25 fichas com o catálogo foram verificadas. Testes completos em navegador e partidas permanecem pendentes.

## v0.4: Central de confrontos

- `matchup-plans.js`: 60 planos direcionais (10 civilizações base × 6 adversários prioritários), com três fases cada.
- Seletor de civilizações, matriz navegável, impressão, checklist de preparação e anotação por confronto.
- Referência: [patch 17.0.12260](https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/) e [mecânicas oficiais](https://www.ageofempires.com/civilizations/), consultados em 30/11/2026.
- Verificação de sintaxe, cobertura 60/60 e unicidade dos planos concluída. Não foi executado teste de navegador ou teste dentro do jogo. Planos editoriais, não garantias de vitória.

## v0.5: Domínio estratégico

- `training-lab.js`: 10 novas lições, 6 arquétipos geográficos, 5 formatos de partida, 8 protocolos de crise e funções matemáticas puras.
- Total: 20 lições, 32 questões interativas, 25 fichas de civilizações, 60 planos direcionais, 14 doutrinas.
- Três simuladores: produção de aldeões, amortização de TC adicional e saldo de fluxo por recurso.
- Parâmetros de referência: [produção de aldeões e TC](https://laylacoach.com/learn/start/villager-production), [Explorer](https://aoe4world.com/explorer), [patch 17.0.12260](https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/). Mapas: [documentação oficial](https://www.ageofempires.com/news/age_of_empires_iv_update_24916_season3/) e [guia aquático](https://www.laylacoach.com/learn/maps/water-maps-guide).
- Validação executada: sintaxe, integração das 20 lições, cobertura das quatro rotas e testes numéricos das funções (36 contra 27 aldeões; TC com custo 700, 20 s, coleta 40/min, aldeão 50, utilização 100%: primeira amortização aos 305 s, saldo no minuto 10 de 3600 recursos; saldo de fluxo [30, -80, -20, 0]). A primeira amortização pode não ser permanente devido a gastos discretos. Modelos simplificados, não simulação exata do jogo. Teste completo em navegador e validação dentro do jogo pendentes.

## v0.6.1: revisão profunda, lições 1–10

- `deep-lessons.js`: dez capítulos revisados, 5.447 palavras de fundamentação, 20 questões contextualizadas e 23 referências catalogadas.
- Lições 6–10: scouting, pressão econômica, defesa, Castelos/Imperial e formatos multiplayer.
- O catálogo distingue capítulos revisados de resumos preliminares. A revisão é documental; não implica validação competitiva no jogo.
- Verificações: sintaxe JavaScript, estrutura dos capítulos, chaves das referências, tabelas e alternativas. Teste de navegador e execução no jogo permanecem pendentes.

## v0.6.2: academia integralmente aprofundada

- 20 capítulos reescritos; 9.864 palavras nos blocos teóricos, 40 questões comentadas, 20 missões e 33 referências catalogadas.
- Lições 11–20: gargalos, tecnologias, formações, recursos, cerco, reforços, geografia, crises, equipes e replays.
- Revisão documental da série 17.0, incluindo o hotfix 17.0.12303 nas notas oficiais. Os valores específicos devem ser conferidos no patch instalado.
- Verificações realizadas: sintaxe, integridade das tabelas, alternativas, referências internas, integração dos 20 capítulos e preservação da chave de progresso. Não houve teste completo de navegador ou validação dentro do jogo. Referências catalogadas não significam auditoria integral de todas as afirmações anteriores.
- Próxima prioridade editorial: aprofundar manuais das civilizações base, com mecânicas, números e builds verificáveis, antes de expandir funcionalidades.

## v0.6.3: revisão aprofundada de civilizações, primeira rodada

- `deep-civilizations.js`: Ingleses, Franceses e Otomanos, 3.131 palavras nos blocos teóricos, 15 referências catalogadas, seis questões e nove missões práticas.
- Cada manual inclui economia, mecânicas, unidades-chave, roteiro de abertura adaptado, marcos, escolhas por era, respostas condicionais e como enfrentar a civilização.
- Pesquisa documental em 30/11/2026: documentação oficial, notas da série 17.0, guias comunitários e índices de fichas do Explorer. Algumas fichas dinâmicas não expuseram os atributos completos; valores específicos são referências comunitárias quando indicado. Não são medições próprias nem builds testadas.
- Verificações: sintaxe, integração do catálogo, cobertura de referências internas, estrutura das tabelas e questões, preservação das chaves de progresso. Teste completo de navegador e validação dentro do jogo continuam pendentes.
- Revisão de civilizações: 3/25; as outras 22 permanecem marcadas como preliminares.

## v0.6.4: segunda rodada de manuais aprofundados

- Sacro Império Romano, Dinastia Abássida e Rus: 2.858 palavras adicionais de fundamentação, 14 referências adicionais, seis questões e nove missões.
- Total: 6/25 manuais aprofundados, 5.989 palavras nos blocos teóricos e 29 referências catalogadas.
- Correções documentais: reforma abássida na versão 16.2.10604 e reformulação da recompensa de caça Rus na versão 11.1.1201. Divergência entre fontes sobre o percentual de inspiração do prelado explicitamente assinalada.
- Roteiros de abertura adaptados de referências comunitárias; exemplos matemáticos identificados como hipóteses. Não representam builds testadas pelo projeto.
- Verificações realizadas: sintaxe, correspondência dos seis manuais com o catálogo, integridade das tabelas, questões e referências internas; chave de progresso preservada. Teste completo em navegador e validação no jogo continuam pendentes.

## v0.6.5: primeira revisão de todas as civilizações base

- Mongóis, Chineses, Sultanato de Déli e Malianos: 3.529 palavras adicionais de fundamentação, 17 referências adicionais, 12 missões e oito questões.
- Total: 10/10 civilizações base aprofundadas (10/25 no catálogo), 9.518 palavras nos blocos teóricos, 46 referências, 30 missões e 20 questões.
- Consulta documental em 30/11/2026: páginas oficiais, guias de novembro para série 17.0 e fichas indexadas do AoE4 World. Valores históricos, hipóteses e adaptações de builds estão assinalados. Alguns dados dinâmicos do Explorer não estavam integralmente acessíveis; confira atributos no cliente.
- Verificações: sintaxe, cobertura das dez civilizações base, estrutura de tabelas e questões, referências internas e preservação do progresso. Não houve validação de builds em partida nem teste completo de navegador.
- Próxima prioridade: aprofundar Dinastia Macedônica, Horda Dourada, Ordem do Dragão e Vikings, para completar os seis adversários prioritários antes de reconstruir os 60 matchups.

## v0.6.6: pesquisa dos seis adversários prioritários

- Dinastia Macedônica, Horda Dourada, Ordem do Dragão e Vikings: 3.460 palavras adicionais de fundamentação, 14 referências, 12 missões e oito questões.
- Total de manuais aprofundados: 14/25; 10/10 base e 6/6 adversários prioritários (duas civilizações coincidem). 12.978 palavras teóricas nos manuais, 60 referências catalogadas, 42 missões e 28 questões.
- Documentação oficial de civilizações e expansão, notas 17.0 e guias comunitários consultados em 30/11/2026. Roteiros adaptados, estimativas e exemplos sinalizados. Uma inconsistência de recurso no custo do Keshik da Horda no guia comunitário foi excluída dos valores numéricos; confirme no cliente.
- Missões para jogadores sem DLC usam observação de replays públicos ou treino de habilidades transferíveis; isso não equivale a teste do confronto real.
- Verificação de sintaxe, cobertura do catálogo, tabelas, questões, referências internas e preservação da chave de progresso realizada. Não houve teste completo em navegador, builds testadas ou auditoria integral de conteúdo anterior.
- Próxima prioridade: reconstruir os 60 confrontos direcionados em lotes com fontes específicas, condições de abertura, composição por fase, alternativas e exercícios.

## v0.6.7: seis confrontos ingleses aprofundados

- `deep-matchups.js`: Ingleses contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings. 3.870 palavras nos blocos teóricos, 18 referências catalogadas, seis questões e 18 atividades direcionadas.
- Os 54 demais planos permanecem preliminares. A matriz e o seletor distinguem os níveis editoriais e preservam anotações/checklists anteriores.
- Estatísticas históricas de ranqueadas 1v1: identificação da versão declarada pela página consultada; não extrapolar para o patch atual ou prever vitória individual. Para Vikings, a página consultada não apresentou amostra equivalente. Notas oficiais 17.0 utilizadas para alterações de mecânicas.
- Verificações: sintaxe JavaScript, correspondência dos seis pares com a matriz 10×6, tabelas, questões, referências e chaves de progresso. Não houve teste de navegador, partidas, validação de builds ou revisão de replays específicos. Roteiros condicionais e exercícios transferíveis não equivalem a validação competitiva.

## v0.6.8: seis confrontos franceses aprofundados

- Franceses contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.831 palavras adicionais de fundamentação, nove referências adicionais, seis questões e 18 atividades.
- Total: 12/60 confrontos aprofundados, 7.701 palavras nos blocos teóricos, 27 referências catalogadas. Os demais 48 continuam preliminares.
- Estatísticas históricas identificadas conforme versão declarada pela fonte; as amostras não constituem comparação controlada entre versões ou jogadores. Vikings sem amostra equivalente. Consulta documental em 30/11/2026.
- Rótulos de abertura e estatísticas agora acompanham a civilização selecionada. Validação de sintaxe, cobertura da matriz, tabelas, questões, referências internas e preservação das chaves de progresso realizada. Não houve execução no navegador, teste no jogo, nem análise de replays específicos.

## v0.6.9: seis confrontos do Sacro Império aprofundados

- Sacro Império Romano contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.129 palavras adicionais de fundamentação, sete referências, seis questões e 18 atividades.
- Total: 18/60 confrontos aprofundados, 10.830 palavras de fundamentação e 34 referências catalogadas nos matchups. Outros 42 permanecem preliminares.
- Correção do manual HRE: inspiração passou de +35% a +40% de velocidade de coleta nas notas oficiais 17.0.12260. A taxa nominal não equivale necessariamente ao ganho líquido de renda.
- Consulta em 30/11/2026. Páginas específicas HRE × Abássidas e HRE × Vikings retornaram restrição de acesso; utilizados guias gerais e documentação verificável. Estatísticas da página geral HRE atualizada em 06/11, sem período exato da amostra; Vikings sem percentual comparável.
- Verificação de sintaxe, cobertura da matriz, tabelas, questões, referências internas e preservação da chave de progresso. Sem teste completo no navegador, validação dentro do jogo ou análise de replays específicos.

## v0.7.0: seis confrontos otomanos aprofundados

- Otomanos contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.288 palavras adicionais nos blocos teóricos, nove referências, seis questões e 18 atividades.
- Total: 24/60 confrontos aprofundados, 14.118 palavras de fundamentação e 43 referências catalogadas nos matchups. Outros 36 permanecem preliminares.
- Consulta documental em 30/11/2026: notas oficiais 17.0.12260, guia otomano e fontes específicas de confrontos. Mudanças nos janízaros, Sipahis e Field Work incorporadas; estatísticas históricas da página geral otomana, com período exato das partidas não informado. Vikings sem amostra comparável.
- Verificação de sintaxe, cobertura da matriz, tabelas, questões, referências internas e preservação da chave de progresso. Sem teste completo no navegador, validação no jogo ou análise de replays específicos. Próxima rodada: Dinastia Abássida.

## Infraestrutura de continuidade (v0.7.0)

- Checkpoint `checkpoint/v0.7.0-before-handoff` preservado.
- HANDOFF.md registra objetivos, fila, contratos, política de fontes e testes. AGENTS.md exige leitura e validação. Resumo inicial atualizado.
- `scripts/validate-content.cjs`: verificação de sintaxe, estruturas, referências internas, matriz, cobertura, chaves de progresso e modelos econômicos. Execução sobre arquivos reais: zero erros, um aviso de profundidade (HRE × Vikings, 499 palavras); teste negativo de remoção de confronto detectado.
- Contagem recalculada: 9.864 palavras de lições, 12.983 de civilizações, 14.118 de confrontos; total 36.965. Não equivale a revisão de veracidade. Sem mudança de versão do conteúdo.

## v0.7.1: confrontos abássidas e continuidade segura

- Seis confrontos da Dinastia Abássida, incluindo o espelho: 3.401 palavras teóricas adicionais, dez entradas de fontes, seis questões e 18 atividades.
- Total: 30/60 confrontos aprofundados, 17.519 palavras teóricas e 53 entradas de fontes nos confrontos. Total teórico global: 40.366 palavras. Contagem mecânica, não medida de qualidade.
- Pesquisa em 30/11/2026: reforma abássida, atualização 17.0.12260, guias e fichas de unidades. O espelho e Vikings não têm amostra percentual equivalente nas fontes consultadas. Os percentuais disponíveis têm período exato não informado; não são previsões pessoais.
- Validador estrutural executado sobre arquivos reais com a nova versão: zero erros; aviso anterior de profundidade no confronto HRE × Vikings (499 palavras). GitHub Actions configurado em `.github/workflows/validate.yml`; resultado da execução remota ainda não confirmado nesta sessão. Não houve teste de navegador ou validação de partidas.
- Próximo lote: Rus contra os seis adversários prioritários.

## v0.7.2: confrontos Rus

- Rus contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.317 palavras teóricas adicionais, nove entradas de fontes, seis questões e 18 atividades.
- Total: 36/60 confrontos aprofundados, 20.836 palavras teóricas e 62 entradas de fontes nos confrontos. Total global: 43.683 palavras teóricas e 104 questões aprofundadas. Contagem mecânica, não medida de qualidade.
- Consulta documental em 30/11/2026: notas 17.0.12260/hotfix, reforma da recompensa de caça, guias específicos de cinco pares e dados gerais Rus. Vikings sem amostra comparável. Timings de abertura são referências condicionais, não builds testadas; período exato das estatísticas não informado.
- Validador executado sobre conteúdo real: zero erros; um aviso anterior (HRE × Vikings, 499 palavras). Cobertura protegida elevada para 36 pares; remoção simulada de Rus × Vikings detectada. Chaves e interface preservadas. Não houve teste de navegador, validação no jogo, análise de replays específicos ou confirmação de execução remota do CI nesta rodada.
- Próximo lote: Mongóis contra os seis adversários prioritários, incluindo espelho.

## v0.7.3: confrontos mongóis

- Mongóis contra Abássidas, Macedônicos, Mongóis (espelho), Horda Dourada, Ordem do Dragão e Vikings: 3.415 palavras teóricas adicionais, nove entradas de fontes, seis questões e 18 atividades.
- Total: 42/60 confrontos aprofundados, 24.251 palavras teóricas e 71 entradas de fontes nos confrontos. Total global: 47.098 palavras teóricas e 110 questões aprofundadas. Contagem mecânica, não medida de qualidade.
- Consulta em 30/11/2026: notas oficiais 17.0.12260 e hotfix 17.0.12303, árvore AoE4 World, guia mongol atualizado em 13/11 e páginas de confrontos específicas. A página Mongóis × Horda Dourada referencia 16.2.10884; seus timings são históricos. Dados gerais de 06/11, sem período exato da amostra. Espelho e Vikings sem estatística comparável. Exemplos de pedra distinguem hipóteses e valores de referência; nenhuma build foi testada.
- Validador executado: zero erros, aviso anterior HRE × Vikings. Cobertura protegida elevada para 42 pares; remoção simulada do espelho mongol detectada. Interface e chaves preservadas. Sem teste completo de navegador, validação no jogo, análise de replays específicos ou confirmação do CI remoto nesta rodada.
- Próximo lote: Chineses contra os seis adversários prioritários.

## v0.7.4: confrontos chineses

- Chineses contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.587 palavras teóricas adicionais, nove entradas de fontes, seis questões e 18 atividades.
- Total: 48/60 confrontos aprofundados, 27.838 palavras teóricas e 80 entradas de fontes nos confrontos. Total global: 50.685 palavras teóricas e 116 questões aprofundadas. Contagem mecânica, não medida de qualidade.
- Consulta em 30/11/2026: notas oficiais 17.0.12260, documentação oficial das civilizações, guia chinês e cinco páginas específicas de confronto. Dados históricos da série 17.0 sem período exato da amostra. Vikings sem percentual comparável; orientação baseada nas mecânicas. AoE4 World Explorer apresentou conteúdo dinâmico incompleto na abertura; números de supervisão, Song e unidades são identificados como referências comunitárias, não como teste direto no cliente. Modelos de produção e dano explicitam premissas e limites.
- Validador executado sobre os dados e a versão atualizada: zero erros, aviso anterior HRE × Vikings. Cobertura protegida elevada para 48 pares; remoção simulada de Chineses × Vikings detectada. Interface e chaves preservadas. Sem teste completo de navegador, validação no jogo, análise de replays específicos ou confirmação do CI remoto nesta rodada.
- Próximo lote: Sultanato de Déli contra os seis adversários prioritários.

## v0.7.5: confrontos do Sultanato de Déli

- Déli contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.556 palavras teóricas adicionais, 11 entradas de fontes, seis questões e 18 atividades.
- Total: 54/60 confrontos aprofundados, 31.394 palavras teóricas e 91 entradas de fontes nos confrontos. Total global: 54.241 palavras teóricas e 122 questões aprofundadas. Contagem mecânica, não medida de qualidade.
- Consulta em 30/11/2026: notas oficiais 17.0.12260 e hotfix, guia Déli de 21/11, seis páginas específicas de confronto, guia de locais sagrados e índices do Explorer. Estatísticas 1v1 de 06/11, período exato não informado; Vikings sem percentual publicado. O Explorer apresentou conteúdo dinâmico incompleto; o histórico de Ghazi indica bônus contra pesados, mas a ficha completa não foi validada no cliente. Valores de elefantes omitidos por inconsistências na fonte comunitária. Distinção entre relíquias, locais sagrados e bosques após Gullinn Temple registrada. Exemplos quantitativos são modelos, não resultados de partidas.
- Validador executado sobre arquivos reais e versão 0.7.5: zero erros, aviso anterior HRE × Vikings. Cobertura protegida elevada para 54 pares; remoção simulada de Déli × Vikings detectada. Interface e chaves preservadas. Sem teste completo de navegador, validação no jogo, análise de replays específicos ou confirmação do CI remoto nesta rodada.
- Próximo lote: Malianos contra os seis adversários, encerrando a primeira matriz prioritária.

## v0.7.6: matriz prioritária completa

- Malianos contra Abássidas, Macedônicos, Mongóis, Horda Dourada, Ordem do Dragão e Vikings: 3.588 palavras teóricas adicionais, dez entradas de fontes, seis questões e 18 atividades.
- Total: 60/60 confrontos prioritários aprofundados, 34.982 palavras teóricas, 101 entradas de fontes nos confrontos e 180 atividades direcionadas. Total global: 57.829 palavras teóricas e 128 questões aprofundadas. Contagem mecânica, não medida de qualidade. A matriz completa é 10 × 6, não todos os pares do jogo.
- Consulta em 30/11/2026: descrição oficial dos Malianos, notas 17.0.12260 e hotfix 17.0.12303, guia comunitário, seis páginas específicas e descrição de Farimba com histórico 16.1.9737. Dados históricos de 06/11, período exato não informado; Vikings sem percentual publicado. Explorer abriu sem fichas completas; custos inconsistentes de Musofadi e dardos omitidos. Recomendações genéricas de besteiros e homens de armas foram adaptadas ao elenco real. Exemplos de renda e combate explicitamente hipotéticos.
- Validador executado sobre arquivos reais e versão 0.7.6: zero erros, aviso anterior HRE × Vikings. Proteção elevada aos 60 pares; remoção simulada de Malianos × Vikings detectada. Rótulo da matriz atualizado e chaves preservadas. Sem teste completo de navegador, validação no jogo, análise de replays específicos ou confirmação do CI remoto nesta rodada.
- Próxima fase: aprofundar as 11 civilizações restantes das expansões, começando por Bizantinos e Japoneses; depois doutrinas, mapas, crises e formatos. Antes de alterar conteúdo, confirme estado e patch no HANDOFF.

## v0.7.7: manuais bizantino e japonês

- Bizantinos e Japoneses: 2.754 palavras teóricas adicionais (1.358 e 1.396), nove entradas de fontes, quatro questões com justificativa de cada alternativa e oito missões. Total: 16/25 manuais, 15.737 palavras teóricas nas civilizações e 32 questões de civilização; 60.583 palavras e 132 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Pesquisa de 30/11/2026: notas oficiais 17.0.12260/hotfix 17.0.12303, 16.2.10604 e 16.1.9737, documentação oficial das duas civilizações e expansão, guias comunitários série 17.0 e índices Explorer. Diferenciados rendimento de olivais (15% na nota 16.2.10604), dano de atropelamento, deflexão (15 s fora de combate), Onna-Musha como substituta do besteiro e restrições de sabotagem Shinobi. Não transferidos efeitos de marcos macedônicos aos Bizantinos; omitidos custos de lotes mercenários inconsistentes e atributos não verificados. Explorer apresentou apenas estrutura dinâmica na abertura; valores comunitários identificados como referências, não medições. Timings adaptados e modelos quantitativos com hipóteses explícitas.
- Validador original executado sobre arquivos reais antes e depois: zero erros; aviso anterior HRE × Vikings. Cobertura mínima elevada a 16 manuais, remoção simulada de cada novo guia detectada, guias e fontes anteriores comparados sem alteração. Interface alterada somente no número da versão; chaves e índices de progresso preservados. Sem teste completo em navegador, partidas, replays específicos ou confirmação de CI remoto no momento da preparação do commit.
- Próximo lote: Aiúbidas e Joana d'Arc. Permanecem nove manuais preliminares.

## v0.7.8: manuais aiúbida e de Joana d'Arc

- Aiúbidas e Joana d'Arc: 2.837 palavras teóricas adicionais (1.429 e 1.408), 12 entradas de fontes, seis questões com justificativa por alternativa e oito missões. Total: 18/25 manuais, 18.574 palavras teóricas de civilizações, 38 questões; 63.420 palavras teóricas e 138 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 30/11/2026: documentação oficial, 17.0.12260/hotfix 17.0.12303, notas históricas 9.2.628, 11.1.1201, 12.1.2454 e 13.0.4178, guias série 17.0, Explorer e problemas conhecidos de 12/11. Corrigida orientação antiga de produção dos companheiros (quartel/estábulo, não apenas fortaleza); descartado treino de experiência em lobos e descrito intervalo normal de Flecha Divina. Treino de alas desde Trevas por problema conhecido; divergência de Atabeg (20%/25%) explicitada e custos comunitários em azeite para unidades de Joana omitidos. Explorer exibiu índice dinâmico incompleto na abertura; números indexados não têm versão exata confirmada. Timings e modelos condicionais não são testes de partida.
- Validador original executado antes e após sobre arquivos reais: zero erros, aviso anterior HRE × Vikings. Cobertura mínima e proteção nominal elevadas a 18; remoção simulada de cada novo guia detectada. Guias anteriores e fontes preservados, interface alterada apenas na versão, chaves e índices mantidos. Sem teste completo no navegador, partida, replay específico ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Legado de Zhu Xi e Casa de Lancaster; sete manuais preliminares restantes.

## v0.7.9: manuais de Zhu Xi e Lancaster

- Legado de Zhu Xi e Casa de Lancaster: 2.705 palavras teóricas adicionais (1.339 e 1.366), nove entradas de fontes, seis questões com justificativa por alternativa e oito missões. Total: 20/25 manuais, 21.279 palavras teóricas em civilizações, 44 questões de civilização; 66.125 palavras teóricas e 144 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Consulta 30/11/2026: índice oficial de notícias (17.0.12260 e suporte com hotfix 17.0.12303), notas oficiais 16.1.9737, 15.1.6970 e 15.2.7380, apresentações oficiais, guias comunitários e Explorer. Zhu Xi: imposto proporcional, Jiangnan por progresso de investimento e Jardins ampliando depósitos em vez de renda passiva antiga. Lancaster: aura de Manor não acumulável, custo histórico atualizado, mobilizações com desconto por propriedade e quantidade alterada, treinamento pago de Earl's Guards distinto de concessões. Divergência entre 4/2 e 3/2 por aldeão na aura explicitada; custos em azeite incompatíveis com Zhu Xi descartados. Explorer abriu apenas estrutura dinâmica; dados indexados e históricos não equivalem a confirmação do cliente. Timings e modelos são condicionais, não resultados de partida.
- Validador executado antes e após sobre arquivos reais: zero erros, aviso anterior HRE × Vikings. Cobertura mínima elevada a 20 e proteção nominal dos dois guias adicionada; remoções simuladas detectadas. Guias e fontes anteriores preservados, interface alterada apenas na versão; chaves e índices mantidos. Sem teste completo em navegador, partidas, replay específico ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Cavaleiros Templários e Sengoku Daimyo; cinco manuais preliminares restantes.

## v0.8.0: manuais templário e Sengoku

- Cavaleiros Templários e Sengoku Daimyo: 2.816 palavras teóricas adicionais (1.394 e 1.422), nove entradas de fontes, seis questões comentadas por alternativa e oito missões. Total: 22/25 manuais, 24.095 palavras teóricas nas civilizações, 50 questões de civilização; 68.941 palavras teóricas e 150 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 30/11/2026: catálogo oficial das 25 civilizações, apresentações oficiais, notas 17.0.12260 e hotfix 17.0.12303 (12/11), guias comunitários de 21/11, AoE4 Helper e Explorer. Templários: comendas exclusivas por transição, exceção veneziana ao comércio, custo de fortaleza 350 O + 650 P, redução dos bônus hospitalários e de madeira, correção de classe Condottiero. Sengoku: limite Yatai 215 F, custo de feudos por referência, clãs, distinção de levas e unidades pagas, melhoria Early Ozutsu e restrição de Castle of the Crow ao cerco à distância. Abertura direta do Explorer apresentou índice dinâmico incompleto; dados indexados e árvore comunitária sem versão exata foram tratados como referência, notas oficiais prevalecem. Modelos matemáticos explicitam hipóteses; horários de build são metas, não testes próprios.
- Validador executado antes e após sobre arquivos reais: zero erros; aviso anterior HRE × Vikings. Cobertura mínima elevada a 22 e proteção nominal dos dois novos guias; remoção simulada de cada guia detectada. Guias e fontes anteriores preservados; interface alterada somente na versão, índices e chaves mantidos. Sem teste completo em navegador, partidas, replay específico ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Dinastia Tughlaq e Dinastia Jin; três manuais preliminares restantes.

## v0.8.1: manuais Tughlaq e Jin

- Dinastia Tughlaq e Dinastia Jin: 2.756 palavras teóricas adicionais (1.356 e 1.400), 11 entradas de fontes, seis questões comentadas por alternativa e oito missões. Total: 24/25 manuais, 26.851 palavras teóricas nas civilizações, 56 questões de civilização; 71.697 palavras teóricas e 156 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 30/11/2026: índice oficial de notícias, catálogo de 25 civilizações, notas da série 17.0, 15.3.8338, 16.1.10056 e 16.2.10604, apresentações oficiais, FAQ de expansões, guias de 21/11, Explorer e AoE4 Helper. Tughlaq: depósitos móveis, custo e população de Ballista, pesca sem Elephant Economics, desconto de pedra e renda Hisar; custos de War Elephant em azeite omitidos. Tabela completa de níveis individuais dos seis governadores não confirmada: apenas Ajmer e categorias funcionais descritas, com exercício para conferir no cliente. Jin: custo e limite de trabalhadores montados, discrepância de armadura omitida; pastagens, tributários, correções de mineração e defensores, melhorias Iron Pagoda e Bed Crossbow. Explorer exibiu índice dinâmico incompleto; atributos comunitários sem versão exata sinalizados. Timings e modelos com premissas explícitas, sem teste de partidas.
- Validador executado antes e após sobre arquivos reais: zero erros; aviso anterior HRE × Vikings. Cobertura mínima elevada a 24, proteção nominal dos dois novos guias e remoções simuladas detectadas. Guias e fontes anteriores preservados, interface alterada apenas na versão; índices e chaves mantidos. Sem teste completo em navegador, partidas, replay específico ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Escoceses, último manual preliminar de civilização; depois doutrinas, mapas, crises e formatos.

## v0.8.2: catálogo de civilizações aprofundado

- Escoceses: 1.406 palavras teóricas adicionais, seis entradas de fontes, três questões com justificativa por alternativa e quatro missões. Total: 25/25 manuais, 28.257 palavras teóricas nas civilizações e 59 questões de civilização; 73.103 palavras teóricas e 159 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 01/12/2026: índice oficial de releases, notas 17.0.12260 e hotfix 17.0.12303, página oficial escocesa, guia de 21/11, árvore e ficha do Hall no AoE4 Helper, roteiro MacroMindGG atualizado em 30/11 e Explorer. Gado, casas-torre, reembolso em ouro, viveiros, uso único das mobilizações, influência, tecnologias regionais, furtividade e ruínas. Custo e duração do Kirkman omitidos por ficha incompleta; contagem de tropas mobilizadas e tempos tratados como referências condicionais. A abertura do Explorer apresentou estrutura dinâmica incompleta. Nenhum replay foi observado; transcrição comunitária não é medição própria. Modelos matemáticos explicitam hipóteses e distinguem moedas.
- Validador executado antes e após sobre arquivos reais: zero erros, aviso anterior HRE × Vikings. Cobertura mínima elevada a 25, exigência nominal generalizada ao catálogo completo; 25 remoções simuladas, todas detectadas. Guias e fontes anteriores preservados; interface alterada somente na versão, índices e chaves mantidos. Sem teste completo em navegador, partidas, replay específico ou confirmação do CI remoto na preparação do commit.
- Próxima fase: 14 doutrinas. Divisão editorial proposta: primeiro Dark Age Rush, Feudal Rush, Feudal All-in e Tower Rush; depois avanço/expansão/defesa (Fast Castle, 2TC Boom, Fast Imperial, Turtle), pressão e desgaste (Raiding, Timing Push, Attrition, Containment) e controle de mapa/comércio (Map Domination, Trade Boom). Preserve fichas e interface; planeje esquema de aprofundamento, integração e testes antes de escrever. Depois mapas, crises e formatos.

## v0.8.3: doutrinas ofensivas

- Dark Age Rush, Feudal Rush, Feudal All-in e Tower Rush: 2.526 palavras teóricas, 14 entradas de fontes (possíveis repetições com catálogos anteriores), oito questões com feedback por alternativa e 12 missões. Total: 75.629 palavras teóricas e 167 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Pesquisa em 01/12/2026: índice oficial de atualizações, série 17.0, páginas oficiais de Mongóis, Ingleses, Franceses e Abássidas, guias comunitários de abertura, reconhecimento e cerco, fichas indexadas Explorer e AoE4 Helper, wiki de postos avançados. Distinguidos rush, all-in e negação territorial; corrigida descrição comunitária imprecisa de torre sem ataque automático versus guarnição. Explorer abriu incompleto; custos indexados e horários são referências, modelos explicitamente hipotéticos. Nenhuma partida ou replay executado.
- Integração aditiva em field-manual.js, preservando 14 resumos e nomes; renderizador existente expande conteúdo, diferencia 4 aprofundadas e 10 preliminares, busca conteúdo e oferece feedback individual de quiz sem persistência nova. Validador verifica cobertura, fontes, decisões, missões e alternativas. Testes antes/depois, quatro remoções simuladas, explicação removida e geração HTML de 14 cartões aprovados. Zero erros; aviso anterior HRE × Vikings. Sem teste completo em navegador, interação real ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Fast Castle, 2TC Boom, Fast Imperial e Turtle. Preserve contrato e eleve cobertura a oito. Depois Raiding, Timing Push, Attrition, Containment, Map Domination e Trade Boom.

## v0.8.4: avanço, expansão e defesa

- Fast Castle, 2TC Boom, Fast Imperial e Turtle: 2.823 palavras teóricas adicionais, nove entradas de fontes (possíveis repetições), oito questões com feedback por alternativa e 12 missões. Total: 8/14 doutrinas, 5.349 palavras e 16 questões nas doutrinas; 78.452 palavras e 175 questões no projeto. Contagem mecânica, não medida de qualidade.
- Pesquisa em 01/12/2026: índice oficial de releases, notas 17.0.12260/hotfix 17.0.12303, guias comunitários de planos, aldeões, HRE, marcos e mapas; fichas indexadas de TC, Suábia e Torre Branca. A série 17.0 aumentou tempo-base de TC a 165 s e vida de aríete a 410. Custo comum de TC de 400 M + 300 P e desconto de 10% de Suábia tratados como referências comunitárias e históricos indexados, não medições no cliente. A abertura das fichas Explorer mostrou estrutura dinâmica incompleta; resultados de prévia não usados como versão vigente. Modelos explicitam premissas, moedas e cronograma de prontidão. Sem partidas ou replays observados.
- Integração aditiva no contrato existente. Oito remoções simuladas detectadas, teste negativo de explicação ausente, geração de 14 cartões (8 aprofundados, 6 preliminares) e validação estrutural aprovados; zero erros, aviso anterior HRE × Vikings. Dados anteriores, renderizador, índices e chaves de progresso preservados; index alterado apenas no número da versão. Sem teste completo em navegador ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Raiding, Timing Push, Attrition e Containment. Depois Map Domination e Trade Boom.

## v0.8.5: incursões, janelas, desgaste e confinamento

- Raiding, Timing Push, Attrition e Containment: 2.728 palavras teóricas adicionais, 12 entradas de fontes (possíveis repetições), oito questões com feedback por alternativa e 12 missões. Total: 12/14 doutrinas, 8.077 palavras e 24 questões nas doutrinas; 81.180 palavras e 183 questões no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 01/12/2026: índice oficial de releases, notas 17.0.12260, suporte com registro de 17.0.12303, páginas oficiais de civilizações e expansão, guias de incursões, combate, reconhecimento, mapas, locais sagrados, relíquias, enfrentamento macedônico e indicadores de replay. Mudanças de custo de Gilded Landsknecht e alcance Sipahi registradas. Distinguidos custos e capacidade de reposição da Ordem do Dragão, recrutamento em grupos da Horda Dourada e concessões dos Vikings. Horários comunitários são referências condicionais; modelos de renda, reposição, dano e tempo são hipóteses. Não foi executado jogo ou replay. Evitados atributos dinâmicos não verificados e inferência de vitória a partir de proporções de mortes.
- Integração aditiva. Doze remoções simuladas detectadas, teste negativo de explicação ausente, geração de 14 cartões (12 aprofundados, dois preliminares) e validação estrutural aprovados. Zero erros; aviso anterior HRE × Vikings. Dados anteriores preservados e index alterado somente na versão, sem novas dependências ou persistência. Sem teste completo em navegador ou confirmação de CI remoto na preparação do commit.
- Próximo lote: Map Domination e Trade Boom. Após 14/14 doutrinas, aprofundar mapas, crises e formatos conforme HANDOFF.

## v0.8.6: domínio territorial e comércio; catálogo de doutrinas completo

- Map Domination e Trade Boom: 1.965 palavras teóricas adicionais (933 e 1.032), sete entradas de fontes (possíveis repetições), seis questões com feedback por alternativa e oito missões. Total: 14/14 doutrinas, 10.042 palavras e 30 questões nas doutrinas; 83.145 palavras e 189 questões no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 01/12/2026: índice oficial de releases, notas 17.0.12260 e hotfix 17.0.12303, atualização histórica 9.1.109/9.1.176, guias de comércio, ouro, terreno, locais sagrados, relíquias, páginas oficiais francesa, abássida e mongol e fichas comunitárias. Distinguida pausa do cronômetro sagrado por tropas de captura com unidade elegível, corrigindo a orientação imprecisa do guia comunitário. Mudanças geográficas de Carmel, Danube River e Oasis, correção de Grand Bazaar e aumento da geração Sultanhani registrados. Explorer mostrou estrutura dinâmica incompleta; fórmula exata de rendimento comercial não adotada. Valores de rota e retorno são modelos hipotéticos; custos de mercador e caravana são referências comunitárias, sem teste no cliente. Nenhuma partida ou replay observado.
- Integração aditiva: 14 remoções simuladas detectadas, teste de explicação ausente, geração HTML dos 14 cartões aprofundados, validação estrutural sem erros; aviso anterior HRE × Vikings. Validador exige os 14 nomes do catálogo. Dados e chaves anteriores preservados; interface alterada apenas na versão. Sem teste completo em navegador ou confirmação de CI remoto na preparação do commit.
- Próxima fase: seis arquétipos de mapa em training-lab.js. Lotes propostos: Aberto, Semifechado, Fechado; Híbrido, Aquático, Recursos disputados. Inspecionar renderizador e contrato antes de editar, reaproveitar padrões de doutrinas e manter dados originais, rotas, busca e persistência. Depois aprofundar crises e formatos.

## v0.8.7: mapas terrestres e terreno

- Aberto, Semifechado e Fechado: 2.318 palavras teóricas (Aberto: 747; Semifechado: 757; Fechado: 814), seis entradas de fontes, seis questões com feedback por alternativa e nove missões. Total: 85.463 palavras teóricas e 195 questões aprofundadas no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 01/12/2026: índice oficial de releases, atualização 17.0.12260 e hotfix 17.0.12303 de 12/11, notas 16.2.10604 e atualização histórica 17718, guias de tipos de mapas e colinas/fechados (série 17.0). Alterações de ovelhas e mercados de Dry Arabia, abertura de Hill and Dale, geração de High View, Carmel e Oasis. Classificação semifechada é categoria editorial pela geração real, não taxonomia oficial. Ficha wiki de Hill and Dale não abriu (402), descartada. Custos de paliçadas e marcos são referências comunitárias; modelos de coleta, deslocamento e defesa são hipóteses. Sem partidas ou replays observados; não é lista atual do pool ranqueado.
- Integração aditiva em training-lab.js com o contrato mapDeepSources/mapDeepGuides; cartões e resumos existentes mantidos, expansão de leitura com rótulo de revisão e quizzes por alternativa. Ajustado diagrama semifechado para mostrar rota lateral. Validador protege ordem dos seis arquétipos, três guias, fontes, estrutura e explicações; três remoções simuladas detectadas, explicação ausente detectada, geração HTML de seis cartões e feedback certo/errado com DOM simulado aprovados. Zero erros, aviso anterior HRE × Vikings. Sem teste completo em navegador, partida, replay ou confirmação de CI remoto na preparação do commit. Chaves e cálculos anteriores preservados.
- Próximo lote: Híbrido, Aquático e Recursos disputados. Acrescentar dados via Object.assign, elevar baseline e proteger seis nomes; depois crises e formatos.

## v0.8.8: mapas híbridos, aquáticos e recursos disputados

- Híbrido, Aquático e Recursos disputados: 2.679 palavras teóricas adicionais (Híbrido: 806; Aquático: 945; Recursos disputados: 928), oito entradas de fontes, nove questões com feedback por alternativa e 11 missões. Total: 6/6 arquétipos, 4.997 palavras e 15 questões em mapas; 88.142 palavras e 204 questões no projeto. Contagem mecânica, não medida de qualidade.
- Consulta em 01/12/2026: índice oficial de releases e suporte (17.0.12260 e 17.0.12303), atualizações históricas 24916, 11.0.782 e 9.1.109, guia comunitário naval de 13/11 e guias de relíquias, locais sagrados e ouro. Triângulo naval histórico, mudanças de pesca, contestação do cronômetro sagrado, Danube River, Carmel, High View e Oasis. Preços comunitários e parâmetros comuns identificados como referência, não universalizados; nenhuma fórmula exata de pesca ou comércio presumida. Modelos de coleta, filas, deslocamento e defesa são hipotéticos. Sem partidas ou replays observados. Regras de unidades exclusivas devem ser verificadas no cliente.
- Integração aditiva, todos os resumos e diagramas mantidos. Validador protege os seis nomes do catálogo; seis remoções simuladas e explicação ausente detectadas. Geração de seis cartões, cabeçalho 6/6 e 45 alternativas de quiz com DOM simulado aprovados. Zero erros, aviso anterior HRE × Vikings. Chaves, rotas e modelos econômicos preservados; index alterado só na versão. Sem teste completo em navegador, jogo ou confirmação de CI remoto na preparação do commit.
- Próxima fase: oito protocolos de crise de crisisManual em training-lab.js. Primeiro Cavalaria na economia, Tower rush, Perdi meu exército, Fiquei sem alimento; depois Fiquei sem ouro, Estou travado na população, Meu aliado está caindo, Inimigo chegou à Imperial antes. Manter seletor, resumo e link de counters; acrescentar protocolo aprofundado e feedback por alternativa, validar cobertura, ordem, recuperação e critérios. Depois formatos de partida.

## v0.8.9: primeiros quatro protocolos de crise

- Cavalaria na economia, Tower rush, Perdi meu exército e Fiquei sem alimento: 2.281 palavras teóricas (Cavalaria na economia: 554; Tower rush: 573; Perdi meu exército: 570; Fiquei sem alimento: 584), seis fontes catalogadas, 12 questões com feedback por alternativa e 12 missões. Total: 90.423 palavras teóricas e 216 questões aprofundadas; 129/138 tópicos do escopo. Contagem mecânica, não medida de qualidade.
- Consulta em 02/12/2026: notas oficiais 17.1.12388, guias comunitários 17.0 sobre incursões, torres, combate, aldeões e alimento. Alterações de Steppe Lancers, recompensa mongol, Escola Militar, Forlorn Hope, ovelhas e fazendas vikings, gado escocês e cervos transportados incorporadas nos novos protocolos. A orientação comunitária sobre torre sem armamento foi qualificada; guarnição, escolta e melhorias importam. Valores comunitários são referências históricas, modelos são hipóteses, nenhum replay ou partida foi executado. A interface sinaliza revisão pendente do material anterior da série 17.0, sem substituir seus rótulos históricos.
- Validador executado antes e depois sobre conteúdos reais do commit: zero erros, aviso anterior HRE × Vikings (499 palavras). Quatro remoções simuladas e explicação ausente detectadas; oito opções do seletor, rótulos, 36 alternativas e link de counters verificados em DOM simulado. Dados anteriores preservados por anexação; índices e chaves mantidos, sem nova persistência. Sem teste completo em navegador, validação no jogo ou confirmação de CI remoto/publicação na preparação do commit.
- Próximo lote: Fiquei sem ouro, Estou travado na população, Meu aliado está caindo e Inimigo chegou à Imperial antes; depois cinco formatos. Após completar o escopo, priorizar auditoria de impacto 17.1 e testes técnicos/pedagógicos. Não atualizar valores antigos indiscriminadamente.

## v0.8.10: recuperação estratégica e catálogo de crises completo

- Fiquei sem ouro, Estou travado na população, Meu aliado está caindo e Inimigo chegou à Imperial antes: 2.463 palavras teóricas adicionais (Fiquei sem ouro: 593; Estou travado na população: 612; Meu aliado está caindo: 617; Inimigo chegou à Imperial antes: 641), oito entradas novas de fontes, 12 questões com feedback individual e 12 missões. Total: 8/8 crises, 4.744 palavras e 24 questões nas crises; 92.886 palavras e 228 questões no projeto; 133/138 tópicos do escopo editorial. Contagem mecânica, não medida de qualidade.
- Pesquisa em 02/12/2026: notas oficiais 17.1.12388, guia oficial introdutório, nota histórica 17718 sobre marcos em equipe e guias comunitários de ouro, comércio, relíquias, habitação, funções em equipe, combate e abertura. Alterações de impostos chineses, viveiro escocês, recompensa Jylland Knight, população da Ballista Elephant, capacidade e limites vikings, geração 3v3, Grenadiers, Red Palace e Forlorn Hope incorporadas. Valores comuns da série 17.0 são referências históricas, verificar exceções no cliente. Não presumida fórmula exata de comércio ou taxa de tributo. Modelos são hipóteses; sem partidas ou replays observados.
- Validador antes/depois sobre conteúdos reais: zero erros. Avisos: Sacro Império Romano × Vikings: 499 palavras teóricas; revisar profundidade. Oito remoções, explicação e critério ausentes e ordem invertida detectados; oito opções aprofundadas, 72 alternativas, resumos e link de counters aprovados com DOM simulado. Dados anteriores e chaves preservados; index alterado apenas na versão. Sem teste completo no navegador, jogo ou confirmação de CI remoto/publicação na preparação.
- Próxima entrega v0.9.0: cinco formatos em formatManual (1v1, 2v2, 3v3, 4v4, FFA). Preservar seletor, resumos e painel de preparação, ampliar fontes, decisões, missões, critérios e quiz. Depois auditoria de impacto 17.1 e testes técnicos/pedagógicos.

## v0.9.0: formatos de partida e conclusão do escopo editorial inicial

- 1v1, 2v2, 3v3, 4v4 e FFA: 2.869 palavras teóricas adicionais (1v1: 528; 2v2: 558; 3v3: 580; 4v4: 585; FFA: 618), nove entradas de fontes, 15 questões com feedback individual e 15 missões. Total: 138/138 tópicos, 95.755 palavras teóricas e 243 questões aprofundadas. Contagem mecânica, não medida de qualidade.
- Consulta em 02/12/2026: notas oficiais 17.1.12388 e 17.0.12260, regras históricas 17718 e 10.0.576, guia oficial introdutório, suporte sobre temporadas/rotação e modos personalizados, guias comunitários de flanco/interior e mapas. Distinção explícita entre FFA, Nomad e Dominion; recompensa histórica de capacidade não universalizada. Regras coletivas de marcos, geração 3v3/4v4, ovelhas e logística incorporadas. Modelos quantitativos são hipóteses, não medições; regras da sala e cliente prevalecem. Nenhuma partida ou replay observado.
- Validação antes/depois sobre arquivos reais: zero erros, aviso anterior HRE × Vikings (499 palavras). Cinco remoções, ordem invertida, critério e explicação ausentes detectados; cinco opções, painel de preparação e 45 alternativas aprovados com DOM simulado. Dados, rotas e chaves anteriores preservados; sem dependência ou persistência nova. Sem teste completo de navegador, jogo ou confirmação de CI remoto/publicação na preparação.
- Próxima fase proposta: v0.9.1, inventário e auditoria de impacto 17.1 nos conteúdos de 17.0, com evidências por alteração, localização das ocorrências, correções e metadados por capítulo. Priorizar correções com impacto na trilha base e nos seis adversários. Depois testes de navegador, acessibilidade, persistência e revisão pedagógica da trilha essencial. Não expandir matriz nem declarar v1.0 até critérios técnicos e pedagógicos definidos; validação de builds exige jogo ou evidência observada.

## v0.9.1: auditoria dirigida de impacto do 17.1

- Consulta em 02/12/2026: notas oficiais 17.1.12388, índice de lançamentos e data de build no SteamDB. Inventário de ocorrências em sete módulos registrado em AUDIT-17.1.md, com 17 correções pontuais em cinco manuais (Vikings, Jin, Tughlaq, Escoceses, Sengoku) e revisão dos cálculos afetados; 19 manuais com metadados individuais de impacto, seis mapas, 14 doutrinas, 9 lições com notas específicas e 60 confrontos com avisos por participantes (58 com impacto específico). Base histórica preservada; não se recalcularam taxas de vitória nem se declararam builds testadas. Total de 95.837 palavras teóricas e 243 questões, 138/138 tópicos.
- Validador antes/depois: zero erros, aviso anterior HRE × Vikings. Teste negativo de metadado ausente aprovado; geração de 60 avisos e escape de HTML verificados por função JavaScript, não navegador. Chaves, índices, rotas e progresso preservados. Não houve teste completo de navegador, execução de jogo ou verificação integral das referências comunitárias. Publicação e CI remoto verificados separadamente quando disponíveis.
- Próxima etapa v0.9.1.1: completar a triagem restante (ver relatório), corrigir contradições e revisar fontes prioritárias antes de v0.9.2. Não tratar nota de impacto como auditoria factual completa.

## v0.9.1.1: coerência de balanceamento e quizzes

- Errata Steppe Lancers: tecnologia dos Keshiks, não unidade. Fontes oficiais 7.0.5861 e 17.1 cruzadas. Corrigidos manuais, crises, doutrinas, confrontos, fichas e resumos. Cinco arcos do Salão e dois lanceiros: 300 F/265 M nominais; treinador e lição atualizados. Horda Dourada e notas de impacto corrigidas. Mehter e Forlorn Hope integrados.
- 60 pares inspecionados por campos de scouting e quiz; 30 respostas de scouting e 20 resumos ajustados. 60 questões antes com resposta central: agora 20 em cada posição; semântica, estatísticas e roteiros históricos preservados. Nove fontes comunitárias abertas, série 17.0; Explorer incompleto. Relatório AUDIT-17.1.md contém links e limites.
- Validador: zero erros, zero avisos (HRE × Vikings recebe contexto de Forlorn Hope); três testes negativos aprovados, equivalência de 60 respostas e estatísticas verificada. 96.000 palavras teóricas e 243 questões, 138/138 tópicos. Sem navegador real ou jogo; auditoria integral e referências restantes pendentes. Próxima fase v0.9.2: testes técnicos, persistência, responsividade e acessibilidade.

## v0.9.2: auditoria técnica

- Corrigidos último botão Próxima, ciclo do cronômetro ao mudar de rota, registros malformados de treino, validação de números de tentativas, diário com array inválido e mensagens de falha de armazenamento; dados válidos mantidos nas oito chaves antigas. Adicionado cache de sessão sem persistência nova. Contenção de largura e foco visível, link de salto para conteúdo.
- Suíte automatizada Chromium em CI (dependência apenas de teste): 59 rotas, 60 confrontos, quizzes, oito chaves, recarga, filtros, três modelos econômicos, viewport 320/390/768, teclado e armazenamento inválido/bloqueado. Status real no workflow Browser audit; não confundir suíte escrita com execução aprovada. Ambiente de preparação sem DNS para GitHub Pages.
- Validador estrutural antes/depois: zero erros/avisos; dados e contagens idênticos. Próxima fase v0.9.3 condicionada à aprovação técnica. Sem auditoria WCAG integral, teste de outros motores ou validação de jogo.

## v0.9.3: engenharia pedagógica

- Rota principal de seis etapas e 20 atividades iniciais, 237 minutos de estudo guiado estimado, não cronometrado com usuários. Missões integrais, partidas, replays e repetições são adicionais. Cada atividade inclui ação, evidência, exceção e atalho para ferramenta existente. A conclusão ainda exige missão integral e acerto das questões; não altera a regra de progresso.
- Página inicial recomenda primeiro índice pendente; academia agrupa lições sem mudar ordem/índices. Teoria e tabela da lição ficam em detalhes expansíveis, fontes preservadas. Missões e quizzes acessíveis sem abrir teoria. Sem novas chaves ou dependências. Validador estrutural e três testes negativos aprovados; suíte Chromium anterior aprovada, nova regressão em CI precisa ser confirmada.
- Limites: sem teste com aprendiz real, sem estimativa medida de tempo, sem validação de estratégias em jogo. Próxima fase v0.9.4 após CI: treinamento interativo, diagnóstico e feedback de alternativas.

## v0.9.4: treinamento interativo (primeiro lote)

- Doze cenários existentes receberam 36 explicações específicas de alternativa, habilidades e links de revisão. Resposta correta, ordem e IDs anteriores preservados. Primeira resposta por cenário por rodada entra no diagnóstico, até 20 registros recentes por cenário; revisões não apagam o erro inicial. Nova rodada reinicia somente controle de tentativas, sem limpar histórico. Diagnóstico descritivo por habilidade, sem inferir domínio do jogo.
- Registro aditivo journal.tacticalFirst no objeto da chave aoe4.journal.v1, com índices de cenário estáveis e arrays first de alternativas. Booleanos resolvidos em aoe4.decisions.v1 mantidos. Diário e dias anteriores preservados. Nenhuma chave nova. Comparação de abertura usa até três registros válidos, variação dos dois últimos, com foco em perdas/ociosidade; valores autodeclarados, não medidos pelo projeto.
- Validador estrutural antes/depois zero erros/avisos, três testes negativos e modelos determinísticos. CI Chromium ampliado para feedback distinto, primeira resposta, rodada, recarga, diário legado e comparação. Status real depende do workflow. A v0.9.3 teve falha de padrão de URL no teste, corrigida no commit da39fc1254023f718eba88fb07e986734782de4c; integrar apenas após confirmação. Próxima etapa v0.9.4.1: ampliar feedback específico de quizzes de confrontos e civilizações; validação em jogo continua pendente.

## v0.9.4.1: feedback dos manuais e confrontos

- 59 questões de civilizações: 31 já tinham justificativas A/B/C em uma string; separadas para mostrar apenas a alternativa escolhida. 28 receberam dois comentários novos de distratores. 60 confrontos receberam 120 comentários específicos dos distratores, mantendo a justificativa correta original. Total 357 feedbacks, 176 novas justificativas de distratores. Base: questões, mecânicas e referências já presentes; sem novos atributos de patch ou alegações de jogo.
- Catálogos civQuizFeedback e matchupQuizFeedback vinculam enunciado e opções exatos à lista why; a ordem final dos confrontos após v0.9.1.1 foi preservada. Os objetos de guias e quizzes originais são idênticos antes/depois, sem alterações nas chaves, respostas ou estatísticas. Validador exige alinhamento, cobertura e distinção de alternativas; três testes negativos aprovados. CI ampliado para 177 cliques de civilização e 180 de confronto com texto exato. Não declarar execução aprovada até consultar o resultado.
- v0.9.3 aprovada na execução 46916310814 e v0.9.4 na 46916824793, integradas à main. 138/138 tópicos, 96.000 palavras teóricas e 243 questões mantidos; comentários não entram na contagem teórica. Próxima fase v0.9.5 após CI: protocolo de validação prática, registrar evidências de partidas efetivamente observadas, sem fabricar resultados. Auditoria factual integral continua pendente.

## v0.9.5: protocolo de validação prática

- Dez protocolos, 20 métricas, meta proposta de 21 observações reais comparáveis; nenhuma partida ou replay observado pelo projeto. VALIDATION-PRACTICE.md detalha execução e limites.
- journal.practiceRuns aditivo na chave aoe4.journal.v1, sem chaves novas ou coleta externa. Valores ausentes nulos; comparação de contexto idêntico, sem pontuação de domínio. Histórico autodeclarado, não independente.
- Validador antes/depois sem erros/avisos, três testes negativos e verificações determinísticas. CI ampliado para estado vazio, rejeição, gravação, comparação, isolamento e recarga com registros sintéticos. Consultar resultado antes de integrar. v0.9.4.1 aprovada em 46918931482 e integrada. Próxima fase: evidências reais; distinguir estabilidade de eficácia competitiva.

## Projeto 2.0 (fase P0)

- Base v0.9.5 aprovada integralmente na execução 46920220395 e integrada à main. Plano [PRODUCT-2.0.md](PRODUCT-2.0.md) registra posicionamento público, direção artística, navegação, perfil opcional, 625 pares com cobertura real explícita, consulta de partida, busca, visualizações, revisão editorial, autoria e critérios de não regressão.
- Nesta entrega somente documentação de produto e continuidade. Nenhum dado, funcionalidade, versão de runtime ou chave de progresso alterado. Próxima etapa P1: piloto visual isolado, duas propostas, comparação e revisão antes de integração. Validação real de jogo continua pendente.

## 2.0-P1: piloto visual

- Campo e Atlas, duas marcas SVG originais, tokens CSS, seletor reversível por URL e menu mobile recolhível na home e primeira lição. Visual original disponível. Sem mudança de conteúdo, dados ou chaves; seis blobs e funções/dados inline anteriores ao roteador preservados integralmente. Validador zero erros/avisos e resultado idêntico à base.
- CI anterior mantido e ampliado com comparação real de baseline, 27 capturas em três larguras, contraste, teclado, integridade do main e fixture legada. Não declarar aprovação antes de verificar execução. Próxima fase: inspecionar capturas, corrigir regressões e escolher direção; depois P2. Não publicar candidata sem gate.

## 2.0-P2: interface consolidada

- Campo e Atlas, marca única. Menu de seis grupos, 14 entradas e 59 rotas preservadas, atalho mobile, home com ações rápidas e biblioteca acionável. Impressão abre detalhes temporariamente. Dados e funções anteriores ao shell idênticos, código não-home idêntico, validador zero erros/avisos. CI P1 histórico preservado; P2 acrescenta 116 comparações não-home, 118 rotas desktop, 354 larguras e 38 capturas. Resultado pendente; revisar CI e capturas antes de integrar. Próximo P3.
