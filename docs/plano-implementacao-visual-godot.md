# CRAS Simulator — plano de implementação visual Godot

**Status:** plano de implementação, ainda não executado.  
**Data:** 1º de dezembro de 2026.  
**Objetivo:** preparar uma implementação futura da direção pixel art e áudio definida em [`direcao-estetica-pixel-art.md`](direcao-estetica-pixel-art.md), sem confundir o alvo Godot com o piloto existente.

## 1. Estado atual e alvo

| Área | Estado comprovado no repositório | Alvo planejado |
|---|---|---|
| Runtime | Aplicação web em `www/`, HTML/CSS/JavaScript | Godot; versão ainda a escolher |
| Arte/câmera | Piloto de bairro em navegador, vista superior e representação pixelada simples | Cena 2D retrato 360×640, recepção ficcional do CRAS à noite |
| Personagens | Sprites e posicionamento implementados no código web | Sprites 24×40 px, quatro quadros |
| Paleta | CSS e arte existentes usam mais de 16 cores | Paleta fixa de exatamente 16 cores para a arte do jogo |
| Áudio | `www/assets/ambiente.wav`; ambiente opcional, atualmente controlado pela pausa | Música curta de violão e teclado em camadas por período, além de quatro tipos de SFX |
| Regras | Motor JavaScript com dez dias/30 períodos e ações existentes | Preservar as regras; eventual migração precisa portar e validar o comportamento |

O alvo visual representa uma mudança significativa de composição e runtime. Não descrevê-lo como já implementado. O plano não escolhe se o projeto será migrado integralmente para Godot ou se manterá uma versão web em paralelo; essa decisão depende de estratégia de plataforma ainda aberta.

## 2. Escopo e limites

### Incluído

- Definição auditável dos 16 valores HEX e função de cada cor.
- Mockup estático da recepção em 360×640 antes da construção de cenas completas.
- Contratos de tiles, sprites, enquadramento, escalonamento inteiro e interface.
- Direção e integração de música/SFX condicionadas aos eventos existentes.
- Plano de compatibilidade com conteúdo, regras, teclado/toque e acessibilidade definidos pelo GDD.
- Critérios de validação visual, funcional e de áudio para o futuro trabalho de implementação.

### Fora do escopo sem decisão própria

- Alterar as escolhas, consequências, calendário ou dados narrativos.
- Inventar fila, emissão/chamada de senha, portão interativo ou novos procedimentos de atendimento.
- Substituir o piloto web por Godot, criar um APK ou eliminar a versão navegador.
- Apresentar o cenário ou a sinalização como representação de uma unidade real ou como orientação oficial.
- Encomendar assets ou áudio pagos, aceitar licenças ou publicar/distribuir builds.

## 3. Sequência recomendada

### Fase 0 — preparar projeto e decisões

1. Definir a versão do Godot e plataformas de entrega desejadas.
2. Decidir se Godot será sucessor do piloto web ou implementação paralela.
3. Inventariar telas, ações, estados e contratos do piloto a preservar, usando o GDD e o código existente como fonte.
4. Confirmar se a recepção é cenário jogável, tela inicial, ou ambos; a formulação atual só define o cenário principal.

**Saída:** decisão de plataforma e inventário de compatibilidade, sem alterações de regras.

### Fase 1 — tokens e mockup

1. Propor 16 cores exatas com HEX, nome e usos permitidos.
2. Checar legibilidade de textos e distinção de estados; registrar qualquer exceção de interface fora da paleta da arte.
3. Compor um mockup original de 360×640 da recepção noturna, com Joana de moletom cinza e mochila grande.
4. Limitar fontes quentes à recepção e aos postes; manter pessoas e texto legíveis.
5. Revisar enquadramento, hierarquia de interface e margens seguras antes de animar ou migrar regras.

**Saída:** paleta aprovada como proposta, mockup e mapa de zonas/grade.

### Fase 2 — kit de arte

1. Escolher e documentar o passo de tile/grade, ainda em aberto.
2. Especificar folha de personagem de 24×40 por quadro e declarar o que os quatro quadros representam (por exemplo, caminhada, apenas se confirmado como cobertura necessária).
3. Definir origem, pivô, colisão e escala de cada sprite sem alterar semântica de movimento.
4. Criar assets originais para a recepção, mobiliário, porta, iluminação e elementos de fundo necessários ao mockup.
5. Registrar fonte, licença e proveniência de cada asset externo ou gerado.

**Saída:** spritesheet e primeiro conjunto de tiles/props, validados na paleta.

### Fase 3 — cena e interface

1. Configurar viewport lógico retrato 360×640 e política de escala inteira sem filtro de interpolação.
2. Compor a cena principal a partir do mockup e dos assets aprovados.
3. Separar arte de interface e conteúdo textual para permitir leitura, foco, localização e escala apropriados.
4. Adaptar HUD, diálogos, agenda, confirmação, pausa e resumo mantendo os mesmos dados e ações do motor.
5. Implementar ou adaptar teclado/toque, foco visível, alvos mínimos de toque de 44×44 CSS px equivalentes no viewport e área segura.

**Saída:** cena navegável com estados existentes, ainda sem afirmar paridade até concluir testes.

### Fase 4 — música e efeitos

1. Definir composição curta de violão e teclado e construir stems/camadas que permitam transição sincronizada.
2. Especificar as camadas de manhã, tarde e noite. A matriz atual no documento de direção é apenas sugestão, não requisito confirmado.
3. Mapear cada SFX a um evento real. O efeito de senha chamada depende de existir esse evento; portão depende de interação correspondente.
4. Conectar som de acerto somente após confirmação bem-sucedida do motor.
5. Incluir controle de mute/volume desde o primeiro incremento com áudio; nenhuma informação de estado pode depender só do som.
6. Registrar origem/licença e testar níveis para que efeitos sejam breves e não estridentes.

**Saída:** música e SFX integrados aos eventos existentes, com fallback silencioso.

### Fase 5 — integração e verificação

1. Comparar cada ação e transição com o comportamento definido pelo GDD e pelo piloto.
2. Verificar manhã/tarde/noite e sincronização de camadas; testar mute, retomada e ausência de áudio.
3. Confirmar escala nítida em múltiplos inteiros e composição sem deformação em 360×640 e em telas reais.
4. Avaliar layout em dispositivos estreitos, safe areas, texto, teclado, toque, foco e movimento reduzido.
5. Percorrer a jornada narrativa completa e comparar estados/resumo, sem aceitar paridade apenas por inspeção visual.
6. Registrar limitações, estados de evento sem equivalente e discrepâncias antes de considerar a migração concluída.

**Saída:** relatório de paridade, acessibilidade, visual e áudio com gaps remanescentes.

## 4. Decisões e perguntas abertas

| Questão | Estado atual | Bloqueia |
|---|---|---|
| Versão Godot | Em aberto | criação do projeto de runtime |
| Plataforma final (web, Android ou ambas) | Em aberto; o piloto atual é web | exportação, controles e estratégia de entrega |
| Godot substitui ou acompanha a versão web? | Em aberto | arquitetura e escopo de migração |
| Os 16 HEX e seus papéis | A definir pelo implementador e revisar | produção final de assets |
| Tile/grade | Em aberto | kit de cenário |
| Quatro quadros representam quais estados? | Em aberto | spritesheet final |
| Recepção é cenário jogável ou apresentação? | Em aberto | composição e mapeamento de navegação |
| Quais camadas tocam em cada período? | A definir; sugestão está no doc de direção | composição musical final |
| Existem eventos de portão e chamada de senha? | Não confirmados pelo GDD atual | integração dos SFX correspondentes |
| Áudio inicia ligado ou desligado? | GDD existente diz desligado por padrão; nova direção diz áudio no escopo desde o plano | decisão de produto e UX |

Não é necessário resolver todas as perguntas para aprovar o mockup e a paleta. Nenhuma deve ser silenciosamente convertida em fato durante implementação.

## 5. Critérios de aceite para execução futura

- [ ] Projeto Godot informa versão e plataforma de exportação.
- [ ] Estratégia de coexistência/migração web está registrada.
- [ ] Paleta tem exatamente 16 cores, HEX e usos documentados.
- [ ] Mockup 360×640 respeita luz, personagem, cenário e hierarquia definidos.
- [ ] Arte permanece nítida em escala inteira e não é deformada.
- [ ] Sprites de personagem são 24×40 por quadro e documentam o estado de cada quadro.
- [ ] A recepção e a sinalização comunicam ficção; nenhuma regra de serviço foi inventada.
- [ ] Navegação, diálogo e resumo preservam as regras existentes ou listam discrepâncias explícitas.
- [ ] Teclado, toque, foco e leitura continuam utilizáveis; texto/estado não depende de áudio.
- [ ] Música transita entre períodos sem corte audível e tem mute/controle de volume.
- [ ] SFX são ligados apenas a eventos comprovadamente existentes e confirmados pelo motor.
- [ ] Origem/licença/proveniência de arte e áudio estão documentadas.
- [ ] Testes cobrem a jornada completa, render em retrato, telas estreitas, movimento reduzido e funcionamento sem áudio.

## 6. Instrução curta para o próximo agente de implementação

Leia este plano, `docs/direcao-estetica-pixel-art.md`, `docs/gdd-final.md` e `docs/briefing-final.md`. Comece pela Fase 0 e pela Fase 1. Não mude a lógica narrativa nem declare Godot implementado até existir projeto, build e verificação correspondentes. Rotule propostas como propostas; não crie fila, chamada de senha, procedimentos ou sinalização oficial sem fonte e escopo. Para qualquer alteração no runtime, apresente evidência visual e funcional em separado.

## 7. Base da ferramenta e limitações

O plugin Game Maker AI foi usado para organizar uma proposta de design; sua extração automática misturou frases de escopo com controles e sugeriu telas padrão sem base no GDD. Esses padrões automáticos não são requisitos deste plano. A especificação do repositório e as decisões explícitas da usuária têm precedência. Este artefato é plano documental, não prova de implementação ou de paridade.
