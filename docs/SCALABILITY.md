# Plano de escalabilidade

Versão 2.4.0 · 28/11/2026

**Aviso:** os números de usuários abaixo são **metas de planejamento**, não capacidades comprovadas. O SOMA nunca passou por teste de carga. Nenhuma infraestrutura foi contratada. Nada neste documento deve ser lido como "o SOMA suporta X usuários".

## 1. Onde estamos

Site estático no GitHub Pages. Não há servidor para ficar sobrecarregado: cada pessoa baixa os arquivos e o app roda no aparelho dela. O gargalo, portanto, não é processamento. É **entrega de arquivos de áudio**.

Medidas reais desta versão:

| Item | Valor |
|---|---|
| Código e telas (primeira abertura) | ver `TEST-REPORT.md`, seção de desempenho |
| Áudios pedidos ao abrir o app | 0 (só carregam quando a pessoa toca) |
| Arquivos pedidos na primeira visita | cerca de 42 (código dividido em 33 módulos, estilos, fonte, ícones); a partir da segunda visita vêm do cache. Quando o volume justificar, juntar os módulos numa etapa de publicação |
| Tamanho de cada áudio | cerca de 4,3 MB por 3 minutos (MP3 192 kbps = 1,44 MB por minuto) |
| Total de áudios no repositório | 33 MB (8 faixas) |

Limites publicados pelo GitHub Pages (confirmar na documentação oficial antes de decidir): site de até 1 GB, cerca de 100 GB de tráfego por mês, e uso voltado a sites, não a distribuição de mídia.

**Conta simples:** 100 GB por mês ÷ 4,3 MB ≈ 23 mil audições completas por mês, perto de 770 por dia. É o primeiro limite real do SOMA, e chega muito antes de qualquer limite de processamento. Com narrações de 15 a 25 minutos, chega ainda mais cedo.

## 2. O que já está preparado no app

| Preparo | Situação |
|---|---|
| Áudio carregado só sob demanda, com busca apenas das informações da faixa quando não vai tocar | Implementado e testado |
| Player pede o endereço a um serviço (`servicos.audios.resolver`) em vez de usar o caminho do arquivo | Implementado e testado |
| Catálogo aceita áudio em outro endereço (`https://...`) e base de mídia configurável (`CONFIG.midia.base`) | Implementado; **não testado com um armazenamento real** |
| Várias qualidades por áudio, com a mais leve escolhida em conexão lenta ou economia de dados | Implementado; a escolha foi testada, mas não há arquivos em duas qualidades |
| Endereço temporário assinado para conteúdo protegido (`CONFIG.midia.assinatura`) | Preparado: o app sabe pedir; o servidor não existe |
| Reprodução por trechos (HTTP Range) | Funciona no GitHub Pages e no cache local do app (testado sem internet) |
| Nova tentativa automática em falha de áudio e retomada do último ponto | Implementado e testado |
| Catálogo com paginação (`catalogo.pagina`) e busca num ponto único | Implementado e testado |
| Telas independentes da origem dos dados | Implementado e testado |

## 3. Etapas de evolução

Cada etapa só começa quando o sinal indicado aparecer. Não pular etapas, não contratar antes.

### Etapa 0 — Hoje: até cerca de 100 pessoas ao mesmo tempo (meta)

- **Como está:** tudo no GitHub Pages. Custo zero.
- **Sinal para avançar:** áudios mais longos entrando no catálogo, repositório passando de algumas centenas de MB, ou tráfego mensal se aproximando do limite.

### Etapa 1 — Cerca de 1.000 ao mesmo tempo (meta)

- **Mudança principal:** tirar os áudios do repositório e colocá-los num armazenamento de objetos com CDN (por exemplo Cloudflare R2, Amazon S3 com CloudFront, ou equivalente). O app muda **uma linha** (`CONFIG.midia.base`) e a política de segurança (`media-src`).
- **Também:** domínio próprio; telas servidas por CDN (o próprio GitHub Pages já usa uma, ou migrar para Cloudflare Pages ou similar, que permitem cabeçalhos de segurança).
- **Áudio:** voz falada em 64 a 96 kbps mono reduz o arquivo a um terço ou menos; música e paisagem sonora continuam em qualidade mais alta. O catálogo já aceita as duas versões.
- **Ainda sem servidor de aplicação.**

### Etapa 2 — Cerca de 10.000 ao mesmo tempo (meta)

- **Mudança principal:** nasce o servidor (conta, sincronização entre aparelhos, guia com IA, WhatsApp). Um único serviço modular, **sem estado local** (sessão em token), atrás de um balanceador, com duas ou mais instâncias.
- **Banco:** PostgreSQL gerenciado, com os índices descritos em `ARCHITECTURE.md` e paginação por cursor em todas as listas.
- **Proteção:** limite de requisições por pessoa e por IP na entrada.
- **Observação:** latência (p50, p95, p99), taxa de erro, falhas de reprodução, custo de IA por conversa.
- **O app continua funcionando sem o servidor:** catálogo e áudio vêm da CDN; se a API cair, vale o modo local.

### Etapa 3 — Cerca de 100.000 ao mesmo tempo (meta)

- Escala horizontal automática das instâncias.
- Cache distribuído (por exemplo Redis) para catálogo, sessões e recomendações prontas.
- Fila de tarefas para tudo o que não precisa de resposta imediata: registro de escuta em lote, geração de recomendações, mensagens do WhatsApp, processamento de áudio.
- Réplicas de leitura do banco; partição do histórico de escuta por mês.
- O histórico de escuta é o maior volume de escrita: o app já grava a posição no máximo a cada 5 segundos e pode enviar em lotes.

### Etapa 4 — 1 milhão ou mais ao mesmo tempo (meta)

- Distribuição geográfica: CDN com pontos em vários continentes; API em mais de uma região; dados de cada pessoa na região adequada à lei local.
- Separação progressiva dos módulos que tiverem carga muito diferente (guia e IA, registro de escuta, catálogo). Só então faz sentido falar em serviços separados, e só para os módulos que os números mostrarem.
- Testes de carga regulares e plano de capacidade.

## 4. O que não fazer agora

- Microsserviços. Um serviço modular bem dividido se separa depois, quando houver motivo medido.
- Contratar banco, servidor ou CDN "para já ficar pronto".
- Otimizar o que não foi medido.

## 5. Desempenho no aparelho

Metas de experiência (referência do mercado): LCP até 2,5 s, INP até 200 ms, CLS até 0,1.

Essas metas **não estão declaradas como alcançadas**. O que existe é uma medição local e uma simulação de rede lenta, registradas em `TEST-REPORT.md`. A verificação de verdade pede aparelhos reais e dados de uso (pendente).

O que já ajuda: nenhum framework; imagens WebP com tamanho declarado (evita saltos de layout) e carregamento tardio; fonte local com pré-carga; nenhuma reprodução automática; animações curtas e desligadas quando o aparelho pede; cache das telas pelo service worker; versão menor da foto de entrada para celulares.

O que falta quando o catálogo crescer: carregar o catálogo por partes (hoje é um arquivo único, pequeno), compactar e juntar os arquivos de código (hoje não compensa a complexidade), e imagens em mais de um tamanho para as capas.

## 6. Continuidade

| Tema | Hoje | Futuro (planejado) |
|---|---|---|
| Controle de versões | Git, com ramo e marca de volta para cada versão publicada (`versao-2.2-soma`, `v2.2.0-soma`...) | Mantido |
| Voltar uma versão | Um comando, descrito no `README.md` | Mantido |
| Cópia de segurança | Repositório no GitHub + cópia na máquina do projeto. Masters e produção **só na máquina do projeto** | Cópia dos masters em armazenamento externo; cópia diária do banco com teste de restauração |
| Dados das pessoas | Só no aparelho de cada uma; a pessoa pode baixar uma cópia | Banco com cópias e recuperação a um ponto no tempo |
| Trocar de hospedagem | O site é um conjunto de arquivos: funciona em qualquer servidor estático | Mantido |
| Trocar de armazenamento de áudio | Uma linha de configuração; nomes de arquivo independentes de fornecedor | Usar armazenamento compatível com o padrão S3 |
| Exportar o catálogo | É um arquivo de texto legível, com esquema documentado | Exportação em JSON pelo servidor |
| Trocar de fornecedor de IA | O guia já fala um formato próprio, não o de um fornecedor | Adaptador de modelos no servidor |

Ponto de atenção atual: **os masters das faixas existem em um único lugar** (a máquina do projeto). Uma cópia externa é a medida de continuidade mais barata e mais urgente.

## 7. Metas de negócio e capacidade

As metas do fundador (1 milhão de assinantes pagantes ativos em dezembro de 2027; 100 milhões em dezembro de 2031) são metas empresariais, não capacidade técnica. Com assinantes ouvindo em média 20 minutos por dia, 1 milhão de assinantes significa da ordem de 100 mil pessoas ao mesmo tempo nos horários de pico e alguns petabytes de áudio por mês: é a etapa 3 desta tabela, com CDN de áudio, servidor horizontal, banco com réplicas e filas. Nada disso está contratado, nem deve estar antes de haver demanda medida.
