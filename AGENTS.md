# Instruções editoriais e técnicas

## Entrada obrigatória
Leia HANDOFF.md e README.md antes de editar. Na linha 2.0, leia também PRODUCT-2.0.md integralmente. A fila e os contratos técnicos estão no HANDOFF; use o validador para confirmar o estado atual. O histórico de chat não é necessário.

## Objetivo
Ensinar AoE IV em português brasileiro, de iniciantes a jogadores experientes, com a trilha original para iniciantes preservada. A trilha essencial deve caber em poucas horas de leitura, com prática dentro do jogo. O material de referência não é leitura obrigatória.

## Regras
- Português brasileiro, texto direto, sem travessão longo. Explique termos ingleses na primeira ocorrência.
- Uma lição: objetivo, conceito, ação no jogo, exceção, missão e critério de domínio. Priorize exemplos e decisões verificáveis.
- Separe mecânicas confirmadas, estimativas, hipóteses e resultados de testes. Registre patch e fontes quando houver números ou builds específicos. Nunca declare uma build testada sem teste.
- Jogo base é a trilha inicial. Ensine todas as civilizações, identifique DLCs e priorize os seis matchups do dossiê.
- Sem promessa de vitória; adapte a estratégia a scouting, mapa, formato e experiência do adversário.
- Site estático sem dependências, responsivo, acessível, com progresso local e sem coleta de dados. Não use imagens proprietárias sem licença.
- Não exponha nomes ou dados pessoais no repositório público.
- Preserve conteúdo existente e teste navegação, quizzes e persistência antes de publicar alterações. A 2.0 exige comparação integral de dados nas fases visuais, perfil opcional e cobertura de confrontos honestamente rotulada. Não altere a experiência de usuários antigos por configurar perfil.

## Fontes
- https://www.ageofempires.com/civilizations/
- https://www.ageofempires.com/news/quickstart-guide-age-of-empires-iv/
- https://www.ageofempires.com/news/age-of-empires-iv-update-17-0/
- https://aoe4world.com/explorer
- https://aoe4guides.com/
- https://www.laylacoach.com/pt/learn/start/build-order-basics

## Próximas entregas
Siga a fila ativa do PRODUCT-2.0.md e HANDOFF.md, confirmando o próximo lote no README e nos dados. Não volte a etapas concluídas sem motivo documentado.

## Política de revisão profunda (v0.6)
- A política histórica de suspensão foi cumprida no escopo inicial de 138 tópicos. Na 2.0, respeite os gates de produto e não reduza a profundidade. Priorize as primeiras lições e depois os guias de civilizações e os confrontos prioritários.
- Marque explicitamente os resumos preliminares. Não declare uma área concluída apenas por cobrir todos os tópicos.
- Organize conteúdo em essencial, domínio e referências opcionais. Explique cada comando e termo antes de pressupor que o leitor o conhece.
- Cada revisão deve incluir fontes específicas efetivamente consultadas, exemplos originais com hipóteses identificadas, alternativas condicionais, missão reproduzível e questões com explicação de cada alternativa.
- A meta indicativa é 400–800 palavras úteis por lição, sem preencher por preencher. Guias e matchups exigem aprofundamento proporcional à complexidade.
- Separe revisão documental de validação dentro do jogo. Não invente resultados de replay, testes ou estatísticas.

## Verificação e publicação
- Execute `node scripts/validate-content.cjs` antes e após alterações, ou a mesma função sobre os arquivos reais. Corrija erros; avalie avisos. Não desative testes para aprovar regressões.
- Preserve índices, nomes e chaves de progresso. Mudanças amplas devem usar branch de trabalho; nunca force push. Use SHA atual e reconcilie conflitos.
- Distingua teste estrutural, navegador, publicação e validação no jogo. Se uma verificação estiver indisponível, registre explicitamente.
- Atualize o resumo de estado e o histórico do README; identifique a próxima etapa. Não exponha contexto pessoal.
