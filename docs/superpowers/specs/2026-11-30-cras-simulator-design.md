# CRAS Simulator — especificação do primeiro APK

**Data:** 30 de novembro de 2026
**Status:** especificação para revisão antes da implementação.
**Escopo:** um bairro fictício inspirado em São Paulo capital, uma personagem, três dias e três respostas possíveis da rede para o mesmo pedido. A entrega é um APK de teste para Android 16.

[Briefing do primeiro APK](../../briefing.md) · [Plano de desenvolvimento](../plans/2026-11-30-cras-simulator.md)

## 1. Objetivo

O jogador acompanha Joana, que está em situação de rua e quer voltar a trabalhar numa feira. A partida deve mostrar, por meio de uma decisão que o jogador toma, como saber onde dormir muda o que cabe no dia seguinte. A terceira noite encerra a partida. O resumo registra o percurso e os próximos passos de Joana.

A partida propõe escolhas de agenda, como priorizar a feira ou a documentação numa mesma manhã. O resultado é apresentado pelo percurso de Joana, sem pontuação. A duração desejada é de 8 a 12 minutos, a medir com jogadores.

### Escopo do primeiro APK

| Conteúdo | Limite da entrega |
|---|---|
| História | Joana, um bairro e nove períodos de manhã, tarde e noite distribuídos em três dias. |
| Mecânica | Um compromisso por período. A rede pode oferecer vaga fixa, pernoite ou manter em espera o mesmo pedido do dia 2. |
| Apresentação | Início, partida, pausa e resumo, com mapa esquemático, agenda, cartão de acolhimento e som ambiente opcional. |
| Entrega | APK de depuração jogável offline no emulador Android 16. |

Transporte, bairros extras, barras de dinheiro e energia e publicação em loja ficam para versões futuras.

## 2. Serviços e limites da simulação

- **CRAS.** Oferece escuta e orientação sobre direitos, serviços e Cadastro Único. A visita inclui um próximo passo que fica na agenda. A personagem pode ir diretamente ao Centro POP ou procurar a abordagem social.
- **Centro POP.** Acolhe Joana para atendimento especializado mesmo sem documento. Pode ajudar a encaminhar a segunda via e, com a concordância dela, solicitar acolhimento à rede. A cena de documentação representa o encaminhamento, com a situação “Pedido encaminhado”.
- **156 e abordagem social.** O 156 inicia um contato dentro da ficção. Uma conversa com a equipe permite fazer um pedido, assim como na rota pelo Centro POP. O contato e a resposta da rede são eventos distintos.
- **Acolhimento.** A rede oferece a vaga e Joana escolhe se aceita. O pernoite vale para a noite indicada e a vaga fixa aceita oferece continuidade para as noites restantes da partida. A vaga fixa é uma forma de acolhimento provisório.

Exibir na tela inicial e no resumo que o bairro, os horários, os casos e as disponibilidades são fictícios. O jogo usa serviços e papéis inspirados nas fontes abaixo. As interações acontecem dentro do aplicativo, inclusive a chamada simulada.

- [Gov.br — Acessar o CRAS](https://www.gov.br/pt-br/servicos/acessar-o-cras-centro-de-referencia-da-assistencia-social)
- [Gov.br — Acessar o Centro POP](https://www.gov.br/pt-br/servicos/acessar-centro-pop-centro-de-referencia-especializado-para-populacao-em-situacao-de-rua)
- [Prefeitura de São Paulo — Acolhimento](https://prefeitura.sp.gov.br/web/popruasp/w/acolhimento)
- [Decreto municipal, art. 38](https://legislacao.prefeitura.sp.gov.br/decreto-62149-de-24-de-janeiro-de-2023/consolidado) e [Portaria SMADS 115/2024, arts. 15 a 17](https://legislacao.prefeitura.sp.gov.br/portaria-secretaria-municipal-de-assistencia-e-desenvolvimento-social-smads-115-de-12-de-dezembro-de-2024)

## 3. Regras

### Turnos e escolhas

A partida começa na manhã do dia 1 com celular descarregado. Cada dia tem manhã, tarde e noite, com uma ação principal confirmada em cada período. Inspecionar o mapa, ler diálogo ou pausar preserva o turno. Cancelar ou usar o botão Voltar da interface fecha a vista ou o diálogo atual e preserva o turno. A confirmação mostra o período consumido. Uma confirmação repetida para o turno anterior é ignorada. Cada período oferece ao menos uma ação que permite continuar.

A rede informa o resultado ao fim da tarde, antes da ação da noite. Quando há uma oferta, “Aceitar vaga” e “Recusar vaga” aparecem no mesmo diálogo e preservam o turno. O jogador pode fechar o diálogo e retomá-lo pelo cartão de acolhimento. Para concluir a noite com a oferta aberta, Joana pode aceitar, recusar ou escolher “Seguir sem aceitar”. Seguir sem aceitar retira a oferta, mantém o pedido continuado em espera quando houver um e deixa disponível a ação de concluir a noite. O histórico da noite é gravado ao final desse período, uma vez por dia.

### Situação da noite e solicitação continuada

A interface exibe dois estados independentes.

| Estado | Valores e transições |
|---|---|
| Onde dormir | Sem vaga confirmada, pernoite para uma noite específica ou vaga fixa desde a noite em que foi aceita. O pernoite deixa de aparecer como atual na manhã seguinte. A vaga fixa segue ativa até o resumo. |
| Solicitação de vaga continuada | Sem solicitação, em análise, em espera, oferta de vaga fixa ou vaga fixa aceita. O pedido é explícito e tem um local de referência. Uma oferta de pernoite pode aparecer junto a um pedido continuado em espera. Recusar ou seguir sem aceitar qualquer oferta mantém um pedido existente em espera, com o mesmo local de referência. |

Cada noite é registrada como pernoite, vaga fixa ou sem vaga confirmada. O resumo informa apenas o que o jogo confirmou sobre o acolhimento. Uma noite sem vaga confirmada segue até o próximo dia ou até o resumo, conforme o turno.

### Roteiro de referência para a implementação

| Período | Escolhas e resultado observável |
|---|---|
| Dia 1, manhã | Carregar o celular, ir ao CRAS, ir ao Centro POP ou conversar com a abordagem social. Carregar habilita a ligação para o 156 nos turnos seguintes. A Central de Vagas aparece por meio das respostas da equipe. |
| Dia 1, tarde | Pedir pernoite pelo Centro POP ou pela abordagem. Com bateria, Joana pode ligar ao 156 e falar com a equipe na mesma cena simulada. Também pode visitar o CRAS ou escolher “Seguir com o dia”. Nos três cenários de verificação, confirmar um pedido de pernoite gera a mesma oferta antes da noite 1. Sem pedido ou sem aceite, a primeira noite fica sem vaga confirmada. |
| Dia 1, noite | Encerrar a primeira noite. Registrar o pernoite aceito ou “Sem vaga confirmada”. |
| Dia 2, manhã | Fazer o bico da feira, comparecer ao apoio para documentação ou seguir com o dia. Os dois compromissos ocupam a mesma manhã. A escolha fica na agenda e no resumo. |
| Dia 2, tarde | Falar com a equipe pelo Centro POP ou abordagem para pedir acolhimento continuado, ou seguir com o dia. Com pedido ativo, a rede retorna antes da noite 2 segundo o cenário. Sem pedido, não há oferta. |
| Dia 2, noite | Encerrar a segunda noite, registrando a situação confirmada. O cenário de pernoite mantém o pedido continuado em espera mesmo quando Joana aceita a vaga de uma noite. |
| Dia 3, manhã | O mesmo horário oferece bico, descanso e documentação. Quando Joana precisa retomar a busca, pode também usar esse período para verificar disponibilidade ou buscar retorno no local indicado. Com vaga fixa aceita o cartão informa “Vaga fixa confirmada”. |
| Dia 3, tarde | Preparar o próximo bico e seguir com o dia estão disponíveis nos três cenários. Quem adiou a busca pode acompanhar o pedido ou consultar disponibilidade, conforme a situação. A consulta ocupa a tarde, registra “Recebeu orientação para o próximo contato” com o serviço indicado e preserva a situação do pedido. |
| Dia 3, noite | Encerrar a terceira noite, registrar a situação e abrir o resumo com as três noites, compromissos cumpridos e pendências. |

No dia 1, os pedidos presenciais de pernoite ficam disponíveis à tarde após qualquer escolha da manhã. A bateria carregada habilita a rota adicional pelo 156.

No dia 3, a busca é opcional e pode ocupar a manhã ou a tarde, uma vez no dia, enquanto Joana estiver sem vaga fixa. O cartão de acolhimento indica onde buscar apoio e a agenda registra o mesmo local quando Joana faz a consulta. Para um pedido continuado em espera, vale a rota de origem, Centro POP ou abordagem social. Para uma consulta espontânea, o cartão indica o Centro POP e a solicitação segue no estado “Sem solicitação”. Fazer o bico cedo mantém aberta a possibilidade de consultar à tarde.

### Cenários para repetir o teste

O modo “Testar cenário” fica acessível nas instruções. Ele permite iniciar uma partida com o retorno do dia 2 definido como **Vaga fixa**, **Pernoite** ou **Espera**. O botão “Jogar” abre o cenário padrão, **Pernoite**, e a tela de resumo permite repetir ou escolher outro cenário pelas instruções. A escolha do cenário mantém iguais o começo da partida, as ações disponíveis antes da resposta do dia 2 e o calendário de compromissos.

## 4. Interface e entrega

- Quatro telas em português do Brasil. **Início** com instruções, **Partida** com mapa esquemático, agenda e situação do acolhimento, **Pausa** com opção de som e **Resumo** com botão para repetir.
- Tela vertical e controles por toque. Paleta inicial em areia `#F3E8D5`, verde-escuro `#243C36` e azul `#416980`. Botões e texto têm foco visível e rótulos legíveis. A tela de jogo também funciona com teclado para os testes.
- O som ambiente local começa desligado. A pausa permite ativá-lo ou desativá-lo. Quando ativado, toca durante a partida em primeiro plano. A preferência vale durante a sessão.
- A partida é mantida na sessão enquanto o app estiver aberto. Pausa e retomada preservam o turno. Repetir volta ao estado inicial do cenário e o jogador pode escolher outro cenário pelo início.
- O APK de depuração deve rodar em Android 16 no dispositivo virtual `CRAS_Android`, com todos os arquivos necessários disponíveis offline. A identificação do app é `br.com.crassimulator.app`.

O protótipo usa HTML, CSS e JavaScript com arquivos locais em `www/`, Node.js 24 e Capacitor 8.6.3. A compilação de referência usa JDK 21, Gradle Wrapper 8.14.3, Android SDK API 36 e Build Tools 35.0.0.

## 5. Abordagens consideradas

| Abordagem | Adequação ao projeto |
|---|---|
| Telas web empacotadas com Capacitor | Selecionada para reaproveitar a mesma interface no Chrome e no APK. Os elementos centrais são botões, estados de agenda e diálogos por turno. |
| App nativo com Kotlin e Compose | Oferece widgets nativos e integração direta com Android. A visualização e os testes da interface passam pelo ambiente Android desde o começo. |
| Godot 2D | Faz sentido se o jogo evoluir para movimentação no mapa ou cenas 2D contínuas. Acrescenta um editor e uma cadeia de exportação próprios. |

A combinação HTML, CSS, JavaScript e Capacitor veio da proposta revisada. Os detalhes sobre aceite, horários de retorno, estado da noite e seleção de cenário foram definidos na especificação para viabilizar a implementação e a repetição dos testes.

## 6. Aceite do protótipo

| Código | Verificação observável |
|---|---|
| A1 | Iniciar com bateria descarregada e verificar as duas rotas presenciais de pernoite na tarde após cada ação da manhã. Carregar o celular habilita a rota 156. Visitar o CRAS registra orientação na agenda. |
| A2 | Confirmar o bico do dia 2 consome a manhã e impede também registrar documentação nessa manhã. A alternativa documental gera “Pedido encaminhado”. |
| A3 | Repetir as mesmas escolhas até pedir acolhimento no dia 2 nos três cenários. Com vaga fixa aceita, Joana usa manhã e tarde para compromissos pessoais e o resumo confirma a fixa nas noites 2 e 3. Com pernoite aceito, a vaga expira na manhã do dia 3 e o resumo preserva o registro da noite 2. Com pernoite ou espera, o pedido segue em espera e buscar retorno ocupa um período do dia 3, uma vez no dia. A consulta indica o serviço de origem. No caminho sem pedido, fazer o bico cedo deixa a consulta ao Centro POP disponível à tarde, sem criar solicitação. |
| A4 | Recusar uma oferta, deixar uma oferta sem aceite ou avançar sem ter pedido acolhimento continuado. Todas as rotas permitem concluir e o estado exibido corresponde às ações. |
| A5 | Inspecionar, cancelar, pausar e voltar preservam o turno. Confirmação repetida avança uma vez. Depois de três noites, o resumo registra as três e “Repetir” restaura o começo. |
| A6 | Instalar o APK no `CRAS_Android` com Android 16. Com o dispositivo sem rede, abrir o jogo, concluir as três variantes de A3 e repetir uma partida conforme A5. Conferir o aviso de ficção no início e no resumo, o texto e o áudio local. |

Na primeira rodada com jogadores, pedir que comparem a mesma sequência no cenário de vaga fixa e em um cenário sem vaga confirmada na manhã do terceiro dia. Antes de explicar a mecânica, perguntar “O que mudou na sua agenda do terceiro dia quando você já sabia onde dormir?”. Registrar o par de escolhas, uma ação que a pessoa faria em cada situação, onde procuraria apoio e o papel que atribuiu a cada serviço. A aceitação técnica do APK e o resultado da sessão com jogadores são registrados em momentos próprios.
