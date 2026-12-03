# P1 | Estudo de identidade visual

Base: v0.9.5 / a804ac900e4e631e34a85ad3b93e943e8199ec57. Branch isolada design/2.0-p1-pilot. Nenhuma publicação em produção nesta fase.

## Como experimentar

Baixe o ZIP da branch, extraia e abra index.html. Use o seletor Prévia visual no menu. Campo é a opção inicial da candidata; Atlas e Visual original podem ser escolhidos a qualquer momento, inclusive no meio do exercício. URLs: index.html?design=campo#home, index.html?design=atlas#home, index.html?design=legacy#home; troque o fragmento por #lesson/0 para testar a lição. Preferência na URL, sem nova chave. Somente início e primeira lição recebem a nova estética; demais páginas mantêm estilos anteriores e seletor de teste. O comportamento de armazenamento em file:// varia por navegador; use servidor local para comparar progresso sem risco.

## Direções

**Campo:** ferramenta estratégica escura, azul de ação, superfícies grafite, números tabulares e sans-serif. Símbolo de quatro quadrantes ligados ao centro. Hierarquia compacta, seções divididas por linhas e painel de próxima ação em destaque. Candidata recomendada para uso durante partidas, ainda sujeita a revisão visual.

**Atlas:** caderno editorial claro, papel quente, verde de ação, títulos serifados, marca de mapa aberto e uma rota. Menos molduras, linhas editoriais e densidade controlada. Candidata para estudo prolongado e ambientes claros.

Tokens definidos em design-pilot.css, escopados ao piloto. Ícones SVG originais locais, sem fonte, imagem ou dependência externa. Modo original disponível para comparação. As marcas são estudos, não logotipos aprovados. Nenhuma ilustração é apresentada como screenshot de jogo.

## Interação e preservação

Menu mobile recolhível no piloto, 14 entradas preservadas; abertura por teclado. Seletor nativo; nenhuma alteração a perfil/progresso; sem rerender de lição ao alternar tema. Mantidos todo conteúdo, IDs, links, quiz, caixas de seleção, teoria, critérios e fontes. Não houve reescrita da home nesta fase. P2 será responsável por agrupar navegação, atualizar microcopy e tornar consulta rápida mais acessível. Sem mudanças em rotas, scripts de dados e funções anteriores ao roteador, exceto gancho mínimo de escopo visual. Estilos limitados a screen, impressão anterior preservada.

## Comparação verificável

scripts/visual-pilot.py lê o index.html original do Git via SHA e seis blobs de dados. Roda uma versão original local e as duas candidatas, sem dados reais. Compara texto integral do main, IDs, links, botões, dados byte a byte e funções anteriores ao roteador. Capturas reais de home, primeira lição e teoria expandida em 1280, 390 e 320 px (27 PNGs), contraste de tokens, overflow, teclado, alternância sem perder estado e fixture das oito chaves legadas. CI também roda suíte anterior integral. Capturas e contraste ficam no artefato p1-visual-comparison do workflow, não são mockups. O resultado do CI e a revisão humana precisam ser confirmados antes de integrar.

Cálculo inicial de contraste dos tokens executado: 23 pares por direção, todos dentro dos limites propostos (4,5:1 texto, 3:1 bordas). Mínimos calculados: Campo 7.15:1 texto, Atlas 5.15:1 texto. Conferência no navegador pendente.

Limites: teste de contraste por tokens não comprova WCAG integral, impressão não foi auditada visualmente, Firefox/WebKit pendentes, uso real por aprendizes e validação em jogo pendentes. Não declarar direção final sem análise visual. A versão pública continua v0.9.5.

## Encerramento

CI 47124095163 aprovado. Capturas reais recuperadas do artefato 15730238514; inspeção parcial de Campo/Atlas desktop e Campo mobile. Campo principal, Atlas modo claro com marca única aprovada. P1 permanece como referência histórica; P2 em branch separada. Consulte DESIGN-P2.md.
