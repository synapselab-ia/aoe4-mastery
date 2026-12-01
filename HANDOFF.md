# HANDOFF | Continuidade do AoE4 Mastery

## Entrada para novos agentes
Leia este arquivo, AGENTS.md e README.md antes de editar. O repositório é a fonte de verdade; não dependa da memória de um chat. Não publique nomes de amigos, dados pessoais, conversas privadas ou credenciais. A branch main é a linha de desenvolvimento. O checkpoint/v0.7.0-before-handoff preserva a versão anterior à organização. Não altere essa branch.

## Última entrega registrada
v0.8.7: 20/20 lições, 25/25 civilizações, 60/60 confrontos prioritários, 14/14 doutrinas e 3/6 mapas aprofundados. 85.463 palavras teóricas e 195 questões no total. Próximo lote: Híbrido, Aquático e Recursos disputados. Validador sem erros, aviso anterior HRE × Vikings; remoções simuladas, geração de cartões e feedback em DOM simulado aprovados. Navegador e CI remoto não confirmados na preparação do commit.

## Estado inicial desta passagem (30/11/2026)
- v0.7.0. Site: https://synapselab-ia.github.io/aoe4-mastery/ . Commit não é prova de publicação bem-sucedida.
- Academia: 20/20 lições aprofundadas, 9.864 palavras teóricas, 40 questões, 20 missões.
- Civilizações: 14/25 (10 base e 4 DLC prioritárias), 12.983 palavras, 28 questões, 42 missões.
- Confrontos: 24/60 (Ingleses, Franceses, Sacro Império Romano, Otomanos), 14.118 palavras, 24 questões, 72 atividades.
- 36.965 palavras teóricas no total; 33/60/43 entradas nos três catálogos de fontes, com possíveis repetições. Contagem mecânica, não medida de qualidade.
- Adversários prioritários (ordem estável): Dinastia Abássida, Dinastia Macedônica, Mongóis, Horda Dourada, Ordem do Dragão, Vikings. Todos têm manuais aprofundados.
- Ainda preliminares: 36 confrontos, 11 civilizações, 14 doutrinas, 6 mapas, 8 crises, 5 formatos. Treinador de abertura, diário, counters, economia e cenários já existem.
- Próximo lote de conteúdo: Dinastia Abássida × seis adversários, incluindo o espelho.
- As contagens acima são um checkpoint histórico. Para estado atual, leia o fim do README, os arquivos e execute o validador.

## Objetivo pedagógico e escopo
Ensinar iniciante absoluto a competir entre amigos em português brasileiro. Jogo base primeiro; DLCs opcionais. Não é obrigatório possuir expansão para estudar o adversário. Trilha essencial de poucas horas (meta 3–5 h), prática separada; domínio e referências opcionais. Priorize executar e decidir, não memorizar centenas de páginas. Sem promessa de vitória. Suspenda funcionalidades novas enquanto aprofundar conteúdo existente; manutenção, correções e testes são exceções. Preserve site estático sem dependências de runtime, responsivo, acessível e sem coleta de dados.

## Fila de entregas
1. Concluído na v0.7.6: 60 confrontos prioritários (10 × 6), incluindo espelhos. Preserve os pares direcionados e não troque o sentido do confronto.
2. Bizantinos e Japoneses concluídos na v0.7.7; Aiúbidas e Joana d'Arc na v0.7.8. Legado de Zhu Xi e Casa de Lancaster concluídos na v0.7.9. Cavaleiros Templários e Sengoku Daimyo concluídos na v0.8.0. Dinastia Tughlaq e Dinastia Jin concluídos na v0.8.1. Escoceses concluídos na v0.8.2: 25/25 manuais aprofundados. Manter cobertura integral e revisar quando houver evidência de mudança de patch.
3. Aprofundar as 14 doutrinas na ordem existente em field-manual.js. Primeiro lote concluído na v0.8.3 (Dark Age Rush, Feudal Rush, Feudal All-in, Tower Rush). Segundo lote concluído na v0.8.4 (Fast Castle, 2TC Boom, Fast Imperial, Turtle). Terceiro lote concluído na v0.8.5 (Raiding, Timing Push, Attrition, Containment). Último lote concluído na v0.8.6 (Map Domination e Trade Boom): 14/14 doutrinas. Use o contrato aditivo já implementado, mantenha os resumos e eleve a cobertura nominal no validador. Priorize leitura essencial curta e exemplos distintos por civilização/mapa. Próxima fase: seis arquétipos de mapa na ordem de mapManual em training-lab.js. Primeiro lote concluído na v0.8.7 (Aberto, Semifechado e Fechado). Próximo: Híbrido, Aquático e Recursos disputados. Usar contrato aditivo já implementado e elevar baseline e cobertura nominal a seis. Preservar resumos, rotas, persistência e cálculos do laboratório. Depois crises e formatos, seguidos de exercícios e consultas rápidas.
4. Auditoria técnica e editorial contínua, testes reais no navegador, revisão de fontes e builds no jogo quando houver acesso. Replays só se efetivamente observados. Matriz de todos os pares fora dos 60 prioritários é escopo futuro, não trabalho concluído.

## Contrato de pesquisa
- Verifique patch vigente no momento da consulta. Referência histórica do projeto: 17.0.12260 e hotfix 17.0.12303, consultados em 30/11/2026. Não assumir que continuam atuais.
- Ordem de preferência: notas oficiais de balanceamento e documentação oficial, dados de unidade/tecnologia no AoE4 World Explorer, builds/replays comunitários identificáveis e datados, síntese original. A descrição promocional antiga não prevalece sobre nota de atualização.
- Abra e confira cada fonte que usar. Registre URL real, data, versão, restrições. Se a fonte dinâmica não revela atributo ou há divergência, não invente; identifique a incerteza. Catálogo de URLs não comprova auditoria factual.
- Para estatísticas, registre modo (1v1 ranqueado), versão, janela, elo/mapa quando fornecidos, n e direção da taxa. Se período ou versão não estiver claro, explicite. Não comparar amostras de patches distintos como experimento controlado. Use null quando não houver amostra verificável.
- Números hipotéticos devem trazer premissas e limites; custos nominais de recursos não são equivalência econômica. Build adaptada nunca é build testada. Timings são janelas de observação salvo medição real.
- Não use texto genérico reciclado para atingir contagem. Cada confronto deve explicar interação exclusiva, decisão inicial, scouting, counters, transição, recuperação e condição de vitória. Meta orientativa 500–900 palavras teóricas por confronto, 800–1.500 por manual nesta revisão; qualidade prevalece. Manuais maiores podem ser necessários. Cada novo quiz deve ter distratores plausíveis e explicação da decisão.

## Arquitetura e contratos de dados
index.html: HTML/CSS/JS, roteador hash, renderização, localStorage. Ordem dos scripts: field-manual.js, matchup-plans.js, training-lab.js, deep-lessons.js, deep-civilizations.js, deep-matchups.js, script inline. Não introduzir bibliotecas externas sem aprovação.
- deep-lessons.js: deepSources {chave:[rótulo,URL]}, deepLessons array em ordem de lessons; {title,objective,essential:string[],sections:[[título,texto]],table:{headers:string[],rows:string[][]},tableNote?,mission:string[],criterion,quiz:[{q,a:string[],correct:índice,why:string[]}],refs:string[]}.
- deep-civilizations.js: civDeepSources mesmo formato, civDeepGuides por nome exato do catálogo. {name,summary,essential,sections,units:linhas de 5 colunas,build:3,landmarks:3,adapt:2,practice:string[],quiz:[[pergunta,alternativas,índice,explicação]],refs}.
- deep-matchups.js: matchupDeepSources e matchupDeepGuides[própria][inimiga]. {summary,stat:null ou [percentual,n,descrição da versão/período,chave da fonte],essential,sections,scout:3 colunas,opening:3,responses:3,exercise:string[],quiz:[pergunta,alternativas,índice,explicação],refs}. Referências inline usam [chave], declarada em refs e no catálogo. Para novo lote, Object.assign nos catálogos; não sobrescrever grupos existentes. Se corrigir algo, documentar.
- Doutrinas em field-manual.js: doctrineDeepSources {chave:[rótulo,URL]}, doctrineDeepGuides por nome exato do catálogo {summary,essential:string[],sections:[[título,texto]],decisions:linhas de 3 colunas,practice:string[],quiz:[{q,a:string[],correct,why:string[]}],refs:string[]}. Referências inline [chave] com letras apenas; acrescente novos dados com Object.assign, sem sobrescrever os existentes. renderDoctrines usa doctrineCard para rótulo, busca e feedback por alternativa; sem nova persistência. Validador conta doutrinas, palavras e questões, exige 500 palavras como meta indicativa, duas questões e três missões; elevar baseline e nomes protegidos por lote.
- Mapas em training-lab.js: mapDeepSources e mapDeepGuides com a mesma estrutura dos guias de doutrina (summary, essential, sections, decisions, practice, quiz com why por alternativa, refs). Chaves de mapa correspondem ao nome de mapManual; fontes inline usam letras apenas. Adicionar via Object.assign. mapCard/renderMaps e mapRefText usam escape e diagramas miniMap existentes; quiz com feedback local sem persistência adicional. Validador exige três guias, ordem dos seis nomes, duas questões e três missões, meta indicativa de 500 palavras. Preservar resumos, diagramas, rotas e modelos econômicos. Semifechado é categoria didática conforme geração, não classificação oficial fixa.
- matchup-plans.js: 60 planos preliminares, 3 fases por par. field-manual.js: fieldGuides em ordem exata de civs; doctrineGuides. training-lab.js: extraLessons, mapManual, formatManual, crisisManual e funções de economia.
- Rotas: #home, #academy, #lesson/0...19, #training, #matchups, #civs, #civ/0...24, #quick, #build, #decisions, #doctrines, #counters, #economy, #maps, #formats, #crisis.
- Chaves protegidas: aoe4.done.v1, aoe4.journal.v1, aoe4.build.v1, aoe4.attempts.v1, aoe4.decisions.v1, aoe4.civPractice.v1, aoe4.matchupSelection.v1, aoe4.matchupPractice.v1. Índices de lições e civilizações e nomes de pares são identificadores persistentes. Não reordenar sem migração explícita. Nunca limpar progresso por conveniência.

## Fluxo seguro por rodada
1. Leia estado atual, selecione exatamente o lote, obtenha fontes específicas e confirme estruturas.
2. Escreva conteúdo em arquivo existente. Preserve blobs anteriores, use SHA atual na edição; se houver conflito, releia. Prefira branch de trabalho e PR para mudanças amplas; nunca force push, apague histórico ou sobrescreva alterações concorrentes.
3. Execute node scripts/validate-content.cjs na raiz (Node 22 recomendado), ou execute a mesma função validate(read) sobre os conteúdos lidos do GitHub. Se houver erro, corrija antes de publicar. Avisos requerem avaliação, não preenchimento artificial. O script avalia estrutura, cobertura, chaves e modelos, não verifica veracidade ou interface.
4. Teste navegador local se disponível: todas as rotas; última lição; manual profundo e preliminar; seletor de 60 pares e ambos tipos; quiz certo/errado; salvar checklist e anotação, recarregar e trocar pares; simuladores; viewport móvel; console. Não diga que executou se não executou.
5. Atualize versão do index apenas após dados coerentes; atualize README (estado no topo e histórico no fim), informe próximo lote e limites. Reexecute validação depois. Verifique commit e, se possível, publicação Pages separadamente.
6. Informe resultados reais: arquivos, cobertura, palavras calculadas, fontes, testes feitos, restrições e pendências. Não prometa trabalho futuro em background.

## Dívida técnica e editorial
Validação estrutural não substitui teste de navegador nem confirmação factual. A referência textual global de patch nos renderizadores ainda é fixa; se nova rodada usar patch diferente, adote metadados por capítulo antes de atualizar rótulo global. Algumas URLs dinâmicas ou fontes comunitárias podem ter mudado; auditar posteriormente. Revisar títulos do catálogo e textos antigos quando divergirem. Os quizzes de civilização/confronto têm uma justificativa geral; ideal futuro: feedback específico por opção. Evitar a suposição de que toda estratégia ensinada já foi testada. Não deixar o número de palavras determinar qualidade.

## Prompt de retomada
Continue o AoE4 Mastery no repositório synapselab-ia/aoe4-mastery. Leia HANDOFF.md, AGENTS.md, README.md e os arquivos relevantes. Determine a próxima entrega a partir do estado real do repositório. Pesquise, implemente no mesmo padrão, execute validação, preserve progresso e registre alterações e limites. Não exponha contexto pessoal.
