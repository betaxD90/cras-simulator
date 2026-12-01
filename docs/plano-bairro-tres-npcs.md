# Plano de revisão — bairro explorável com três NPCs

**Estado:** proposta para revisão; nenhuma implementação autorizada por este plano. Projeto e branch existentes. O piloto atual continua sendo a fonte de verdade para o funcionamento dos dez dias.

## Resultado e limites

Adicionar uma pequena área explorável ao jogo existente, com Joana e três personagens: feirante, profissional da rede e Nando. A jogadora se movimenta, aproxima-se e abre uma conversa contextual; movimentação, abertura e fechamento não mudam o turno. Apenas confirmar uma ação disponível usa a regra atual de consumo do período. A ação “deixar/voltar” não equivale a recusar uma proposta.

**Propostas para esta etapa:** uma área 2D de vista superior, três personagens fixos e obstáculos simples. Movimento livre sem relógio em tempo real; posições de Joana e NPCs são informações da interface, não modificam o estado narrativo. Não criar novos serviços, missões, economia, horários ou finais. Manter a lista atual de ações acessível para funções fora do protótipo, incluindo noite, polícia, espera, compras e respostas da rede; não exigir caminhar até locais não implementados.

## Situação real de integração

- `www/game.js`: `getActions` determina quais comandos são válidos por turno, estado, oferta ou encontro. `chooseAction` aplica efeitos e rejeita comandos com turno antigo. Não duplicar ou alterar regras de dinheiro, moral, abrigo ou suspeita.
- `www/session.js`: `preview` e `confirm` formam o fluxo de confirmação; `back`, pausa e repetição têm comportamento já definido. Os comandos dos NPCs precisam passar por esse fluxo.
- `www/app.js`: renderiza o bairro como imagem estática e recria o conteúdo com `innerHTML`; possui diálogos, gestão de foco, Escape, Voltar e áudio. Uma camada de movimento deve sobreviver às renderizações sem acumular eventos ou perder posição.
- `www/styles.css`: existem estilos e arte preexistentes; encaixar mapa e controles sem substituir alterações já feitas. O projeto utiliza módulos ES e não tem motor de jogo instalado.

## Personagens e ações existentes

| NPC | Ações encaminhadas quando disponíveis | Exemplo de reação ao passado | Se indisponível |
| --- | --- | --- | --- |
| Feirante | `fazer-bico` ou `buscar-trabalho`, conforme `getActions` | Após um bico anterior, reconhece Joana; antes, apresenta a oportunidade. | Explica que não há bico nesse período; permite sair. No dia de espera, não oferece trabalho. |
| Profissional da rede | `visitar-cras` ou `buscar-apoio`, conforme `getActions` | Após apoio anterior, pergunta como Joana está; antes, oferece escuta. | Pode conversar sem avançar; informa que não há ação principal disponível e permite sair. |
| Nando | `aceitar-convite` e `recusar-convite` | Se `crimeJobs > 0`, menciona a ajuda anterior; caso contrário, apresenta-se e oferece apoio. | Antes da tarde do dia 2 ou no período sem trabalho, conversa contextual sem oferta e permite sair. |

Os rótulos e valores exibidos são obtidos das ações e de `crimeOffer` existentes. Ofertas policiais, sociais, de espera e de acolhimento continuam prioritárias como hoje. Uma oferta não pode ser escondida por uma conversa aberta. Ao confirmar uma ação, validar novamente a disponibilidade e o turno; avançar uma vez apenas. Sem ação válida, não avançar.

**Memória proposta:** usar `crimeJobs` para Nando e acrescentar dois indicadores estruturados de ação confirmada para distinguir o primeiro bico do seguinte e a primeira conversa de apoio da seguinte, atualizados apenas junto dos comandos já existentes e reiniciados com `createGame`. Evitar inferir comportamento por rótulos de agenda que podem mudar. Abrir ou fechar diálogo não registra aceite nem recusa.

## Controles e acessibilidade

- Computador: WASD/setas para quatro direções; E para interagir próximo de personagem; botões e escolhas acessíveis por Tab e Enter. Escape fecha diálogo; se nenhum estiver aberto, preserva a pausa existente. Não roubar setas de campos ou controles focados.
- Celular: quatro botões direcionais e botão “Conversar com [nome]”, com toque contínuo e liberação confiável em `pointerup`, cancelamento, perda de foco e pausa. Controles com nome acessível, foco visível e área de toque de pelo menos 44 × 44 CSS px. Alternativa de interação acionável por teclado e leitor de tela.
- Identificar o personagem próximo com texto e sinal visual; anunciar mudanças relevantes sem anúncios contínuos durante o movimento. Um diálogo usa nome acessível, captura foco e devolve foco a um controle adequado ao fechar. Parar deslocamento durante diálogo, oferta e pausa; confirmar que não há movimento preso ao retomar.
- Encaixar controles e diálogos em 375 px de largura e respeitar zoom; conferir contraste, ordem de foco e não depender só de cor. Limitar deslocamento à área e aos obstáculos. Usar atualização visual isolada, sem reconstruir a página a cada quadro.

## Sequência mínima proposta

1. **Fixar comportamento atual:** executar a suíte existente e documentar o fluxo de um turno, ofertas pendentes, pausa e dez noites; preservar mudanças não commitadas. Não modificar regras neste passo.
2. **Criar cena e movimento isolados:** posição inicial e três NPCs, colisões simples, controles de teclado/toque e indicação de proximidade. Verificar movimento sem alteração de `game.turn` ou indicadores e limpeza de eventos ao reiniciar.
3. **Conectar conversas:** apresentação contextual aos três NPCs, seleção obtida de `getActions`, voltar sem consumir turno e confirmação usando `dispatch` atual. Guardar as duas memórias apenas em ações confirmadas. Manter ações gerais e eventos prioritários acessíveis.
4. **Validar a integração:** adicionar testes significativos para estado/turno e memória; executar testes existentes e os novos. No navegador verificar teclado, toque em 375 px, foco, pausa, oferta pendente, uma ação de cada NPC e repetição. Usar preview do projeto existente; testar Android quando disponível. Registrar resultados reais, sem presumir sucesso.
5. **Revisar antes de ampliar:** comparar esperado e observado, corrigir uma divergência por vez e só depois adicionar locais, NPCs ou regras.

## Critérios de aceite

1. Da posição inicial, é possível chegar aos três NPCs e abrir/fechar cada conversa por teclado e toque. Posição, abertura e saída deixam turno, dinheiro e indicadores intactos.
2. Feirante e profissional reagem diferentemente depois de uma ação anterior confirmada; Nando reage a `crimeJobs`. Repetir a partida restaura essas memórias.
3. Em um período elegível, confirmar bico, apoio ou proposta aplica exatamente os efeitos existentes e avança uma vez; escolher voltar não equivale a recusar. Um comando de turno antigo ou indisponível não produz efeitos.
4. Quando o período ou espera impede uma ação, a pessoa explica a indisponibilidade. Polícia, acolhimento, compras, noite e ações que não fazem parte da cena continuam acessíveis conforme o motor atual.
5. Pausa, retomada, voltar, foco, botão de interação, toque cancelado e reinício funcionam sem movimento preso ou eventos duplicados; interface legível em 375 px. A suíte anterior passa e uma partida pode alcançar o resumo após dez noites.

## Riscos de integração e validação

- As ofertas variam por turno: apresentar ação fixa de NPC quebraria o motor. Derivar a lista de `getActions`.
- Nando só oferece serviço à tarde a partir do dia 2; a feira e a rede têm ações em turnos específicos. Não ampliar disponibilidade silenciosamente.
- Foco e movimento podem conflitar com as sobreposições e com o botão Voltar Android. Bloquear controles enquanto há diálogo/pausa e testar o retorno de foco.
- `innerHTML` substitui elementos e pode perder handlers ou posição; separar ciclo da cena e destruir listeners ao desmontar.
- Reputação, tratamentos no acolhimento e finais têm limitações conhecidas no GDD; esta fatia preserva o comportamento e não o apresenta como validado socialmente.
- O protótipo visual e a duração dos testes ainda não foram verificados em navegador ou dispositivo. A implantação começa somente após revisão deste plano.
