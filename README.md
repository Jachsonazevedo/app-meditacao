# SOMA

**A vida é uma descoberta contínua.** Ouça. Descubra. Evolua.

Plataforma de áudio para aprender, se conhecer e se desenvolver ao longo da vida, pensada primeiro para o público 50+.
Ferramenta de conhecimento e bem-estar: não faz diagnóstico nem substitui o cuidado de um profissional.

- Endereço: https://jachsonazevedo.github.io/app-meditacao/
- Versão: **2.3.0** (27/11/2026)

Site estático (HTML, CSS e JavaScript, sem framework, sem compilação e sem servidor), publicado pelo GitHub Pages. Funciona como app instalável (PWA).

## Documentação

| Documento | Conteúdo |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Arquitetura atual e futura, módulos, contratos dos serviços, modelo de dados futuro |
| [docs/SECURITY.md](docs/SECURITY.md) | Auditoria de segurança, política de segurança da página, privacidade e LGPD, o que é público |
| [docs/SCALABILITY.md](docs/SCALABILITY.md) | Plano de crescimento por etapas, distribuição de áudio, continuidade |
| [docs/CONTENT-SCHEMA.md](docs/CONTENT-SCHEMA.md) | Campos do catálogo, áreas, necessidades, pilares, importação em lote |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Paleta, tipografia, componentes, acessibilidade, linguagem |
| [docs/ROADMAP.md](docs/ROADMAP.md) | O que está feito, preparado e planejado |
| [docs/TEST-REPORT.md](docs/TEST-REPORT.md) | O que foi testado, como, e o que não foi |
| [CREDITOS.md](CREDITOS.md) | Licenças de áudios, fonte, ícones e imagens |

## O que funciona hoje, o que está preparado e o que é plano

| | |
|---|---|
| **Funciona** | Página de entrada, cadastro em três passos, página inicial "Como você está hoje?", Explorar (busca, necessidades, assuntos), player com retomada, temporizador e velocidade, jornadas, guia por regras, sintonias, respiração guiada, favoritos e listas, modo noturno, texto até 150%, uso sem internet com áudios baixados, cópia e exclusão dos próprios dados |
| **Preparado** | Áudios em armazenamento externo, várias qualidades de áudio, áudio protegido, guia com IA, recomendações personalizadas, níveis de acesso, outros idiomas, coleta de eventos técnicos. Em todos, o app está pronto e **falta a outra ponta** |
| **Plano** | Servidor, contas, WhatsApp oficial, pagamentos, aplicativos nas lojas |

Detalhes em `docs/ROADMAP.md`.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | Casca do app e política de segurança. Rotas por `#/...` (não dão erro 404 no GitHub Pages) |
| `js/config.js` | **Marca e configurações**: nome, slogan, WhatsApp, guia, endereço dos áudios, acesso |
| `dados/catalogo.js` | **Conteúdos**: pilares, áreas, universos, necessidades, formatos, experiências e jornadas |
| `dados/textos.pt-BR.js` | **Textos da interface** (`SOMA.t('chave')`): navegação, página inicial, player e erros |
| `js/servicos.js` | **Camada de serviços**: tudo o que as telas leem e gravam passa por aqui |
| `js/estado.js` | Armazenamento no aparelho (com migração das versões anteriores) |
| `js/audio.js` | Motor do player: um único elemento de áudio, Media Session, temporizador, retomada, novas tentativas |
| `js/som.js` | Sons gerados ao vivo (Sintonias e tambor da respiração) |
| `js/guia.js` | Meu guia (demonstração por regras) e a ligação com um agente futuro |
| `js/telas.js` | Desenho de cada tela |
| `js/app.js` | Rotas, navegação, player na tela, folhas, ações |
| `js/aparencia.js` | Aplica modo de cores e tamanho do texto antes de desenhar |
| `js/icones.js` | Ícones Lucide usados no app |
| `css/soma.css` | Design system |
| `sw.js` | Funcionamento sem internet e downloads de áudio |
| `audio/`, `fontes/`, `icones/`, `assets/` | Mídia, fonte e ícones |

Rotas: `#/inicio`, `#/explorar`, `#/guia`, `#/espaco`, `#/universo/<id>`, `#/necessidade/<id>`, `#/area/<id>`,
`#/experiencia/<id>`, `#/jornada/<id>`, `#/sintonias`, `#/respirar`, `#/lista/<id>`, `#/espaco/<seção>`, `#/boas-vindas`.
O link `#/experiencia/<id>` abre direto a experiência, sem passar pelo cadastro (útil para links enviados pelo WhatsApp).

## Como adicionar um conteúdo

1. Coloque o MP3 em `audio/` (volume em torno de −18 LUFS, igual às faixas atuais).
2. Registre a licença em `CREDITOS.md` **antes** de publicar.
3. Em `dados/catalogo.js`, acrescente um item em `experiencias` (os campos estão em `docs/CONTENT-SCHEMA.md`).
   Use `disponivel: true` e o caminho do áudio. Sem áudio, use `disponivel: false`: o app mostra "Em preparação".
4. Para uma jornada, acrescente um item em `jornadas` com a lista ordenada de ids.
5. Se for narrado, preencha `narrador` e `transcricao`; o player passa a mostrar o botão "Transcrição".
6. Suba os números de versão (ver "Publicar").

Nenhuma tela precisa ser alterada. Para conferir vários conteúdos de uma vez antes de gravar no arquivo, use `SOMA.servicos.catalogo.importar(lista)` no console: ele devolve os aceitos e os recusados, com o motivo.

## Como mudar nome, slogan, textos e identidade

- Nome, slogan e conceito: `js/config.js` → `marca`.
- Textos da navegação, da página inicial, do player e dos erros: `dados/textos.pt-BR.js`.
- As oito opções da página inicial: `intencoes`, em `dados/catalogo.js`.
- Cores: os dois blocos de papéis no começo de `css/soma.css` (modo claro e noturno). Ver `docs/DESIGN-SYSTEM.md`.
- Símbolo: `simbolo()` em `js/telas.js`, `icones/simbolo.svg` e os PNGs de `icones/`.
- Título da página e textos de instalação: `index.html` e `manifest.webmanifest`.

## Imagens

- Foto da entrada em `assets/images/boas-vindas/`, configurada em `js/config.js` → `imagemBoasVindas` (com versão de 720 px para celulares). Com `arquivo: null`, o app mostra a ilustração do SOMA.
- Imagens dos universos e capas de reserva: `destaques` e `capasPadrao`, em `dados/catalogo.js`. Para trocar, troque o arquivo ou o caminho.
- Converter para WebP: `ffmpeg -i foto.png -vf scale=1200:-2 -c:v libwebp -quality 86 saida.webp`. Acrescente o arquivo à lista `BASE` do `sw.js` se ele precisar aparecer sem internet.
- O texto das páginas é sempre HTML, nunca escrito dentro da imagem.

## Áudios em outro endereço (preparado)

O player pede o endereço de cada áudio a `SOMA.servicos.audios`. Para servir os áudios de um armazenamento externo:

1. Envie os arquivos para o armazenamento, mantendo os nomes.
2. Em `js/config.js`, preencha `midia.base` com o endereço (terminado em `/`).
3. No `index.html`, acrescente o domínio em `media-src` da política de segurança.
4. O botão "Baixar para ouvir sem internet" só aparece para áudios do próprio site; para liberá-lo com áudios externos, o armazenamento precisa permitir o acesso (CORS) e o `sw.js` precisa ser ajustado.

Isso está implementado, mas ainda não foi testado com um armazenamento real.

## Acesso gratuito e Premium (preparado, não ativo)

`CONFIG.acesso` guarda a fase (`validacao`) e `premiumAtivo: false`. Cada experiência pode ter `acesso: 'gratuito'` ou `'premium'` no catálogo.
Enquanto `premiumAtivo` for `false`, o app trata tudo como gratuito e não mostra preços. Ativar o Premium exige servidor (é ele quem decide o acesso), meio de pagamento e textos de condições revisados.

## Identificação (hoje e no futuro)

Hoje: só o nome, guardado no aparelho, mais a proteção opcional de 4 números (uma trava local, não uma senha de conta).
Futuro: telefone verificado por um servidor, com o PIN só como complemento. Ver `docs/SECURITY.md`.
Nenhuma credencial deve ser guardada neste repositório nem no navegador.

## Meu guia: hoje e no futuro

Hoje (`CONFIG.guia.modo = 'regras'`): funciona no aparelho, com palavras-chave e o catálogo real.
Faz uma pergunta por vez, nunca indica conteúdo inexistente e mostra o CVV (188) e o SAMU (192) quando percebe uma situação de risco.
A tela indica que é uma demonstração. A conversa não é guardada.

Para ligar um agente de IA: crie um servidor próprio (nunca coloque chaves neste repositório público), configure
`CONFIG.guia.modo = 'api'` e `CONFIG.guia.endpoint`, e libere o domínio em `connect-src` no `index.html`.
O app envia `POST { mensagem, historico }` e espera
`{ mensagens: [{ texto, cards: [ids do catálogo], links: [{ rotulo, href }] }], opcoes: [textos] }`.
Ids que não existem no catálogo e links para fora do app são descartados. Se o servidor falhar, o app volta às regras.

## WhatsApp

Já existe: número central (`CONFIG.whatsapp.numero`), cartão na página inicial ("Em preparação" enquanto o número estiver vazio), links diretos para cada experiência e o botão "Compartilhar".
A conversa automática exige servidor e a plataforma oficial do WhatsApp Business. Ver `docs/ROADMAP.md`.

## Dados guardados no aparelho

Chave `soma` no localStorage, com `esquema: 2`: nome, preferências, favoritos, histórico, posições, progresso, listas e misturas.
Em **Meu Espaço → Ajuda e privacidade**: "Baixar uma cópia dos meus dados" gera um arquivo com tudo o que está guardado; "Limpar meus dados" apaga tudo deste aparelho, inclusive os áudios baixados.

## Publicar uma versão nova

1. Antes de começar, guarde a versão atual: `git branch versao-X.Y-soma && git tag vX.Y.0-soma` e envie os dois.
2. Troque `?v=` em `index.html` e na lista `BASE` de `sw.js`; troque `VERSAO` em `sw.js` e `versao` em `js/config.js`.
3. Arquivo novo de código ou imagem essencial: acrescente à lista `BASE` de `sw.js`.
4. Confira que não há senha, chave ou dado pessoal nos arquivos.
5. `git commit` e `git push` no ramo `main`. O GitHub Pages publica em cerca de um minuto.
6. Quem já usa recebe a versão nova na próxima abertura.

## Voltar para uma versão anterior

Versões preservadas: `v1.0-trilha-do-triunfo`, `v2.0.0-soma`, `v2.1.0-soma`, `v2.2.0-soma` (marcas) e os ramos `versao-1-trilha-do-triunfo`, `versao-2.1-soma`, `versao-2.2-soma`.
Para republicar a 2.2: `git checkout main && git reset --hard v2.2.0-soma && git push --force origin main`
(só com a decisão do responsável pelo projeto: isso substitui a versão publicada).

## Limitações conhecidas

- Áudio com a tela bloqueada, fones Bluetooth, instalação e Safari no iPhone precisam ser testados em aparelhos reais.
- Não foi testado com leitor de tela real.
- No iPhone, o volume não pode ser controlado pela página: a saída suave do temporizador só pausa.
- Os sons da tela Sintonias são gerados ao vivo e podem parar com a tela bloqueada. As Sintonias gravadas (MP3) não têm essa limitação.
- O reconhecimento de voz do guia só aparece nos navegadores que o oferecem.
- Sem internet, só tocam os áudios baixados.
- Os dados ficam só no aparelho: não há sincronização entre aparelhos.
