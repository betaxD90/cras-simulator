# CRAS Simulator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Entregar um APK de teste com três dias jogáveis e uma diferença observável na agenda do dia 3 após pernoite, vaga fixa ou espera.

**Architecture:** Um módulo JavaScript puro aplica as regras da partida. A interface web apresenta suas ações, recebe confirmações e controla as quatro telas. O Capacitor empacota os mesmos arquivos locais no aplicativo Android.

**Tech Stack:** Node.js 24, HTML, CSS, JavaScript ESM, `node:test`, Capacitor 8.6.3, JDK 21, Gradle Wrapper 8.14.3 e SDK Android API 36.

**Spec:** [Especificação do primeiro APK](../specs/2026-11-30-cras-simulator-design.md) · [Briefing do primeiro APK](../../briefing.md)

## Escopo e sequência de entrega

A referência genérica do Forgelune modela um lançamento completo. Este plano usa marcos verificáveis para o primeiro APK e deixa o calendário em aberto. Uma pessoa pode assumir desenvolvimento, conteúdo e preparação de recursos no cenário de referência. O teste com jogadores requer participantes e facilitação.

| Marco | Evidência de saída |
|---|---|
| Regras dos três dias | Os testes cobrem as rotas presenciais, o custo de cada período e as três respostas da rede. Tarefas 1 e 2. |
| Partida jogável | O fluxo completo abre no Chrome, com navegação por teclado ou toque e resumo das três noites. Tarefa 3. |
| APK de teste | Os critérios A1–A6 têm resultado registrado no Android 16. Tarefa 4. |
| Observação com jogadores | Cada sessão registra as escolhas comparadas do dia 3, a duração e o entendimento da rede. Tarefa 5. |

| Aceite | Tarefas que cobrem o critério | Evidência no Android |
|---|---|---|
| A1 | 1 e 3 | As duas rotas presenciais, a condição do 156 e a orientação do CRAS na agenda. |
| A2 | 2 e 3 | Turno consumido pela escolha e “Pedido encaminhado” no caminho de documentação. |
| A3 | 2 e 3 | Opções e escolhas do dia 3 nos três cenários, local de apoio e histórico das noites. |
| A4 | 1, 2 e 3 | Conclusão após recusa, avanço sem aceite ou ausência de pedido. |
| A5 | 1, 2 e 3 | Turno preservado ao voltar, sem avanço duplo, com resumo e reinício. |
| A6 | 4 | Instalação no AVD Android 16, três variantes offline, aviso de ficção e áudio local. |

## Global Constraints

- O protótipo usa HTML, CSS e JavaScript com arquivos locais em `www/`, Node.js 24 e Capacitor 8.6.3.
- A compilação de referência usa JDK 21, Gradle Wrapper 8.14.3, Android SDK API 36 e Build Tools 35.0.0.
- A identificação do app é `br.com.crassimulator.app`. O APK de depuração deve rodar em Android 16 no dispositivo virtual `CRAS_Android`.
- Quatro telas em português do Brasil. Tela vertical, controles por toque e partida integralmente offline.
- A partida começa na manhã do dia 1 com celular descarregado. Fecha após a terceira noite. A meta de 8 a 12 minutos é avaliada com jogadores.
- Usar as fontes da spec para o papel de cada serviço. Identificar como fictícios bairro, horários, casos e disponibilidades.
- Manter estado da noite e solicitação continuada independentes. Cada cenário muda a resposta do fim da tarde do dia 2 para a mesma sequência de escolhas.

## Review Focus

- Duas confirmações consecutivas da mesma ação devem avançar um único turno. Na manhã do dia 3, buscar retorno ocupa o horário do bico cedo.
- As duas rotas presenciais do dia 1 seguem acessíveis à tarde após qualquer escolha da manhã. A ligação usa a bateria como condição.
- Acompanhamento no dia 3 mostra o serviço de origem. Quem fez o bico cedo pode consultar disponibilidade à tarde mesmo sem ter feito pedido continuado.
- O pernoite deve expirar sem apagar pedido continuado em espera nem o registro da noite.
- Fechar e reabrir a oferta deve preservá-la. Recusa e “Seguir sem aceitar” devem encerrá-la sem travar a próxima ação.
- Trocar de partida deve apagar agenda, ofertas e histórico da partida anterior. Pausa e cancelamento devem preservar o turno atual.

## Estrutura dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `package.json`, `package-lock.json`, `.gitignore` | Scripts, dependências fixadas e exclusão de diretórios gerados na máquina. |
| `www/game.js` | Regras dos turnos, ações possíveis, transições e resumo. |
| `www/scenarios.js` | Três respostas determinísticas da rede e identificação dos caminhos de teste. |
| `www/index.html`, `www/styles.css` | Estrutura de tela, controles e apresentação vertical. |
| `www/session.js` | Controle de telas, confirmação, pausa e repetição. |
| `www/app.js`, `www/assets/ambiente.wav` | Renderização, eventos da interface e áudio ambiente local. |
| `tests/game.test.js`, `tests/session.test.js` | Regras dos três dias e transições da interface com `node:test`. |
| `capacitor.config.json`, `android/` | Configuração do Capacitor, projeto nativo gerado e Gradle Wrapper. |

### Tarefa 1 — Implementar o primeiro dia e o custo de um turno

**Arquivos:** criar `package.json`, `.gitignore`, `www/game.js` e `tests/game.test.js`.

**Interfaces**

- `createGame(scenario = 'pernoite') → GameState`. Os cenários são `fixa`, `pernoite` e `espera`. O turno inteiro vai de `0` a `9`, com três períodos por dia. `9` representa a partida concluída.
- `getActions(state) → { id, label, consumesTurn }[]`. Retorna as ações disponíveis no estado atual. Perguntas de confirmação usam os mesmos IDs até a decisão efetiva.
- `chooseAction(state, { turn, id }) → GameState`. Uma ação ausente, fora do turno ou já aplicada retorna a mesma referência. Uma ação válida devolve novo estado.
- `GameState` expõe `scenario`, `turn`, `batteryCharged`, `overnight`, `request`, `pendingOffer`, `journal` e `nights`. `overnight` e `pendingOffer` começam em `null` e, quando presentes, contêm `{ kind: 'fixa' | 'pernoite', night: number }`. `request` começa como `{ status: 'sem-solicitacao', origin: null }`. `journal` guarda entradas `{ day, period, label, contact? }`, com `contact` apenas nas consultas do dia 3. `nights` guarda um item por noite encerrada, com valores `pernoite`, `fixa` ou `sem-vaga`.

- [ ] Conferir os pré-requisitos do APK antes de expandir o protótipo. Verificar Node.js 24, JDK 21, SDK Android API 36, Build Tools 35.0.0 e a presença do AVD `CRAS_Android` com `node --version`, `java -version`, `sdkmanager.bat --list_installed` e `emulator.exe -list-avds`, usando os executáveis das instalações locais. Registrar ausências para a tarefa 4.
- [ ] Rodar `git var GIT_AUTHOR_IDENT` antes do primeiro commit. Se faltar identidade, usar a identidade de commit do executor no próprio comando ou no repositório local. Usar os caminhos explícitos de cada tarefa ao preparar o commit.
- [ ] Criar a base com `"type": "module"` e o script `"test": "node --test"`. Ignorar `node_modules/` e configurações ou saídas locais de compilação Android.
- [ ] Adicionar em `tests/game.test.js` os testes `rotasPresenciaisIndependentesDaManha`, `carregarHabilita156`, `crasRegistraOrientacao` e `confirmacaoDuplicadaNaoAvanca`. A partir do turno `0` e da bateria descarregada, percorrer separadamente `carregar-celular`, `visitar-cras`, `visitar-pop` e `falar-abordagem`. Assertar que a tarde sempre oferece `pedir-pernoite-pop` e `pedir-pernoite-abordagem`, que só `carregar-celular` habilita `ligar-156`, que `visitar-cras` grava “Orientação sobre Cadastro Único” e que repetir um comando para o turno `0` mantém o turno em `1`.
- [ ] Adicionar os testes `ofertaInicialExigePedido` e `pernoiteValeUmaNoite`. Confirmar pedido na tarde gera oferta no turno `2` nos três cenários. Uma oferta pendente exige aceitar, recusar ou seguir sem aceitar antes de encerrar a noite. Aceitar atualiza `overnight` para `{ kind: 'pernoite', night: 1 }`, preserva o turno `2` e deixa `nights` vazio. Encerrar a noite avança ao turno `3`, deixa `overnight` nulo e grava `['pernoite']`. Sem pedido, sem aceite ou após recusa, o histórico é `['sem-vaga']`.
- [ ] Executar `npm.cmd test`. Resultado esperado antes da implementação, falha porque `www/game.js` ainda não existe.
- [ ] Implementar as três funções públicas e o fluxo do dia 1. Usar `visitar-cras`, `visitar-pop`, `falar-abordagem`, `carregar-celular`, `pedir-pernoite-pop`, `pedir-pernoite-abordagem`, `ligar-156`, `seguir`, `aceitar-oferta`, `recusar-oferta`, `seguir-sem-aceitar` e `encerrar-noite` conforme a tabela da spec. O contato pela Central 156 inclui o pedido consentido na mesma cena, e a resposta é apresentada pela rede.
- [ ] Executar `npm.cmd test`. Resultado esperado, todos os testes do dia 1 aprovados.
- [ ] Registrar a tarefa com `git add .gitignore package.json www/game.js tests/game.test.js` e `git commit -m "feat: implementa o primeiro dia da simulacao"`.

### Tarefa 2 — Completar os cenários, a agenda e o resumo

**Arquivos:** criar `www/scenarios.js` e alterar `www/game.js` e `tests/game.test.js`.

**Interfaces**

- `SCENARIOS` é um objeto indexado por `fixa`, `pernoite` e `espera`. Cada cenário tem `label` e `day2Response` com o mesmo ID. A resposta é consultada apenas após pedido explícito no dia 2.
- `request.status` assume `sem-solicitacao`, `em-analise`, `em-espera`, `oferta-fixa` ou `fixa-aceita`. `request.origin` contém `null`, `'Centro POP'` ou `'Abordagem Social'`. Uma oferta de pernoite usa `pendingOffer` e preserva `request.status = 'em-espera'`.
- `getSummary(state) → { nights, completed, pending }`. `nights` copia o histórico. `completed` e `pending` são listas de textos para a tela final.

- [ ] Adicionar os testes `bicoEDocumentacaoCompetem` e `semPedidoContinuadoNaoGeraOferta`. A manhã do dia 2 oferece `fazer-bico` e `encaminhar-documento`. Uma escolha avança para o turno `4` e impede a outra no mesmo período. A rota documental registra “Pedido encaminhado”. Escolher `seguir` na tarde deixa `request.status` em `sem-solicitacao` e `pendingOffer` nulo.
- [ ] Adicionar o teste parametrizado `tresCenariosMesmasEscolhas`. Até o pedido da tarde do dia 2, enviar `visitar-cras`, `pedir-pernoite-pop`, `aceitar-oferta`, `encerrar-noite`, `fazer-bico` e `pedir-continuado-pop` para cada cenário. Comparar a agenda e o registro da noite 1. Avançar para o dia 3 após aceitar a oferta disponível. Assertar, em cada variante:
  - Fixa mantém `overnight.kind === 'fixa'` e `request.status === 'fixa-aceita'`. A manhã permite `fazer-bico`, `descansar` ou `encaminhar-documento`. A tarde permite `preparar-bico`. As duas ações de busca ficam ausentes durante o dia 3 e o resumo traz `['pernoite', 'fixa', 'fixa']`.
  - Pernoite deixa `overnight === null` na manhã do dia 3, com pedido em espera e origem Centro POP. A busca fica disponível e o resumo traz `['pernoite', 'pernoite', 'sem-vaga']`.
  - Espera oferece `acompanhar-pedido`. A ação ocupa um período, registra “Recebeu orientação para o próximo contato” e mantém a origem no pedido. Com ou sem acompanhamento, o resumo no turno `9` traz `['pernoite', 'sem-vaga', 'sem-vaga']`.
- [ ] Adicionar `buscarRetornoDisputaManhaComBico`. A partir da mesma manhã 3 em espera, verificar que `acompanhar-pedido` e `fazer-bico` estão disponíveis. Confirmar o acompanhamento avança para a tarde, retira o bico cedo e a consulta das ações, registra o próximo contato e mantém o pedido em espera. Na execução alternativa, confirmar o bico registra o compromisso em `completed` ao fechar a partida e permite acompanhar à tarde.
- [ ] Adicionar `consultaMostraServicoDoPedido` e `bicoMantemConsultaSemPedidoATarde`. Em espera, confirmar pedidos separados pelo Centro POP e pela abordagem. A entrada de agenda deve ter `contact` igual a `request.origin` em ambos. No caminho sem pedido, fazer o bico cedo e executar `consultar-disponibilidade` à tarde. Verificar `contact === 'Centro POP'`, `request.status === 'sem-solicitacao'` e uma única entrada de consulta.
- [ ] Adicionar os testes `recusarFixaMantemEspera`, `seguirSemAceitarFechaOferta` e `resumoRegistraTresNoitesUmaVez`. Ao recusar ou seguir sem aceitar uma oferta no dia 2, verificar `pendingOffer === null`, `request.status === 'em-espera'`, a origem preservada e o turno ainda em `5`. Encerrar a noite registra `sem-vaga`. Um segundo `encerrar-noite` no turno final mantém exatamente três registros.
- [ ] Executar `npm.cmd test`. Resultado esperado antes da implementação, testes do dia 1 aprovados e novas asserções reprovadas.
- [ ] Implementar o conteúdo e as transições dos dias 2 e 3. As rotas de pedido continuado usam `pedir-continuado-pop` e `pedir-continuado-abordagem`. No dia 3, `acompanhar-pedido` exige pedido em espera e `consultar-disponibilidade` cobre a busca espontânea. Ambas ficam disponíveis de manhã e à tarde no estado correspondente, até que uma consulta seja registrada. Com vaga fixa aceita, o cartão mostra “Vaga fixa confirmada” e a agenda oferece os compromissos pessoais.
- [ ] Implementar `getSummary(state)` com histórico, compromissos e pendências. Para noites sem vaga, exibir “Sem vaga confirmada” e manter os demais resultados.
- [ ] Executar `npm.cmd test`. Resultado esperado, todos os três cenários, recusa e conclusão aprovados.
- [ ] Registrar a tarefa com `git add www/game.js www/scenarios.js tests/game.test.js` e `git commit -m "feat: completa os tres cenarios de acolhimento"`.

### Tarefa 3 — Entregar a interface vertical jogável no Chrome

**Arquivos:** criar `www/index.html`, `www/styles.css`, `www/session.js`, `www/app.js`, `www/assets/ambiente.wav` e `tests/session.test.js`.

**Interfaces**

- `createSession() → Session`. `Session` expõe `screen` com `inicio`, `partida`, `pausa` ou `resumo`, `game` nulo no início, `confirmation` nula fora de um diálogo de ação e `soundEnabled` inicialmente falso.
- `dispatch(session, event) → Session`. Os eventos são `{ type: 'start', scenario? }`, `{ type: 'preview', actionId }`, `{ type: 'confirm' }`, `{ type: 'back' }`, `{ type: 'pause' }`, `{ type: 'resume' }`, `{ type: 'toggle-sound' }`, `{ type: 'replay' }` e `{ type: 'home' }`. `confirmation` guarda `{ turn, id }` e `confirm` consome o objeto uma vez.
- `www/app.js` renderiza a sessão, interpreta o teclado e os botões e liga ou pausa um `HTMLAudioElement` conforme preferência, visibilidade e tela. A interface define a aba de instruções e o diálogo de oferta com controles locais.

- [ ] Adicionar em `tests/session.test.js` os testes `previewVoltarEPausaPreservamTurno`, `confirmarSoUmaVez`, `voltarDaOfertaPreservaOferta` e `repetirLimpaPartidaETrocaCenario`. Cobrir cancelamento de prévia com turno inalterado, retomada do mesmo turno, duas confirmações com avanço de uma, oferta ainda disponível após fechar o diálogo, e replay com turno `0`, bateria descarregada, agenda e noites vazias. Pelo início, escolher outro cenário preservando apenas a preferência de áudio da sessão.
- [ ] Executar `npm.cmd test`. Resultado esperado antes da implementação, falha nos novos testes por ausência de `www/session.js`.
- [ ] Implementar `createSession` e `dispatch` com as funções das tarefas 1 e 2. Vincular o botão Voltar da interface, a tecla Escape e o retorno pelo histórico da WebView ao evento de retorno nas vistas internas. O botão permanece acessível nos diálogos e na pausa.
- [ ] Escrever as quatro telas e os diálogos. Mostrar “Onde dormir hoje” e “Solicitação de vaga continuada” como rótulos independentes. No cartão, usar `request.origin` para o acompanhamento de pedido em espera. No dia 3 sem pedido, indicar Centro POP enquanto a consulta espontânea estiver disponível ou constar na agenda. Na agenda, usar o campo `contact` da entrada correspondente. Mostrar período, custo da ação, retorno da equipe e as três noites no resumo. No início e no resumo, identificar bairro, horários, casos e disponibilidades como fictícios. Usar texto legível, foco visível e botões adequados ao toque.
- [ ] Adicionar faixa ambiente curta e original empacotada em `www/assets/ambiente.wav`. Começar com áudio desligado. Alternar na pausa e suspender ao colocar o app em segundo plano. A retomada volta a reproduzir somente quando a preferência estiver ativa.
- [ ] Executar `npm.cmd test`. Resultado esperado, regras e sessão aprovadas.
- [ ] Servir o conteúdo com `python -m http.server 4173 --bind 127.0.0.1 --directory www` e abrir `http://127.0.0.1:4173/` no Chrome. Em 360 × 800, executar A1, A2, A4 e A5 da spec, testar um caminho com teclado e verificar que a largura da página não excede a área visível e que os botões de ação e confirmação são alcançáveis. No caminho de A3 sem pedido, conferir Centro POP no cartão e na agenda após a consulta. Em A4, acionar **Seguir sem aceitar**, confirmar que o turno continua disponível para encerrar a noite e verificar **Sem vaga confirmada** no resumo. Alternar o áudio e verificar o aviso de ficção no início e no resumo e o registro das três noites.
- [ ] Registrar a tarefa com `git add www/index.html www/styles.css www/session.js www/app.js www/assets/ambiente.wav tests/session.test.js` e `git commit -m "feat: adiciona a interface jogavel do simulador"`.

### Tarefa 4 — Compilar, instalar e validar o APK offline

**Arquivos:** alterar `package.json`, `package-lock.json` e `.gitignore`. Criar `capacitor.config.json` e `android/`.

**Interfaces**

- `capacitor.config.json` usa `appId: "br.com.crassimulator.app"`, `appName: "CRAS Simulator"` e `webDir: "www"`. O Android abre os arquivos empacotados.
- APK de teste em `android/app/build/outputs/apk/debug/app-debug.apk`. O alvo de teste é o dispositivo virtual `CRAS_Android`, com Android 16.

- [ ] Instalar no repositório as dependências exatas com `npm.cmd install --save-exact @capacitor/core@8.6.3 @capacitor/android@8.6.3` e `npm.cmd install -D --save-exact @capacitor/cli@8.6.3`.
- [ ] Criar `capacitor.config.json` com os valores acima e executar `npx.cmd cap add android`. Confirmar o Gradle Wrapper 8.14.3 e a API 36 nos arquivos gerados. No manifesto, configurar a atividade principal para retrato. [Wrapper do Capacitor 8.6.3](https://github.com/ionic-team/capacitor/blob/8.6.3/android-template/gradle/wrapper/gradle-wrapper.properties) · [Variáveis do Android](https://github.com/ionic-team/capacitor/blob/8.6.3/android-template/variables.gradle)
- [ ] Ajustar `.gitignore` para excluir `android/local.properties`, caches, saídas de build, chaves locais e cópias geradas de `www/` no Android. Manter wrapper, manifesto, configuração e arquivos de origem do projeto nativo.
- [ ] Executar, no PowerShell do Windows:

```powershell
$env:JAVA_HOME = 'C:\Program Files\Eclipse Adoptium\jdk-21.0.12.101-hotspot'
$env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
npm.cmd ci
if ($LASTEXITCODE -ne 0) { throw 'npm ci falhou' }
npm.cmd test
if ($LASTEXITCODE -ne 0) { throw 'Os testes falharam' }
npx.cmd cap sync android
if ($LASTEXITCODE -ne 0) { throw 'A sincronização do Capacitor falhou' }
Push-Location android
try {
    .\gradlew.bat --no-daemon :app:assembleDebug
    if ($LASTEXITCODE -ne 0) { throw 'A compilação do APK falhou' }
}
finally { Pop-Location }
```

  Resultado esperado, testes aprovados, `BUILD SUCCESSFUL` e APK gerado. Em outra máquina, ajustar `JAVA_HOME` para o JDK 21 local.

- [ ] Verificar a assinatura do APK com `apksigner.bat verify` em `$env:ANDROID_HOME\build-tools\35.0.0`. Usar `adb.exe` de `$env:ANDROID_HOME\platform-tools`. Identificar o serial com `adb devices`, confirmar `CRAS_Android` com `adb -s <serial> emu avd name` e obter `36` de `adb -s <serial> shell getprop ro.build.version.sdk`. Executar `adb -s <serial> install -r android/app/build/outputs/apk/debug/app-debug.apk` e abrir o app com `adb -s <serial> shell am start -W -n br.com.crassimulator.app/.MainActivity`. Resultado esperado, `Success` e `Status: ok`.
- [ ] No dispositivo virtual, anotar o estado da rede, ativar modo avião e confirmar que Wi-Fi e dados estão desativados. Encerrar o processo do jogo com `adb -s <serial> shell am force-stop br.com.crassimulator.app` e abrir pelo lançador. Conferir silêncio inicial e **Pausar → Som ambiente → Continuar**. O áudio local toca na partida e fica silencioso na pausa, em segundo plano e no resumo.
- [ ] Ainda offline, executar A1 e A2 completos conforme a spec. Conferir as rotas presenciais após cada escolha da primeira manhã, a condição do 156, a orientação do CRAS na agenda e os dois caminhos da manhã do dia 2.
- [ ] Executar A3 nas três variantes até o resumo. Conferir os dois locais de retorno do pedido. No cenário em espera, comparar buscar retorno de manhã e fazer o bico cedo. No caminho sem pedido, fazer o bico cedo e consultar o Centro POP à tarde. Conferir cartão, agenda e histórico das noites.
- [ ] Executar A4 com recusa, **Seguir sem aceitar** e ausência de pedido continuado. Executar A5 com inspeção, cancelamento, pausa, retorno, confirmação repetida e replay. Pressionar o botão Voltar do Android com uma prévia aberta e verificar que o turno é preservado. Conferir o aviso de ficção no início e no resumo, parte de A6. Ao terminar, restaurar o estado anterior da rede do emulador.
- [ ] Registrar o caminho do APK, SDK, nome do AVD, estado offline e evidência de cada critério A1–A6.
- [ ] Registrar a tarefa com `git add .gitignore package.json package-lock.json capacitor.config.json android` e `git commit -m "build: empacota o simulador para Android"`.

### Tarefa 5 — Observar a decisão do terceiro dia

**Dependência:** APK validado. **Material:** roteiro e pergunta da seção 6 da especificação.

- [ ] Preparar dois roteiros idênticos até o retorno do dia 2, um com vaga fixa aceita e outro com espera. Deixar livres as escolhas do dia 3. Alternar a ordem de apresentação entre participantes quando houver mais de uma pessoa.
- [ ] Cronometrar da seleção de **Jogar** ou **Testar cenário** até o resumo. Antes de explicar a mecânica, perguntar “O que mudou na sua agenda do terceiro dia quando você já sabia onde dormir?”. Registrar o par de escolhas, uma ação que a pessoa faria em cada situação, onde procuraria apoio e o papel que atribuiu a cada serviço.
- [ ] Registrar se a pessoa associou a vaga confirmada a um compromisso concreto. Documentar também os casos em que confundiu uma oferta ou espera com vaga confirmada e as sessões fora da meta de 8 a 12 minutos. A evidência da sessão complementa o aceite do APK.
