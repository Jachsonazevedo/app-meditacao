# SOMA — Roteiro

Versão 2.3.0 · 27/11/2026

O que está **feito**, o que está **preparado** e o que é **plano**. Nenhuma data aqui é compromisso; a ordem reflete dependências.

## Feito (no ar)

| Versão | Conteúdo |
|---|---|
| 1.x | Trilha do Triunfo: protótipos e faixa-piloto |
| 2.0 | Redesenho completo: marca, 4 áreas, player único, jornadas, guia por regras, sintonias, modo noturno, uso sem internet |
| 2.1 | Página de entrada e cadastro em três passos |
| 2.2 | Identidade visual com imagens; Meu momento |
| **2.3** | **Engenharia:** camada de serviços, catálogo no esquema 2 (áreas, pilares, necessidades, direitos, status, acesso), áudio por endereço resolvido (pronto para armazenamento externo), nova tentativa automática de áudio, política de segurança de conteúdo, validação de endereços, textos centralizados (parte), eventos técnicos locais, cópia dos dados da pessoa. **Experiência:** página inicial "Como você está hoje?", quatro pilares, Explorar por necessidade, paleta "A Jornada Interior", texto em 150%, textos mínimos de 15 px |

## Preparado (o lugar existe; falta a outra ponta)

| Item | O que falta |
|---|---|
| Áudios em armazenamento externo com CDN | Contratar o armazenamento, enviar os arquivos, preencher `CONFIG.midia.base` e liberar o domínio na política de segurança |
| Áudio em mais de uma qualidade | Gerar os arquivos leves |
| Áudio protegido por endereço temporário | Servidor |
| Guia com inteligência artificial | Servidor próprio com adaptador de modelos (`CONFIG.guia.modo = 'api'`) |
| Recomendações personalizadas | Inteligência SOMA + servidor; entra em `servicos.recomendacoes` |
| Classificação por pilar | Metodologia (preencher `pilar` em cada conteúdo) |
| Níveis de acesso (visitante, gratuito, Premium, administrador) | Servidor, meio de pagamento e textos revisados. Hoje tudo é gratuito |
| Canal no WhatsApp | Número oficial e servidor |
| Outros idiomas | Terminar de centralizar os textos; traduzir; catálogo e áudios por idioma |
| Coleta de eventos técnicos | Um coletor próprio (`CONFIG.monitoramento.endpoint`) |
| Importação de conteúdo em lote | Ferramenta que converta uma planilha no formato do catálogo |

## Próximas etapas

### A. Conteúdo e inteligência (etapa independente, fora deste repositório)

1. Roteiros e voz do responsável pelo projeto; decisão sobre a voz definitiva.
2. Metodologia proprietária e classificação dos conteúdos nos quatro pilares.
3. Apresentação oficial narrada do SOMA (vira a demonstração da entrada).
4. Primeiros conteúdos para as três opções hoje "Em preparação" na página inicial: entender minha mente, prosperar, encontrar meu propósito.
5. Imagens em alta resolução: categorias, banners e direção artística dos pilares.

### B. Engenharia, sem custo

1. Teste em aparelhos reais: tela bloqueada, fone Bluetooth, Safari no iPhone, instalação na tela inicial.
2. Teste com leitor de tela (TalkBack e VoiceOver).
3. Terminar de levar os textos para `dados/textos.pt-BR.js`.
4. Tirar os estilos em linha, para endurecer a política de segurança.
5. Dividir `js/telas.js` por tela quando o próximo bloco de funções entrar.
6. Cópia externa dos masters de áudio.
7. Verificar a marca no INPI.

### C. Engenharia, com custo (só com decisão do responsável)

1. Domínio próprio.
2. Áudios em armazenamento externo com CDN. É a primeira necessidade real quando entrarem narrações longas (ver `SCALABILITY.md`).
3. Servidor: conta por telefone verificado, sincronização entre aparelhos, guia com IA.
4. WhatsApp pela plataforma oficial (ver abaixo).
5. Premium e pagamentos.
6. Aplicativos nas lojas (Android e iOS).

## WhatsApp (planejado)

O WhatsApp será uma porta de entrada: conversar com o guia, dizer o que deseja desenvolver, receber recomendações e links diretos, ouvir experiências compatíveis com o canal e continuar a jornada no app.

- **Caminho:** WhatsApp Business Platform (API oficial da Meta), com um servidor que recebe as mensagens, consulta a mesma camada de serviços do app e responde. **Nunca** automação não oficial do WhatsApp Web, que põe o número em risco.
- **Já existe no app:** link direto para cada experiência (`#/experiencia/<id>`, abre sem cadastro), botão de compartilhar pelo WhatsApp e o cartão do canal (hoje "Em preparação").
- **Falta:** número oficial, conta comercial verificada, servidor, modelos de mensagem aprovados, registro de consentimento para receber mensagens, e a ligação segura entre o número do WhatsApp e a conta da pessoa.
- **Regras:** a pessoa começa a conversa ou autoriza antes; saída simples ("parar"); a mesma regra de apoio em situação de risco (CVV 188, SAMU 192).

## Modelo comercial (planejado)

| Papel | O que poderá fazer | Onde a regra será conferida |
|---|---|---|
| Visitante | Ouvir a demonstração e conteúdos abertos, sem cadastro | — |
| Usuário gratuito | Conta, histórico em todos os aparelhos, conteúdos gratuitos | Servidor |
| Usuário Premium | Todos os conteúdos | **Servidor** (endereço de áudio temporário) |
| Administrador | Publicar e retirar conteúdos, ver métricas | Servidor, com dois fatores |

A interface pode esconder ou mostrar botões, mas isso é só conveniência: quem decide o acesso é o servidor. Hoje não há pagamento, preço, bloqueio nem plano.

## O que não será feito sem pedido expresso

Pagamentos · integração real com o WhatsApp · contratação de serviços · mudança de visibilidade do repositório · criação de conteúdo, roteiro, áudio ou metodologia · agentes de IA definitivos.
