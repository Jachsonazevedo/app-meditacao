# Design system

Versão 2.5.0 · Direção artística: **SOMA CINEMATIC EXPERIENCE** — "O fundo é o palco. As imagens são as protagonistas. O conhecimento é a experiência."

Tudo o que é visual sai de `css/soma.css`, em tokens (o bloco "2.5 - SOMA CINEMATIC EXPERIENCE", no fim do arquivo, prevalece sobre os anteriores). Nas áreas de descoberta, cerca de 75% da tela é imagem.

## 1. Paleta oficial

| Papel | Cor |
|---|---|
| Fundo principal | `#0B1117` |
| Fundo secundário | `#101B2D` |
| Superfícies | `#151B24` |
| Superfícies elevadas | `#202936` |
| Ouro principal (ação) | `#FFB82E` |
| Ouro luminoso | `#FFD36B` |
| Vermelho emocional | `#FF304F` |
| Azul elétrico | `#168FFF` |
| Verde vitalidade | `#20C997` |
| Violeta descoberta | `#9568F5` |
| Branco principal | `#F7F8FA` |
| Texto secundário | `#B8C2D0` |
| Bordas discretas | `#303947` |

O tema escuro cinematográfico é o padrão para quem chega. O claro e o "igual ao do celular" continuam disponíveis, e a escolha salva é respeitada. O ouro é a assinatura e a cor de ação; vermelho, azul, verde e violeta ficam nas imagens e nas diferenciações.

Contraste (WCAG 2.2 AA, calculado pela fórmula de luminância): branco sobre o fundo ≈ 18:1; texto secundário sobre o fundo ≈ 10:1; texto escuro sobre o botão ouro ≈ 11:1; ouro luminoso sobre o fundo ≈ 13:1.

## 1.1 Componentes da 2.5 (`js/experience/ui.js`)

| Componente | Função | Proporção |
|---|---|---|
| `banner()` — HeroBanner | Imagem dominante, degradê localizado, título, texto e botões em HTML real (nunca texto dentro da imagem). No celular o texto fica embaixo; no computador, à esquerda | 16:9 (computador ≈ 2,4:1) |
| `cartaoAssunto()` — CategoryCard | Foto com o nome sobre um degradê; nomes longos usam letra menor em vez de hífen | 4:3 |
| `poster()` / `posterJornada()` — ContentPoster | Capa vertical com título, duração ou etapas e progresso real; botão de tocar só quando há áudio | 2:3 |
| `carrossel()` | Lista horizontal rolável, com setas no computador, sem rotação automática | — |
| Busca com microfone | Campo arredondado com o microfone dourado dentro | — |
| Imagem provisória ausente | Degradê na cor do assunto, sem desenho no lugar da foto | — |

## 2. Papéis de cor (tokens)

`--fundo`, `--superficie`, `--superficie-2`, `--texto`, `--titulo`, `--texto2`, `--primaria`/`--primaria-texto`, `--acao`/`--acao-texto` (dourado), `--primaria-forte` (links), `--salvia`, `--borda`, `--borda-forte` (bordas de campos, 3:1), `--sup-verde`, `--sup-dourada`/`--texto-dourado` ("Em preparação"), `--erro`, `--sucesso`, `--cabecalho`, `--mini-fundo`, `--foco`, `--marca-ponto`. Valores dos dois temas no começo de `css/soma.css`.

### Contraste (WCAG 2.2 AA: 4,5 texto; 3 para bordas de controle e foco)

Pares medidos (seleção; a lista completa da 2.3 continua válida):

| Par | Contraste |
|---|---|
| Texto / fundo, nos dois temas | 14,74 |
| Texto secundário `#B8C8C8` / abissal | 9,72 |
| Texto secundário / superfície 2 `#294550` | 5,89 |
| Texto `#101F28` / botão dourado | 8,20 |
| Dourado / petróleo | 6,35 |
| Dourado escuro `#7A5A20` / branco quente (destaques no claro) | 5,56 |
| Selo "Em preparação" no escuro | 8,45 |
| Borda de campo `#7A9698` / superfície 2 | 3,22 |
| Branco / cor da categoria Dinheiro (`#7A6A2E`, pior caso dos cartões provisórios) | 4,68 |

## 3. Tipografia

Atkinson Hyperlegible Next (400, 600, 700), arquivos locais. Texto principal 18 px; títulos de página 30 px; pergunta do início 30 px; nome do assunto nos cartões 19 px; apoio 16 px; selos e abas 15 px. Nada abaixo de 15 px (exceção: o "15" dentro dos ícones de avançar/voltar, que têm rótulo falado). Tamanhos 100/115/130/150% no app; a partir de 130%, grades com menos colunas e botões empilhados.

## 4. Espaço, forma e tamanhos

- Espaços: 4, 8, 12, 16, 24, 32, 48 px (`--e1` a `--e7`).
- Cantos: 16 px cartões; 22 px cartões de assunto e destaques; 14 px botões.
- Área de toque mínima 48 px (`--toque`); botões 52 px (`--botao-h`); botão de conversão 58 px; microfone 112 px; tocar 80 px.
- Sombras: `--sombra` (cartões), `--sombra-forte` (microfone, elementos flutuantes).
- Breakpoints usados: 360, 390, 600, 700, 900, 960 (barra lateral), 1200 px.
- Estados: normal, hover (borda sálvia / leve elevação), foco (contorno 3 px), pressionado (`aria-pressed`, com ✓ nos filtros), desabilitado (opacidade e cursor), carregando (anel girando), indisponível (borda tracejada, "ainda não disponível").

## 5. Componentes

| Componente | Classe | Regra |
|---|---|---|
| Cartão de assunto | `.cartao-assunto` (+ `.grande`) | Foto 4:3 (16:9 no grande) + nome de 1 a 3 palavras + informação curta; a foto apresenta o assunto |
| Cartão provisório de imagem | `.foto-provisoria` | Cor + ícone do assunto enquanto a foto não existe; nunca figura inventada |
| Grade de assuntos | `.grade-assuntos` | 2 colunas no celular, mais no computador; 1 coluna em telas estreitas ou letra grande |
| Botão principal | `.botao-primario`; conversão `.botao-conversao` (dourado) | Um por bloco |
| Microfone | `.botao-microfone` | "Toque e fale"; vermelho enquanto ouve |
| Ajuda sonora | `.botao-ajuda` | "Ajuda" com ícone de alto-falante, nas telas essenciais |
| Aviso | `.aviso`, `.aviso-breve` | Ícone + título + explicação; dourado para "em preparação" |
| Rádio | `.radio` | Foto do rádio, tempos em botões; tempos sem conteúdo aparecem tracejados |
| Tocador | `#player`, `#mini` | Anterior, −15, tocar, +15, próxima; volume onde o aparelho deixa |
| Navegação | `.nav-celular` (4 abas), `.nav-lateral` (9 destinos, recolhível) | Texto + ícone + estado ativo |
| Folha | `#folha` | Caixa que sobe de baixo; Esc fecha e devolve o foco |
| Registro do Manual | `.registro` | Assunto, data, texto, editar e excluir |
| Plano | `.plano` | Nome, selo de situação, benefícios; preço só quando a cobrança existir |

Ícones funcionais: Lucide (casa, lupa, microfone, pessoa...). Imagens de assunto: sempre fotografias (ver `IMAGE-MANIFEST.md`).

## 6. Linguagem

Simples, direta, humana, respeitosa, não infantil. Frases curtas, verbo no presente, primeira pessoa nas escolhas ("Quero dormir melhor"). Dizer o que aconteceu e o que fazer. Sem jargão (arquétipo, metacognição, frequência vibracional...). "Meditação" não é categoria da marca. Nada de promessa de cura ou de ganho. Ver também `ACCESSIBILITY.md`.
