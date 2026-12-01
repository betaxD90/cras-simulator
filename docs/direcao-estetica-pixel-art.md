# CRAS Simulator — direção estética e áudio

**Status:** parâmetros de direção fornecidos pela usuária, prontos para orientar uma implementação futura.  
**Referências:** imagem anexada e especificação adicional da usuária em 1º de dezembro de 2026.  
**Escopo:** estética, apresentação, assets e áudio. Não altera regras narrativas nem autoriza por si só uma migração técnica.

## 1. Objetivo

Criar uma apresentação 2D em pixel art com atmosfera de **noite paulistana**, centrada na recepção do CRAS e na experiência de Joana. O tom deve ser urbano e contemplativo, preservar a dignidade da personagem e manter texto e controles claros. A imagem de referência serve de inspiração visual; não copiar sua composição ou assets literalmente.

## 2. Decisões visuais confirmadas

| Item | Especificação confirmada |
|---|---|
| Estilo | Noite paulistana |
| Cenário definido | Recepção do CRAS |
| Resolução lógica | 360×640 px, composição vertical |
| Escala | Ampliação inteira (integer scaling), sem interpolação |
| Renderização | Pixel art desenhada em grade fixa; nearest-neighbor para qualquer ampliação |
| Paleta | 16 cores fixas para a arte do jogo |
| Luz | Apenas a recepção e os postes são fontes de luz quente; restante da cena em tons noturnos frios |
| Joana | Moletom cinza e mochila grande |
| Personagens | Sprites de 24×40 px, animação de 4 quadros |
| Engine alvo | Godot |

Não inventar cores adicionais na arte indexada. Definir as 16 entradas exatas da paleta como asset/configuração compartilhada antes de produzir os sprites finais. Tons de UI ou de texto renderizados fora da paleta de arte devem ser identificados como exceção técnica e avaliados para contraste; não alterar silenciosamente o limite de 16 cores do mundo do jogo.

## 3. Paleta e iluminação

As cores exatas não foram fornecidas. O próximo agente deve propor uma paleta de exatamente 16 cores, mostrar os valores HEX e atribuir função a cada cor antes de produzir assets definitivos. A proposta deve cobrir:

- quatro ou mais tons frios para céu/noite, sombras, paredes e profundidade;
- tons neutros suficientes para concreto, piso e moletom cinza de Joana;
- cores de pele e cabelo com leitura em sprite pequeno;
- um conjunto pequeno de tons quentes para a recepção e postes;
- ao menos uma cor de alto contraste reservada a texto/elementos de interface, se a UI também usar a paleta.

A iluminação quente deve vir somente da recepção e dos postes. A luz pode criar áreas de leitura e guiar o olhar, sem transformar pessoas em silhuetas ilegíveis. Não usar brilho, bloom ou gradientes que desfaçam os blocos de pixels. Sombras devem seguir a grade fixa e os limites de cor.

## 4. Composição e linguagem de arte

- Orientação retrato, canvas lógico 360×640. Compor primeiro nessa grade e aumentar por fatores inteiros; não desenhar numa resolução maior e reduzir com filtro suave.
- Grade fixa para cenário, arquitetura, objetos, personagens e interface pixelada. O passo da grade de tiles deve ser escolhido pelo projeto e permanecer consistente; sprites de personagem têm tamanho definido de 24×40 px.
- Recepção do CRAS como cenário principal: balcão, assentos, porta/entrada, sinalização ficcional e postes visíveis quando fizerem parte do enquadramento. Não incluir logotipos, formulários ou sinalização que pareçam documentação oficial real.
- Estabelecer planos de fundo, plano de interação e primeiro plano por sobreposição nítida, não por desfoque.
- Joana deve ser reconhecível pela combinação de moletom cinza e mochila grande. Preservar silhueta e postura neutras, sem caricatura ou enquadramento que transforme vulnerabilidade em ornamento dramático.
- Os quatro quadros são o orçamento definido para a animação dos personagens. Especificar se representam caminhada em loop antes de criar spritesheets; não presumir que estados de fala/espera tenham animações adicionais.
- Pixels nítidos, contornos consistentes e detalhes seletivos. Efeitos de scanline da referência são opcionais e não devem ser usados se prejudicarem leitura ou contraste.

## 5. Interface e tipografia

- A referência sugere título e ações na parte inferior esquerda para uma abertura ampla. Adaptar essa hierarquia ao canvas retrato de 360×640: título, informação breve e ação principal devem caber sem ocultar Joana ou o foco do cenário.
- Usar fonte pixel/display em títulos curtos; textos narrativos, diálogos e instruções devem priorizar leitura. Não rasterizar texto essencial a uma escala que impeça zoom ou acessibilidade.
- Botões retangulares e estados visualmente distintos. O foco por teclado deve aparecer com contorno claro, além de qualquer cor.
- Painéis e diálogos precisam de fundo opaco ou placa de contraste, sem texto essencial sobre detalhe visual denso.
- Manter alvos de toque com pelo menos 44×44 CSS px, conforme o GDD vigente, mesmo quando a arte lógica tiver resolução menor.
- Cor não pode ser o único sinal de estado: combinar cor com rótulo, contorno, forma ou ícone.

## 6. Áudio — escopo desde a primeira faixa

Áudio completo, com música e efeitos sonoros, faz parte do escopo desde a primeira faixa de plano. A intenção musical confirmada é uma faixa curta de violão e teclado, com camadas que mudam conforme o período do dia. Efeitos sonoros curtos e secos incluem toque, acerto, portão e senha chamada.

### Matriz de áudio proposta para completar a decisão

O jogo atual tem manhã, tarde e noite. A usuária ainda não especificou qual camada toca em cada período; a matriz abaixo é uma proposta operacional, não uma decisão confirmada:

| Período | Proposta de camada | Observação |
|---|---|---|
| Manhã | violão em primeiro plano, teclado discreto | sensação de começo/possibilidade, sem triunfalismo |
| Tarde | violão e teclado em equilíbrio | mantém continuidade sem trocar abruptamente de faixa |
| Noite | teclado em primeiro plano, violão mais rarefeito | contemplativa; evitar associar noite a ameaça |

Usar uma composição curta em loop ou stems sincronizados para transições sem corte. Não definir duração, andamento, tonalidade ou nível de mixagem como requisito final sem validar em jogo. Os efeitos devem ser breves, secos e não estridentes; reservar cada som para evento claro:

| Efeito | Gatilho visual/narrativo proposto |
|---|---|
| Toque | interação ou chamada relevante, conforme contexto definido na implementação |
| Acerto | confirmação de ação aceita pelo motor do jogo |
| Portão | abertura/fechamento de portão quando existir essa ação visual |
| Senha chamada | chamada de senha na recepção, se esse evento existir no fluxo narrativo |

Evitar som de confirmação antes de a ação ser realmente confirmada pelo motor. Não inventar mecânica de fila, senha, portão ou toque se ela não existir no escopo narrativo; os SFX dependem dos eventos correspondentes. Implementar volume/mute e manter opção de jogar sem áudio. Sincronizar a mudança musical com transições de período, sem reiniciar a faixa de forma abrupta.

## 7. Responsividade e apresentação

- A referência lógica é retrato 360×640. Em janelas maiores, ampliar apenas por múltiplos inteiros quando couber; escolher barras laterais ou margem de fundo em vez de deformar o canvas.
- Em dispositivos cuja área útil não comporte o canvas inteiro, preservar proporção e enquadramento; não cortar botões, diálogo ou personagem. Tratar safe areas de notch e barras de gesto.
- Validar tanto o jogo em 360×640 lógico quanto a página em pelo menos 375 CSS px, requisito já existente no GDD. Esses números têm papéis diferentes: resolução interna da arte e largura de viewport do navegador.
- Manter teclado, toque, foco visível e movimento reduzido conforme os contratos já registrados no GDD.

## 8. Critérios de aceite visual e de áudio

1. A cena usa canvas lógico 360×640 e não distorce proporções.
2. Arte ampliada permanece nítida, sem interpolação bilinear/trilinear.
3. A arte do jogo utiliza exatamente 16 cores fixas; os HEX e funções estão documentados.
4. As únicas fontes quentes de luz na cena são a recepção e os postes.
5. Joana é legível como sprite de 24×40 px, com moletom cinza e mochila grande.
6. Personagens usam animação de quatro quadros, com os estados cobertos documentados.
7. A recepção é o cenário principal e a sinalização deixa claro que a representação é ficcional.
8. Interface, diálogo e controles podem ser lidos e operados em retrato; nenhum conteúdo importante fica cortado.
9. A música tem camadas por período e transição sincronizada para manhã, tarde e noite, ou a especificação registra uma decisão diferente da matriz proposta.
10. Os quatro SFX especificados estão presentes quando os eventos correspondentes existem; não disparam falsos sinais de sucesso.
11. Música e efeitos podem ser silenciados/ajustados e o jogo continua compreensível sem áudio.
12. Efeitos sonoros não são estridentes e o áudio não é obrigatório para entender estado ou sucesso.

## 9. Orientação de implementação para o próximo agente

Leia `docs/gdd-final.md`, `docs/briefing-final.md` e este documento antes de alterar o projeto. O GDD atual descreve um piloto de navegador com vista superior, bairro aberto, som ambiente opcional desligado por padrão e som habilitado na pausa. Esta nova direção define Godot, composição retrato e recepção como alvo estético. Portanto, trate a migração para Godot e mudanças de câmera/fluxo como dependências técnicas separadas; não assuma que já foram implementadas nem que as regras narrativas mudaram.

Sequência recomendada:

1. Apresentar a paleta exata de 16 cores e validar contraste.
2. Fazer um mockup estático 360×640 da recepção com Joana no tamanho final, sem mexer nas regras.
3. Validar escala inteira e composição em janela de celular e desktop.
4. Definir a folha de quatro quadros, a grade de tiles e a camada de interface.
5. Definir/produzir música e SFX, incluindo licença e proveniência, e ligar áudio aos eventos existentes.
6. Só depois portar ou reorganizar cenas/fluxos, respeitando contratos narrativos e de acessibilidade do GDD.

Antes de implementação que exija mudar engine, adicionar eventos narrativos de fila/senha ou abandonar a vista superior, o agente deve registrar claramente essa dependência e limitar o trabalho ao escopo autorizado.

## 10. Fonte e distinção de decisões

**Confirmado pela usuária:** estilo noite paulistana; Joana de moletom cinza e mochila grande; cenário de recepção do CRAS; Godot como engine alvo; 16 cores fixas; resolução lógica retrato de 360×640 com ampliação inteira; personagens 24×40 px e quatro quadros; apenas recepção e postes com luz quente; música de violão e teclado em camadas conforme o período; SFX curtos e secos para toque, acerto, portão e senha chamada; áudio completo desde a primeira faixa de plano.

**Proposto neste documento, ainda sujeito a confirmação:** HEX e função de cada cor; quais instrumentos/camadas predominam de manhã, tarde e noite; gatilhos de áudio exatos quando o evento não consta do jogo atual; duração e estrutura de loop/stems; passo da grade de tiles; conteúdo exato da recepção.

**Já definido pelo GDD, deve ser preservado até revisão separada:** história de dez dias/30 períodos, controles e motor de ações, ficcionalidade, suporte a teclado/toque e requisitos de legibilidade. O GDD diz que o som é opcional, local e desligado por padrão; isso conflita com a nova intenção de áudio completo desde a primeira faixa de plano. Para a próxima especificação de produto, adotar áudio implementado desde o planejamento, mas com mute e sem dependência auditiva. Não alterar por este documento o estado atual de implementação do piloto.
