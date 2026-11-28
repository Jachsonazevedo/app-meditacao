# Relatório de testes

Versão 2.4.0 · 28/11/2026 · Este relatório separa o que foi testado, como, e o que **não** foi.

## 1. Tipos de teste

| Tipo | O que foi feito |
|---|---|
| **Teste automatizado em navegador simulado** | Varredura própria (`testes/varredura.js`, fora do repositório): Microsoft Edge sem janela, comandado por roteiro, simulando larguras de celular, tablet e computador. Servidor próprio que aceita pedidos por trechos (como o GitHub Pages) e que pode ser desligado de verdade para o teste sem internet |
| **Teste manual em navegador** | Navegação pelo navegador integrado do ambiente de desenvolvimento (entrada, cadastro de visitante, início, todas as rotas) |
| **Conferência no ar** | Depois de publicar, no endereço público (ver seção 6) |
| **Teste em aparelho físico** | **Não feito** (celular Android, iPhone, tablet) |
| **Leitor de tela real** | **Não feito** |

## 2. Telas: 1.080 medições

37 rotas + tocador em tela cheia + miniplayer, em **320, 360, 390, 430, 768, 1024 e 1440 px**, nos temas escuro e claro, com letras em 100%, 130% e 150%; e 7 telas com o texto do navegador em **200%** (390 e 1440 px).

| Medida | Resultado |
|---|---|
| Telas com rolagem lateral | **0** |
| Erros ou avisos do navegador (console) | **0** (fora 9 provocados de propósito nos testes de falha) |
| Áreas de toque menores que 24 px | **0** |
| Áreas entre 24 e 44 px | Só o link do assunto na linha de informações da experiência e do tocador (24 px de altura). Todos os botões têm 44 px ou mais; as abas, 48 px ou mais |
| Menor letra no tamanho normal | 15 px (exceção: o "15" desenhado dentro dos ícones de avançar e voltar, com rótulo falado) |
| Telas sem um título principal | 0 |
| Botões sem nome falado | 0 |
| Imagens sem texto alternativo | 0 |
| Tocador abriu e tocou | Em todas as 28 combinações |

Ressalva: a varredura completa rodou antes de três ajustes finais de estilo (tamanho do selo nos cartões, quebra de nomes longos, grade de 6 assuntos no computador). Depois deles, repeti 390 e 1440 px no tema escuro e as 37 funções, com o mesmo resultado. As demais larguras não foram repetidas depois desses ajustes.

## 3. Funções: 37 de 37 aprovadas (teste automatizado)

| Nº | Teste | Resultado |
|---|---|---|
| 01 | Primeira visita abre a entrada; 6 cartões de demonstração dizem "Em breve" e não têm botão de tocar falso | ok |
| 02 | Conheça a plataforma, Entrar e Experimente grátis levam às páginas certas | ok |
| 03 | Visitante: nome opcional, entra no app, guarda só o primeiro nome, identificador UUID | ok |
| 04 | Criar conta: valida os campos, explica que ainda não existe, **nenhum pedido de rede**, nada guardado, senha apagada; telefone normalizado (+55, +351), número inválido recusado | ok |
| 05 | Entrar: mostrar/ocultar senha, aviso claro, "Esqueci minha senha" explica, continuar com o perfil do aparelho | ok |
| 06 | Início: saudação, Toque e fale/Digitar, Minha rádio, 6 assuntos na ordem pedida, Ver todos; seções de continuidade escondidas sem dados | ok |
| 07 | Barra inferior: 4 opções com texto, ícone, página ativa e 48 px ou mais | ok |
| 08 | Barra lateral (1440 px): 9 destinos que abrem, recolhe e lembra depois de recarregar | ok |
| 09 | Explorar: 2 universos, 37 assuntos, filtros Conheça-se (19) e Para ouvir agora | ok |
| 10 | Categoria com foto, estado vazio e voltar; endereços antigos redirecionam | ok |
| 11 | Pedidos simples: mente, dinheiro, Japão, bolo de chocolate, matemática, emoções, dormir, continuar, rádio, texto sem sentido | ok |
| 12 | Meu guia: aviso de IA não habilitada, pergunta, só conteúdo real, Japão → Países e culturas, CVV/SAMU, cancelar, conversa não guardada | ok |
| 13 | Guia com servidor simulado: resposta maliciosa filtrada | ok |
| 14 | Meu Manual: validação, registrar, data, editar, exportar, não grava por padrão, grava só com escolha, excluir, desligar apaga, nada nas métricas | ok |
| 15 | Jornada: marcar etapa e progresso; jornada de entrada em preparação sem botão | ok |
| 16 | Tocador: tocar, pausar, 15 s, 2x (velocidade inválida recusada), volume, temporizador, posição guardada | ok |
| 17 | Tocador: próxima e anterior; escondido sem áudio | ok |
| 18 | Conclusão só com 90% ouvido; falha de áudio tenta 2 vezes e explica | ok |
| 19 | Minha rádio: só 5 e 15 min (30/60 indisponíveis), fila de 5 áudios, passa sozinha | ok |
| 20 | Perfil: seções, plano Livre sem preço, indicações sem ganhos e sem código, dados sem campos de conta | ok |
| 21 | Preferências (letras, cores, ajuda falada, velocidade) persistem após recarregar | ok |
| 22 | Cores "igual ao do celular" acompanham o aparelho | ok |
| 23 | Ajuda sonora mostra (e fala, onde há voz) as instruções da tela | ok |
| 24 | Compartilhar: WhatsApp e copiar com o link direto; `?ref=` e `utm_` guardados e endereço limpo | ok |
| 25 | Sair: confirmação, sessão encerrada, tocador fechado, perfil guardado, páginas internas bloqueadas, voltar com "Continuar como João" | ok |
| 26 | Atualizar a página mantém página e sessão | ok |
| 27 | Link direto sem perfil: categoria e experiência abrem (e tocam) sem cadastro, com convite; páginas internas não | ok |
| 28 | 8 endereços malformados e dados adulterados não quebram o app nem executam código | ok |
| 29 | Estados vazios explicam o que fazer | ok |
| 30 | Política de segurança bloqueia código em linha e pedidos para fora | ok |
| 31 | Importação em lote valida; formato antigo convertido; 8 áudios existem e a duração confere | ok |
| 32 | Métricas sem texto nem dados pessoais; evento desconhecido recusado; cópia dos dados sem a proteção | ok |
| 33 | Proteção de 4 números: trava, erra, acerta | ok |
| 34 | Teclado: pular para o conteúdo, foco de 3 px, Esc fecha o tocador sem parar o som | ok |
| 35 | Instalação: manifesto válido, ícones respondem, serviço em segundo plano ativo | ok |
| 36 | Sem internet (servidor desligado): app abre, áudio baixado toca a partir do minuto 2, outro avisa | ok |
| 37 | Apagar o perfil: apaga tudo e volta à entrada | ok |

Defeito real achado pelos testes e corrigido antes de publicar: sem internet, o código do tocador (`js/audio/`) era tratado como arquivo de som e não carregava. Outros: nome antigo de categoria no tocador; pedido "aprender sobre dinheiro" abria a busca em vez do assunto.

## 4. Desempenho (medida local, indicativa)

| Medida | Valor |
|---|---|
| Arquivos na primeira visita | 42 (≈ 480 KB sem compactação; a página de entrada ≈ 820 KB, por causa da foto) |
| Áudios baixados ao abrir | 0 |
| Maior elemento visível (LCP), computador local | ≈ 0,15 s |
| Deslocamento de layout (CLS) | 0 |

A simulação de "4G lento + processador lento" **não foi válida** (os tempos ficaram abaixo do mínimo possível para o volume transferido; o servidor local escapa da limitação). As metas LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 **não estão comprovadas** em condições reais.

## 5. Não testado

Celulares reais (Android econômico, iPhone/Safari), tablet real, tela bloqueada e controles do sistema, fone Bluetooth, microfone e reconhecimento de voz reais, voz do aparelho em português, leitor de tela, Firefox e Safari, instalação na tela inicial de verdade, atualização de quem tem a 2.3 instalada (só a troca de versão do cache), armazenamento externo de áudio, servidor de contas e de IA reais, carga com muitas pessoas, desempenho em rede móvel real, pessoas do público-alvo.

## 6. Conferência no ar

Feita depois da publicação; resultado registrado no relatório de entrega (`ENTREGA-2.4.md`, fora do repositório).
