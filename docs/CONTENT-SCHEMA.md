# SOMA — Estrutura do catálogo

Versão 2.3.0 · 27/11/2026 · Esquema do catálogo: **2**

O catálogo é o arquivo `dados/catalogo.js`. As telas nunca o leem direto: usam `SOMA.servicos.catalogo`, que confere e completa cada item. **Incluir um conteúdo novo não exige mexer em nenhuma tela.**

Esta etapa preparou a estrutura. **Não foram criados conteúdos, áudios nem classificações de metodologia.**

## 1. Duas maneiras de organizar o mesmo conteúdo

Um conteúdo pode estar em várias áreas e atender a várias necessidades ao mesmo tempo.

**Por área de conhecimento** (`areas`): Filosofia · História · Geografia · Ciência · Astronomia · Mente e corpo · Espiritualidade · Longevidade · Prosperidade.

**Por necessidade da pessoa** (`necessidades`): Encontrar tranquilidade · Lidar com o medo · Lidar com a raiva · Superar momentos difíceis · Compreender meus pensamentos · Cuidar das minhas emoções · Desenvolver confiança · Encontrar propósito · Aprender coisas novas · Melhorar hábitos · Cultivar prosperidade · Começar bem o dia · Descansar melhor.

Além disso continuam os **universos** (os 12 "assuntos" já usados na interface, cada um ligado a uma área) e os **formatos** (Despertar, Descobertas, Jornadas, Sintonias...).

Exemplo conceitual (não é conteúdo produzido): uma experiência sobre Sêneca teria `universo: 'pensadores'`, `areas: ['filosofia']` e `necessidades: ['momentos-dificeis', 'medo', 'emocoes']`, e apareceria nos três caminhos.

## 2. Os quatro pilares

| id | Nome | Explicação que sempre acompanha o nome |
|---|---|---|
| `autoconhecimento` | Autoconhecimento | Conheça melhor a si mesmo. |
| `autodescoberta` | Autodescoberta | Descubra novas possibilidades. |
| `autodesenvolvimento` | Autodesenvolvimento | Aprenda e desenvolva suas habilidades. |
| `autotransformacao` | Autotransformação | Leve suas descobertas para a vida. |

Cada conteúdo pode ter um `pilar` principal e `pilares` complementares. **Hoje todos estão sem pilar** (`null`): decidir a qual pilar cada conteúdo pertence é trabalho da metodologia, que será feita em etapa própria. Quando o campo for preenchido, o pilar aparece sozinho na página da experiência.

## 3. Campos de um conteúdo

Correspondência com a lista de metadados da especificação 2.3:

| Metadado | Campo | Obrigatório | Padrão | Observação |
|---|---|---|---|---|
| ID | `id` | sim | — | Letras minúsculas, números e hífens. Estável: vira link (`#/experiencia/<id>`) e nunca muda |
| Título | `titulo` | sim | — | |
| Descrição simples | `descricao` | sim | — | Até duas linhas, linguagem do dia a dia |
| Texto longo | `sobre` | não | — | Abre só se a pessoa quiser |
| Para que serve | `objetivo` | não | — | Uma frase |
| Universo | `universo` | sim | — | Um id de `universos` |
| Área de conhecimento | `areas` | não | a área do universo | Lista de ids de `areas` |
| Pilar principal | `pilar` | não | `null` | Id de `pilares` |
| Pilares complementares | `pilares` | não | `[]` | |
| Necessidades atendidas | `necessidades` | não | `[]` | Lista de ids de `necessidades` |
| Formato | `formato` | sim | — | Id de `formatos` |
| Duração | `duracao` | se disponível | `null` | Em segundos. Deve conferir com o arquivo (o teste automático compara) |
| Idioma | `idioma` | não | `pt-BR` | |
| Narrador | `narrador` | não | `null` | |
| Arquivo de áudio | `audio` | se disponível | `null` | Ver seção 4 |
| Imagem | `capa` | não | capa desenhada com `icone` e a cor do universo | Caminho de imagem |
| Transcrição | `transcricao` | não | `null` | Com ela, o player mostra o botão "Transcrição" |
| Fontes | `referencias` | não | `[]` | Lista de textos |
| Autor | `autor` | não | `null` | |
| Direitos de utilização | `direitos` | não | o texto de `creditos` | Áudio disponível sem `creditos` nem `direitos` é **recusado** |
| Créditos | `creditos` | se disponível | — | Aparece em "Sobre esta experiência" |
| Versão | `versao` | não | `1` | Sobe quando o conteúdo é regravado ou reescrito |
| Status de publicação | `status` | não | `publicado` ou `em-preparacao`, conforme `disponivel` | Aceita também `retirado` |
| Disponível | `disponivel` | sim | — | `true` só com áudio real. Sem áudio, o app mostra "Em preparação" |
| Orientações de segurança | `seguranca` | não | `{}` | `ambienteTranquilo`, `fones`, `olhosFechados`, `atencaoExclusiva`, `aviso` |
| Nível de acesso futuro | `acesso` | não | `gratuito` | Aceita `premium`. **Não bloqueia nada hoje** |
| Classificação | `classificacao` | não | — | `ciencia`, `filosofia`, `pratica`, `tradicao`, `hipotese`, `sonora`. Separa ciência de tradição |
| Palavras para busca | `tags` | não | `[]` | |
| Momento do dia | `momentos` | não | `[]` | `manha`, `dia`, `noite` |
| Outras versões | `versoes` | não | `[]` | Outro narrador, por exemplo |
| Repetição | `repetir` | não | `false` | Para sons contínuos |

Campo previsto para o futuro, ainda não usado pelo app: `pensadores` (lista de ids de uma tabela de pensadores).

## 4. O campo `audio`

Os metadados ficam no catálogo; o arquivo de som pode ficar em qualquer lugar. Três formas aceitas:

```js
audio: 'audio/chuva-serena.mp3'                       // arquivo do próprio site (como hoje)
audio: 'https://audios.exemplo.com/chuva-serena.mp3'   // arquivo em armazenamento externo
audio: {                                               // forma completa
  url: 'audio/chuva-serena.mp3',
  tipo: 'audio/mpeg',
  qualidades: [                                        // opcional: o app escolhe a mais leve em conexão lenta
    { rotulo: 'leve', url: 'audio/chuva-serena-64.mp3', kbps: 64 },
    { rotulo: 'alta', url: 'audio/chuva-serena-192.mp3', kbps: 192 }
  ],
  protegido: false                                     // true = precisa de endereço temporário do servidor
}
```

`CONFIG.midia.base` (hoje vazio) é acrescentado à frente dos caminhos relativos: mudar todos os áudios para um armazenamento externo é trocar essa linha.

Situação: as duas primeiras formas e a escolha de qualidade estão implementadas. Só a primeira é usada e testada com arquivos reais. `protegido: true` depende de um servidor que não existe: hoje, um áudio assim não toca e o app explica.

Padrão de áudio do projeto: MP3, volume em −18 LUFS. Recomendação para narrações futuras: 64 a 96 kbps mono, para economizar dados de quem ouve.

## 5. Regras que o serviço aplica

`catalogo.validar(item)` devolve a lista de problemas. Um item é recusado quando:

- o `id` está ausente ou fora do padrão, ou já existe;
- falta título ou descrição;
- universo, formato, necessidade, área, pilar, classificação ou nível de acesso não existem;
- está marcado como disponível, mas sem áudio, sem duração ou sem registro de direitos;
- o endereço do áudio não é um caminho do site nem `https://`.

Regras editoriais que continuam valendo e não são automáticas: nunca associar um título a um áudio que não corresponde; nada de diagnóstico, promessa de cura, de dinheiro ou de efeito biológico de sons; registrar a licença em `CREDITOS.md` antes de publicar.

## 6. Como incluir conteúdo

**Um por um:** acrescentar o item em `experiencias`, em `dados/catalogo.js`, e subir a versão. O cabeçalho do arquivo lista os campos.

**Em lote (preparado e testado):** `SOMA.servicos.catalogo.importar(lista)` recebe uma lista no mesmo formato, aceita os válidos e devolve os recusados com o motivo:

```js
SOMA.servicos.catalogo.importar([{ id: '...', titulo: '...', ... }])
// → { aceitos: ['id-1', 'id-2'], recusados: [{ id: 'id-3', problemas: ['universo desconhecido: x'] }] }
```

Hoje a importação vale só para a sessão aberta: serve para conferir um lote antes de colocá-lo no arquivo. No futuro, é por onde entra o catálogo vindo de um servidor. Uma ferramenta que transforme uma planilha no formato do catálogo está no roteiro.

## 7. Outras partes do catálogo

| Parte | Para que serve |
|---|---|
| `esquema`, `idioma` | Versão do formato e idioma do conjunto |
| `pilares`, `areas`, `universos`, `necessidades`, `formatos`, `classificacoes` | As listas de classificação |
| `intencoes` | As oito opções da página inicial ("Quero ter mais paz"...). Cada uma aponta para uma necessidade. Sem áudio disponível, a opção aparece como "Em preparação" |
| `destaques` | Os cartões com imagem da página inicial |
| `capasPadrao` | Capas de reserva |
| `jornadas` | Sequências ordenadas de ids. Um conteúdo pode estar em várias |

## 8. Situação do conteúdo em 27/11/2026

- 8 experiências com áudio real (todas paisagens sonoras ou música, sintetizadas pelo projeto).
- 13 experiências e 3 jornadas marcadas "Em preparação" (só título e descrição).
- 1 jornada real: "Primeiros passos no SOMA".
- Das 8 opções da página inicial, 5 têm áudio; 3 aparecem como "Em preparação" (entender minha mente, prosperar, encontrar meu propósito).
- Necessidades ainda sem nenhum conteúdo, e por isso não listadas no Explorar: lidar com o medo, desenvolver confiança.
