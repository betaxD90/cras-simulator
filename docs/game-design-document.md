# CRAS Simulator — Documento de Design de Jogo (GDD)

**Versão:** 1.2 — 1º de dezembro de 2026  
**Estado:** documento de design para orientar a evolução do piloto; as propostas ainda precisam ser implementadas e validadas.  
**Plataformas:** navegador para computador e celular; aplicativo Android existente.  
**Gênero proposto:** exploração narrativa e simulação social em 2D, com visão superior.  
**Público:** pessoas interessadas em histórias sobre escolhas, vulnerabilidade e redes de apoio; faixa etária e contexto de aplicação ainda precisam ser definidos.

## 1. Conceito

Acompanhar Joana, uma mulher em situação de rua, enquanto atravessa dez dias entre a busca por trabalho, alimentação, acolhimento e as propostas de Nando. O jogo coloca a jogadora dentro do bairro: ela movimenta Joana, encontra pessoas e decide como responder a oportunidades e pressões. Não há uma decisão correta imposta, e a história não termina antes da décima noite.

**Experiência pretendida:** fazer a diferença entre alívio imediato e consequências acumuladas ser sentida em escolhas situadas, sem reduzir a trajetória de Joana a uma lição moral. O bairro, as pessoas, horários e disponibilidades são ficcionais.

## 2. Estado atual e escopo

O piloto existente já tem dias, escolhas em botões, dinheiro, abrigo, relações e eventos; **ainda não tem movimentação pelo cenário ou NPCs abordáveis**. Este documento especifica a evolução desejada. Vista superior, distribuição do bairro, controles e várias consequências são propostas, não fatos confirmados nem funcionalidades prontas. O escopo é uma partida individual offline; não inclui anúncios, pagamentos, login, combate ou multiplayer.

## Próxima etapa: protótipo com três NPCs

**Estado: especificação documental para revisão; movimentação e NPCs ainda não implementados.** Esta etapa se limita a uma área explorável pequena no projeto existente. O bairro e os seis pontos descritos no design completo continuam sendo visão futura; não são entrega desta primeira etapa. O piloto atual, com dez dias e escolhas por botões, continua sendo a referência para regras e disponibilidade de ações.

- Joana se movimenta por uma área 2D proposta, com obstáculos simples, e se aproxima da feirante, de uma profissional da rede e de Nando. Cada personagem reage a uma escolha anterior relevante: bico confirmado, contato de apoio confirmado ou envolvimento com Nando, respectivamente.
- Na proposta, a feirante apresenta bico somente quando `fazer-bico` ou `buscar-trabalho` estiver disponível; a profissional usa `visitar-cras` ou `buscar-apoio`; Nando apresenta as ações de convite somente quando disponíveis. Fora desses períodos, o personagem explica a indisponibilidade e permite sair.
- Caminhar, aproximar-se, abrir ou fechar conversa não altera o tempo nem registra recusa. Uma ação principal confirmada passa pelo fluxo existente e avança apenas uma vez, conforme sua regra de consumo. Ao abrir a conversa, guardar o turno apresentado; antes de `preview`, comparar esse turno com o atual e consultar `getActions`. Se mudou ou a ação deixou de existir, atualizar as opções sem executar. `preview` captura o turno atual, e `chooseAction` valida novamente na confirmação.
- As demais ações permanecem acessíveis pela interface existente, incluindo compras, ofertas de acolhimento, noite, polícia e espera; a alimentação continua sendo aplicada automaticamente ao encerrar a noite. Encontros e ofertas pendentes permanecem acessíveis; conversas dos NPCs não podem bloqueá-los. O motor prioriza encontros sobre ofertas, enquanto a interface atual favorece a oferta se ambos coexistirem; essa divergência deve ser verificada sem mudar as regras nesta etapa. Não exigir caminhar para um ponto ainda não implementado.
- Computador: WASD ou setas para mover, E para interagir, Tab e Enter para escolhas e Escape para fechar ou pausar. Celular: quatro controles direcionais e botão de conversa identificado pelo nome. Proximidade precisa ter indicação textual e visual; controles precisam ter nome acessível e alvo de pelo menos 44 × 44 CSS px.
- Parar movimento ao abrir diálogo, oferta ou pausa; devolver foco ao fechar e liberar controle em cancelamento de toque. Testar largura de 375 CSS px, zoom de 100% e 200% e navegação por teclado, sem supor que isso já funciona; verificar leitura e acesso a todos os controles sem sobreposição impeditiva.
- As memórias estruturadas de bico e apoio devem ser registradas somente depois da aplicação válida de `fazer-bico`/`buscar-trabalho` e `visitar-cras`/`buscar-apoio`, inclusive quando escolhidas pela lista geral; Nando usa `crimeJobs`. Reiniciar limpa essas memórias. Valores, turnos, alimentação, abrigo, suspeita e demais regras dos dez dias não são alterados nesta etapa.
- Aceite: chegar aos três NPCs por teclado e toque; verificar que caminhar e sair da conversa não alteram o estado; confirmar cada escolha elegível e seu efeito exatamente uma vez; testar separadamente aceitar e recusar Nando (ambos consomem período, e a recusa pode aumentar a pressão) e sair sem decidir; verificar indisponibilidade, foco, prioridade de eventos, pausa e repetição; completar uma partida até a décima noite e executar a suíte anterior.

Detalhamento, sequência e riscos de integração: [plano do bairro com três NPCs](plano-bairro-tres-npcs.md). Execução só depois da revisão do plano.

## 3. Pilares de design

1. **Agência:** aceitar, recusar ou ignorar propostas são acontecimentos distintos; conversar sobre saída não decide por Joana.
2. **Exploração:** deslocamento e aproximação fazem parte da experiência; personagens devem existir em locais identificáveis.
3. **Necessidades concretas:** renda, alimentação, abrigo e roupas são recursos e condições com efeitos visíveis.
4. **Consequências proporcionais:** bicos e crime têm retornos e custos diferentes, e indicadores e diálogos refletem o histórico.
5. **Dignidade e cuidado:** representar barreiras sem apresentar aparência como critério oficial de acolhimento; validar a abordagem com pessoas com experiência vivida e profissionais.

## 4. Ciclo principal

Explorar → aproximar-se de uma pessoa ou serviço → conversar e examinar opções → confirmar ou desistir → atualizar recursos e relações → avançar o período quando aplicável → encerrar a noite → repetir até o dia 10. O encerramento apresenta consequências, não uma tela convencional de vitória ou derrota.

## 5. Mundo e elenco

| Ponto | Personagem ou função | Interações esperadas |
| --- | --- | --- |
| CRAS | Profissional de referência | Escuta, orientação e acompanhamento |
| Centro POP | Profissional de referência | Atendimento, apoio e pedidos de acolhimento |
| Espaço público | Equipe de abordagem | Contato e encaminhamentos com concordância |
| Feira | Pessoa responsável pelo bico | Negociar e executar trabalho de baixa remuneração |
| Local de encontro | Nando | Propostas, pressão e pedido para ficar de molho |
| Espaço público (encontro) | Policial | Abordagem contextual quando as condições ocorrerem |
| Acolhimento | Equipe do serviço | Resposta à oferta e registro da noite |

Os locais, horários precisos, roteiro completo e comportamento visual dos personagens ainda precisam ser desenhados. Os NPCs não devem antecipar conhecimentos que ainda não obtiveram na história.

## 6. História e objetivo

Joana está em situação de rua e tenta cuidar de si ao longo de dez dias. Ela pode procurar bicos, apoio e acolhimento, ou aceitar as propostas de Nando, que oferecem renda maior ao custo de pressão e exposição. A jogadora conduz suas escolhas: conversar sobre sair do crime não a compromete a sair, e não há uma decisão moral pré-programada. O jogo é ficcional e não representa normas oficiais de serviços.

**Formato proposto:** exploração narrativa 2D, vista superior, um bairro conectado, individual e offline, para navegador em computador/celular e aplicativo Android existente. Português brasileiro. Não há combate, vidas, pontuação ou derrota antecipada. Após a décima noite, a partida mostra as consequências e permite recomeçar.

## 7. Exploração e controles — proposta para implementação

- O bairro possui seis pontos identificáveis: CRAS, Centro POP, feira, local de encontro com Nando, acolhimento e espaço público. Caminhos entre eles permanecem acessíveis durante toda a partida; edifícios e obstáculos não podem ser atravessados.
- Na visão futura, setas ou WASD movem Joana e E interage com o personagem ou local próximo; Enter ativa botões focados. No celular, controles direcionais visíveis movem Joana e um botão Interagir aparece quando há um alvo ao alcance. Tab e Enter percorrem e confirmam os botões e diálogos; Escape fecha a conversa ou pausa.
- Proximidade mostra nome e ação antes da interação. Se houver mais de um alvo, selecionar o mais próximo; em empate, ordem estável. Diálogo pode ser fechado sem aceitar proposta. A movimentação e abrir ou fechar uma conversa não avançam o tempo; confirmar uma ação principal avança um período.
- Personagens encontráveis: profissional do CRAS, profissional do Centro POP, equipe de abordagem, pessoa da feira, Nando e policial. Os pontos informam onde encontrá-los; uma indicação clara explica se o contato não estiver disponível naquele período. Os personagens devem iniciar diálogos ligados ao histórico, e não apenas repetir uma lista genérica.
- **Meta proposta a validar:** resposta visual ao comando em até 100 ms em dispositivos suportados; interface utilizável em tela de 375 px, sem que os controles ocultem escolhas essenciais. Não é resultado medido.

## 8. Rotina e decisões

Dez dias, cada um com manhã, tarde e noite. Uma ação principal confirmada ocupa a manhã ou a tarde; o jogador pode percorrer o bairro e conversar antes de escolhê-la. À noite a jogadora confirma o encerramento, com aplicação de alimentação e registro de onde Joana dormiu. Diálogos, compras e cuidados identificados como sem consumo de período não encerram o turno. Uma vaga continuada confirmada permanece disponível; um pernoite vale somente para a noite ofertada.

A rede oferece três cenários para o pedido continuado: vaga fixa, pernoite ou espera. Solicitar e aceitar são decisões separadas. No piloto, a partir da tarde do dia 3 e sem vaga fixa, pode-se pedir novo pernoite. Se ânimo estiver abaixo de 40 e roupas estiverem sujas ao mesmo tempo, o pedido não gera oferta; roupa suja isoladamente não a impede. **Proposta para revisar a regra atual:** roupas sujas não são critério de elegibilidade; a dificuldade de acesso deve decorrer da disponibilidade e do próprio desânimo de Joana, comunicada sem transformar aparência em exigência oficial. A regra concreta de disponibilidade e sua representação devem ser validadas com profissionais e pessoas com experiência vivida.

## 9. Economia, condições e relações

Regras do piloto mantidas como ponto de partida para teste, não como equilíbrio comprovado:

- Saldo inicial R$ 10. Bico paga R$ 20; quando sabotado, R$ 5. Após qualquer trabalho para Nando, o piloto sabota bicos nos dias pares; **proposta:** trocar a regra fixa por cenas justificadas pelo histórico, com no máximo uma sabotagem por dia e resultado informado à jogadora.
- A primeira proposta criminal no dia 2 paga R$ 50. A fórmula atual é R$ 50 + R$ 15 por dia após o segundo + adicional de R$ 0 para campana, R$ 30 para vendedora ou R$ 70 para transporte. O primeiro aceite é campana; o segundo e o terceiro, vendedora; a partir do quarto, transporte. As ofertas aumentam por dia e a jogadora pode recusá-las.
- Alimentação custa R$ 15 por noite; se não houver saldo, registrar alimentação insuficiente e reduzir o ânimo em 20 pontos; se houver, descontar o valor e aumentar 5 pontos. Ânimo começa em 70 e fica entre 0 e 100. **Proposta:** mostrar antes de encerrar a noite se o saldo cobre a refeição. Dinheiro não fica negativo.
- Remédio custa R$ 18 e roupa R$ 25. Remédio atualmente só é contado, sem efeito; **proposta:** antes de implementar efeito de saúde, definir quando é necessário e como obtê-lo também pela rede, para não vender uma mecânica sem consequência. A roupa comprada deixa Joana com roupas cuidadas. No piloto, encerrar a noite sem vaga confirmada deixa as roupas sujas; lavar não consome turno nem exige um local; exigir que Joana encontre um local disponível é proposta para etapa futura. Acesso à higiene não depende de compra.
- Moral com a rede começa em 50, moral com o crime em 0 e suspeita policial em 0, cada uma limitada a 0–100. Crime aceito: rede −10, crime +20, suspeita +40. Bico: rede +10, ou +4 com roupas sujas, conforme regra atual **a revisar por possível estigma**. Um dia sem crime reduz suspeita em 20 no fim da noite.
- **Proposta para dar função às relações:** moral com o crime altera a familiaridade e o tom de Nando, sem impedir recusa; moral com a rede altera diálogos de vínculo e oportunidades de acompanhamento, sem condicionar atendimento essencial. Mostrar que a rede não sabe do envolvimento antes do evento de descoberta, mesmo que o indicador seja visível à jogadora. A moral não substitui o histórico concreto.

## 10. Polícia, Nando e assistente social

- Acima de 70 de suspeita, uma abordagem pode acontecer; o piloto atual a dispara após uma oferta aceita que deixa a suspeita acima do limite, desde que o turno resultante seja anterior ao resumo. As ofertas são à tarde: no dia 10, o encontro pode ocorrer antes do encerramento da noite. **Proposta futura ainda sem regra fechada:** limitar a frequência das abordagens; definir quando acontecem as seguintes e o que constitui dia elegível antes de implementar essa alteração. Não acontece ao abrir menus. A escolha da jogadora não é interrompida no meio da confirmação.
- Duas respostas: uma desculpa mantém a suspeita; contestar a abordagem aumenta 15 pontos, até 100, na versão atual. O texto deve indicar que se trata de reação daquela situação, sem apresentar contestação de abuso como conduta errada. A abordagem não deve ensinar procedimentos ilícitos.
- Ao atingir 80 de suspeita em evento elegível, uma conversa única com a assistente social oferece apoio para sair do crime. Ela não determina a resposta: Joana diz que vai pensar e as decisões posteriores continuam abertas. No piloto, se a proposta for aceita na tarde do décimo dia e os limiares forem atingidos, os encontros podem ocorrer antes da noite.
- Após um enquadro elegível, com suspeita acima de 70, Nando pode pedir que Joana fique de molho. Aceitar impede bicos e atividade criminal durante o próximo dia completo; recusar mantém as opções. O dia aceito não gera renda de trabalho; gastos e acolhimento continuam. No décimo dia, uma espera aceita à noite apontaria para um dia 11 que não é jogável. A cada dia sem crime, inclusive fora da espera, a suspeita cai 20 ao encerrar a noite.

## 11. Final e apresentação

O piloto encerra após a décima noite e apresenta abrigo, gastos, ações e indicadores. Limitação atual: quando nenhuma proposta foi aceita, o resumo diz que Joana recusou propostas, inclusive se ela apenas as ignorou; corrigir isso é melhoria futura fora desta etapa. **Proposta:** três blocos narrativos independentes e combináveis — condições materiais, relação com a rede e situação com Nando — baseados em eventos efetivamente ocorridos; nunca dizer que houve recusa se a jogadora apenas ignorou uma oferta. Nenhum bloco determina que Joana entrou ou saiu definitivamente do crime.

Telas: abertura, bairro explorável com indicadores, diálogo contextual, pausa com som opcional inicialmente desligado e resumo com reinício. Arte original ilustrada. Sem login, anúncios, compras com dinheiro real ou multiplayer; as compras simuladas do jogo permanecem. Recomeçar limpa o estado da partida; persistência entre sessões ainda não está definida e não deve ser presumida.

## 12. Critérios de aceite da visão futura e revisão

1. Com teclado e toque, caminhar até cada ponto, identificar cada personagem, iniciar conversa e fechar sem escolher; confirmar uma escolha e verificar avanço de apenas um período.
2. Completar dez noites em trajetórias de bico, crime e combinação e conferir os resultados conforme o piloto. A melhoria para um resumo integralmente fiel aos registros fica fora da etapa de três NPCs.
3. Verificar gastos, saldo não negativo, níveis de reputação e suspeita, progressão de funções, primeiro enquadro, conversa aos 80 e dia de espera aceito e recusado; tratar a espera após a última noite como limitação existente.
4. Conferir acessibilidade de foco, leitura, alvos de toque e controles em largura de 375 px; testar pausa, retorno e reinício em navegador e Android.
5. Realizar teste com jogadores sobre compreensão, atratividade relativa das escolhas e duração. Revisar com profissionais da assistência e pessoas com experiência de situação de rua. As regras propostas podem precisar de ajustes após esses testes.


## 13. Áudio, visual e interface

Usar arte ilustrada original, com lugares visualmente distinguíveis e indicações legíveis. O som ambiente é opcional e começa desligado. A interface apresenta dia, período, saldo, ânimo, acolhimento, roupas, moral com a rede e com o crime e suspeita policial. A definição de paleta, personagens e recursos gráficos é uma etapa pendente, não um conjunto já aprovado.

## 14. Validação e pendências

A classificação do Game Maker AI para o briefing em inglês foi **69/100** após uma revisão. O verificador ainda sinalizou controles e vitória/derrota apesar de controles explicitados e do formato sem derrota; é uma análise textual, não um teste de implementação. A ferramenta de balanceamento disponível calcula ondas de inimigos e não é aplicável a essa economia. Os valores são hipóteses até simulações e testes com jogadores.

Pendências relevantes: público e faixa etária; tamanho e disposição do mapa; horários dos NPCs; disponibilidade de acolhimento; efeito e acesso a medicamentos; variação narrativa de sabotagens e abordagens; acessibilidade de movimento e interação; duração real da partida; salvamento entre sessões. As propostas devem ser avaliadas antes de se tornarem regras definitivas.

Próximos passos propostos: planejar implementação da exploração e dos encontros; criar uma primeira versão e testar os fluxos principais; registrar diferenças entre comportamento esperado e observado; corrigir e ampliar por etapas. Avaliar representação com profissionais da assistência e pessoas com experiência vivida.

## Avaliação da etapa com três NPCs

Na reavaliação desta atualização, o Game Maker AI atribuiu **69/100** ao briefing em inglês da etapa, após uma revisão. O avaliador ainda sinalizou vitória/derrota, vidas, telas e plataforma, embora o escopo indique narrativa sem derrota, resumo, repetição e verificação em 375 px. A pontuação depende de heurísticas textuais e não confirma implementação ou qualidade. A ferramenta de balanceamento calcula ondas de inimigos e não avalia esta economia narrativa. Os critérios acima e o plano de testes permanecem pendentes de execução.
