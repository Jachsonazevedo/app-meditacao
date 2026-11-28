# Segurança e privacidade

Versão 2.5.0 · 28/11/2026 · Situações conforme a legenda de `ARCHITECTURE.md`.

## 1. O que o SOMA é hoje, do ponto de vista de segurança

Um site estático. Não há servidor, banco de dados, conta, senha de conta, pagamento nem chave de API. **Nenhum dado da pessoa sai do aparelho.** Isso reduz muito a superfície de ataque, e também define o limite: o que está no navegador pode ser lido por quem tem o aparelho na mão.

## 2. Relatório da auditoria (27/11/2026)

| Item verificado | Resultado | Situação |
|---|---|---|
| Chaves de API, tokens ou senhas no código e no histórico | Nenhuma encontrada (busca por padrões de token e por e-mails) | Implementado e testado |
| Dados pessoais no código | Nenhum. O autor dos commits usa o endereço `noreply` do GitHub | Implementado e testado |
| Dependências de terceiros em execução | Nenhuma. Fonte e ícones são cópias locais, com licença registrada | Implementado e testado |
| Dependências vulneráveis | Não se aplica: não há gerenciador de pacotes nem biblioteca carregada | — |
| Injeção de scripts | Todo texto variável passa por escape antes de virar HTML. Política de segurança bloqueia código em linha | Implementado e testado |
| Manipulação de endereços (`#/...`) | Só letras, números, hífen e sublinhado; tamanho limitado; endereço desconhecido cai em "Página não encontrada" | Implementado e testado |
| Validação de entradas | Nome limitado a uma palavra de 24 caracteres; nomes de lista a 40; foto reduzida a 240 px e aceita só como imagem | Implementado e testado |
| Dados locais adulterados | Tipos inesperados são consertados na abertura; foto que não é imagem é descartada | Implementado e testado |
| Resposta do guia por servidor (futuro) | Texto limitado; só cartões de conteúdos que existem; só links internos (`#/...`) ou telefone de apoio | Implementado e testado (com servidor simulado) |
| Endereços de áudio | Só caminho do próprio site ou `https://`. Recusa `javascript:`, `//`, `..` | Implementado e testado |
| Service worker | Só atende pedidos `GET` do próprio site; áudio só é guardado quando a pessoa pede | Implementado e testado |
| Armazenamento local | Só dados não sensíveis; a conversa com o guia não é guardada | Implementado e testado |
| Links externos | Abrem com `rel="noopener noreferrer"` | Implementado |

### 2.1 Política de segurança de conteúdo

Definida no `index.html`:

```
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self';
connect-src 'self'; manifest-src 'self'; worker-src 'self';
object-src 'none'; base-uri 'self'; form-action 'self'
```

Na prática: o navegador só executa código que veio dos arquivos do próprio site e só se conecta ao próprio site. Testado: um `<script>` inserido na página, um `onerror` em imagem e um pedido para outro domínio são bloqueados.

Limites conhecidos:

- `'unsafe-inline'` continua valendo **só para estilos**, porque as capas usam `style="--cor:..."`. Não permite execução de código. Remover está no roteiro.
- A política vai por `<meta>`, porque o GitHub Pages não permite cabeçalhos próprios. Por isso **não** dá para definir `frame-ancestors` (proteção contra o site ser embutido em outro), `Strict-Transport-Security` nem `Permissions-Policy`. Isso se resolve quando o site passar para um serviço que aceite cabeçalhos.
- Ao usar áudios ou servidor em outro domínio, é preciso acrescentar esse domínio em `media-src` e `connect-src`. Sem isso, o navegador bloqueia (o que é o comportamento seguro).
- `offline.html` é uma página isolada, mostrada só sem conexão, e tem seu próprio estilo e botão em linha.

### 2.2 A proteção de 4 números

É uma **trava de tela local**, e o app diz isso para a pessoa. Guarda só um resumo (SHA-256) dos números, nunca os números. Como são apenas 10.000 combinações, quem tiver acesso ao aparelho e conhecimento técnico descobre. Não protege dados e **não pode ser usada sozinha para proteger uma conta remota** (ver seção 5).

## 3. Visibilidade do repositório

O repositório `Jachsonazevedo/app-meditacao` é **público**, e precisa ser para o GitHub Pages gratuito. Qualquer pessoa pode ver e baixar:

| O quê | Arquivos |
|---|---|
| Código do app | `index.html`, `offline.html`, `sw.js`, `manifest.webmanifest`, `js/*.js`, `css/soma.css` |
| Catálogo completo, inclusive os títulos "Em preparação" | `dados/catalogo.js` |
| Regras atuais de recomendação e do guia | `js/servicos.js`, `js/guia.js` |
| Os 8 áudios, em arquivo | `audio/*.mp3` |
| Imagens, fonte e ícones | `assets/`, `fontes/`, `icones/` |
| Documentação | `README.md`, `CREDITOS.md`, `docs/*.md` |
| Todo o histórico de versões | commits, ramos e marcas |

Mesmo com o repositório privado, tudo o que o navegador recebe pode ser inspecionado. **Ofuscar JavaScript não é proteção** e não é usado.

**Não estão no repositório** (ficam só na máquina do projeto): código de produção das faixas, masters, roteiros, vozes provisórias, referências de estudo, metodologia e planejamento.

### Estratégia proposta (planejada, depende de autorização)

1. **Agora:** nada estratégico entra neste repositório. Regra já seguida: roteiros, metodologia proprietária e instruções de IA nunca são commitados aqui, porque o histórico público não se apaga.
2. **Quando existir servidor:** repositório **privado** separado para o servidor (regras de recomendação, instruções da IA, regras comerciais) e outro para os conteúdos (roteiros, masters).
3. **Quando houver conteúdo inédito de valor:** tirar os áudios do repositório e servir de um armazenamento com controle de acesso.
4. **Opcional:** tornar privado também o repositório do app. Exige plano pago do GitHub para manter o Pages, ou mudar a publicação para outro serviço. **Não foi alterado** e não deve ser sem decisão do responsável.

## 4. O que deve ficar no servidor (planejado)

Algoritmos proprietários · instruções internas da IA · regras de recomendação · metodologia de personalização · processamento de dados pessoais · regras comerciais e controle de acesso Premium · chaves de API · conteúdos inéditos · roteiros.

No navegador fica só o necessário para mostrar e tocar. O app nunca decide sozinho se alguém tem direito a um conteúdo pago: hoje `CONFIG.acesso.premiumAtivo` é `false` e tudo é gratuito; o campo `acesso` no catálogo é só uma etiqueta de interface.

## 5. Conta e autenticação futuras (planejado — nada implementado)

Não existe autenticação no SOMA, e não foi criada nenhuma autenticação de fachada.

Desenho proposto, pensando em quem tem 60, 70 ou 80 anos:

- **Identidade:** número de telefone verificado por código de uso único (pelo WhatsApp oficial ou SMS).
- **Dia a dia:** depois da primeira verificação, o aparelho fica reconhecido (token guardado com segurança); a pessoa não digita nada na maioria das vezes.
- **PIN de 4 números:** só como segundo fator **em aparelho já reconhecido**, conferido no servidor, com limite de tentativas (por exemplo, 5 erros → espera crescente → nova verificação por telefone). Nunca sozinho.
- **Recuperação:** novo código para o telefone. Troca de número: fluxo com espera e aviso no número antigo.
- **Servidor:** senhas e PINs com algoritmo lento e sal (Argon2id ou bcrypt), nunca em texto puro; sessões com validade curta e renovação; limite de requisições por telefone e por IP; registro de eventos de segurança (entrada, troca de aparelho, falhas); área administrativa separada, com dois fatores; rotação periódica de chaves.
- **Coleta mínima:** telefone e primeiro nome. Sem e-mail, endereço ou data de nascimento obrigatórios.

## 6. Privacidade e LGPD

| Princípio | Hoje | Futuro (planejado) |
|---|---|---|
| Coletar só o necessário | Nome (opcional), preferências, progresso. Tudo no aparelho | Acrescenta telefone verificado |
| Explicar a finalidade | Página de entrada e "Ajuda e privacidade" dizem o que é guardado e onde | Texto de privacidade completo, com versão |
| Consentimento | Não há coleta remota | Registro de consentimento por finalidade (tabela `consentimentos`), revogável |
| Ver e levar os dados | **"Baixar uma cópia dos meus dados"** gera um arquivo com tudo o que está guardado (implementado e testado) | Mesma função pela conta |
| Apagar | **"Limpar meus dados deste dispositivo"** apaga tudo, inclusive áudios baixados (implementado e testado) | Exclusão da conta com prazo definido |
| Dados sensíveis | A conversa com o guia **não é guardada**; nada sobre saúde ou crença é registrado | Se um dia for guardada: consentimento específico, tabela separada, acesso restrito, retenção curta |
| Retenção | Enquanto a pessoa não limpar | Prazos por tipo de dado (por exemplo: eventos técnicos 30 dias; histórico enquanto a conta existir) |
| Finalidade compatível | Sem publicidade, sem rastreadores, sem análise de uso | Mantido como regra |

Compromissos de produto, que valem como requisito de engenharia:

- Não usar momentos de fragilidade emocional para vender nem para prender a pessoa ao app. Não há notificações de cobrança, sequências que "se perdem" nem contagem de dias seguidos.
- Em qualquer sinal de risco, o guia mostra o CVV (188) e o SAMU (192) antes de qualquer outra coisa. Essa regra roda no aparelho e continuará rodando mesmo com um agente de IA.
- Registros técnicos nunca levam nome, texto digitado ou o que a pessoa ouviu.

Este documento descreve a engenharia. A adequação jurídica (política de privacidade, termos, base legal, encarregado) precisa de revisão de um profissional antes do lançamento comercial.

## 7. Pendências de segurança

1. Tirar os estilos em linha para remover `'unsafe-inline'`.
2. Hospedagem que permita cabeçalhos de segurança, quando o site sair do GitHub Pages.
3. Política de privacidade e termos revisados por profissional.
4. Testar em aparelhos reais o comportamento do armazenamento no Safari do iPhone, que pode apagar dados de sites pouco usados.
5. Todo o bloco de conta e servidor (seções 4 e 5).

## 8. O que mudou na 2.4

| Item | Medida | Situação |
|---|---|---|
| Formulários de conta (telefone e senha) | Validam no aparelho e não enviam nada: sem servidor, o serviço de autenticação responde "indisponível". A senha é apagada do campo logo depois. Campos com `autocomplete="off"` para o navegador não guardar uma senha que não existe | Implementado e testado (nenhum pedido de rede, nada no armazenamento) |
| Senhas | Nunca guardadas no aparelho nem em arquivos públicos. No servidor futuro: Argon2id ou bcrypt, sessão por token de validade curta | Planejado |
| Telefone | Normalizado no padrão internacional (E.164); nunca tratado como prova de identidade sem verificação por código | Implementado (normalização) / planejado (verificação) |
| Sessão do visitante | "Sair" encerra a sessão do aparelho, fecha o tocador, apaga a conversa do guia, a busca e as anotações não guardadas do Meu Manual; o perfil continua. "Apagar meu perfil" remove tudo | Implementado e testado |
| Meu Manual (possíveis dados sensíveis) | Por padrão só na memória. Gravar no aparelho exige escolha explícita após aviso; chave separada (`soma.manual`), fora do cache do app e das métricas; nunca enviado; exportável e apagável | Implementado e testado |
| Métricas | Só contagens por dia, no aparelho; propriedades filtradas (códigos curtos), sem nome, texto digitado ou anotação | Implementado e testado |
| Origem de campanha e indicação (`?ref=`, `utm_`) | Só códigos curtos validados; guardados uma vez; o endereço é limpo | Implementado e testado |
| Microfone | Aviso na primeira vez: o reconhecimento é do navegador (no Chrome, do Google) | Implementado |
| Adaptador de IA | O app só fala com servidor próprio (`CONFIG.ia.endpoint`), nunca com fornecedor; nenhuma chave no código; resposta conferida | Preparado e testado com servidor simulado |
| Service worker | Regra de áudio restrita à pasta `audio/` da raiz (a pasta de código `js/audio/` era tratada como áudio sem internet; achado e corrigido pelos testes) | Implementado e testado |
| Ferramentas de linha de comando (`ferramentas/`) | Rodam só na máquina do projeto; publicadas junto com o app, sem segredos | — |

Dependem de servidor (não existem): verificação de telefone, recuperação de conta, troca de telefone, limite de tentativas no servidor, sessões, controle de acesso Premium, auditoria, área administrativa, rotação de credenciais, cópia de segurança dos dados das pessoas.


## 8.1 O que mudou na 2.5

- Os formulários de conta e de entrada com telefone saíram da interface. Nenhum campo de senha existe no app.
- Meu Manual: o navegador avisa antes de fechar a página quando há anotações que só estão na memória (para não perder nada em silêncio).
- O ditado por voz do Meu Manual usa o reconhecimento de voz do próprio navegador, com o mesmo aviso de primeira vez do microfone.

## 9. Como avisar sobre um problema de segurança

Pelo responsável do projeto, no perfil do GitHub que mantém este repositório. Não abra um problema público com detalhes de uma falha.
