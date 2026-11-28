# Arquitetura

Versão 2.5.0 · 28/11/2026 · Nome comercial provisório: SOMA (ver `BRAND-CONFIG.md`)

Legenda usada em toda a documentação:

| Situação | Significado |
|---|---|
| **Implementado e testado** | Está no app e foi verificado (ver `TEST-REPORT.md`) |
| **Implementado, não integralmente testado** | Está no código; falta verificar em aparelho real ou depende de algo que não existe |
| **Preparado para integração** | O lugar está pronto; falta construir a outra ponta (servidor, conteúdo, imagem) |
| **Planejado** | Só no papel |

## 1. Princípios

- **Começar pequeno, pensar grande.** Site estático (HTML, CSS e JavaScript puro), sem framework, sem etapa de compilação e sem servidor, publicado no GitHub Pages e instalável (PWA). Nenhuma dependência externa em tempo de execução.
- **Monólito modular.** Um único app, dividido em oito domínios com responsabilidades claras. Nada de microsserviços.
- **A complexidade fica na engenharia; a simplicidade, para a pessoa.**
- **Nada de fachada.** O que não existe aparece como "em preparação" ou "em breve", nunca simulado.

## 2. Domínios

| Domínio | Pasta | Arquivos | Responsabilidade |
|---|---|---|---|
| **Core** | `js/core/` | `marca.js`, `config.js`, `icones.js`, `nucleo.js`, `armazenamento.js`, `aparencia.js` | Marca, configurações, rede (`pedir`), eventos técnicos, persistência local, utilidades |
| **Knowledge** | `js/knowledge/` + `dados/` | `catalogo.js`; `dados/catalogo.js`, `dados/imagens.js`, `dados/imagens-disponiveis.js` | Base de conhecimento: universos, categorias, experiências, jornadas, entidades, imagens |
| **Method** | `js/method/` | `progresso.js`, `manual.js` | Histórico, posições, conclusões, favoritos, jornadas, listas, Meu Manual |
| **Audio** | `js/audio/` | `midia.js`, `player.js`, `player-ui.js`, `som.js` | Origem dos arquivos, serviço central de reprodução, tocador, sons gerados |
| **Intelligence** | `js/intelligence/` | `busca.js`, `recomendacoes.js`, `guia.js`, `ia.js`, `voz.js` | Pedidos em linguagem simples, rádio e recomendações, guia, adaptador de IA, voz |
| **Account** | `js/account/` | `conta.js` | Perfil, sessão (entrar/sair), preferências, contrato de autenticação, telefone, planos e permissões |
| **Growth** | `js/growth/` | `metricas.js`, `compartilhar.js` | Métricas sem dados pessoais, links, origem de campanha, indicações (inativo) |
| **Experience** | `js/experience/` + `css/` + `dados/textos.pt-BR.js` | `ui.js`, `telas-*.js`, `app.js`; `css/soma.css` | Telas, navegação, design system, acessibilidade, textos |

Ordem de carga (cada arquivo depende só dos anteriores; não há dependência circular): ver a lista de `<script>` no `index.html`.

### 2.1 Como os domínios conversam

```mermaid
flowchart LR
  subgraph Experience
    UI[ui.js<br>componentes] --> T[telas-*.js]
    T --> APP[app.js<br>rotas e navegação]
  end
  subgraph Servicos[SOMA.servicos]
    K[catalogo]
    A[audios · player]
    AC[usuario · preferencias · autenticacao · planos]
    ME[historico · jornadas · favoritos · listas · manual]
    I[busca · recomendacoes · ia · voz]
    G[metricas · compartilhar · indicacoes]
  end
  T --> Servicos
  APP --> Servicos
  K --> DADOS[(dados/catalogo.js<br>dados/imagens.js)]
  AC & ME --> LS[(armazenamento local)]
  A --> MP3[(audio/*.mp3)]
  I -. futuro .-> SRV[(servidor próprio)]
```

- **Leitura:** as telas chamam os serviços (`SOMA.servicos.catalogo.categoria(id)`, `.favoritos.tem(id)`...) ou leem `SOMA.servicos.retrato()`.
- **Escrita:** sempre por um método de serviço. Nenhuma tela grava direto no armazenamento.
- **Registro:** cada arquivo de telas registra as suas rotas (`SOMA.rotas.registrar`), botões (`SOMA.acoes.registrar`) e formulários (`SOMA.formularios.registrar`). O `app.js` só distribui.

### 2.2 Contratos dos serviços (versão 1)

| Serviço | Operações principais | Origem hoje |
|---|---|---|
| `catalogo` | `mundos`, `categorias(mundo)`, `categoria`, `exp`, `daCategoria`, `doMundo`, `paginaInicial`, `manual`, `buscar`, `buscarCategorias`, `imagem`, `validar`, `importar`, `pagina` | arquivo local |
| `audios` | `endereco(exp)`, `resolver(exp)` → `{ url }`, `baixavel` | arquivo local |
| `player` | `carregar(exp, { fila, desde })`, `tocar`, `pausar`, `pular`, `irPara`, `proxima`, `anterior`, `velocidade`, `volume`, `temporizador`, `repetir`, `fechar`, `ouvir(fn)` | elemento `<audio>` único |
| `usuario` | `perfil`, `sessaoAtiva`, `entrar`, `sair`, `definirNome`, `alternarInteresse`, `definirFoto`, `definirProtecao`, `exportar`, `apagarTudo` | aparelho |
| `autenticacao` | `criarConta`, `entrar`, `recuperarSenha`, `alterarTelefone`, `alterarSenha`, `adicionarEmail`, `excluirConta` | **sem servidor: responde `indisponivel`** |
| `telefone` | `normalizar` (E.164), `mascarar` | aparelho |
| `planos` | `lista`, `atual`, `preco`, `pode(recurso)` | configuração |
| `historico`, `jornadas`, `favoritos`, `listas`, `misturas` | registrar, posição, concluir, iniciar, resumo… | aparelho |
| `manual` | `criar`, `editar`, `excluir`, `todos`, `daSecao`, `definirGuarda`, `exportarTexto` | memória (ou aparelho, se a pessoa escolher) |
| `busca` | `interpretar(texto)` → categoria, experiências, continuar, rádio, manual ou nada | regras locais |
| `recomendacoes` | `programarRadio(min)`, `duracoesRadio`, `experienciaDeHoje`, `primeira` | regras locais |
| `ia` | `disponivel`, `perguntar(agente, mensagem, historico, sinal)`, `conferir(resposta)` | **sem servidor** |
| `voz` | `ouvir`, `parar`, `falar`, `calar` | navegador |
| `metricas` | `registrar(evento, props)`, `resumo` | contagens no aparelho |
| `compartilhar` | `link(rota, campanha)`, `whatsapp`, `abrir`, `capturarOrigem`, `origem` | navegador |
| `indicacoes` | `ativo`, `regras`, `comissao`, `meuCodigo` (null) | **inativo** |
| `pedir(url, opções)` | JSON com limite de tempo, novas tentativas só para falha de rede, 429 e 5xx, cancelamento | — |

### 2.3 Rotas

`#/boas-vindas`, `#/conheca`, `#/comecar`, `#/entrar`, `#/criar-conta`, `#/privacidade` · `#/inicio`, `#/radio`, `#/buscar` · `#/explorar`, `#/mundo/<interior|exterior>`, `#/categoria/<id>`, `#/experiencia/<id>`, `#/jornadas`, `#/jornada/<id>`, `#/sintonias`, `#/respirar` · `#/guia` · `#/manual`, `#/manual/<seção>` · `#/perfil`, `#/perfil/<seção>`, `#/lista/<id>` · `#/ouvindo` (tocador).

Endereços antigos continuam funcionando: `#/universo/<id>` e `#/area/<id>` levam à categoria; `#/espaco/<seção>` leva ao perfil.

Páginas públicas (abrem sem ter passado pela entrada, para links compartilhados): entrada, conheça, começar, entrar, criar conta, privacidade, categoria, universo, experiência e jornada. As demais exigem o perfil de visitante ativo.

Rotas por `#` funcionam no GitHub Pages sem erro 404, inclusive ao atualizar a página e ao abrir um link direto. Limite: os metadados de compartilhamento (título e imagem do WhatsApp) são os mesmos para todas as páginas; ver `GROWTH.md`.

## 3. Diagnóstico da versão 2.3 (antes desta etapa)

| Achado | O que foi feito |
|---|---|
| Nome da marca espalhado (`index.html`, manifesto, textos) | `js/core/marca.js` + `ferramentas/aplicar-marca.js` |
| Dois arquivos gigantes (`telas.js`, `app.js`) com todas as telas e um único `switch` de ações | Oito domínios; telas por área; registro de rotas, ações e formulários |
| Catálogo organizado em 12 "universos" e 9 "áreas" que não correspondiam à proposta (Conheça-se / Descubra o mundo) | Dois mundos e 37 categorias, com sinônimos e imagem; os conteúdos e links antigos foram mantidos |
| Sem sessão: não havia como sair | Sessão do perfil de visitante, com Entrar e Sair de verdade |
| Sem telas de conta | Entrar e Criar conta com validação e contrato do serviço, honestas sobre a indisponibilidade |
| Imagens: só 9 recortes de baixa resolução | Registro único de imagens, ferramenta de produção WebP e manifesto com as 52 imagens necessárias |
| Tocador sem anterior/próxima, volume e 2x | Acrescentados |
| Textos fixos espalhados | `SOMA.t` em todas as telas novas, com extração automática para tradução |
| Pasta `js/audio/` colidia com a regra de áudio do service worker (achado pelos testes) | Regra restrita à pasta `audio/` da raiz |

## 4. Arquitetura futura (planejada)

```mermaid
flowchart LR
  subgraph Canais
    W[Web / PWA] --- WA[WhatsApp oficial] --- AND[Android] --- IOS[iOS]
  end
  CDN[CDN: telas, imagens e áudio]
  GW[Entrada da API<br>limite de requisições]
  subgraph Nucleo[Camada central de serviços]
    AUT[Identidade e sessões] --- CAT[Catálogo e base de conhecimento] --- PROG[Progresso, Manual cifrado]
    REC[Recomendações] --- GUIA[Guia] --- ASS[Endereço temporário de áudio]
    PLA[Planos e permissões] --- IND[Indicações e comissões]
  end
  subgraph IA[Inteligência - privado]
    ADP[Adaptador de modelos] --- AG[Agentes: guia, pesquisador, curador, roteirista, revisor...]
  end
  DB[(PostgreSQL)] --- OBJ[(Armazenamento de áudio)] --- FILA[[Filas]] --- MON[Observabilidade]
  Canais --> CDN & GW --> Nucleo --> DB
  GUIA & REC --> IA
  ASS --> OBJ
```

- Uma só camada de serviços para todos os canais; os canais só mostram.
- Servidor sem memória própria (sessão em token), para crescer na horizontal.
- Áudio e imagem fora do servidor de aplicação, atrás de CDN.
- Regras comerciais (Premium, comissões) e de acesso conferidas no servidor.
- A IA consulta a base curada; o app recebe respostas no formato que já confere hoje.

As rotas previstas da API, o modelo de dados (PostgreSQL) e a migração dos dados do aparelho para uma conta estão no `CONTENT-SCHEMA.md` (dados), no `SECURITY.md` (conta) e no `SCALABILITY.md` (infraestrutura).

## 5. Internacionalização

- Todos os textos das telas passam por `SOMA.t`. Mensagens de sistema e ajudas faladas têm chave em `dados/textos.pt-BR.js`; os demais usam o próprio texto em português como chave de origem.
- `node ferramentas/extrair-textos.js` gera `docs/textos-para-traducao.json` (hoje, cerca de 550 textos).
- Outro idioma = `dados/textos.<idioma>.js` com `SOMA.TRADUCOES['<idioma>']`. Datas e moedas usam `Intl` (`SOMA.formatar`).
- Catálogo e conteúdos já têm `idioma`. Imagens, exemplos e vozes poderão variar por cultura (campo previsto em `CONTENT-SCHEMA.md`).
- Os nomes das categorias e títulos dos conteúdos ainda estão no catálogo em português (traduzir o catálogo é parte da etapa de idiomas).
- Telefone com código do país (6 países na lista inicial).

## 6. Decisões registradas

**Decisões da 2.5**

- Formulários de criar conta e de entrar com telefone **escondidos**: não havia autenticação real. A rota `#/criar-conta` leva a "Acessar meu perfil". O contrato de autenticação continua pronto em `js/account/`.
- "Sons para relaxar" é uma **coleção** fora das categorias de conhecimento, para não apresentar relaxamento como aula.
- Imagens provisórias **recortadas dos mockups no tamanho original**, sem ampliação, marcadas como provisórias em `dados/imagens.js`. Componentes novos (banner, pôster, carrossel) em `js/experience/ui.js`.

| Nº | Decisão | Motivo |
|---|---|---|
| 1 | Manter JavaScript puro, sem framework | Funciona, é leve, custo zero; migrar não traz ganho agora |
| 2 | Oito domínios em pastas, sem empacotador | Separação clara sem aumentar a complexidade; o custo é ~40 pedidos na primeira visita, mitigado pelo cache |
| 3 | Sessão local de visitante com Sair real | A especificação pede logout funcional; sem servidor, a sessão é do aparelho |
| 4 | Formulários de conta funcionais na validação, sem envio | Mostrar como será, sem fingir; nada é enviado nem guardado |
| 5 | Meu Manual só na memória por padrão | Registros podem ser íntimos; gravar no aparelho é escolha explícita da pessoa |
| 6 | Tema escuro como padrão para quem chega | A identidade valoriza as imagens no fundo escuro; claro e "igual ao celular" continuam disponíveis e quem já tinha escolhido mantém a escolha |
| 7 | Preços não aparecem (`exibirPrecos: false`) | Não há cobrança; mostrar preço de algo que não se pode comprar confunde |
| 8 | Cartão provisório (cor + ícone) onde falta foto | Não há ferramenta de geração de imagens nesta máquina; o manifesto descreve cada foto que falta |
| 9 | Rádio usa só conteúdos publicados | Nada de reprodução fictícia |
| 10 | Página de entrada sem a demonstração de áudio da 2.3 | A demonstração era uma música, não representa a nova proposta; os cartões de demonstração dizem "Em breve" |
