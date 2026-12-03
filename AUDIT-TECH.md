# Auditoria técnica v0.9.2

Base: 8d66013e7425cd47a283eea3b2e764225cde70eb. Data 02/12/2026. Ambiente local dispõe de Chromium, mas DNS externo indisponível. Suíte Python Playwright no GitHub Actions testa os arquivos reais do checkout via HTTP local; sem dados pessoais, rede externa bloqueada durante o teste. Dependências restritas ao CI, site permanece estático.

## Correções por inspeção

- Última lição: desativar Próxima; evitar hash fora do intervalo.
- Cronômetro: cancelar intervalo em toda troca de rota; impedir callback antigo de atualizar novo cronômetro.
- Registros: filtrar índices fora do limite, tentativas inválidas; validar números inteiros não negativos; diário rejeita arrays. Preservar oito chaves. Cache de sessão quando escrita falha, com aviso visível e mensagem de anotação verdadeira.
- Layout: limitar largura de grids e controles; tabelas com rolagem local. Link de salto, foco de teclado visível. Não é certificação WCAG.

## Verificação

Validador estrutural executado sobre arquivos reais antes/depois, zero erros e avisos, contagens iguais. Suíte browser-audit.py deve verificar 59 rotas em desktop, 177 em três larguras, 60 pares e alternativas certas/erradas, conclusão de lição, diário, treinador, tentativas, decisões, filtro, prática de civilização e confronto, modelos econômicos, quizzes de guias, armazenamento inválido/bloqueado e teclado. Resultado do CI deve ser consultado; não declarar teste aprovado antes da execução. Não há teste do jogo, outros navegadores, leitores de tela ou impressão.

Primeira execução [46909986019](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46909986019): falha de instalação, Playwright 1.51 não suporta Ubuntu 26.04; teste do aplicativo não chegou a executar. Runner fixado em Ubuntu 24.04 para compatibilidade.

Segunda execução [46910179703](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46910179703): Chromium instalado; log PASS 59 routes e etapas iniciais de lição, diário e treinador alcançadas; parou na asserção textual do contador de decisões (estilo uppercase). Terceira execução verifica localStorage, texto sem distinção de caixa e recarga; não presumir sucesso antes do log.

Terceira execução [46910559142](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46910559142): PASS 59 routes, PASS 60 matchups and 120 answer clicks, PASS persistence, economy and guide quizzes, PASS 177 mobile/tablet route widths. Falha final no próprio comando evaluate, que devolvia função e Playwright a invocava antes de testar o aplicativo. Corrigido com função que não devolve o mock; verificação explícita do cache de sessão adicionada. Resultado completo ainda depende da quarta execução.

Quarta execução [46910819066](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46910819066): concluída com sucesso, SHA b8349ecb03b0d6ef0ae97835b7d1b8c86a9eff45. Logs: PASS 59 routes; PASS 60 matchups and 120 answer clicks; PASS persistence, economy and guide quizzes; PASS 177 mobile/tablet route widths; PASS corrupted storage and blocked writes; BROWSER AUDIT PASSED. Integrada à main em 02/12/2026 sem force push. Outros motores, WCAG integral, impressão e jogo não homologados.

V0.9.3, execução [46915669711](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46915669711): 59 rotas aprovadas; teste de retomada usava padrão **/#lesson/0 incompatível com /index.html#lesson/0. Corrigida espera para URL exata e presença do conteúdo, sem enfraquecer asserção de navegação. Nova execução necessária.

V0.9.3: execução 46916310814 aprovada integralmente. V0.9.4: [46916824793](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46916824793) aprovada integralmente, incluindo trilha guiada, feedback tático, primeira resposta, comparação de abertura, diário legado e regressões. V0.9.4 integrada à main em 02/12/2026. V0.9.4.1: CI ampliado para 357 alternativas de manuais e confrontos; resultado próprio pendente.

V0.9.4.1 aprovada integralmente em [46918931482](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46918931482), 177 feedbacks de civilização e 180 de confronto testados. Integrada à main. V0.9.5: suíte ampliada para registros sintéticos de prática, sem confundir com evidência de jogo.

V0.9.5: [46920220395](https://github.com/synapselab-ia/aoe4-mastery/actions/runs/46920220395) aprovada integralmente, incluindo diário de evidências sintéticas, comparações, 59 rotas, 357 alternativas, 177 larguras e armazenamento. Integrada à main. Base para PRODUCT-2.0.md; P0 somente documentação, não altera site nem confirma partidas reais.

2.0-P1: validador antes/depois idêntico (zero erros/avisos). Seis blobs de dados e trecho inline anterior ao renderizador preservados. Suíte adicional compara baseline real, capturas e persistência; execução remota ainda pendente. Não integra main até revisão visual e CI aprovado.

P1 aprovada em 47124095163; artefato real recuperado, inspeção parcial desktop/mobile e direção Campo/Atlas aprovada. P2 candidata: dados/funções e código não-home intactos, validador idêntico, CI ampliado. Revisão visual e CI P2 pendentes.
