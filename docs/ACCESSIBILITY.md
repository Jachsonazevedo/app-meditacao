# Acessibilidade

Versão 2.4.0 · Referência: WCAG 2.2 nível AA · Estratégia: **imagem primeiro, áudio primeiro, texto como complemento.**

O público inclui pessoas com mais de 50 anos, com pouca escolaridade ou que não leem. A pessoa precisa conseguir, com o mínimo de esforço: entrar, reconhecer um assunto, escolher uma experiência, tocar, pausar, voltar, achar o perfil e sair.

## 1. Diretrizes aplicadas

| Diretriz | Como foi feito | Situação |
|---|---|---|
| Reconhecer o assunto pela imagem | Cartões grandes com foto 4:3 e título de uma a três palavras | Implementado. **Faltam as fotos** (ver `IMAGE-MANIFEST.md`): hoje a maioria mostra cor + ícone |
| Títulos curtos | Categorias com 1 a 3 palavras | Implementado |
| Botões grandes | Mínimo de 48 px de área; botões principais de 52 a 58 px; microfone de 112 px | Implementado e medido |
| Contraste | Todos os pares de cores medidos (ver `DESIGN-SYSTEM.md`) | Implementado e medido |
| Letra legível | Atkinson Hyperlegible Next, 18 px no texto principal, nada abaixo de 15 px | Implementado e medido |
| Ampliação | Opções 100/115/130/150% no app + zoom do celular; testado até 200% | Implementado e testado |
| Teclado | "Pular para o conteúdo", ordem lógica, Esc fecha tocador e caixas, foco devolvido | Implementado e testado |
| Foco visível | Contorno de 3 px, cor de alto contraste | Implementado e testado |
| Leitores de tela | Títulos por página, regiões, rótulos em todos os botões de ícone, avisos falados (`aria-live`), barra de progresso com tempo por extenso | Implementado; **não testado com leitor de tela real** |
| Textos alternativos | Todas as imagens com `alt` (fotos de assunto descritas no registro; decorativas com `alt=""`) | Implementado e medido |
| Ícones com texto | Navegação e botões sempre com texto; só botões de ícone conhecidos (tocar, fechar) têm só o rótulo falado | Implementado |
| Movimento reduzido | Animações e transições desligadas quando o aparelho pede | Implementado e testado |
| Nada só por cor | "Em preparação" e "Ouvida" têm texto e ícone; filtros ativos ganham "✓" | Implementado |
| Mensagens de erro simples | Dizem o que aconteceu e o que fazer ("Confira o número, com o DDD") | Implementado |
| Ajuda sonora | Botão "Ajuda" nas telas essenciais (entrada, início, explorar, categoria, guia, Manual, rádio, perfil, entrar, tocador) lê as instruções com a voz do aparelho | Implementado e testado (leitura escrita); voz depende do navegador |
| Ajuda sem voz | Se o navegador não tem voz, o mesmo texto aparece escrito | Implementado e testado |
| Falar em vez de digitar | Microfone no início, na busca e no guia, onde o navegador oferece | Implementado; **não testado com microfone real** |

A ajuda sonora usa a voz sintética do aparelho e é sempre identificada como instrução do aplicativo, nunca como conteúdo educativo. Os conteúdos terão narração humana.

## 2. Resultados medidos

Ver `TEST-REPORT.md` (larguras 320 a 1440 px, claro e escuro, texto 100/130/150/200%).

## 3. Limitações conhecidas

1. A maioria das imagens de assunto ainda é provisória (cor e ícone). Para quem não lê, isso enfraquece o reconhecimento. É a pendência mais importante de acessibilidade.
2. Sem teste com leitor de tela real (TalkBack, VoiceOver, NVDA).
3. Sem teste com pessoas do público (50+, baixa escolaridade, não leitores). Recomendado antes do lançamento.
4. Com o texto do navegador em 200% num celular de 390 px, os rótulos da barra inferior podem ser cortados com reticências.
5. A navegação depende de ler o rótulo das abas; ícones são convencionais (casa, lupa, microfone, pessoa).
6. O reconhecimento de voz usa serviço do navegador e não funciona em todos os aparelhos.
7. Modo de alto contraste do sistema: regras básicas, sem teste.

## 4. Como testar ao mudar algo

1. Rodar `node testes/varredura.js` (fora do repositório; ver `TEST-REPORT.md`).
2. Navegar só com o teclado pelas telas alteradas.
3. Conferir o contraste das cores novas.
4. Ler a tela com a ajuda sonora ligada.
