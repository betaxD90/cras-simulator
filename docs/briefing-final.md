# CRAS Simulator — briefing final

## Resumo

CRAS Simulator é um jogo narrativo de simulação social, em português brasileiro, para navegador. A jogadora acompanha Joana durante dez dias e decide como ela procura trabalho, alimentação, abrigo e apoio, enquanto lida com as propostas de Nando. O bairro, os horários, as situações e as disponibilidades são fictícios e não representam critérios oficiais de atendimento.

O piloto atual usa exploração 2D em vista superior com visual pixel art. Joana pode andar pelo bairro, aproximar-se de personagens e iniciar conversas contextuais. Caminhar, conversar, fechar um diálogo e pausar não consomem tempo; uma ação principal confirmada usa o motor narrativo existente e avança um período.

## Experiência jogável atual

- Um bairro pequeno com feira, CRAS, área de circulação, árvores, estrada e três personagens fixos.
- Joana, Feirante, Profissional da rede e Nando aparecem como sprites simples em pixel art.
- Movimento por WASD ou setas; E abre a conversa quando há um personagem próximo.
- Quatro botões direcionais permitem jogar por toque. Os botões têm nomes acessíveis e liberam o movimento em `pointerup`, cancelamento, perda de foco e pausa.
- A proximidade é anunciada por texto e o botão de conversa recebe o nome do personagem.
- As conversas filtram as ações válidas de `getActions`, sem criar uma regra paralela.
- A confirmação mantém o turno capturado e valida novamente a ação antes de aplicá-la.
- O piloto preserva ações gerais como acolhimento, compras, noite, polícia, espera e acompanhamento.
- A partida termina depois da décima noite e mostra o resumo de abrigo, gastos, ações, indicadores e pendências.

## Critérios técnicos já verificados

- `npm test`: 16 testes passando.
- `node --check`: `www/app.js`, `www/game.js` e `www/movement.js` sem erros de sintaxe.
- Jornada completa de dez dias concluída no navegador até o resumo.
- Conversas testadas com a Feirante, Profissional da rede e Nando.
- Movimento testado por teclado, botões direcionais e toque mantido no navegador.
- Largura de 375 px verificada; diálogo e controles permaneceram utilizáveis.
- Commits publicados na branch `main`, atualmente em `78e3bc8`.

## Fora do piloto atual

Android, novos assets gerados por provedor, multiplayer, login, anúncios, compras reais, publicação em loja, persistência entre sessões e uma área maior do bairro ficam para uma etapa posterior. O próximo passo recomendado é testar em dispositivos físicos e observar jogadores antes de ampliar o mapa ou as regras.

## Direção visual futura

Foi definida uma nova direção para planejamento: Godot, recepção ficcional à noite, orientação retrato 360×640, pixel art em grade fixa com 16 cores e ampliação inteira, personagens 24×40 px com quatro quadros e áudio completo planejado desde o início. Essa direção ainda não foi implementada e não substitui o piloto web descrito acima. Consulte [`direcao-estetica-pixel-art.md`](direcao-estetica-pixel-art.md) e [`plano-implementacao-visual-godot.md`](plano-implementacao-visual-godot.md) para decisões abertas, dependências e etapas recomendadas.

## Como executar

```powershell
npm ci
npm test
python -m http.server 4173 --bind 127.0.0.1 --directory www
```

Abrir `http://127.0.0.1:4173/` no navegador.
