# CRAS Simulator — briefing e revisão do piloto

Revisão em 1º de dezembro de 2026, baseada nos arquivos do projeto na branch `codex/reescrita-dez-dias`. Este documento distingue o protótipo atual das funcionalidades desejadas. Não é uma validação de campo nem um teste visual.

## Visão e história

Jogo narrativo de simulação social, em português, acompanhando dez dias de Joana, uma mulher em situação de rua que procura trabalho, alimentação, abrigo e apoio. A jogadora decide como lidar com a rede de assistência e com propostas de Nando, que oferecem dinheiro imediato e trazem dependência e riscos. As escolhas devem ser de Joana; o jogo não deve tratar um fim predeterminado como sua decisão.

O cenário e as situações são fictícios. Barreiras de acesso e atitudes de personagens não descrevem critérios oficiais de atendimento. A representação deve ser avaliada com pessoas com experiência em situação de rua e profissionais da assistência social.

## Requisito central ainda não implementado: explorar e interagir

A jogadora deve poder movimentar Joana pelo bairro e interagir diretamente com NPCs relevantes: equipe do CRAS, Centro POP e abordagem social, pessoas da feira, Nando e policiais. Os locais e personagens devem ser encontráveis, e as interações devem abrir conversas e escolhas relacionadas à situação, ao horário e ao histórico. Caminhar, se aproximar e interagir fazem parte da experiência; não basta uma sequência de perguntas e respostas.

**Estado atual:** a imagem do bairro é estática, o mapa é informativo e todas as ações são selecionadas por botões. Não há deslocamento de Joana, NPCs navegáveis, proximidade, rotas ou conversas iniciadas ao encontrar personagens. A arte, os locais acessíveis, regras de deslocamento e controles de toque e teclado para movimentação e interação ainda precisam ser definidos e testados. Evitar supor que esses recursos já existam.

## Estrutura atual

- Dez dias, divididos em manhã, tarde e noite; ações principais consomem um período. Compras e algumas decisões não consomem período.
- A rede apresenta três cenários selecionáveis para o pedido de acolhimento continuado no dia 2: vaga fixa, pernoite ou espera. A escolha da oferta cabe à jogadora.
- A cada tarde, desde o dia 2, há oferta criminal, salvo no dia de espera aceito. A função progride de campana para vendedora e depois transporte, conforme propostas aceitas.
- A partida encerra após a décima noite com registros de escolhas, abrigo, gastos e indicadores. Não existe vitória ou derrota convencional.
- Telas atuais: início, partida, pausa e resumo; clique/toque nos botões; teclado com Tab/Enter e Escape para voltar ou pausar. Som ambiente opcional inicialmente desligado. O aplicativo funciona em memória, sem salvamento persistente da partida.

## Economia e necessidades implementadas

Joana começa com R$ 10. Um bico paga R$ 20; após envolvimento com Nando, nos dias pares é sabotado e paga R$ 5. Uma primeira proposta no dia 2 paga R$ 50; as demais sobem conforme dia e função. A alimentação custa R$ 15 ao encerrar a noite se houver saldo suficiente; sem esse valor, registra-se falta de alimentação e o ânimo cai 20 pontos. Quando há alimentação, o ânimo sobe 5 pontos. Remédio custa R$ 18 e roupa R$ 25; compras são opcionais e não ocupam período. Remédio é contado no inventário, mas ainda não tem efeito de saúde. Dormir sem vaga confirmada deixa as roupas sujas; a jogadora pode lavá-las gratuitamente e sem consumir período.

## Relações e riscos implementados

- Moral da rede começa em 50%; um bico a aumenta em 10 pontos com roupas cuidadas ou 4 com roupas sujas. Lavar-se aumenta 5 pontos. Cada proposta criminal aceita a reduz em 10 pontos.
- Moral com o crime começa em zero e sobe 20 pontos por proposta aceita. Ambas ficam entre 0 e 100.
- Desconfiança policial começa em zero, sobe 40 pontos por proposta aceita e cai 20 ao fim de cada dia sem crime, limitada entre 0 e 100. A partir de mais de 70 após uma proposta, o enquadro ocorre de forma determinística. Uma desculpa mantém o nível; contestar aumenta 15 pontos, limitado a 100.
- No mesmo fluxo, a partir de 80 após uma proposta, uma assistente social oferece escuta para sair do crime; Joana responde que vai pensar. Após um enquadro com suspeita acima de 70, Nando pode exigir um dia sem trabalho criminal ou bicos; a jogadora aceita ou recusa.
- A partir do dia 3 pode-se pedir pernoite à tarde. Se o ânimo estiver abaixo de 40 e as roupas estiverem sujas, o pedido não gera oferta; caso contrário, gera pernoite. As vagas iniciais seguem regras próprias e uma vaga fixa permanece.

## Revisão crítica: o que falta ou precisa de decisão

1. **Movimentação e NPCs:** ausentes, apesar de serem parte essencial da visão. O primeiro trabalho de produto é conceber e implementar navegação e encontros com controles completos em computador e celular.
2. **Indicadores ainda pouco consequentes:** moral com rede e crime é mostrada, mas não determina acesso a serviços, comportamentos dos personagens ou encerramentos. O medidor de pressão tampouco altera opções; não existem finais narrativos de fato distintos, apenas resumos condicionais.
3. **O sistema é previsível:** sabotagem acontece em todos os dias pares após qualquer envolvimento, e enquadro acontece sempre que uma proposta deixa suspeita acima de 70. A repetição de ofertas e ações pode enfraquecer a história; testar e variar cenas e consequências.
4. **Aparência e atendimento:** o código nega automaticamente o novo pernoite quando desânimo e roupa suja coincidem, mas lavar é gratuito e não consome tempo. Isso pode incentivar uma leitura estigmatizante e criar uma solução trivial. Revisar com especialistas e participantes; representar barreiras de maneira humana, sem atribuí-las a regras oficiais ou responsabilizar Joana por sua condição.
5. **Fome e economia:** quando não há R$ 15, nenhuma quantia é descontada e registra-se alimentação insuficiente, mesmo havendo saldo parcial. Remédio não altera a saúde; alimentação é automática e não há escolha de comprar quantidades. Verificar se esses comportamentos correspondem à intenção.
6. **Comunicação da rede:** a queda da moral ocorre desde a primeira proposta; a conversa explícita é disparada pela suspeita policial, não por descoberta independente da rede. A conversa e os eventos dependem de uma proposta aceita; revisar se isso representa a intenção de que a rede só saiba do crime aos 80%.
7. **Último dia e diálogos:** as falas e consequências precisam de revisão ao longo dos dez dias, inclusive abordagens no fim da partida. O resumo pode dizer que Joana recusou propostas mesmo quando apenas não as escolheu.
8. **Validação:** os testes automatizados cobrem partes do motor, mas não comprovam equilíbrio, usabilidade, representação, fluxo visual ou Android. Repetir partidas completas com e sem crime, com espera, fome e pedidos de pernoite; testar navegação por teclado e toque e a tela de 375 px depois que a movimentação existir.

## Brief for Game Maker AI (English)

CRAS Simulator is an existing Portuguese-language, offline, single-player narrative social simulation. Guide Joana through ten fictional days as she seeks food, work, shelter and social support while facing financially attractive criminal offers. The current prototype uses buttons and a static illustrated neighborhood. **Required future scope:** let the player move Joana around an explorable neighborhood using complete keyboard and touch controls, approach relevant NPCs, interact, and open contextual conversations and choices. The crime, work, hunger, shelter, social reputation and police suspicion systems must respond to those interactions. One major choice advances a morning or afternoon; ending the night applies food and housing rules. The player retains agency; there are no conventional lives or win/loss screen, and the tenth night leads to a summary. Start, play, pause, results and replay screens; optional ambient sound. Before acceptance, verify ten-night completion, contextual NPC interactions, state and money changes, keyboard and touch controls, accessibility and 375 px layout. Existing implementation and proposed movement must be assessed separately; numerical balance requires playtesting.

## Plugin assessment

Game Maker AI evaluated the supplied English text at 69/100 after one revision. Its keyword-based checker still flagged win/loss, pacing and lives/respawn despite the explicit no-failure structure; it does not test the game. Its balance tool models enemy waves and does not meaningfully calculate this narrative economy. No evidence of actual gameplay balance follows from either result.
