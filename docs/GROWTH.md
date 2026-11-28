# Crescimento: compartilhamento, indicações, planos e métricas

Versão 2.4.0 · Nada nesta área cobra, paga ou promete ganhos hoje.

## 1. Compartilhamento

| Item | Situação |
|---|---|
| Link direto para categoria, universo, experiência e jornada (`#/categoria/<id>`...) | Implementado e testado |
| Quem recebe abre a página sem instalar e sem cadastro, com convite "Experimente grátis" | Implementado e testado |
| Compartilhar pelo menu do celular (Web Share) | Implementado; testado só o caminho alternativo |
| Alternativa: WhatsApp e copiar o link | Implementado e testado |
| Campanhas: `?utm_source=&utm_medium=&utm_campaign=` antes do `#` | Implementado e testado: a origem da primeira visita fica no aparelho e o endereço é limpo |
| Indicação: `?ref=<código>` | Captura implementada e testada; o código ainda não existe para ninguém |
| Registros do Meu Manual | **Nunca** são compartilhados automaticamente |

**Limite do GitHub Pages:** o site é uma página única. O WhatsApp lê só o `index.html`, então todo link mostra o mesmo título e imagem. Estratégia futura: no servidor (ou em uma etapa de publicação), gerar páginas estáticas leves por conteúdo (`/c/culinaria/`, `/e/<id>/`) com título, descrição e imagem próprios, que redirecionam para a rota do app.

## 2. Indique e ganhe (preparado, inativo)

Página em Meu perfil explica como vai funcionar e as regras. Hoje só permite compartilhar o app, sem ganhos.

Regras fixadas em `js/core/config.js` (`indicacoes`), mostradas na página:
- comissão só sobre vendas reais e valores efetivamente recebidos;
- nada é pago pelo simples cadastro de novos indicadores (sem pirâmide);
- participar é gratuito;
- cancelamentos e estornos desfazem a comissão.

Percentual: **20% em estudo, não aprovado**. Fica em `config.js` (`comissaoPercentual`, `comissaoEmEstudo: true`) e não aparece na tela enquanto estiver em estudo.

Modelo futuro (no servidor, com auditoria):

| Entidade | Campos |
|---|---|
| `afiliados` | usuario_id, código (único), situação, criado em |
| `atribuicoes` | visitante/usuário, código, origem (utm), primeira visita, janela de validade |
| `conversoes` | assinatura_id, código, data |
| `comissoes` | conversão, período, valor base recebido, percentual vigente, valor, situação (prevista, liberada, paga, estornada) |
| `pagamentos` | afiliado, período, total, comprovante |
| `auditoria` | toda alteração de valor, com quem e quando |

Prevenção de fraude prevista: autoindicação, vários cadastros do mesmo aparelho/telefone, estorno em série, carência antes de liberar comissão.

## 3. Planos (preparado)

| Plano | Hoje | Futuro |
|---|---|---|
| Livre | **Ativo para todos.** Todo conteúdo disponível é gratuito | Conteúdos selecionados e introdutórios, para sempre |
| Premium | Em preparação | R$ 9,90/mês ou R$ 69,90/ano (definido pelo fundador), acesso ampliado e jornadas |
| Avançado | Em preparação | Grupos, especialistas, mentorias, comunidades |

Centralizado em `config.js` (`planos`): preços por moeda, benefícios, ativo, `exibirPrecos` (false), `cobrancaAtiva` (false). Cada conteúdo tem `acesso` (`gratuito`, `premium`, `avancado`). A interface consulta `servicos.planos.pode(conteudo)` só para decidir o que mostrar; **a autorização real será do servidor** (endereço de áudio temporário). Nenhum cartão é pedido, nenhum gateway conectado.

## 4. Métricas (preparado, sem coleta externa)

Hoje: contagens por dia, no próprio aparelho (`soma.metricas`), sem nome, sem texto digitado, sem o que foi escrito no Meu Manual. Nada é enviado. Eventos: `visita_entrada`, `visita_inicio`, `experimentar_gratis`, `perfil_criado`, `entrada`, `saida`, `tentativa_conta`, `tentativa_login`, `categoria_aberta`, `mundo_aberto`, `busca`, `busca_voz`, `reproducao_iniciada`, `reproducao_concluida`, `radio_iniciada`, `jornada_iniciada`, `jornada_concluida`, `compartilhamento`, `indicacao_link`, `manual_registro`, `guia_mensagem`, `ajuda_sonora`, `conversao`, `renovacao`, `cancelamento`.

Definições para não confundir números:

| Termo | Definição |
|---|---|
| Visitante | Abriu a página de entrada |
| Pessoa ativada | Tocou em "Experimente grátis" e chegou ao início |
| Usuário ativo | Ouviu pelo menos uma experiência nos últimos 30 dias |
| Cadastrado | Tem conta com telefone verificado (ainda não existe) |
| Assinante pagante ativo | Pagamento confirmado e assinatura vigente (ainda não existe) |
| Pessoa impactada gratuitamente | Usuário ativo no plano Livre |

Downloads, instalações e cadastros **não** são assinantes.

Indicadores futuros: aquisição (visitas por origem), ativação (visitante → início), retenção (D1, D7, D30), conversão (Livre → Premium), receita, indicações (links, conversões, comissões), custo de aquisição, engajamento educacional (conclusões, jornadas), compreensão e aplicação (perguntas de reflexão, quando existirem) e impacto social (pessoas no Livre, regiões).

Sem mecanismos manipulativos: sem contagem de dias seguidos que "se perde", sem notificações de cobrança emocional, sem rolagem infinita.
