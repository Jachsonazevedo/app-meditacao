# Relatório de testes

Versão 2.5.0 (SOMA Cinematic Experience), de 28/11/2026. Este relatório separa o que foi testado, como foi testado e o que **não** foi.

## 1. Tipos de teste

| Tipo | O que foi feito |
|---|---|
| **Teste automatizado em navegador simulado** | Varredura própria (`testes/varredura.js`, fora do repositório): o Microsoft Edge roda sem janela, comandado por um roteiro, simulando larguras de celular, tablet e computador. O servidor de teste é próprio. Ele aceita pedidos por trechos, como o GitHub Pages, e pode ser desligado de verdade para o teste sem internet |
| **Revisão visual dos prints** | Os prints de celular (320 a 430 px) e de computador (1024, 1440 e 1920 px) foram conferidos um a um nas telas principais |
| **Conferência no ar** | Feita depois de publicar, no endereço público (ver a seção 6) |
| **Teste em aparelho físico** | **Não feito** (celular Android, iPhone, tablet) |
| **Leitor de tela real** | **Não feito** |

## 2. Telas: 1.232 medições

Foram medidas 37 rotas, mais o tocador em tela cheia e o miniplayer.

- **Larguras:** **320, 360, 390, 430, 768, 1024, 1440 e 1920 px**.
- **Temas:** escuro e claro.
- **Letras:** 100%, 130% e 150%.
- **Texto do navegador em 200%:** 7 telas, em 390 e 1440 px.

| Medida | Resultado |
|---|---|
| Telas com rolagem lateral | **0** |
| Erros ou avisos do navegador (console) | **0** (sem contar 9 erros provocados de propósito nos testes de falha) |
| Áreas de toque menores que 24 px | **0** |
| Áreas entre 24 e 44 px | Só o link do assunto na linha de informações da experiência e do tocador (24 px de altura, dentro do texto). Todos os botões têm 44 px ou mais |
| Menor letra no tamanho normal | 15 px. Exceção: o "15" desenhado dentro dos ícones de avançar e voltar, que tem rótulo falado |
| Telas sem um título principal | 0 |
| Botões sem nome falado | 0 |
| Imagens sem texto alternativo | 0 |
| Tocador abriu e tocou | Em todas as combinações testadas |

**Ressalva:** depois da varredura completa, fiz dois ajustes de estilo:

- sombra e degradê mais fortes no texto dos banners, no celular;
- o ícone dos pôsteres de som subiu, para não ficar embaixo do título.

Depois desses ajustes, repeti 390, 1440 e 1920 px e as 37 funções, com o mesmo resultado (130 telas, 0 problemas). As outras larguras não foram repetidas.

## 3. Funções: 37 de 37 aprovadas (teste automatizado)

| Nº | Teste | Resultado |
|---|---|---|
| 01 | Primeira visita: entrada cinematográfica, sem formulário de conta e sem botão de tocar falso | ok |
| 02 | "Conheça a plataforma" e "Experimente grátis" levam às páginas certas; um som toca sem cadastro | ok |
| 03 | Visitante: nome opcional, entra no app, guarda só o primeiro nome | ok |
| 04 | Contas: o formulário de criar conta está escondido (o endereço redireciona); o serviço preparado responde "indisponível" e normaliza o telefone | ok |
| 05 | "Acessar meu perfil": continuar com o perfil do aparelho, sem senha | ok |
| 06 | Início: busca com o microfone dentro, banner "Descubra a pessoa que existe em você.", 6 assuntos com foto, universos, rádio, jornadas e sons | ok |
| 07 | Barra inferior (celular): 4 opções com texto, ícone e página ativa | ok |
| 08 | Barra lateral (computador): 9 destinos que abrem, Sair, recolhe e lembra a escolha | ok |
| 09 | Explorar: dois universos em banner, 37 assuntos, filtros e a coleção "Sons para relaxar" | ok |
| 10 | Categorias: página com imagem, estado vazio claro, voltar; endereços antigos redirecionam | ok |
| 11 | Pedidos em linguagem simples encontram o assunto certo | ok |
| 12 | Meu guia: aviso de que a IA não está habilitada, recomenda só o que existe, CVV/SAMU, cancelar | ok |
| 13 | Guia com servidor simulado: resposta maliciosa é filtrada | ok |
| 14 | Meu Manual: registrar, editar, excluir, data, exportar; por padrão não grava no aparelho | ok |
| 15 | Jornadas: marcar etapa com progresso; a jornada de entrada aparece como "em preparação", sem botão | ok |
| 16 | Tocador: tocar, pausar, 15 s, velocidade 2x, volume, temporizador, posição guardada | ok |
| 17 | Tocador: próxima e anterior; sem áudio selecionado, fica escondido | ok |
| 18 | Conclusão só com 90% ouvido; falha de áudio tenta de novo e explica | ok |
| 19 | Minha rádio: só oferece tempos com conteúdo real, monta a fila e toca em sequência | ok |
| 20 | Perfil: seções, plano Livre sem preço, indicações sem ganhos, só opções que funcionam | ok |
| 21 | Preferências persistem depois de recarregar | ok |
| 22 | Cores "igual ao do celular" acompanham o aparelho | ok |
| 23 | Ajuda sonora lê as instruções da tela | ok |
| 24 | Compartilhar: link direto, WhatsApp e copiar; campanha e indicação registradas | ok |
| 25 | Sair: pede confirmação, encerra a sessão, guarda o perfil e volta à entrada | ok |
| 26 | Atualizar a página mantém a página e a sessão | ok |
| 27 | Link direto sem perfil abre a categoria e a experiência sem cadastro | ok |
| 28 | Endereços malformados e dados alterados à mão não quebram o app | ok |
| 29 | Estados vazios explicam o que fazer | ok |
| 30 | A política de segurança bloqueia código escrito na página e pedidos para fora | ok |
| 31 | Catálogo: a importação em lote valida; os 8 áudios existem e a duração confere | ok |
| 32 | Métricas sem texto nem dados pessoais | ok |
| 33 | Proteção de 4 números: trava, aceita o número errado sem abrir, abre com o certo | ok |
| 34 | Teclado: pular para o conteúdo, foco visível, Esc fecha o tocador sem parar o som | ok |
| 35 | Instalação: manifesto válido, ícones e serviço em segundo plano | ok |
| 36 | Sem internet (servidor desligado): o app abre, o áudio baixado toca, os outros avisam | ok |
| 37 | Apagar o perfil: confirma, apaga tudo deste aparelho e volta à entrada | ok |

## 4. Desempenho (medida local, indicativa)

| Medida | Valor |
|---|---|
| Arquivos na primeira visita ao Início | 48 (≈ 730 KB, com as fotos) |
| Áudios baixados ao abrir | 0 |
| Maior elemento visível (LCP), local | ≈ 0,26 s |
| Deslocamento de layout (CLS) | 0 |

A simulação de "4G lento com processador lento" **não é válida**. Ela marcou 0,84 s, mas 717 KB a 1,6 Mbit/s levariam pelo menos 3,5 s: o servidor local escapa da limitação. As metas LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 **não estão comprovadas** em condições reais.

## 5. Não testado

- Aparelhos reais: celulares (Android econômico, iPhone com Safari) e tablet.
- Recursos do aparelho:
  - tela bloqueada e controles do sistema;
  - fone Bluetooth;
  - microfone e ditado por voz reais (a busca, o guia e o Meu Manual);
  - voz do aparelho em português.
- Acessibilidade: leitor de tela.
- Outros navegadores: Firefox e Safari.
- Instalação: instalação real na tela inicial; atualização de quem tem a 2.4 instalada (só a troca de versão do cache foi feita).
- Servidores reais: armazenamento externo de áudio, contas e IA.
- Uso real:
  - carga com muitas pessoas;
  - desempenho em rede móvel real;
  - pessoas do público-alvo.

## 6. Conferência no ar

Feita depois da publicação. O resultado fica registrado no relatório de entrega (`ENTREGA-2.5.md`, fora do repositório).
