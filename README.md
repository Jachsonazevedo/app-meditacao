# SOMA (nome provisório)

**Veja. Escute. Aprenda. Evolua.** Plataforma de conhecimento e desenvolvimento humano pela imagem e pelo som.
*O conhecimento não deve ser um privilégio de quem sabe ler.*

- Endereço: https://jachsonazevedo.github.io/app-meditacao/
- Versão: **2.4.0** (28/11/2026)
- Marca provisória: ver `docs/BRAND-CONFIG.md`.

Site estático (HTML, CSS e JavaScript puro, sem framework, sem compilação, sem servidor), publicado pelo GitHub Pages e instalável como aplicativo (PWA). Organizado como um monólito modular em oito domínios.

## Documentação

| Documento | Conteúdo |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Domínios, serviços, rotas, diagnóstico, arquitetura futura, decisões |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | Paleta, tokens, tipografia, componentes, linguagem |
| [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) | Diretrizes, resultados e limitações de acessibilidade |
| [docs/SECURITY.md](docs/SECURITY.md) | Segurança, privacidade, LGPD, o que depende de servidor |
| [docs/SCALABILITY.md](docs/SCALABILITY.md) | Crescimento por etapas e continuidade |
| [docs/CONTENT-SCHEMA.md](docs/CONTENT-SCHEMA.md) | Base de conhecimento, catálogo, fábrica de conteúdo |
| [docs/GROWTH.md](docs/GROWTH.md) | Compartilhamento, indicações, planos e métricas |
| [docs/BRAND-CONFIG.md](docs/BRAND-CONFIG.md) | Como trocar a marca |
| [docs/IMAGE-MANIFEST.md](docs/IMAGE-MANIFEST.md) | As imagens necessárias e como produzi-las (gerado) |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Feito, preparado e próximo |
| [docs/TEST-REPORT.md](docs/TEST-REPORT.md) | Resultados reais dos testes |
| [CREDITOS.md](CREDITOS.md) | Licenças de áudios, fonte, ícones e imagens |

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | Casca do app, política de segurança e ordem dos módulos |
| `js/core/` | Marca (`marca.js`), configuração, rede, eventos técnicos, armazenamento local, ícones |
| `js/knowledge/` | Serviço do catálogo e da base de conhecimento |
| `js/method/` | Progresso, jornadas, favoritos, listas, Meu Manual |
| `js/audio/` | Origem dos áudios, serviço de reprodução, tocador, sons gerados |
| `js/intelligence/` | Busca por pedido simples, rádio, guia, adaptador de IA, voz |
| `js/account/` | Perfil, sessão, preferências, contas (contrato), planos |
| `js/growth/` | Métricas sem dados pessoais, compartilhamento, indicações |
| `js/experience/` | Componentes, telas por área, rotas e navegação |
| `dados/` | Catálogo, registro de imagens, textos da interface |
| `css/soma.css` | Design system |
| `ferramentas/` | `aplicar-marca.js`, `imagens.js`, `extrair-textos.js` (rodam com Node, na máquina do projeto) |
| `sw.js` | Funcionamento sem internet e áudios baixados |

## Executar no computador

Qualquer servidor de arquivos estáticos na pasta do app, por exemplo `python -m http.server 8806` e abrir `http://localhost:8806`. Observação: o servidor do Python não aceita pedidos por trechos, então pular no áudio pode não funcionar localmente (no GitHub Pages funciona).

## Como adicionar um conteúdo

1. MP3 em `audio/` (volume ~−18 LUFS); licença registrada em `CREDITOS.md` **antes** de publicar.
2. Item em `experiencias` no `dados/catalogo.js` (campos em `docs/CONTENT-SCHEMA.md`), com `categoria`, `disponivel: true`, `duracao` e `audio`.
3. Subir a versão e publicar. Nenhuma tela precisa mudar.

## Como adicionar uma imagem de assunto

1. Original em `assets/images/originais/<id>.png` (o `<id>` está em `dados/imagens.js` e no manifesto).
2. `node ferramentas/imagens.js` (cria as versões WebP e atualiza o app e o manifesto).
3. Registrar a origem em `CREDITOS.md`, subir a versão e publicar.

## Como trocar a marca

`docs/BRAND-CONFIG.md` (resumo: editar `js/core/marca.js` e rodar `node ferramentas/aplicar-marca.js`).

## Publicar uma versão nova

1. Antes de mexer, guardar a atual: `git branch versao-X.Y-soma && git tag vX.Y.0-soma` e enviar os dois.
2. Trocar `?v=` no `index.html` e na lista `BASE` do `sw.js`, `VERSAO` do `sw.js` e `versao` em `js/core/config.js`. Módulo novo: acrescentar no `index.html` e no `BASE`.
3. Conferir que não há senha, chave ou dado pessoal.
4. Rodar os testes (`node testes/varredura.js`, fora deste repositório).
5. `git commit` e `git push` no `main`; o GitHub Pages publica em cerca de um minuto.

## Voltar para uma versão anterior

Marcas `v1.0-trilha-do-triunfo`, `v2.0.0-soma`, `v2.1.0-soma`, `v2.2.0-soma`, `v2.3.0-soma` e ramos `versao-*`. Para republicar a 2.3: `git checkout main && git reset --hard v2.3.0-soma && git push --force origin main` (só com decisão do responsável).

## O que funciona hoje e o que não existe

Funciona: entrada, visitante (entrar e sair), início com pedido por voz ou texto, Minha rádio, Explorar, 37 categorias, experiências, jornadas, guia por regras, Meu Manual, tocador completo, perfil, preferências, compartilhamento, uso sem internet, cópia e exclusão dos dados.

Não existe (aparece como "em preparação"): contas com telefone e senha, guia com inteligência artificial, conteúdos falados, a maioria das fotos de assunto, Premium, indicações com ganhos, WhatsApp oficial, outros idiomas.
