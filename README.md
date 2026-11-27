# SOMA

**A vida é uma descoberta contínua.** Ouça. Descubra. Evolua.

Plataforma de áudio para aprender, se conhecer e se desenvolver ao longo da vida, pensada primeiro para o público 50+.
Ferramenta de conhecimento e bem-estar: não faz diagnóstico nem substitui o cuidado de um profissional.

- Endereço: https://jachsonazevedo.github.io/app-meditacao/
- Versão anterior (Trilha do Triunfo): ramo `versao-1-trilha-do-triunfo` e marca `v1.0-trilha-do-triunfo`.

Site estático (HTML, CSS e JavaScript, sem framework e sem servidor), publicado pelo GitHub Pages. Funciona como app instalável (PWA).

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | Casca do app. Rotas por `#/...` (não dão erro 404 no GitHub Pages) |
| `js/config.js` | **Marca e configurações**: nome, slogan, número do WhatsApp, modo do guia, endereço público |
| `dados/catalogo.js` | **Conteúdos**: universos, necessidades, formatos, experiências e jornadas |
| `js/estado.js` | Dados guardados no aparelho (com versão de esquema e migração da versão 1) e busca no catálogo |
| `js/audio.js` | Player: um único elemento de áudio, Media Session (tela bloqueada), temporizador, velocidade, retomada, conclusão |
| `js/som.js` | Sons gerados ao vivo (Sintonias e tambor da respiração) |
| `js/guia.js` | Meu guia (demonstração por regras) e o ponto de ligação com um agente futuro |
| `js/telas.js` | Desenho de cada tela, a partir do catálogo |
| `js/app.js` | Rotas, navegação, player completo e mini player, folhas, ações, preferências |
| `js/icones.js` | Ícones Lucide usados no app |
| `css/soma.css` | Design system: cores, tipografia, espaçamentos, componentes, modo noturno |
| `sw.js` | Funcionamento sem internet e downloads de áudio |
| `audio/`, `fontes/`, `icones/` | Arquivos de mídia, fonte e ícones de instalação |

Rotas principais: `#/inicio`, `#/explorar`, `#/guia`, `#/espaco`, `#/universo/<id>`, `#/necessidade/<id>`,
`#/experiencia/<id>`, `#/jornada/<id>`, `#/sintonias`, `#/respirar`, `#/lista/<id>`, `#/espaco/<seção>`, `#/boas-vindas`.
O link `#/experiencia/<id>` abre direto a experiência, sem passar pelo cadastro (útil para links enviados pelo WhatsApp).

## Como adicionar um conteúdo

1. Coloque o MP3 em `audio/` (sugestão: 192 kbps, volume em torno de −18 LUFS, igual às faixas atuais).
2. Registre a licença em `CREDITOS.md` **antes** de publicar.
3. Em `dados/catalogo.js`, acrescente um item em `experiencias` (o cabeçalho do arquivo explica cada campo).
   Use `disponivel: true` e o caminho do áudio. Sem áudio, use `disponivel: false`: o app mostra "Em preparação".
4. Para uma jornada, acrescente um item em `jornadas` com a lista ordenada de ids.
5. Se for narrado, preencha `narrador` e `transcricao`; o player passa a mostrar o botão "Transcrição".
   Versões com outro narrador vão em `versoes` (o app só mostra a troca de narrador quando ela existir de verdade).
6. Suba os números de versão (ver "Publicar").

Nenhuma tela precisa ser alterada: universos, buscas, necessidades, guia e jornadas leem o catálogo.

## Como mudar nome, slogan e identidade

- Nome, slogan, conceito e frase de apresentação: `js/config.js` → `marca`.
- Cores: `css/soma.css`, bloco `:root` (modo claro) e `[data-tema="escuro"]` (modo noturno). Cores das categorias: `cor` de cada universo em `dados/catalogo.js`.
- Símbolo: função `simbolo()` em `js/telas.js`, `icones/simbolo.svg` e os PNGs em `icones/` (gerados por script; ver `producao/` no projeto).
- Título da página e textos de instalação: `index.html` e `manifest.webmanifest`.

## Versão 2.2: imagens e Meu momento SOMA

- Foto oficial da entrada em `assets/images/boas-vindas/` (com uma versão de 720 px para celulares, escolhida automaticamente).
- Imagens dos universos (`assets/images/universos/`) e capas de reserva (`assets/images/capas/`), provisórias, usadas só em tamanho pequeno para não perder nitidez. Lista em `CREDITOS.md`, incluindo as imagens que não foram publicadas e o motivo.
- Os destaques e as capas de reserva ficam no catálogo (`destaques` e `capasPadrao` em `dados/catalogo.js`): para trocar uma imagem, troque o arquivo ou o caminho, sem mexer nas telas.
- **Meu momento SOMA** (página inicial): a pessoa escolhe quanto tempo tem e o app monta uma sequência só com áudios reais, mostrando a lista e a duração real antes de tocar. Só aparecem as durações que os áudios disponíveis preenchem sem repetir (hoje, 5 e 15 minutos); 30 e 60 minutos aparecem sozinhos quando houver conteúdo suficiente. A ordem de cada momento do dia está em `ORDEM_MOMENTO`, em `js/telas.js`.
- Numa sequência (momento, lista ou jornada), cada faixa toca uma vez, para a fila poder andar.
- `CONFIG.apresentacaoOficial`: quando existir a apresentação narrada do SOMA no catálogo, coloque o id aqui e ela passa a ser a demonstração da entrada.

## Foto da página de entrada

A foto atual está configurada em `js/config.js` → `imagemBoasVindas`. Se ela for removida (`arquivo: null`), o app mostra a ilustração do SOMA.
Para trocar a foto:

1. Converta para WebP, com largura de 1200 px, sem filtros:
   `ffmpeg -i foto-original.png -vf scale=1200:-2 -c:v libwebp -quality 86 assets/images/soma-boas-vindas.webp`
2. Em `js/config.js`, preencha `imagemBoasVindas.arquivo` com `'assets/images/soma-boas-vindas.webp'`,
   a `descricao` (texto alternativo, uma frase descrevendo a cena) e `largura`/`altura` reais.
3. Ajuste `enquadramento` (por exemplo `'50% 25%'`) até o rosto ficar bem enquadrado no celular e no computador.
4. Acrescente o arquivo à lista `BASE` do `sw.js` e suba a versão.

O texto da página é sempre HTML (nunca escrito dentro da foto).

## Acesso gratuito e Premium (preparado, não ativo)

`CONFIG.acesso` guarda a fase (`validacao`) e `premiumAtivo: false`. Cada experiência pode ter `acesso: 'gratuito'` ou `'premium'` no catálogo (o padrão é gratuito).
Enquanto `premiumAtivo` for `false`, o app trata tudo como gratuito e não mostra preços. A página de entrada só promete o que é verdade hoje:
"Sem cartão de crédito. Sem compromisso." Ativar o Premium exige servidor, meio de pagamento e textos de condições revisados.

## Identificação (hoje e no futuro)

Hoje: só o nome, guardado no aparelho, mais a proteção opcional de 4 números (`CONFIG.autenticacao.modo = 'local'`).
Futuro: identificação pelo número de telefone com código enviado pelo WhatsApp e validado por um servidor, com o PIN como complemento.
Nenhuma credencial real deve ser guardada neste repositório nem no navegador.

## Meu guia: hoje e no futuro

Hoje (`CONFIG.guia.modo = 'regras'`): funciona no aparelho, com palavras-chave, sinônimos e o catálogo real.
Faz uma pergunta por vez, nunca indica conteúdo inexistente e mostra o CVV (188) e o SAMU (192) quando percebe uma situação de risco.
A tela indica claramente que é uma demonstração. A conversa não é guardada.

Para ligar um agente de IA: crie um servidor próprio (nunca coloque chaves de API neste repositório público) e configure
`CONFIG.guia.modo = 'api'` e `CONFIG.guia.endpoint = 'https://seu-servidor/guia'`.
O app envia `POST { mensagem, historico }` e espera
`{ mensagens: [{ texto, cards: [ids do catálogo], links: [{ rotulo, href }] }], opcoes: [textos de resposta rápida] }`.
Ids que não existirem no catálogo são descartados. Se o servidor falhar, o app volta às regras.

## WhatsApp: o que já existe e o que falta

Já existe: configuração central do número (`CONFIG.whatsapp.numero`), cartão na página inicial (mostra "em preparação" enquanto o número estiver vazio),
links diretos para cada experiência (`#/experiencia/<id>`) e botão "Compartilhar" (WhatsApp ou copiar link).

Falta, e exige um servidor: a conversa automática pelo WhatsApp. O caminho oficial é a WhatsApp Business Platform (API da Meta), com um servidor que receba
as mensagens (webhook), consulte o catálogo e responda. Esse servidor pode ser o mesmo do guia (`endpoint`). Não use automação não oficial do WhatsApp Web.
Identificação por número de telefone e sincronização entre aparelhos também dependem desse servidor.

## Dados guardados no aparelho

Chave `soma` no localStorage, com `esquema: 2`. Guarda nome, preferências, favoritos, histórico, posições, progresso, listas e misturas.
Na primeira abertura, traz o que for compatível da versão 1 (chave `trilha_v1`, que não é apagada).
"Meu Espaço → Ajuda e privacidade → Limpar meus dados" apaga tudo deste aparelho, inclusive os áudios baixados.
A proteção de 4 números é uma trava local, não uma senha de conta.

## Publicar uma versão nova

1. Troque `?v=` nos links de `index.html` e na lista `BASE` de `sw.js`, e o valor de `VERSAO` em `sw.js`.
2. `git commit` e `git push` no ramo `main`. O GitHub Pages publica em cerca de um minuto.
3. Quem já usa recebe a versão nova na próxima abertura (telas e código são buscados primeiro na internet).

## Voltar para a versão anterior

A versão 1 está preservada no ramo `versao-1-trilha-do-triunfo` e na marca `v1.0-trilha-do-triunfo`.
Para republicar a versão 1: `git checkout main && git reset --hard v1.0-trilha-do-triunfo && git push --force origin main`
(só com a decisão do responsável pelo projeto: isso substitui a versão publicada).

## Limitações conhecidas

- Áudio com a tela bloqueada e fones Bluetooth precisam ser testados em aparelhos reais (Android e iPhone).
- No iPhone, o volume não pode ser controlado pela página: a saída suave do temporizador funciona no Android e no computador; no iPhone o som apenas pausa.
- Os sons da tela Sintonias são gerados ao vivo e podem parar com a tela bloqueada ou no modo silencioso do iPhone. As Sintonias gravadas (MP3) não têm essa limitação.
- O reconhecimento de voz do guia só aparece nos navegadores que o oferecem (por exemplo, Chrome no Android) e é feito pelo serviço do navegador.
- Sem internet, só tocam os áudios baixados pelo botão "Baixar para ouvir sem internet".
