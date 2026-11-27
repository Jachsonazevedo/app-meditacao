# SOMA — Design system

Versão 2.3.0 · 27/11/2026 · Conceito visual: **A Jornada Interior**

Tudo o que é visual sai de `css/soma.css`. As telas usam classes e "papéis" de cor; nenhuma tela define cor própria (a exceção são as cores de categoria, que vêm do catálogo).

## 1. Paleta institucional

| Nome | Cor | Uso |
|---|---|---|
| Azul profundo | `#101F28` | Fundo do modo noturno, texto do modo claro, mini player |
| Verde floresta | `#132F29` | Cabeçalho, botão principal do modo claro |
| Petróleo mineral | `#1D343D` | Cartões no modo noturno, bloco de descanso |
| Dourado | `#CFB17C` | Destaque: saudação, ícones sobre fundo escuro, botão principal no modo noturno |
| Verde serenidade | `#86AE9C` | Apoio no modo noturno (bordas ativas, ícones) |
| Marfim | `#F2F0E8` | Fundo do modo claro, texto do modo noturno |
| Névoa | `#B8C8C8` | Texto secundário **sobre fundo escuro** |

O dourado e o verde serenidade são claros demais para texto sobre marfim ou branco. No modo claro, entram só como detalhe; os tons derivados abaixo cumprem o papel de texto e borda.

## 2. Papéis de cor

| Papel | Modo claro | Modo noturno |
|---|---|---|
| `--fundo` | `#F2F0E8` | `#101F28` |
| `--superficie` (cartões) | `#FFFFFF` | `#1D343D` |
| `--texto`, `--titulo` | `#101F28` | `#F2F0E8` |
| `--texto2` (secundário) | `#465A5E` | `#B8C8C8` |
| `--primaria` / `--primaria-texto` | `#132F29` / `#F2F0E8` | `#CFB17C` / `#101F28` |
| `--primaria-forte` (links) | `#132F29` | `#E2CDA3` |
| `--salvia` (borda ativa, ícone) | `#3F7566` | `#86AE9C` |
| `--borda` / `--borda-forte` | `#DAD9CE` / `#6F8286` | `#2D4A54` / `#7A9698` |
| `--sup-verde` (fundo suave) | `#E2EBE5` | `#24463F` |
| `--sup-dourada` / `--texto-dourado` ("Em preparação") | `#F3EAD6` / `#5F4720` | `#3B3524` / `#E7D5AF` |
| `--erro` | `#A33232` | `#F2A6A6` |
| `--sucesso` | `#28634A` | `#8FD0AE` |
| `--foco` (contorno do teclado) | `#132F29` | `#CFB17C` |

**Três modos:** Claro, Noturno e "Igual ao do celular". O padrão continua sendo o claro. O **player em tela cheia usa sempre o tom profundo**, nos dois modos: é o momento de mergulho, e o contraste é alto.

### Contraste medido (WCAG 2.2, nível AA)

Mínimos: 4,5:1 para texto; 3:1 para bordas de controles e contorno de foco. Todos os 40 pares usados foram calculados e passaram. Os mais apertados:

| Par | Contraste | Mínimo |
|---|---|---|
| Borda de campos e botões sobre marfim (`#6F8286` / `#F2F0E8`) | 3,53 | 3 |
| Borda de campos sobre cartão noturno (`#7A9698` / `#1D343D`) | 4,12 | 3 |
| Texto secundário sobre fundo suave, modo claro (`#465A5E` / `#E2EBE5`) | 5,98 | 4,5 |
| Texto secundário no mini player noturno (`#B8C8C8` / `#2A4A55`) | 5,49 | 4,5 |
| Selo "Ouvida" (`#28634A` / `#E2EBE5`) | 5,80 | 4,5 |
| Texto principal, nos dois modos | 14,74 | 4,5 |

As cores de categoria (uma por universo e por necessidade) nunca carregam texto: aparecem em ícones grandes e faixas, sempre junto do nome escrito.

## 3. Tipografia

Fonte: **Atkinson Hyperlegible Next** (400, 600, 700), criada pelo Braille Institute para facilitar a leitura. Arquivos locais.

| Uso | Tamanho | Peso |
|---|---|---|
| Texto principal | 18 px (`1.125rem`) | 400 |
| Título de página | 30 px | 700 |
| Pergunta da página inicial | 32 px | 700 |
| Título de seção | 24 px | 700 |
| Título de cartão | 20 px | 600 |
| Texto de apoio, informações de um item | 16 px | 400 |
| Selos, rótulos da navegação, legenda do mini player | 15 px | 600 |

Nenhum texto fica abaixo de 15 px no tamanho normal (com uma exceção: o número "15" desenhado dentro dos ícones de voltar e avançar, que tem rótulo falado). Entrelinha de 1,5 no texto corrido.

**Tamanho do texto** (em Meu Espaço → Acessibilidade): Normal (100%), Grande (115%), Extragrande (130%) e **Máximo (150%)**, novo nesta versão. O app também respeita o zoom e o tamanho de letra do aparelho. A partir de 130%, as grades viram coluna única e os botões lado a lado passam a ficar empilhados.

## 4. Espaço e forma

- Espaçamentos: 4, 8, 12, 16, 24, 32 px (`--e1` a `--e6`).
- Cantos: 16 px em cartões, 14 px em botões, círculo em ícones de ação.
- Margem lateral: 16 px (20 px a partir de 390 px; 40 px no computador).
- Largura do conteúdo: 760 px (1040 px no computador, com navegação lateral a partir de 960 px).

## 5. Componentes

| Componente | Classe | Regra |
|---|---|---|
| Botão principal | `.botao.botao-primario` | Um por bloco. Altura mínima 52 px |
| Botão secundário / terciário | `.botao-secundario`, `.botao-terciario` | |
| Botão de ícone | `.botao-icone` | 48 × 48 px, **sempre com nome falado** (`aria-label`) |
| Filtro | `.chip` | 48 px de altura; quando ativo, muda de cor **e** ganha "✓" |
| Cartão | `.cartao` | Fundo de superfície, borda e sombra leve |
| Opção da página inicial | `.int` | Ícone, frase na primeira pessoa e, se for o caso, o selo "Em preparação" |
| Pilar | `.pilar` | Nome sempre acompanhado da explicação simples |
| Item de lista | `.item` | Capa, título, informações e botão de ouvir |
| Selo | `.selo-prep`, `.selo-ok` | Texto com ícone; nunca só cor |
| Capa | `.capa` | Imagem do conteúdo ou desenho com o ícone e a cor do universo |
| Player | `#player`, `#mini` | Controles de 60 a 80 px |
| Folha | `#folha` | Caixa que sobe de baixo; fecha com Esc e devolve o foco |
| Aviso | `#aviso` | Mensagem curta, lida por leitores de tela |

Ícones: Lucide, em linha, sempre acompanhados de texto ou de rótulo falado.

## 6. Acessibilidade (referência: WCAG 2.2 AA)

| Requisito | Situação |
|---|---|
| Contraste | Medido em 40 pares; todos passam |
| Texto principal em 18 px | Implementado e testado |
| Ampliação de texto pelo app (até 150%) | Testada em 6 larguras, sem rolagem lateral |
| Ampliação a 200% | Testada; resultado em `TEST-REPORT.md` |
| Áreas de toque | Medidas automaticamente; resultado em `TEST-REPORT.md` |
| Teclado | "Pular para o conteúdo", ordem lógica, Esc fecha player e folhas. Testado |
| Foco visível | Contorno de 3 px com contraste alto. Testado |
| Leitores de tela | Estrutura preparada (títulos, regiões, rótulos, avisos falados). **Não testado com leitor de tela real** |
| Transcrição | O player mostra quando o conteúdo tem. Nenhum conteúdo atual tem voz |
| Ícones com texto | Implementado |
| Redução de movimento | Animações desligadas quando o aparelho pede. Testado |
| Mensagens de erro | Em linguagem simples, dizendo o que fazer |
| Alto contraste do sistema | Regras básicas (`forced-colors`). Não testado |

A acessibilidade vem antes da estética: quando as duas disputam, vale a leitura.

## 7. Linguagem

Para quem tem 60, 70 ou 80 anos e pouca intimidade com tecnologia: simples, direta, humana, acolhedora, respeitosa, sem infantilizar.

- Frases curtas. Verbo no presente. Primeira pessoa nas escolhas ("Quero dormir melhor").
- Dizer o que acontece e o que fazer ("Verifique a conexão e toque em reproduzir para tentar de novo").
- **Não usar na interface:** arquétipos, metacognição, transmutação, reprogramação quântica, frequências vibracionais, regulação neurofisiológica, ressignificação cognitiva.
- **"Meditação" não é categoria da marca.** Preferir: Meu momento · Minha jornada · Conhecendo minha mente · Cuidando das minhas emoções · Um momento de tranquilidade · Aprendendo a viver melhor · Descobrindo novas possibilidades.
- Os quatro pilares aparecem sempre com a explicação simples, e ninguém precisa entendê-los para começar.
- Nunca prometer cura, dinheiro ou efeito biológico de sons.

Onde isso mudou na 2.3: "Meu momento SOMA" → "Meu momento"; "Seu momento de descanso" → "Um momento de tranquilidade"; "Um universo de possibilidades para você descobrir" → "Descobrindo novas possibilidades"; "Acalmar minha mente" → "Encontrar tranquilidade"; "Relaxar e dormir" → "Descansar melhor".

## 8. Imagens

Direção: autodescoberta, conhecimento, natureza, sabedoria, maturidade e novas possibilidades. Pessoas reais e maduras, luz natural, sem clichês de "bem-estar".

Formato WebP, com largura e altura declaradas e carregamento tardio fora da primeira tela. O texto é sempre HTML, nunca escrito dentro da imagem.

Situação: a foto da entrada é definitiva nesta etapa. As 6 imagens de universos e as 2 capas de reserva são provisórias e usadas só em tamanho pequeno. Categorias e banners continuam sem imagem (os arquivos recebidos tinham resolução baixa). **A direção artística específica de cada pilar depende de imagens que ainda não foram recebidas.**

## 9. Para mudar a identidade

- Cores: os dois blocos de papéis no começo de `css/soma.css`. Ao mudar, rodar de novo a medição de contraste.
- Nome e slogan: `js/config.js`.
- Símbolo: `simbolo()` em `js/telas.js` e os arquivos de `icones/`.
- Textos: `dados/textos.pt-BR.js` (e, por enquanto, `js/telas.js`).
