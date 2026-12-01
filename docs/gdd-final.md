# CRAS Simulator — Game Design Document final

## 1. Identidade do jogo

**Gênero:** narrativa interativa e simulação social.

**Plataforma do piloto:** navegador em computador ou celular.

**Câmera e arte:** 2D, vista superior, pixel art original estilizada.

**Idioma:** português brasileiro.

**Público:** pessoas que querem explorar uma história curta de escolhas e consequências; o jogo não substitui orientação profissional nem descreve regras oficiais de serviços.

## 2. Premissa e objetivo

Joana está em situação de rua e quer reorganizar seus próximos passos. Durante dez dias, a jogadora escolhe entre procurar trabalho, conversar com a rede, pedir acolhimento, descansar, cuidar das condições materiais ou aceitar propostas de Nando. O objetivo é chegar ao fim da jornada e compreender as consequências concretas das escolhas feitas, sem uma rota moral obrigatória.

## 3. Loop principal

1. Explorar o bairro e aproximar-se de um personagem.
2. Ler a conversa contextual e as ações disponíveis naquele período.
3. Confirmar uma ação principal ou voltar sem decidir.
4. Observar mudanças em dinheiro, abrigo, moral, pressão, suspeita, ânimo e agenda.
5. Encerrar a noite quando essa ação estiver disponível.
6. Repetir até a décima noite e consultar o resumo.

Movimentação, proximidade, abertura/fechamento de diálogo, pausa e retorno não alteram `turn`. O motor `chooseAction` é a única fonte de efeitos narrativos e valida o turno e a disponibilidade novamente.

## 4. Controles e acessibilidade

| Ação | Teclado | Toque |
|---|---|---|
| Mover | WASD ou setas | quatro botões direcionais |
| Conversar | E quando houver proximidade | botão “Conversar com [nome]” |
| Confirmar | Tab até o botão e Enter | botão Confirmar |
| Voltar/fechar | Escape | botão Voltar |
| Pausar | botão Pausar | botão Pausar |

O movimento para quando há diálogo, oferta, pausa, encontro, aba oculta ou perda de foco. Os controles têm alvo mínimo de 44 CSS px, foco visível e rótulo acessível. A interface foi conferida em 375 px.

## 5. Mapa e personagens

O mapa contém uma feira à esquerda, o CRAS à direita, estrada central, árvores e área aberta. As paredes da feira e do CRAS bloqueiam o deslocamento; os limites do mapa também são respeitados.

| Personagem | Memória contextual | Ações encaminhadas |
|---|---|---|
| Feirante | reconhece Joana depois de um bico confirmado | `fazer-bico`, `buscar-trabalho` |
| Profissional da rede | reconhece contato de apoio confirmado | `visitar-cras`, `buscar-apoio` |
| Nando | reage a `crimeJobs` | `aceitar-convite`, `recusar-convite` |

Quando nenhuma ação do personagem está disponível, a conversa explica a indisponibilidade e permite sair. As memórias de bico e apoio só mudam depois de uma ação válida confirmada e são limpas ao repetir a partida.

## 6. Regras narrativas

A partida tem 30 períodos: manhã, tarde e noite de cada um dos dez dias. Ações principais consomem um período; algumas decisões de cuidado, compra e conversa são não consumidoras conforme o motor atual. À noite, alimentação custa R$ 15 quando há dinheiro; sem saldo, registra alimentação insuficiente e reduz o ânimo.

O estado inicial inclui R$ 10, ânimo 70, moral com a rede 50, moral com o crime 0, suspeita policial 0 e nenhum abrigo confirmado. Bicos, apoio, pedidos de pernoite, acolhimento continuado, compras, encontros policiais e propostas de Nando são derivados da disponibilidade do turno. Uma oferta não é aceita apenas por abrir o diálogo.

O resumo registra as dez noites, ações concluídas, dinheiro restante, gastos, propostas aceitas, pressão, suspeita, abordagens, relações, ânimo e pendências. Repetir cria um estado novo para o mesmo cenário.

## 7. Telas

- **Início:** apresentação de Joana, ilustração do bairro, instruções e escolha de cenário.
- **Partida:** período, progresso, cena pixel art, conversa, indicadores, acolhimento, mapa informativo, agenda e ações.
- **Diálogo:** conversa contextual com foco capturado e fechamento por Voltar ou Escape.
- **Pausa:** retomada e som ambiente opcional, inicialmente desligado.
- **Resumo:** dez noites, consequências, pendências e opções de repetir ou voltar ao início.

## 8. Som e restrições

O som ambiente é local, opcional e desligado por padrão. Não há login, anúncios, compras reais, rastreamento, combate, vidas, multiplayer ou derrota antecipada. Toda situação é ficcional.

## 9. Aceite do piloto

- Alcançar os três NPCs por teclado e toque.
- Abrir e fechar cada conversa sem consumir período.
- Confirmar uma ação elegível exatamente uma vez.
- Respeitar paredes e limites do mapa.
- Completar uma partida até a décima noite e exibir o resumo.
- Passar a suíte automatizada e a verificação de sintaxe.
- Permanecer legível e operável em 375 px.

## 10. Próximas etapas

Testar em celulares físicos, observar jogadores, revisar representação com profissionais da assistência e pessoas com experiência de situação de rua, e só então decidir se o mapa deve crescer ou ser portado para Android. Assets externos ou gerados devem ter licença, proveniência e validação registradas antes de entrar no projeto.

## 11. Direção visual e técnica para a próxima implementação

As definições abaixo foram acrescentadas após o GDD do piloto. São o **alvo planejado**, não uma descrição do runtime atualmente implementado:

- Engine alvo: Godot; versão e plataforma de exportação ainda precisam ser decididas.
- Composição retrato, resolução lógica 360×640 px, pixel art em grade fixa e ampliação inteira sem interpolação.
- Paleta fixa de 16 cores; HEX e funções ainda serão propostos e revisados.
- Cena principal desejada: recepção ficcional do CRAS numa noite paulistana; somente recepção e postes têm luz quente.
- Joana: moletom cinza e mochila grande. Personagens: 24×40 px por quadro, quatro quadros; cobertura de estados ainda em aberto.
- Áudio completo desde o plano: música curta de violão e teclado com camadas por período e efeitos curtos para toque, acerto, portão e chamada de senha.

Consulte [`direcao-estetica-pixel-art.md`](direcao-estetica-pixel-art.md) para especificação e decisões abertas, e [`plano-implementacao-visual-godot.md`](plano-implementacao-visual-godot.md) para fases e aceite.

### Compatibilidade com o piloto existente

Este GDD também registra o piloto atual: navegador, exploração em vista superior, bairro aberto e som ambiente opcional/desligado por padrão. A nova direção não prova migração para Godot, não substitui automaticamente a câmera atual e não modifica o motor narrativo. A estratégia de manter, portar ou substituir o runtime permanece em aberto.

O GDD atual não define eventos de fila, senha chamada ou interação de portão. Os SFX correspondentes só podem ser conectados se houver evento existente ou se uma mudança de gameplay for especificada separadamente. Nenhuma sinalização deve sugerir procedimento oficial de uma unidade real.
