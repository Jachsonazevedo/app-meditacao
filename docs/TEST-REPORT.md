# SOMA — Relatório de testes

Versão 2.3.0 · 27/11/2026

Este relatório diz **o que foi testado, como, e o que não foi**. Nada do que está em "não testado" deve ser tomado como funcionando.

## 1. Como foi testado

Uma varredura automática (ferramenta do projeto, fora deste repositório) abre o navegador Microsoft Edge sem janela, comandado por um roteiro, contra uma cópia local do app servida por um servidor de teste que aceita pedidos por trechos, como o GitHub Pages. Ela:

1. percorre **30 telas** e o player em tela cheia em **6 larguras** (320, 360, 390, 430, 768 e 1440 px), nos modos **claro e noturno**, com o texto em **100%, 130% e 150%**, e repete 6 telas com o texto do navegador em **200%**;
2. em cada tela mede: rolagem lateral, tamanho das áreas de toque, menor letra visível, título principal, botões sem nome e imagens sem descrição;
3. roda **29 testes de função**, clicando e preenchendo como uma pessoa faria;
4. anota qualquer erro ou aviso do navegador;
5. salva capturas de tela.

Além disso, os contrastes de cor foram calculados por fórmula (WCAG) para os 40 pares de cores usados.

Limite do método: é um navegador de computador simulando tamanhos de tela. **Não substitui o teste em celular real.**

## 2. Resultado das telas

| Medida | Resultado |
|---|---|
| Medições de tela realizadas | 943 |
| Telas com rolagem lateral | **0** (inclusive com texto em 150% e em 200%) |
| Erros ou avisos do navegador | **0** (fora os 9 provocados de propósito nos testes de falha) |
| Áreas de toque menores que 24 px (mínimo do WCAG 2.2 AA) | **0** |
| Áreas de toque entre 24 e 44 px | 1 tipo: o link do assunto, dentro da linha de informações da experiência e do player (24 px de altura). Todos os botões têm 44 px ou mais |
| Menor letra com texto em 100% | 15 px. Exceção: o número "15" desenhado dentro dos ícones de voltar e avançar (12 px), que têm nome falado |
| Telas sem título principal | 0 |
| Botões ou links sem nome | 0 |
| Imagens sem descrição alternativa | 0 |
| Player abriu e tocou em todas as 30 combinações | sim |
| Contraste de cor | 40 de 40 pares aprovados (ver `DESIGN-SYSTEM.md`) |

Observação: a varredura completa (todas as larguras e modos) foi feita antes de um último ajuste de estilo na grade dos quatro pilares. Depois dele, a varredura foi repetida em 390, 768 e 1440 px (modo claro, 100%, e texto em 200%) e nas 29 funções, com o mesmo resultado. As demais combinações não foram repetidas depois desse ajuste.

### Texto em 200%

Com o texto do navegador em 200%, a 390 px e a 1440 px de largura, nenhuma das 6 telas testadas (início, explorar, experiência, guia, ajuda e entrada) teve rolagem lateral: as grades viram menos colunas sozinhas. A 390 px esse é um caso extremo (equivale a um celular com metade da largura); o conteúdo continua legível e utilizável, mas os rótulos da navegação inferior podem aparecer cortados com reticências.

## 3. Resultado das funções (29 de 29 aprovadas)

| Nº | Teste | Resultado |
|---|---|---|
| 1 | Primeira visita leva para a página de entrada | ok |
| 2 | Link direto de uma experiência abre sem cadastro | ok |
| 3 | Cadastro: nome, objetivos, primeira experiência recomendada e áudio tocando | ok |
| 4 | Player: pausar, avançar 15 s, velocidade, temporizador e posição guardada | ok |
| 5 | A experiência oferece "Continuar de onde parei" | ok |
| 6 | Conclusão só conta com 90% ouvido de verdade (pular não conta) | ok |
| 7 | Favoritos e listas (criar, renomear, pôr e tirar) | ok |
| 8 | Busca sem acento, por área de conhecimento, e sem resultado | ok |
| 9 | Importação em lote: 15 aceitos, 5 recusados pelos motivos certos; lista longa paginada de 12 em 12 | ok |
| 10 | Áudio com falha: 2 novas tentativas automáticas, mensagem clara, 3 eventos técnicos | ok |
| 11 | Áudio protegido sem servidor não toca e explica; endereço externo aceito; endereço malformado recusado; escolha de qualidade | ok |
| 12 | Sequência "Meu momento" de 15 minutos: a fila passa sozinha para a faixa seguinte | ok |
| 13 | Jornada: marcar etapa e ver o progresso | ok |
| 14 | Guia: pergunta, recomenda só conteúdo existente; em situação de risco mostra CVV e SAMU; a conversa não é guardada | ok |
| 15 | Guia com servidor simulado: resposta maliciosa é filtrada (código, link externo, conteúdo inventado) | ok |
| 16 | Pedidos de rede: 3 tentativas com espera, sem repetir pedido de alteração, limite de tempo | ok |
| 17 | Política de segurança: código em linha e pedido para outro site são bloqueados | ok |
| 18 | 9 endereços malformados ou com código não quebram o app | ok |
| 19 | Dados locais adulterados não quebram o app, e código no nome não é executado | ok |
| 20 | Cópia dos meus dados: completa e sem a proteção de 4 números | ok |
| 21 | Proteção de 4 números: criar, travar ao abrir, errar, acertar; só o resumo é guardado | ok |
| 22 | Teclado: "Pular para o conteúdo", foco visível de 3 px, Esc fecha o player sem parar o áudio | ok |
| 23 | Redução de movimento desliga as animações | ok |
| 24 | Modo "igual ao do celular" acompanha o aparelho | ok |
| 25 | Manhã, tarde e noite mudam a saudação e a sugestão | ok |
| 26 | Página inicial: 8 opções (5 com áudio, 3 "Em preparação"), guia e 4 pilares | ok |
| 27 | Os 8 áudios disponíveis existem, e a duração do catálogo confere com a do arquivo | ok |
| 28 | Sem internet (servidor desligado de verdade): o app abre, o áudio baixado toca do minuto 2, os outros avisam | ok |
| 29 | Limpar meus dados apaga tudo, inclusive os áudios baixados | ok |

Defeitos que os testes encontraram e que foram corrigidos antes da publicação:

- um endereço como `#/universo/__proto__` abria uma página vazia em vez de "Página não encontrada";
- a página "não encontrada" não tinha título principal;
- com texto em 200%, as grades da página inicial e do Explorar provocavam rolagem lateral.

## 4. Desempenho (medida local, apenas indicativa)

Primeira abertura da página inicial, sem nada guardado, a 390 px, no computador de desenvolvimento:

| Medida | Valor |
|---|---|
| Maior elemento visível (LCP) | cerca de 0,2 s |
| Deslocamento de layout (CLS) | 0 |
| Pedidos | 20 |
| Tamanho transferido | cerca de 320 KB, sem compactação (o GitHub Pages compacta textos, então na prática é menos) |
| Arquivos de áudio pedidos na abertura | **0** |
| Troca de tela | cerca de 30 ms |

**Isto não comprova as metas** (LCP até 2,5 s, INP até 200 ms, CLS até 0,1): é um computador rápido, ligado a um servidor local. A tentativa de simular rede lenta na varredura **não foi válida** (o navegador reaproveitou arquivos já carregados) e por isso não é apresentada. O INP não foi medido. A verificação em condições reais está pendente.

## 5. Conferência depois de publicar

Feita no endereço público (https://jachsonazevedo.github.io/app-meditacao/) em 27/11/2026, com o mesmo navegador de teste, a 390 px:

| Conferência | Resultado |
|---|---|
| Versão servida | 2.3.0 |
| Primeira visita abre a página de entrada | ok |
| Página inicial: "Como você está hoje?", 8 opções, 4 pilares, sem rolagem lateral | ok |
| Áudio toca, e o salto para o minuto 2 funciona (pedido por trechos: resposta 206) | ok |
| Serviço em segundo plano instalado com o cache da versão 2.3.0 | ok |
| Política de segurança ativa (código em linha bloqueado) | ok |
| Os 7 documentos de `docs/` e o README acessíveis | ok |
| Erros do navegador | 1, corrigido em seguida: a página "sem conexão" não indicava o ícone do site |

A conferência no ar é curta: não repete as 29 funções nem as 943 medições de tela.

## 6. Não testado

| Item | Por quê |
|---|---|
| Celular real: áudio com a tela bloqueada, fone Bluetooth, controles da tela de bloqueio | Exige aparelho |
| Safari no iPhone (inclusive o armazenamento, que o iOS pode apagar) | Exige aparelho |
| Instalação na tela inicial (Android e iPhone) | Exige aparelho |
| Leitor de tela (TalkBack, VoiceOver, NVDA) | Não foi feito; a estrutura foi preparada e medida, mas não ouvida |
| Firefox e Safari de computador | A varredura usa só o Edge (mesmo motor do Chrome) |
| Áudio em armazenamento externo (CDN) | Não existe armazenamento contratado |
| Áudio protegido com endereço temporário real | Não existe servidor |
| Guia com servidor real e com IA | Não existe servidor (foi testado com servidor simulado) |
| Reconhecimento de voz e voz do aparelho | Dependem do navegador e do microfone |
| Sintonias (sons gerados) e qualidade sonora das faixas | A varredura não ouve; só confere que tocam |
| Carga (muitas pessoas ao mesmo tempo) | Nunca foi feito teste de carga |
| Desempenho em celulares intermediários e rede móvel | Exige aparelhos e medição de uso real |
| Modo de alto contraste do sistema | Não foi feito |
| Atualização de quem já tem a 2.2 instalada | Conferida só a troca de versão do cache no navegador de teste |

## 7. Funcionalidades preservadas

Todas as funções da 2.2 foram exercitadas pelos testes acima ou percorridas na varredura de telas: entrada e cadastro, link direto, player e mini player, velocidade, temporizador, repetição, retomada, jornadas, guia, Sintonias (tela), respiração guiada (tela), favoritos, listas, histórico, modos de cor, tamanho do texto, proteção de 4 números, baixar áudio, uso sem internet, Meu momento e limpeza de dados.
