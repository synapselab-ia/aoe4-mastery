# AoE4 Mastery 2.0 | Projeto de produto

Status: especificação aprovada como direção pelo responsável pelo projeto em 03/12/2026; piloto P1 implementado em branch isolada; CI e revisão visual ainda pendentes. Veja DESIGN-P1.md. Base técnica v0.9.5, commit 134e579b868efbaed54df944458b64942809f99b, auditoria Chromium [46920220395](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46920220395) aprovada. Não confundir proposta com funcionalidade entregue.

## 1. Posicionamento, público e limites

Manual brasileiro, independente, de aprendizado e estratégia de Age of Empires IV. A origem pessoal permanece: organizar o aprendizado do zero para jogar com amigos. A experiência passa a atender iniciantes, jogadores casuais, intermediários e competitivos de qualquer civilização do catálogo, sem transformar preferências de um usuário em padrão obrigatório para todos.

Proposta de valor: encontrar o que estudar agora, consultar o que fazer antes ou durante uma partida, treinar decisões e registrar evolução. A biblioteca continua completa e navegável mesmo sem configurar perfil. Sem conta, paywall, coleta externa ou dependência de IA em tempo de execução. O projeto foi desenvolvido com auxílio de IA e pesquisa documental; não atribuir experiência ou domínio competitivo ao autor sem comprovação. Notas pessoais só após aprovação e com evidências reais; não publicar nomes, mensagens privadas, perfis de amigos nem dados pessoais. Não inventar depoimentos, replays, resultados ou porcentagens de vitória.

A versão 1.x é a base de compatibilidade, não uma declaração de eficácia competitiva. A 2.0 é a próxima linha de produto, não motivo para antecipar uma versão estável sem validação. Manter v0.9.5 em produção até candidata aprovada. Toda etapa tem branch própria e integração sem force, com SHA esperado. Em caso de regressão, corrigir na branch; se publicada, usar revert verificável, não reescrever histórico.

## 2. Contrato de não regressão

- 138 tópicos: 20 lições, 25 civilizações, 60 confrontos aprofundados direcionais, 14 doutrinas, 6 mapas, 8 crises e 5 formatos. 96.000 palavras teóricas como fotografia da base, não meta de verbosidade. Nenhum tópico, exemplo, referência, tabela, missão ou explicação perdido. Redação pode ficar mais curta se preservar substância e evidência; mudanças factuais exigem revisão de fonte e registro explícito.
- 243 questões originais + 12 cenários táticos, 357 explicações de civilização/confronto, 36 explicações táticas. Preservar enunciados, respostas, índices e contratos nesta fase visual; revisão pedagógica posterior deve demonstrar equivalência ou melhoria com novos critérios, não remover exercício original sem revisão explícita.
- Preservar 59 rotas existentes e links diretos, inclusive #lesson/0 a #lesson/19 e #civ/0 a #civ/24. Preservar todas as ferramentas, impressão, filtros, seletores, simulações, timer, diário, checklists, feedback, modelos econômicos, dez protocolos, 20 métricas. Sem perda do acesso em dispositivos móveis ou teclado.
- Chaves antigas intocadas: aoe4.done.v1, aoe4.journal.v1, aoe4.build.v1, aoe4.attempts.v1, aoe4.decisions.v1, aoe4.civPractice.v1, aoe4.matchupSelection.v1, aoe4.matchupPractice.v1. Perfis e preferências em chave aditiva versionada, nunca migrar destrutivamente nem interpretar progresso como nível competitivo. Carregar sem perfil ou com perfil inválido preserva a experiência anterior. Sem reordenar catálogos.
- A configuração de perfil não marca lições concluídas nem reseta seleções, anotações, registros autodeclarados ou respostas. Alterar perfil não modifica histórico. Dados privados ficam neste navegador; exportação e importação somente por ação explícita, com confirmação e validação, sem sobrescrever silenciosamente.
- Antes de cada alteração, executar validador sobre base real; após, comparar objetos protegidos e fontes integralmente (JSON canônico / hashes de blobs nas fases puramente visuais). Contagem igual não prova equivalência. Mudanças editoriais devem ter diff por guia, inventário do que foi movido ou reescrito e verificação de números/referências. Elevar baseline somente para novas entregas verificadas.
- Manter suíte Chromium da v0.9.5 (59 rotas, 177 larguras de 320/390/768, 357 alternativas, persistência, storage bloqueado, dados malformados, comparações, ciclos de timer). Não relaxar asserções. Acrescentar testes para cada componente novo, navegação por teclado, estado vazio, leitura longa, impressão, links diretos, atualização a partir de fixture realista de versão antiga. Testar Firefox e WebKit antes de 2.0 estável, distinguindo disponibilidade e resultados reais.
- Metas propostas para 2.0: WCAG 2.2 AA como objetivo verificável, contraste 4,5:1 para texto comum e 3:1 para texto grande/controles relevantes, zoom 200%, foco visível e sem armadilhas, controles de toque confortáveis (44 px alvo recomendado), labels, sem cor como único sinal, respeitar prefers-reduced-motion. Sem afirmar conformidade até auditoria. Sem rede necessária para funções centrais depois de carregar arquivos locais. Sem frameworks novos nesta fase. Registrar tamanho e tempo de carregamento em condições reproduzíveis antes de decidir orçamento; meta evitar aumento desnecessário, medir em vez de supor.
- Gate de publicação: zero erros/avisos não explicados, CI aprovado, revisão visual com capturas antes/depois (desktop/mobile), verificação de acessibilidade e tarefas, comparação do conteúdo/estado, registro de pendências e confirmação do deploy Pages. Nenhum resultado de jogo inventado.

## 3. Experiência e arquitetura da informação

Seis entradas principais, com grupos abertos na seção atual e recolhíveis. Rotas originais continuam como fonte de verdade, sem exigir redirecionamento ou renomear IDs.

| Grupo | Conteúdo existente | Rota |
|---|---|---|
| Início | Continuação, perfil, preparação de partida, últimas notas | #home |
| Aprender | Trilha completa, fundamentos e teoria opcional | #academy, #lesson/N |
| Civilizações | Catálogo, guias, confrontos, counters | #civs, #civ/N, #matchups, #counters |
| Treinamento | Sete dias, abertura, decisões, simuladores, diário e prática | #training, #build, #decisions, #economy |
| Estratégia | Doutrinas, mapas, formatos e crises | #doctrines, #maps, #formats, #crisis |
| Consulta rápida | Ficha de partida, cola, resposta a emergências | #quick |

Página inicial para visitantes novos: descrição simples, CTA Começar a aprender, acesso imediato a Consulta rápida e biblioteca, escolha opcional Configurar meu perfil. Quem já tem progresso vê Continuar de onde parei e status real. Quem tem perfil configurado vê foco personalizado, sem perder caminho completo. Não iniciar modal obrigatório. No mobile, cabeçalho compacto com menu expansível, consulta rápida sempre fácil de alcançar, sem 14 botões antes do conteúdo. No desktop, sidebar de grupos e navegação contextual. Cabeçalho e breadcrumbs simples. Back/forward e fragmentos devem continuar funcionando; abrir menu não deve mover foco de maneira indevida. O botão voltar do navegador não perde estado.

Fluxos de referência:
1. Primeira visita: Início > começar direto ou configurar > recomendação > lição > missão > quiz > continuar.
2. Jogador intermediário: perfil opcional > diagnóstico existente ou busca > treino direcionado > revisão de teoria, sem completar artificialmente etapas anteriores.
3. Sala de partida: consulta rápida > própria civilização, formato, tipo de mapa e oponentes > ficha curta > aprofundar somente se houver tempo.
4. Retorno: abrir link direto ou início > retomar progresso > ajustar perfil a qualquer momento.
5. Pós-partida: diário > protocolo > evidência observada/inconclusiva > comparação de condições > revisão de lição ou confronto.

Critérios de usabilidade propostos: primeira lição e consulta rápida alcançáveis em até duas ações a partir da home; guia de civilização e busca em até três; nenhuma obrigatoriedade de onboarding. Medir tarefas com usuários reais, quando houver; não inventar métricas observadas.

## 4. Perfil e personalização

Contrato proposto: aoe4.profile.v1, objeto {schema:1, level, preferredCivs, primaryCiv, formats, ownedExpansions, interests, priorityOpponents, studyMinutes, configured}. Todos os campos opcionais ou com fallback seguro; validar valores contra catálogo, limite de arrays, remover duplicados sem perder estado válido. Civilização ainda não escolhida é null. level: iniciante/casual/intermediario/competitivo; formatos: 1v1/2v2/3v3/4v4/FFA/IA. Usar catálogo real de expansões e propriedade individual, não booleano que desbloqueia todas as DLCs. Não exigir DLC para estudar inimigos; filtro de jogáveis só afeta recomendações de escolha própria. Permitir não informar propriedade, escolher várias civilizações, formatos e oponentes; nenhum adversário preselecionado para todos. Não inferir habilidade de Elo ausente.

Motor determinístico local: iniciante recebe fundamentos e sugestões de civilização com justificativa, não obrigação de Ingleses; casual recebe trilha de consolidação e problemas de execução; intermediário recebe diagnóstico, revisão de erros e guias; competitivo recebe aprofundamento e treino contextual. Nenhum nível pula ou marca lições como feitas. Perfil sem escolha mantém rota clássica como opção, com acesso a todo conteúdo. Abertura inglesa permanece rotulada como inglesa; para outra civilização, usar guia real e treino de execução transferível, não trocar nomes em uma build inglesa. Protocolos ingleses continuam explicitamente ingleses até haver protocolos revisados para outras civilizações. FFA, equipes e 1v1 influenciam prioridades e linguagem, não alteram mecânicas universais. Preferências persistem, seleção manual vence recomendação. Explicar por que algo foi recomendado; não sugerir domínio por porcentagem arbitrária.

Perfis de aceitação: usuário antigo com progresso e diário; iniciante sem expansões; usuário sem civilização preferida; veterano de Mongóis em FFA; francês 3v3; jogador de uma DLC específica que não possui as outras; múltiplos interesses; visitante em modo consulta sem perfil; perfil corrompido e storage indisponível. Sem reset ou escrita de chaves antigas ao apenas configurar perfil.

## 5. Cobertura de confrontos e preparação da partida

Catálogo atual: 25 × 25 = 625 pares direcionais, incluindo espelhos. 60 aprofundados (9,6%); 565 sem guia específico. Todos os pares devem se tornar selecionáveis, sem fabricar 565 manuais automaticamente. Diferenciar com texto explícito:
- Guia completo: os 60 existentes, sempre prevalecem sobre composição genérica. Preservar conteúdo, quiz, estatística com patch/amostra/fonte, notas e checklist. Incrementar cobertura só após revisão individual.
- Orientação geral: combinação de fichas existentes e regras condicionais revisadas por classe/era, com links para ambos manuais e fontes. Não chamar de guia específico, não inventar números, marcos, unidade indisponível, janela, win rate ou build. Mostrar lacunas. Não substituir guias completos por resumo geral.
- Sem evidência suficiente: mostrar guias dos dois lados e fundamentos relevantes, sem inventar recomendação.

Contrato proposto: resolveMatchup(own,enemy,context) retorna kind (deep/general/insufficient), ids, links, rationale, caveats e fontes, sem gravar progresso. Campo de comparação e seleção não aceita nome inválido. Pair ID mantém os nomes canônicos atuais; jamais inverter direção. Testar todos os 625 pares, 60 completos, 565 restantes, espelhos, DLCs e seleção persistida antiga; não misturar notas de pares. Usar grupos de oponentes prioritários configuráveis, não pressupor seis únicos em todo produto. Priorizar aprofundamento por utilidade demonstrada em perfis/feedback real, sem coleta automática de telemetria.

Ficha de sala: própria civ, até sete oponentes para contexto de oito jogadores quando cabível, aliados opcionais, formato, tipo de mapa, regras especiais (somente informadas pelo usuário). Mostrar plano inicial, sinais para observar, ameaças e respostas condicionais, como recuar, próximos links. Separar ameaça provável de sinal observado, composição própria disponível de recomendação genérica, FFA de 1v1. Não fazer ranking de adversários automaticamente por reputação. Sem APIs externas durante partida; usar dados locais e rápido acesso a crises/counters. Não pressupor contagem regressiva fixa da sala.

## 6. Direção artística proposta

Conceito: caderno de campo estratégico contemporâneo, com sinais de ferramenta competitiva, não fantasia medieval genérica. Marca compacta: wordmark AoE4 Mastery e símbolo geométrico original de quatro quadrantes / rotas convergentes; explorar duas variantes antes da adoção. Não usar brasão oficial, emblema de civilização ou logotipo do jogo como marca própria. Sem efeito vidro, neon excessivo, sombras pesadas, gradientes decorativos, repetição de cartões ou frases motivacionais. A estética serve a leitura e decisão.

Paleta candidata (a verificar em protótipo): fundo escuro #15191F, superfície #20262E, divisórias #414B58, texto #F3F0E9, secundário #B7C0CA, ação azul #9CC7F4, aviso âmbar #E8B56A, sucesso #8BC6A0, erro #F2A49A. Recursos em cores próprias acompanhadas de ícone e texto, nunca apenas cor. Modo claro opcional após validar contraste e impressão; não introduzir tema inacessível. Tipografia principal sans-serif de sistema bem hierarquizada; números tabulares para recursos/tempos, serif editorial apenas se houver razão clara. Fontes externas só licenciadas e preferencialmente locais. Ícones próprios SVG simples, traços coerentes, sem usar imagens sem autorização. Capturas de partida próprias ou ativos com autorização/licença e atribuição; manter registro ASSETS.md de origem, autor, licença e restrições. Sem copiar interface proprietária literalmente. Sem usar IA para simular screenshots reais.

Layout proposto: desktop sidebar 224–256 px, coluna de leitura 65–80 caracteres, área de dados larga quando necessário; mobile uma coluna com resumo acionável antes da teoria. Espaçamento modular de 4/8/12/16/24/32 px; hierarquia mais plana, bordas e divisórias para agrupar sem caixas em todos os parágrafos. Tabelas com rótulo, cabeçalho claro, scroll local quando indispensável, versão compacta em tela estreita. Artigos com sumário contextual e âncoras, blocos distintos: instrução, exceção, exemplo, dado histórico, fonte. Status editorial pequeno, sem selos decorativos.

Wireframe da home (não implementado):
[Marca] [Busca global] [Perfil]
[Menu agrupado] | Próxima sessão / Continuar
                | Consulta de partida [Minha civ] [Formato] [Preparar]
                | Biblioteca: aprender | civilizações | estratégia
                | Treino e últimas observações reais, se existirem
                | Sobre e fontes, discretos no rodapé

Wireframe do confronto:
[Minha civ] × [Adversário] [Status editorial] [Formato]
Ações em 30 segundos | Sinais para reconhecer | Erro a evitar
[Diagrama específico ou comparação adequada à interação]
[Plano por fase] [Respostas condicionais] [Guia completo]
[Exercícios, quiz, checklist, nota e fontes]
Sem ocultar alertas de patch obrigatórios atrás de interação não óbvia.

## 7. Linguagem, autoria e organização editorial

Trocar títulos institucionais por termos de jogador: Academia de guerra > Aprender, Dossiê de adversários > Confrontos, Laboratório tático > Treinar decisões, Critério de passagem > Quando avançar, Evidência de execução > Como saber se deu certo. Manter terminologia estratégica precisa com primeira explicação em português e equivalente inglês (scouting, rush, overextension, boom, third-partying, etc.). Evitar slogans em tríades, frases repetidas de efeito, jargão corporativo e negativas em excesso. Não encher texto de gíria nem fingir voz autoral experiente. Preferir verbos de ação, exemplos concretos, causa/efeito e exceções. Não trocar palavras mecanicamente.

Fases: revisar microcopy da navegação e home primeiro; piloto das quatro primeiras lições e seis confrontos ingleses; comparar texto/afirmações antes/depois; depois 20 lições, 25 civs, 60 confrontos, doutrinas, mapas, crises e formatos em lotes. Preservar missões, tabelas, conceitos, fontes, limites e todos os cálculos. Separar primeira ação (rápida), explicação completa (opcional) e referências, com conteúdo original acessível. Variar apresentação conforme assunto: contra Mongóis diagrama de defesa/rotas, Abássidas janela de expansão, Ordem do Dragão comparação de custo/armadura, Horda rotas de proteção, Vikings mudança de composição, Macedônia sinais e antipesados. Não aplicar a mesma visualização a todos os pares.

Página Sobre: apresentar origem pessoal e propósito público, mencionar auxílio de IA e pesquisa documental com honestidade. Rótulos: documentado, revisado em patch X, hipótese/exemplo, registro autodeclarado, observado com replay quando houver evidência real. Não transformar data de consulta em homologação. Caderno de aprendizado pessoal: notas e capturas autorizadas, data/patch/contexto, erro, hipótese e correção; publicar somente com aprovação explícita, anonimizando terceiros. Casos FFA podem ser hipotéticos/anônimos, claramente rotulados; não reutilizar conversas privadas literalmente. Separar diário privado e artigos públicos. Nada de inventar narrativa em primeira pessoa.

README público curto: propósito, como usar, escopo real, link ao site, fontes, limitações e contribuição. Mover histórico integral existente para CHANGELOG.md sem perda, manter HANDOFF/AGENTS e AUDITs como documentação técnica. Revisar links e linguagem; não esconder histórico de IA ou reescrever autoria.

## 8. Ferramentas visuais e treino

Build orders: timeline por evento e opcionalmente tempo de referência, distribuição de aldeões, custo de recursos, requisitos de marco, casas, fila, primeira unidade, decisões condicionais e interrupções. Começar com build inglesa existente, validar equivalência com texto original, diferenciar custos antes/depois de descontos e patch. Não criar cronograma cronometrado como se testado. Timer, checklist e log antigos intactos. Ícone + texto, exportação/impressão compacta, modo de contraste adequado.

Counters: matriz visual de classes, armadura, mobilidade e papel, com ressalvas por unidade/civ/era e link ao guia. Evitar triângulo simplificado como garantia. Mini-mapas em SVG originais, setas com legenda e descrição textual; estudos de caso com premissas identificadas, não screenshots fictícios.

Quizzes: manter todos existentes e feedback individual. Novos cenários difíceis opcionais com alternativas plausíveis, trade-offs, informações incompletas, decisão e consequência; indicar premissa que torna uma opção mais adequada, reconhecer outras viáveis. Não alterar critério de conclusão dos usuários antigos sem migração acordada. Começar com 12 cenários e seis confrontos ingleses como piloto; testar alinhamento dos índices e feedback.

Busca global local: indexar título, termos, sinônimos PT/EN, seção, civ e rota de todo catálogo; insensível a acentos, destaque e resultado contextual, navegação por teclado, estado vazio útil. Não carregar todas as páginas simultaneamente para pesquisar; índice leve derivado dos dados, não segunda base desatualizada. Favoritos opcionais em chave separada, glossário contextual, referências cruzadas, impressão de fichas e exportação explícita de notas. Garantir que os 138 tópicos originais são encontráveis. Nenhuma busca envia consulta a servidor.

Diário: manter prática v0.9.5 e critérios, sem pré-carregar evidência real. Evoluir apenas a UX, com comparação de condições, editar/corrigir registros com confirmação, exportar/backup local, sem interpretar tentativa como vitória. Preservar observações autodeclaradas e distinguir teste do site de validação no jogo.

## 9. Arquitetura e fases de implementação

Manter HTML/CSS/JS estático, GitHub Pages e zero dependências de runtime. Refatorar incrementalmente: tokens/styles em CSS separado, componentes de interface e funções de perfil/pesquisa/resolução em módulos com contratos claros, dados atuais intactos; preservar ordem de scripts ou atualizar validador conscientemente. Evitar migração simultânea de roteamento, persistência e dados. Primeiro testes de baseline e fixtures, depois UI. Novos IDs sem conflitos; funções puras testáveis, escape de texto inserido em HTML, sem execução de strings fornecidas pelo usuário, validar JSON importado.

| Entrega | Escopo | Gate específico |
|---|---|---|
| 2.0-P0 | Projeto de produto, baseline, inventário e critérios | Documento no GitHub, v0.9.5 aprovada, sem mudança funcional |
| 2.0-P1 | Tokens, marca, duas propostas de direção visual, protótipo home e uma lição | Comparação desktop/mobile, contraste, conteúdo idêntico, revisão de direção |
| 2.0-P2 | Navegação agrupada, home e shell responsivo, impressão | 59 rotas, teclado, 14 entradas preservadas, sem onboarding obrigatório |
| 2.0-P3 | Perfil local opcional, recomendações explicáveis | Casos de perfil, DLC individual, estado legado e malformado, oito chaves antigas intactas |
| 2.0-P4 | Seletores universais e consulta de sala | 625 pares resolvidos, 60 guias intactos, 565 rótulos honestos, nenhum dado inventado |
| 2.0-P5 | Build visual, counters, busca, glossário, favoritos e referências cruzadas | Equivalência de build, indexação 138/138, acessibilidade e impressão |
| 2.0-P6 | Revisão de microcopy, pilotos e lotes editoriais | Comparação semântica e de fontes, nenhuma perda de conhecimento |
| 2.0-P7 | Cenários plausíveis e caderno autoral | Quizzes antigos preservados, evidência real ou hipótese clara, aprovação de publicação de notas |
| 2.0-P8 | Auditoria final e candidata de lançamento | CI completo, navegador múltiplo, WCAG como objetivo, tarefas reais quando disponíveis, deploy confirmado |

Sequência depende de gates; nenhuma etapa futura está entregue. A 2.0 não exige preencher 565 guias antes de ser útil, mas deve deixar cobertura real transparente. Pesquisa documental nova só quando surgirem afirmações mecânicas, novos patches ou ativos; consultar fonte e registrar data/versão. A homologação prática continua separada conforme VALIDATION-PRACTICE.md; hoje zero partidas/replays observados pelo projeto. Os 21 registros propostos são meta pedagógica, não comprovação estatística. Critérios de produto e decisões visuais aqui são propostas, ajustáveis conforme revisão e uso real.

## 10. Primeira tarefa depois deste documento

2.0-P1 candidata: DESIGN-P1.md, duas variações de marca e tokens, protótipo navegável da home e da primeira lição em branch isolada. Confirme a execução de scripts/visual-pilot.py e examine o artefato p1-visual-comparison. Capturar base e protótipo em desktop e mobile; comparar funcionalidade e contraste; manter todos os dados originais. Não integrar redesign amplo sem aprovação da suíte e revisão visual. Só depois agrupar navegação e preparar perfil. Não começar refatoração maciça, novas centenas de confrontos ou reescrita global antes do piloto.
