# CRAS Simulator — piloto

O projeto é um piloto offline em português, com dez dias e três cenários de resposta para um pedido de acolhimento continuado. A história e as disponibilidades são fictícias.

## Executar no navegador

Com Node.js 24 instalado, execute `npm ci`, depois `python -m http.server 4173 --bind 127.0.0.1 --directory www` e acesse `http://127.0.0.1:4173/`. O som começa desligado e pode ser ativado na pausa. A partida permanece na memória enquanto o aplicativo está aberto. No bairro, use WASD ou as setas para movimentar Joana, ou mantenha pressionados os botões direcionais. Aproxime-se de um personagem e use E ou o botão de conversa. Abrir e fechar conversas não consome o período.

## Gerar o APK de depuração

Requisitos: JDK 21, Android SDK API 36 e Build Tools 35.0.0. Com `JAVA_HOME` e `ANDROID_HOME` configurados:

```powershell
npm ci
npm test
npx cap sync android
Push-Location android
try { .\gradlew.bat --no-daemon :app:assembleDebug }
finally { Pop-Location }
```

O APK é gerado em `android/app/build/outputs/apk/debug/app-debug.apk`. É um pacote de teste, não uma publicação em loja.

## Avaliação do piloto

Em **Como jogar e testar cenários**, selecione Vaga fixa, Pernoite ou Espera. Repita as mesmas escolhas até o pedido da tarde do dia 2 e compare a manhã do dia 3 e o resumo. Para avaliar a experiência com uma pessoa, siga o roteiro da seção 6 da [especificação](docs/superpowers/specs/2026-11-30-cras-simulator-design.md). A meta de 8 a 12 minutos deve ser medida com jogadores.

O APK foi instalado e abriu no `CRAS_Android` com Android 16, em modo avião e com Wi-Fi e dados desligados. Ainda é necessário concluir os três cenários offline no dispositivo e verificar o botão Voltar físico e o som nele.

## Próxima direção visual

A direção planejada para a próxima implementação usa Godot, pixel art retrato 360×640, paleta fixa de 16 cores, escala inteira e áudio com música em camadas. Isso ainda não está implementado no piloto web. Consulte [`docs/direcao-estetica-pixel-art.md`](docs/direcao-estetica-pixel-art.md) e [`docs/plano-implementacao-visual-godot.md`](docs/plano-implementacao-visual-godot.md). As fases iniciais definem paleta e mockup antes de qualquer decisão de migração do runtime.
