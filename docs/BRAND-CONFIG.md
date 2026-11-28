# Configuração da marca

O nome comercial **SOMA é provisório**. Nenhum domínio foi registrado. Esta página explica como trocar a marca com o mínimo de mudanças.

## Onde a marca mora

| O quê | Onde |
|---|---|
| Nome, slogan, frase, descrição, domínio, endereço público, contato, assinatura de mensagens, nome na instalação, cores da barra do navegador, ícones, favicon, imagem de compartilhamento | `js/core/marca.js` (arquivo único) |
| Título, descrição e imagem de compartilhamento do `index.html`, manifesto de instalação, página sem conexão | gerados a partir do `marca.js` por `ferramentas/aplicar-marca.js` |
| Nome dentro dos textos da interface | `{marca}` nos textos; `SOMA.t` troca pelo `nomeExibicao` |
| Desenho do símbolo | `icones/simbolo.svg`, PNGs de `icones/` e a função `simbolo()` em `js/experience/ui.js` |
| Cores da interface | tokens no começo de `css/soma.css` (ver `DESIGN-SYSTEM.md`) |

O nome interno `SOMA` que aparece no código (`window.SOMA`, chave `soma` do armazenamento) é técnico e **não deve** ser trocado junto com a marca: mudar a chave apagaria os dados de quem já usa.

## Passo a passo para trocar a marca

1. Editar `js/core/marca.js`: `nome` (logotipo, minúsculas), `nomeExibicao`, `slogan`, `descricao`, `dominio`, `enderecoPublico`, `contato`, `mensagens`, `pwa`, `cores`. Pôr `provisoria: false` quando for a definitiva.
2. Trocar o símbolo: `icones/simbolo.svg`, `icone-180.png`, `icone-192.png`, `icone-512.png`, `icone-mascara-512.png`, `favicon.ico` (mesmos nomes) e o desenho em `simbolo()`.
3. Rodar, na pasta do app: `node ferramentas/aplicar-marca.js`.
4. Procurar sobras: `grep -rn "SOMA" dados/catalogo.js` (títulos de conteúdo, por exemplo "Primeiros passos no SOMA") e `CREDITOS.md`.
5. Subir a versão (`?v=` no `index.html` e no `sw.js`, `VERSAO` no `sw.js`, `versao` no `config.js`), testar e publicar.
6. Com domínio próprio: configurar o domínio no GitHub Pages (ou na nova hospedagem), atualizar `enderecoPublico` e `dominio` e rodar o passo 3 de novo. Links antigos (`jachsonazevedo.github.io/app-meditacao/...`) precisam de redirecionamento.

## O que muda sozinho

Textos com `{marca}`, título das páginas, nome no tocador da tela bloqueada (Media Session), links compartilhados, cópia dos dados ("aplicativo"), assinatura de mensagens futuras.

## Cuidados

- Antes de adotar um nome: busca no INPI (classes de software, educação e entretenimento) e disponibilidade de domínio. Não foi feito por esta equipe.
- O nome "SONIDO" foi considerado e descartado (domínio brasileiro já registrado), conforme a especificação.
