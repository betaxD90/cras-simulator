# CRAS Simulator — GDD complementar: direção visual futura

**Status:** documento de planejamento; não implementado.  
**Função:** consolidar a direção visual e de áudio futura como complemento ao GDD vigente, sem substituir ou reescrever as definições existentes.  
**Fontes do projeto:** [`gdd-final.md`](gdd-final.md), [`briefing-final.md`](briefing-final.md), [`direcao-estetica-pixel-art.md`](direcao-estetica-pixel-art.md) e [`plano-implementacao-visual-godot.md`](plano-implementacao-visual-godot.md).

## 1. Identidade e estado

CRAS Simulator é uma simulação social narrativa original, em português brasileiro. O piloto existente roda no navegador, usa exploração de bairro em vista superior e um motor JavaScript de ações narrativas. O GDD vigente define dez dias, 30 períodos e os fluxos de início, partida, diálogo, pausa e resumo.

Este complemento descreve uma **direção futura** para apresentação em Godot. Não afirma que a migração, a cena ou o áudio já existam. A versão do Godot, plataformas de exportação e decisão entre substituição ou coexistência com o piloto web permanecem abertas.

## 2. Gameplay existente — preservar

O loop atual permanece a fonte de verdade: explorar, aproximar-se de personagens, ler conversas e ações disponíveis, confirmar uma ação elegível, observar seus efeitos e encerrar os períodos noturnos até o resumo final.

Movimento, proximidade, abrir/fechar diálogo, pausa e retorno não consomem período. O motor `chooseAction` continua sendo a única fonte de efeitos narrativos. Mantêm-se os controles atuais por WASD/setas e toque, conversa por E/botão contextual, confirmação por Tab/Enter, retorno por Escape e pausa pelo botão existente. Requisitos de foco, rótulos acessíveis, alvos de toque de pelo menos 44 CSS px, texto legível e suporte a redução de movimento continuam valendo.

Não se acrescentam condição de derrota, vidas, pontos, combate, níveis, fila, chamada de senha, procedimento de atendimento ou novas escolhas por causa deste complemento.

## 3. Direção visual futura confirmada

| Parâmetro | Definição |
|---|---|
| Engine alvo | Godot |
| Canvas lógico | 360×640 px, orientação retrato |
| Arte | Pixel art original, feita numa grade fixa |
| Cores | Exatamente 16 cores fixas na arte do jogo |
| Escala | Ampliação inteira, sem interpolação |
| Atmosfera | Noite paulistana |
| Cena desejada | Recepção ficcional do CRAS |
| Luz quente | Apenas recepção e postes |
| Joana | Moletom cinza e mochila grande |
| Personagens | 24×40 px por quadro, quatro quadros |

Usar a imagem de referência como inspiração de atmosfera e composição, sem copiar assets ou afirmar que a cena representa uma unidade real. Manter a dignidade e legibilidade das personagens. O documento de direção registra detalhes de composição, contraste e acessibilidade.

## 4. Direção de áudio futura confirmada

Áudio completo faz parte do escopo desde o primeiro plano de implementação: uma composição curta de violão e teclado com camadas que mudam conforme o período do dia e efeitos sonoros curtos e secos para toque, acerto, portão e chamada de senha.

O GDD do piloto informa som ambiente opcional, desligado por padrão e controlado na pausa. Esta direção futura não muda o comportamento atual do piloto. Para a implementação futura, deve haver mute/volume e nenhuma informação necessária pode ser comunicada apenas por áudio.

Só conectar os efeitos de portão e senha a eventos que existam no jogo ou sejam especificados em mudança separada. O som de acerto só pode tocar após a confirmação bem-sucedida do motor narrativo. Não criar fila, sistema de senha ou procedimento novo para justificar um efeito.

## 5. Decisões abertas — não preencher por inferência

- HEX e função de cada uma das 16 cores.
- Tamanho do tile e passo da grade de cenário.
- O que cada um dos quatro quadros de personagem representa.
- Se a recepção é cena jogável, tela de apresentação ou ambas.
- Versão Godot, plataforma de entrega e relação com o piloto web.
- Quais camadas musicais correspondem à manhã, tarde e noite.
- Se eventos visuais/de gameplay de portão e chamada de senha existem.
- Comportamento inicial de áudio ligado/desligado no futuro runtime.

As sugestões de paleta, camadas musicais e composição registradas em outros documentos continuam sendo propostas até confirmação; este GDD não as converte em decisões.

## 6. Escopo da próxima implementação

O trabalho futuro deve começar pela definição revisável da paleta de 16 cores e por um mockup original estático de 360×640 da recepção. Em seguida, deve definir grade, spritesheet, escala inteira, composição da interface e proveniência/licença dos assets. A integração com Godot e a migração de regras vêm depois que plataforma e coexistência do piloto forem decididas.

Música e efeitos devem ser planejados desde o início, mas conectados apenas a estados/eventos existentes. A paridade de gameplay precisa ser avaliada separadamente da semelhança visual. O plano detalhado e as dependências estão em [`plano-implementacao-visual-godot.md`](plano-implementacao-visual-godot.md).

## 7. Aceite futuro

- [ ] A proposta de paleta contém exatamente 16 HEX, funções e revisão de contraste.
- [ ] O mockup é original, retrato 360×640, e respeita luz e caracterização definidas.
- [ ] A ampliação é inteira e não interpola nem deforma pixels.
- [ ] Sprites têm 24×40 px por quadro; os quatro quadros estão documentados.
- [ ] Interface e jogo preservam fluxo, controles, regras e acessibilidade do GDD vigente, ou registram discrepâncias explicitamente.
- [ ] Música muda de camada por período sem corte abrupto; as camadas por período são definidas antes de finalizar a composição.
- [ ] Mute/volume existe e nenhuma informação de estado depende somente de áudio.
- [ ] Cada SFX tem um evento real correspondente; portão e senha não são presumidos.
- [ ] Assets e áudio têm proveniência/licenças registradas.
- [ ] A validação cobre render retrato, áreas seguras, controles e jornada completa até o resumo.

## 8. Contratos para desenvolvimento e revisão de lacunas

O [GDD do piloto](gdd-final.md) descreve a experiência vigente, a [direção de arte e áudio](direcao-estetica-pixel-art.md) detalha o alvo e o [plano](plano-implementacao-visual-godot.md) organiza a execução. Para comparar comportamentos, use o piloto e suas suítes como referência. Registre divergências entre código e documentação antes de portar a regra afetada.

| Lacuna | Encaminhamento | Quando resolver |
|---|---|---|
| Recepção como abertura ou espaço jogável | Usar a recepção como composição estática no primeiro mockup. Definir seu papel jogável antes de alterar mapa, câmera ou navegação. | Antes da cena navegável |
| Escala em área útil menor que 360×640 | Comparar 1× em área compatível e 2× em 720×1280. Definir o menor tamanho suportado e a estratégia para áreas menores, preservando proporção, foco e acesso aos controles. | Antes de fechar a interface |
| Paleta e animação | Entregar 16 HEX com papéis e amostra de contraste. Entregar folha com quatro células de 24×40 px, pivô e estado de cada quadro. | Antes dos assets finais |
| Áudio previsto e eventos disponíveis | Produção dos quatro efeitos faz parte do escopo de áudio. Registrar para cada efeito o evento, confirmação e alternativa visual. Portão e senha ficam com integração pendente até haver evento definido. | Antes de ligar os efeitos ao jogo |
| Estado inicial do som | Adotar como referência provisória o som desligado do piloto. Definir preferência inicial e persistência para a nova versão. | Antes da integração de áudio |
| Alvo do Godot | Registrar versão, exportações e coexistência com o piloto. O mockup pode avançar enquanto essas decisões são avaliadas. | Antes de criar o projeto de runtime |

### Matriz mínima de paridade

| Fluxo | Evidência esperada na implementação futura | Referência |
|---|---|---|
| Movimento e conversa | Respeitar paredes e limites, bloquear movimento durante interfaces modais e abrir/fechar conversa sem mudar turno. | [Movimento](../www/movement.js), [interface web](../www/app.js), [testes](../tests/movement.test.js) |
| Prévia e confirmação | Voltar e pausar preservam turno. Confirmar revalida turno e ação disponível. Confirmação repetida ou obsoleta preserva o estado. Ações sem consumo aplicam somente seus efeitos previstos. | [Sessão](../www/session.js), [motor](../www/game.js), [testes](../tests/game.test.js) |
| Ofertas e cenários | Comparar vaga fixa, pernoite e espera. Fechar a oferta preserva a decisão pendente. Conferir noites, situação do pedido e agenda. | [Testes de jogo](../tests/game.test.js) |
| Encerramento e repetição | Comparar os indicadores e o resumo ao final da décima noite. Repetir começa com o mesmo cenário e reinicia estado e memórias. | [Testes de jogo](../tests/game.test.js) |
| Interface e áudio | Registrar controles, foco, áreas seguras e leitura em retrato. Conferir transições nos três períodos, ausência de acerto em ação rejeitada e compreensão com áudio desligado. | [Direção de arte e áudio](direcao-estetica-pixel-art.md) |

O primeiro marco entrega paleta e mockup estático, com evidência visual de 1× e 2× quando aplicável. O marco de integração entrega a comparação com o piloto separadamente. Os critérios desta matriz são verificações futuras.

## 9. Expansão narrativa futura — rotas e desfechos

Direção registrada em 1º de dezembro de 2026. O piloto chega ao resumo após a décima noite e já mostra resultados diferentes de acolhimento, dinheiro, relações e abordagens. A expansão prevê cenas finais distintas e novas ações. Use a matriz de paridade para mudanças visuais e os critérios abaixo para a expansão narrativa.

| Rota | Jornada e desfecho desejados |
|---|---|
| Vaga fixa | Aceitar a vaga abre acesso a ofertas de emprego fixo no lugar dos bicos. A vaga abre oportunidades. O emprego depende de uma oferta e de uma escolha de Joana. O desfecho distingue vaga com emprego e vaga sem emprego. |
| Pernoite | Joana pode seguir alternando pernoites, bicos e propostas de crime. O desfecho mostra a situação de abrigo e renda que ela realmente alcançou. |
| Rua ou prisão | A exposição acumulada por envolvimento frequente com o crime pode resultar em uma noite na rua ou em prisão. Os gatilhos são distintos e ainda precisam ser definidos. Rua é uma condição que pode mudar durante a jornada. |
| Família, final secreto | Joana pode tentar contato. A família reage com rispidez no início e pode acolhê-la à medida que percebe mudanças concretas na trajetória. O retorno para casa exige reconstrução do vínculo e escolha de Joana. Mostrar a evolução nas conversas, sem revelar o final secreto antecipadamente. |

### Incentivos e consequências

Bicos e empregos fixos devem pagar muito menos e cansar muito mais do que as propostas de crime em escolhas comparáveis. A proposta de crime oferece dinheiro imediato e menor esforço, com pressão e exposição que crescem conforme a trajetória. O emprego fixo oferece previsibilidade, mantendo a diferença de pagamento e esforço. Mostrar dinheiro e esforço antes da confirmação e comunicar consequências acumuladas pela narrativa. Valores, recuperação de cansaço e limites de risco ficam para balanceamento.

A resposta da família deve se apoiar em acontecimentos observáveis e na continuidade do contato. O plano ainda precisa definir quais acontecimentos contam e como combinar contato, vínculo e trajetória. Evitar usar saldo, emprego ou vaga como condição única de reconciliação.

### Decisões e critérios de aceite

- Definir quando surgem ofertas de emprego, regras de pagamento, custo de cansaço e recuperação. Comparar escolhas disponíveis no mesmo período e confirmar que o crime continua financeiramente tentador.
- Definir sinais de risco, gatilhos de rua e prisão e se a prisão encerra a jornada antes do dia dez. Definir como apresentar situações simultâneas, como vínculo familiar, emprego e risco policial.
- Percorrer ao menos cinco trajetórias futuras: vaga fixa com emprego, pernoite com bicos, pernoite com envolvimento no crime e perda de abrigo, envolvimento que resulta em prisão e reconciliação familiar. Comparar a cena final e o resumo com as escolhas feitas.
- Demonstrar também uma tentativa de contato que permanece fria. Um único contato ou a obtenção isolada de uma vaga não deve disparar o retorno secreto.

## 10. Uso e limites do Game Maker AI

O plugin foi usado para gerar um GDD estruturado e revisar o brief. A extração automática tratou algumas frases de escopo como controles e acrescentou convenções genéricas de protótipo; elas foram descartadas por não corresponderem ao jogo existente.

Na revisão de 1º de dezembro de 2026, o verificador retornou **57/100** para o resumo submetido. A nota é sensível à redação e o perfil do verificador espera elementos como vida, pontuação e vitória/derrota. A revisão do projeto usa os contratos e critérios acima como referência para o desenvolvimento.

Este arquivo complementa os documentos existentes; não os altera, não implementa nada e não aprova migração ou mudança de mecânica.
