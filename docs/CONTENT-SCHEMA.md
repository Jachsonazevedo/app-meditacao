# Base de conhecimento e estrutura do catálogo

Versão 2.5.0 · Esquema do catálogo: **3** · Arquivo: `dados/catalogo.js` (dados puros, no formato que uma API devolveria)

As telas nunca leem o arquivo direto: usam `SOMA.servicos.catalogo`, que confere e completa cada item. **Incluir conteúdo não exige mexer em telas.** Nesta etapa só a estrutura foi preparada: nenhum conteúdo, roteiro, áudio ou metodologia foi criado.

## 1. Biblioteca de áudios ≠ base de conhecimento

Um **conhecimento** (um princípio, um conceito, uma analogia) pode originar várias **experiências** (uma gota de 5 minutos, uma história, uma aula, uma prática). O catálogo separa as duas coisas:

```
mundos (Conheça-se / Descubra o mundo)
  └─ categorias (37) ── subcategorias (campo 'pai')
        └─ experiências (o que se ouve)  ──┐
assuntos · conceitos · princípios · analogias · histórias · fontes · autores · pensadores
        └─ relações (liga qualquer item a qualquer item) ┘
jornadas (sequências de experiências, reflexões, práticas e revisões)
Meu Manual (11 seções)
```

## 2. Os dois universos

| id | Nome | Pergunta | Categorias |
|---|---|---|---|
| `interior` | Conheça-se | Como eu funciono? | Mente, Emoções, Cérebro, Corpo, Pensamentos, Comportamentos, Hábitos, Valores, Medos, Crenças, Talentos, Identidade, Relacionamentos, Saúde, Sono, Consciência, Propósito, Prosperidade, Desenvolvimento (19) |
| `exterior` | Descubra o mundo | Como o mundo funciona? | História, Geografia, Países e culturas, Filosofia, Matemática, Ciência, Astronomia, Tecnologia, Culinária, Nutrição, Dinheiro, Empreendedorismo, Agricultura, Natureza, Espiritualidade, Sabedorias ancestrais, Literatura, Para o dia a dia (18) |

Um conteúdo tem uma `categoria` principal e `categorias` relacionadas, inclusive do outro universo. A lista não tem limite: novas categorias, subcategorias (`pai`) e até novos universos entram só no catálogo.

**Categoria:** `{ id, nome (1 a 3 palavras), mundo, descricao, icone, cor, imagem (id em dados/imagens.js), sinonimos: [...], pai }`. Os sinônimos (sem acento, minúsculos) alimentam "Toque e fale" e a busca: "quero fazer um bolo de chocolate" → Culinária.

**Página inicial:** `paginaInicial` define os 6 cartões (Mente, Emoções, Dinheiro, Saúde, Culinária, O mundo).

## 2.5 Coleção "Sons para relaxar" (desde a 2.5)

Os 8 áudios reais (paisagens sonoras e músicas criadas pelo projeto) ficam na categoria `sons-para-relaxar`, marcada `colecao: true` e sem universo (`mundo: null`). Assim eles não contam como conteúdo de conhecimento nas outras categorias e não são apresentados como aula.

- `catalogo.categorias()` devolve só as categorias de conhecimento; `catalogo.colecoes()` devolve as coleções.
- Jornadas têm `tipo`: `aprendizagem` ou `relaxamento`, e `imagem` (id em `dados/imagens.js`, pasta `jornadas/`).
- A jornada de entrada preparada passou a se chamar "Uma nova descoberta: você" (id `primeira-semana`, mantido para não perder progresso).
- Meu Manual tem 13 seções: Minha mente, Minhas emoções, Meu corpo, Meus pensamentos, Meus padrões, Meus hábitos, Meus valores, Minhas crenças, Meus medos, Meus talentos, Minhas relações, Meu propósito e Minhas descobertas (esta mantida para não perder anotações antigas).

## 3. Experiência: campos

| Metadado pedido | Campo | Padrão / regra |
|---|---|---|
| Identificador único | `id` | minúsculas, números e hífens; estável (vira link) |
| Versão | `versao` | 1 |
| Título / descrição | `titulo`, `descricao` | obrigatórios |
| Categoria principal / relacionadas | `categoria`, `categorias` | `universo` (formato antigo) é convertido |
| Universo | derivado da categoria | — |
| Conceitos / princípios | `conceitos`, `principios` | ids das entidades |
| Objetivo educacional | `objetivoEducacional` (e `objetivo`, frase curta para a tela) | — |
| Nível de profundidade | `nivel` | 1 primeiro contato · 2 aprofundar · 3 avançado |
| Formato | `formato` | gota, historia, aula, conversa, imersiva, pratica, receita, reflexao, jornadas, radio, sintonias e os da 2.x |
| Duração | `duracao` (segundos) | sugeridas: 5, 10, 15, 20, 30, 60 min, sem limitar |
| Idioma / narrador | `idioma`, `narrador`, `versoes` | pt-BR |
| Imagem / texto alternativo | `imagem` (id) | sem imagem própria, usa a da categoria |
| Arquivo de áudio | `audio` | ver seção 5 |
| Transcrição | `transcricao` | o tocador mostra o botão quando existe |
| Fontes / autores / direitos | `referencias`, `autor`, `direitos` / `creditos` | áudio disponível sem direitos é recusado |
| Classificação editorial | `classificacao` | ciencia, filosofia, pratica, tradicao, hipotese, sonora (separa ciência de tradição) |
| Reflexão / aplicação prática | `reflexao`, `aplicacaoPratica` | — |
| Conhecimentos relacionados | `relacionados` | ids |
| Nível de acesso | `acesso` | gratuito, premium, avancado (o servidor decidirá) |
| Estado de publicação | `estado` | rascunho, em-pesquisa, em-producao, em-revisao, aprovado, publicado, arquivado |
| Datas | `criadoEm`, `revisadoEm` | ISO |
| Orientações de segurança | `seguranca` | ambienteTranquilo, fones, olhosFechados, atencaoExclusiva, aviso |
| Necessidades atendidas | `necessidades` | 13 necessidades (encontrar tranquilidade, lidar com o medo...) |
| Pilar | `pilar`, `pilares` | autoconhecimento, autodescoberta, autodesenvolvimento, autotransformacao (vazio até a metodologia classificar) |
| Disponível | `disponivel` | `true` só com áudio real; sem isso o app mostra "Em preparação" |

## 4. Entidades da base de conhecimento (preparadas, vazias)

| Coleção | Campos previstos |
|---|---|
| `assuntos` | id, nome, categoria, descricao |
| `conceitos` | id, nome, definicao simples, categoria, fontes |
| `principios` | id, enunciado ("como funciona"), conceitos, fontes, classificacao |
| `analogias` | id, texto (ex.: "a atenção como uma lanterna"), principio, limites ("é uma comparação, não uma descrição científica") |
| `historias` | id, titulo, resumo, principio, origem cultural |
| `fontes` | id, tipo (livro, artigo, entrevista), referência completa, confiabilidade |
| `autores` / `pensadores` | id, nome, época, região |
| `relacoes` | { de: { tipo, id }, para: { tipo, id }, tipo: explica, exemplifica, aplica, contradiz, aprofunda } |

**Modelo didático suportado:** entrada (o que a pessoa ouve e vive) → processamento (como interpreta) → saída (como sente, decide e age) → retroalimentação. As experiências podem marcar a etapa no campo `etapaDidatica` (entrada, processamento, saida, retroalimentacao). É uma analogia educacional: o catálogo exige `classificacao` para separar ciência de metáfora, e nenhum conteúdo pode prometer cura ou atribuir doenças a pensamentos.

## 5. Áudio

```js
audio: 'audio/arquivo.mp3'                          // no próprio site (como hoje)
audio: 'https://cdn.exemplo.com/arquivo.mp3'        // armazenamento externo
audio: { url, tipo, qualidades: [{ rotulo, url, kbps }], protegido }   // várias qualidades; protegido = endereço temporário do servidor
```
`CONFIG.midia.base` troca a origem de todos de uma vez. Capítulos (`capitulos: [{ titulo, inicio }]`) estão previstos, ainda não usados pelo tocador.

## 6. Jornadas

`{ id, nome, descricao, objetivo, categoria, capa, icone, duracaoDias, acesso, entrada (jornada gratuita de entrada), disponivel, planejadas, experiencias: [ids], etapas: [{ ordem, tipo: experiencia|reflexao|pratica|revisao, ref, texto }] }`. Progresso só avança com escuta real (90%) ou quando a pessoa marca. Nenhum certificado. Jornada de entrada preparada: "Primeira semana de descobertas" (7 dias, sem conteúdo ainda).

## 7. Meu Manual

11 seções no catálogo (`manual`): Minha mente, Minhas emoções, Meu corpo, Meus padrões, Meus hábitos, Meus valores, Minhas relações, Meus medos, Meus talentos, Meu propósito, Minhas descobertas. Registros: `{ id, secao, texto (até 2000), criadoEm, editadoEm }`. Privacidade em `SECURITY.md`.

## 8. Fábrica de conteúdo (preparado)

Fluxo futuro: pesquisa → curadoria → metodologia → roteiro → revisão → narração → produção sonora → imagem → controle de qualidade → publicação. O catálogo já aceita `estado` editorial, `versao`, datas, `autor`, `direitos`. Previstos para o CMS: `responsaveis` (por etapa), `historico` (alterações), `agendadoPara`.

- **Validação:** `catalogo.validar(item)` lista os problemas (id, categoria, formato, necessidade, pilar, classificação, acesso, estado, direitos, endereço de áudio).
- **Importação em lote:** `catalogo.importar(lista)` aceita os válidos e devolve os recusados com motivo (vale para a sessão; serve para conferir um lote e, no futuro, receber o catálogo do servidor).
- Só conteúdos `publicado` com áudio tocam; os demais aparecem como "Em preparação" para mostrar o que vem.
- Ferramentas administrativas só existirão no servidor, com autenticação e permissão. Nada administrativo está exposto no app.

## 9. Situação em 28/11/2026

8 experiências com áudio real (paisagens sonoras e música); 13 títulos em preparação; 5 jornadas (1 real, 4 em preparação); 37 categorias; 0 conceitos, princípios, analogias, histórias e fontes (estrutura pronta).

## 10. Banco de dados futuro (PostgreSQL)

Tabelas: `mundos`, `categorias` (pai), `conteudos` (com versão e estado), `conteudo_categoria`, `conteudo_conceito`, `assuntos`, `conceitos`, `principios`, `analogias`, `historias`, `fontes`, `autores`, `pensadores`, `relacoes`, `arquivos_audio` (idioma, qualidade, chave no armazenamento), `traducoes` (entidade, campo, idioma, texto), `jornadas`, `etapas_jornada`, `usuarios`, `perfis`, `preferencias`, `consentimentos`, `escutas`, `progresso`, `favoritos`, `listas`, `manual_registros` (cifrado), `assinaturas`, `planos`, `permissoes`, `afiliados`, `comissoes`, `eventos_tecnicos`. Identificadores: `uuid` para pessoas e registros; conteúdos mantêm o `id` textual (é o link). Listas sempre paginadas.
