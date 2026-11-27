# SOMA — Arquitetura

Versão 2.3.0 · 27/11/2026

Este documento separa **o que existe e funciona hoje** do **que está planejado**. Onde aparece "futuro" ou "planejado", nada foi construído nem contratado.

Legenda usada em todos os documentos:

| Situação | Significado |
|---|---|
| **Implementado e testado** | Está no app e foi verificado (ver `TEST-REPORT.md`) |
| **Implementado, não testado** | Está no código, mas depende de algo que ainda não existe para ser verificado |
| **Preparado** | O lugar está pronto na arquitetura; falta construir a outra ponta |
| **Planejado** | Só no papel |

---

## 1. Princípio

Começar simples, mas nascer preparado para crescer. O SOMA é hoje um site estático (HTML, CSS e JavaScript puro, sem framework, sem etapa de compilação e sem servidor), publicado no GitHub Pages e instalável como aplicativo (PWA). Não há dependência externa em tempo de execução: fonte, ícones, imagens e áudios são servidos do próprio site.

Duas áreas, com fronteira clara:

- **Engenharia SOMA** (este repositório): interface, navegação, player, armazenamento, segurança, distribuição, integrações.
- **Inteligência SOMA** (etapa futura, fora deste repositório público): metodologia, roteiros, regras de personalização, agente, experiências sonoras. Entra no app por três portas já definidas: o catálogo, o serviço de recomendações e o serviço do guia.

## 2. Arquitetura atual (implementada e testada)

```mermaid
flowchart TD
  subgraph Interface
    T[js/telas.js<br>desenha as telas]
    A[js/app.js<br>rotas, ações, player na tela]
    CSS[css/soma.css<br>design system]
  end
  subgraph Servicos[Camada de serviços — js/servicos.js]
    SC[catálogo]
    SA[áudios]
    SU[usuário e preferências]
    SH[histórico, favoritos,<br>jornadas, listas]
    SR[recomendações]
    SE[eventos técnicos]
    SP[pedir — rede com limite<br>de tempo e novas tentativas]
  end
  subgraph Motores
    P[js/audio.js<br>player único]
    G[js/guia.js<br>guia por regras]
    S[js/som.js<br>sons gerados]
  end
  subgraph Dados
    CAT[dados/catalogo.js]
    TXT[dados/textos.pt-BR.js]
    LS[(localStorage<br>js/estado.js)]
    MP3[(audio/*.mp3)]
    SW[sw.js<br>cache e downloads]
  end
  T --> Servicos
  A --> Servicos
  A --> P
  A --> G
  P --> SA
  P --> SH
  G --> SC
  SC --> CAT
  SU --> LS
  SH --> LS
  SA --> MP3
  T --> TXT
```

### 2.1 Módulos

| Módulo conceitual | Onde está hoje | Observação |
|---|---|---|
| Core / Configurações | `js/config.js` | Marca, versão, guia, mídia, acesso, autenticação, monitoramento |
| Textos (internacionalização) | `dados/textos.pt-BR.js` | `SOMA.t('chave')`. Parcial: ver seção 2.5 |
| Design system | `css/soma.css`, `js/icones.js` | Tokens de cor, tipografia e espaçamento. Ver `DESIGN-SYSTEM.md` |
| Interface | `js/telas.js` | Cada função devolve o HTML de uma tela. Não guarda nem altera dados |
| Navegação | `js/app.js` (rotas `#/...`) | Endereços validados antes de usar |
| Catálogo | `dados/catalogo.js` + `servicos.catalogo` | Ver `CONTENT-SCHEMA.md` |
| Player | `js/audio.js` + `servicos.audios` | Um único elemento de áudio no app inteiro |
| Jornadas, histórico, favoritos, listas | `servicos.jornadas`, `.historico`, `.favoritos`, `.listas` | Regras num lugar só |
| Recomendações | `servicos.recomendacoes` | Regras simples de demonstração |
| Perfis / Autenticação | `servicos.usuario` | Só local (nome + trava de 4 números). Conta real: planejada |
| Integrações | `servicos.pedir`, `js/guia.js` (modo `api`) | Preparadas; nenhum servidor existe |
| Segurança | política no `index.html`, validações nos serviços | Ver `SECURITY.md` |
| Monitoramento | `servicos.eventos` | Só na memória do aparelho; nada é enviado |
| Persistência | `js/estado.js` | Adaptador de armazenamento local |
| Funcionamento sem internet | `sw.js` | Telas em cache; áudio só quando a pessoa baixa |

Ordem de carga (cada arquivo só depende dos anteriores; não há dependência circular):
`aparencia → config → textos → icones → catalogo → estado → servicos → som → audio → guia → telas → app`.

### 2.2 Regra de leitura e escrita

- **Ler:** as telas chamam os serviços (`catalogo.exp(id)`, `favoritos.tem(id)`...) ou leem o `servicos.retrato()`, que é a fotografia dos dados da pessoa.
- **Escrever:** toda alteração passa por um método de serviço (`favoritos.alternar`, `usuario.definirNome`, `listas.criar`...). Nenhuma tela grava direto no armazenamento.

Com isso, trocar o armazenamento local por uma API muda `js/estado.js` e `js/servicos.js`, e não as telas.

### 2.3 Contratos dos serviços (versão 1)

Cada serviço tem `contrato: 1`. Mudança incompatível sobe esse número.

| Serviço | Principais operações | Origem hoje |
|---|---|---|
| `catalogo` | `exp`, `jornada`, `universo`, `necessidade`, `area`, `pilar`, `todas`, `disponiveis`, `doUniverso`, `daNecessidade`, `daArea`, `doPilar`, `intencoes`, `buscar`, `pagina`, `validar`, `importar` | arquivo local |
| `audios` | `endereco(exp)`, `resolver(exp)` → `{ url }`, `baixavel(exp)` | arquivo local |
| `usuario` | `perfil`, `definirNome`, `alternarObjetivo`, `definirFoto`, `definirProtecao`, `exportar`, `apagarTudo` | aparelho |
| `preferencias` | `obter`, `definir` | aparelho |
| `favoritos` | `lista`, `tem`, `alternar` | aparelho |
| `historico` | `registrarInicio`, `posicao`, `guardarPosicao`, `concluir`, `somarEscuta`, `limpar` | aparelho |
| `jornadas` | `iniciar`, `progresso`, `resumo` | aparelho |
| `listas`, `misturas` | `criar`, `renomear`, `apagar`, `alternarItem`... | aparelho |
| `recomendacoes` | `parteDoDia`, `experienciaDeHoje`, `primeira`, `montarMomento`, `duracoesMomento`, `jornadaSugerida` | regras locais |
| `eventos` | `registrar(tipo, dados)`, `recentes()` | memória |
| `pedir(url, opções)` | JSON com limite de tempo, novas tentativas só para falha de rede, 429 e 5xx, e erro com `tipo` | — |

### 2.4 Tratamento de falhas (implementado e testado)

- **Áudio:** se o arquivo falha ao carregar ou no meio da reprodução, o player tenta de novo sozinho até duas vezes, do ponto onde estava. Depois mostra uma mensagem em linguagem simples, e o botão de reproduzir serve para tentar outra vez. Cada falha vira um evento técnico.
- **Rede:** `pedir` aplica limite de tempo e espera crescente entre as tentativas (0,6 s, 1,2 s). Pedidos que alteram dados não são repetidos sozinhos.
- **Tela:** um erro ao desenhar uma tela não derruba o app; aparece uma página simples com o caminho de volta.
- **Dados locais corrompidos:** tipos inesperados são consertados na abertura.
- **Sem internet:** o app abre pelo cache; só tocam os áudios que a pessoa baixou, e os outros avisam o motivo.

### 2.5 Internacionalização (parcial)

Estão centralizados em `dados/textos.pt-BR.js`: navegação, página inicial, mensagens do player e avisos de erro. Os textos das demais telas ainda estão dentro de `js/telas.js` e `js/app.js`. A migração do restante está no `ROADMAP.md`. O catálogo já tem `idioma` no conjunto e em cada conteúdo. Tudo é UTF-8.

## 3. Auditoria da versão 2.2 e o que mudou

| Ponto analisado | Achado | Situação na 2.3 |
|---|---|---|
| Acoplamento interface × dados | Telas liam o catálogo e gravavam direto no armazenamento | **Resolvido**: camada de serviços |
| Regras de negócio nas telas | Sugestão do dia, primeira recomendação e "Meu momento" estavam em `telas.js` | **Resolvido**: `servicos.recomendacoes` |
| Player preso a arquivos do site | `el.src = caminho` direto do catálogo | **Resolvido**: `servicos.audios.resolver` |
| Carga de áudio | Áudios só carregam sob demanda; nenhum é baixado ao abrir | **Confirmado** (medido: 0 pedidos de MP3 na abertura) |
| Segurança da página | Sem política de segurança; havia código escrito direto no `index.html` | **Resolvido**: política restritiva |
| Endereços (`#/...`) | Parâmetros usados sem validação; um `%` malformado gerava erro | **Resolvido** |
| Resposta do guia futuro | Links vindos do servidor não eram validados | **Resolvido** |
| Catálogo | Um só eixo (universo) mais necessidades; sem área, pilar, idioma, status, direitos | **Resolvido**: esquema 2 |
| Textos | Espalhados pelos componentes | **Parcial** |
| Tamanho dos arquivos | `telas.js` e `app.js` são grandes (cerca de 600 linhas cada) | **Mantido** de propósito: dividir agora seria reconstruir sem ganho. Dividir por tela quando o próximo bloco de funções entrar |
| Áudios dentro do repositório | 33 MB dos 38 MB do repositório são MP3 | **Pendente**: ver `SCALABILITY.md` |
| Testes | Só manuais | **Resolvido em parte**: varredura automática (fora do repositório) |
| Estilos em linha | As capas usam `style="--cor:..."` | **Pendente**: obriga a manter `'unsafe-inline'` só para estilos |
| Service worker | Guarda cada resposta do próprio site; versão por nome de cache | **Adequado** para o tamanho atual |
| Manifesto PWA | Completo (ícones, cores, escopo) | Cores atualizadas |

## 4. Arquitetura futura (planejada — nada disto existe)

```mermaid
flowchart LR
  subgraph Canais
    W[Web / PWA]
    WA[WhatsApp<br>plataforma oficial]
    AND[Android]
    IOS[iOS]
  end
  subgraph Borda
    CDN[CDN<br>telas e áudios]
    GW[Entrada da API<br>limite de requisições]
  end
  subgraph Nucleo[Camada central de serviços — servidor próprio]
    AUT[Identidade e sessões]
    CATS[Catálogo]
    PROG[Histórico, favoritos,<br>jornadas, preferências]
    REC[Recomendações]
    GUIA[Guia]
    ASS[Assinatura de<br>endereços de áudio]
    PERM[Permissões e planos]
  end
  subgraph Inteligencia[Inteligência SOMA — privada]
    MET[Metodologia e regras]
    ADP[Adaptador de modelos de IA]
  end
  DB[(PostgreSQL)]
  OBJ[(Armazenamento de áudio)]
  FILA[[Fila de tarefas]]
  MON[Monitoramento]
  W & AND & IOS --> CDN
  W & AND & IOS --> GW
  WA --> GW
  GW --> Nucleo
  Nucleo --> DB
  ASS --> OBJ
  CDN --> OBJ
  GUIA --> Inteligencia
  REC --> Inteligencia
  Nucleo --> FILA
  Nucleo --> MON
```

Pontos centrais do desenho:

1. **Uma só camada de serviços para todos os canais.** As regras (o que recomendar, o que é Premium, quando uma jornada termina) ficam no servidor. Web, WhatsApp, Android e iOS são só formas de mostrar. Os serviços que hoje existem no navegador (`js/servicos.js`) são o esboço dessa camada: os nomes das operações foram escolhidos para virar rotas.
2. **Servidor sem memória própria.** Sessão em token; qualquer instância atende qualquer pedido. É o que permite crescer na horizontal.
3. **Áudio fora do servidor de aplicação.** Arquivos num armazenamento de objetos com CDN na frente; o servidor só entrega um endereço temporário quando o conteúdo é restrito.
4. **Patrimônio intelectual no servidor.** Metodologia, instruções da IA, regras de recomendação, regras comerciais, chaves e conteúdos inéditos nunca vão para o navegador (ver `SECURITY.md`).
5. **Independência de fornecedor de IA.** O guia fala com um adaptador interno, não com um fornecedor: entrada e saída no formato do SOMA (o mesmo que o app já espera), com versão das instruções, limite de uso por pessoa, registro de custo e resposta de reserva (as regras locais) quando o fornecedor falha.

### 4.1 Como cada serviço local vira uma rota (planejado)

| Serviço hoje | Rota futura (ilustrativa) |
|---|---|
| `catalogo.*` | `GET /v1/catalogo?idioma=&pagina=`, `GET /v1/conteudos/{id}` |
| `audios.resolver` | `GET /v1/conteudos/{id}/audio` → endereço temporário |
| `usuario.*`, `preferencias.*` | `GET/PATCH /v1/eu` |
| `favoritos.*` | `PUT/DELETE /v1/eu/favoritos/{id}` |
| `historico.*` | `POST /v1/eu/escutas` (posição, conclusão) |
| `jornadas.*` | `GET/PUT /v1/eu/jornadas/{id}` |
| `recomendacoes.*` | `GET /v1/eu/recomendacoes?momento=` |
| guia | `POST /v1/guia` → `{ mensagens, opcoes }` (formato já aceito pelo app) |
| `usuario.exportar` / `apagarTudo` | `GET /v1/eu/dados`, `DELETE /v1/eu` |

Essas rotas **não existem**. A tabela registra a intenção, para o desenho do servidor partir do que o app já usa.

### 4.2 Migração dos dados do aparelho para uma conta (planejado)

1. A pessoa cria a conta (telefone verificado) e o app pergunta: "Quer levar para a sua conta o que está guardado neste aparelho?".
2. Com o "sim", o app envia o mesmo pacote de `usuario.exportar()` (já existe e é testado). O servidor mescla por identificador de conteúdo: favoritos e listas se somam; em posição e conclusão, vale o registro mais recente.
3. A cópia local continua funcionando como cache para uso sem internet.
4. Com o "não", nada é enviado; o aparelho segue como está.

### 4.3 Banco de dados futuro (modelo conceitual, compatível com PostgreSQL)

Identificadores estáveis: `uuid` para pessoas e registros; os conteúdos mantêm o `id` textual do catálogo (já usado em links).

| Entidade | Campos principais | Relações e índices |
|---|---|---|
| `usuarios` | id, telefone verificado (único), criado em, situação | índice único no telefone |
| `perfis` | usuario_id, nome, idioma, fuso | 1:1 com usuário |
| `preferencias` | usuario_id, tamanho do texto, tema, objetivos | 1:1 |
| `consentimentos` | usuario_id, finalidade, versão do texto, aceito em, revogado em | histórico; índice (usuario_id, finalidade) |
| `conteudos` | id, versão, status, idioma, título, descrição, formato, duração, nível de acesso, direitos, autor | índice (status, idioma) |
| `categorias` (universos, áreas, necessidades) | id, tipo, nome | N:N com conteúdos por `conteudo_categoria` |
| `pilares` | id, nome, explicação | N:N com conteúdos (principal/complementar) |
| `pensadores` | id, nome, período | N:N com conteúdos |
| `arquivos_de_audio` | conteudo_id, idioma, narrador, qualidade, chave no armazenamento, bytes | índice (conteudo_id, idioma) |
| `jornadas`, `etapas_de_jornada` | id, nome; jornada_id, ordem, conteudo_id | índice (jornada_id, ordem) |
| `escutas` (histórico) | usuario_id, conteudo_id, iniciado em, posição, segundos ouvidos | índice (usuario_id, iniciado em desc); partição por mês quando crescer |
| `progresso` | usuario_id, conteudo_id, concluído em | chave (usuario_id, conteudo_id) |
| `favoritos` | usuario_id, conteudo_id, criado em | chave composta |
| `listas`, `itens_de_lista` | do usuário, com ordem | |
| `recomendacoes` | usuario_id, conteudo_id, motivo, versão da regra, gerada em | para auditar a personalização |
| `assinaturas` | usuario_id, plano, situação, período | futuro |
| `permissoes` | papel (visitante, gratuito, premium, administrador) × recurso | conferidas no servidor |
| `eventos_tecnicos` | tipo, versão do app, quando, dados técnicos | **sem** identificação pessoal; retenção curta |

Listas sempre paginadas por cursor. Dados sensíveis (o que a pessoa conta ao guia) em tabela separada, com acesso restrito e retenção definida — ou não guardados, que é a opção atual.

## 5. Decisões técnicas registradas

| Nº | Decisão | Motivo |
|---|---|---|
| 1 | Manter site estático, sem framework e sem compilação | Funciona, é leve, custo zero; não há justificativa técnica para reconstruir |
| 2 | Criar a camada de serviços no navegador antes de existir servidor | Desacopla as telas da origem dos dados e define os contratos |
| 3 | Leitura por "retrato", escrita por serviço | Diminui o risco de reescrever as telas; a migração para API troca só a origem do retrato |
| 4 | Não criar arquivos vazios para "parecer" modular | A especificação pede adaptar à tecnologia existente |
| 5 | Política de segurança por `<meta>` | O GitHub Pages não permite configurar cabeçalhos |
| 6 | Player em tela cheia sempre no tom profundo | Identidade "A Jornada Interior" sem tirar o modo claro de quem precisa dele |
| 7 | Pilar de cada conteúdo fica vazio até a metodologia classificar | Classificar agora seria inventar a metodologia |
| 8 | Opção da página inicial sem áudio aparece como "Em preparação" | Honestidade com a pessoa; não esconder o que vem |
| 9 | Eventos técnicos só na memória | Sem servidor, enviar para terceiros seria coleta sem necessidade |
| 10 | Documentos técnicos no repositório; custos e riscos de negócio fora dele | O repositório é público |
