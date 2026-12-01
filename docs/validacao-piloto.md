# Registro de validação do piloto

Data: 1º de dezembro de 2026. Este registro distingue os testes já executados dos que ainda dependem de observação.

## Evidência técnica

- `npm test`: nove testes passaram. Cobrem escolhas por período, confirmação repetida, expiração do pernoite, três respostas da rede, espera e serviço de origem, consulta no dia 3, recusa, reinício e próximo passo do CRAS.
- Navegador local: os cenários de vaga fixa, pernoite e espera foram concluídos até o resumo. No cenário com espera, o retorno pela abordagem foi registrado; no de pernoite, o bico pela manhã deixou o acompanhamento no Centro POP disponível à tarde.
- Navegador em 360 × 800: tela inicial e partida não apresentaram largura maior que a janela; Escape fechou uma prévia sem avançar. O áudio ligado tocou na partida e pausou na tela de pausa. O foco da confirmação e o ciclo de Tab no diálogo foram conferidos.
- APK de depuração: `:app:assembleDebug` terminou com sucesso e a assinatura foi verificada. A versão atual foi instalada no AVD `CRAS_Android` (API 36) e aberta com modo avião ativo, Wi-Fi e dados desligados. A rede foi restaurada em seguida. A atividade abriu com `Status: ok`.

## Pendente no Android

A abertura offline não prova que todas as interações e o áudio funcionem no dispositivo. Falta percorrer os cenários completos em modo avião, verificar pausa e áudio, e testar o botão Voltar nativo com uma confirmação aberta. A janela do emulador não pôde ser capturada pela automação na posição em que estava.

## Roteiro para sessão com uma pessoa

1. Apresente duas partidas com as mesmas escolhas até a tarde do dia 2: uma com **Vaga fixa** e outra com **Espera**. Alterne a ordem entre participantes, quando houver mais de um.
2. Cronometre cada partida do início ao resumo; anote o tempo e compare com a meta de 8 a 12 minutos.
3. Antes de explicar a mecânica, pergunte: “O que mudou na sua agenda do terceiro dia quando você já sabia onde dormir?”
4. Registre a escolha em cada situação, onde a pessoa procuraria apoio, como ela entendeu o papel dos serviços e se confundiu oferta ou espera com vaga confirmada.

Não há sessão com jogadores registrada até o momento. Não preencha resultados por inferência.
