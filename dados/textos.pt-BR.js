/* SOMA - textos da interface em português do Brasil.
   Ponto central das mensagens: SOMA.t('chave') devolve o texto; SOMA.t('chave', { nome: 'Ana' }) troca {nome}.
   Para outro idioma no futuro: criar dados/textos.<idioma>.js com as mesmas chaves e carregar esse arquivo.
   Situação na versão 2.3: estão aqui a navegação, a página inicial, as mensagens do player e os avisos de
   erro. Os textos das demais telas ainda estão em js/telas.js e js/app.js (ver docs/ROADMAP.md). */
window.SOMA = window.SOMA || {};
SOMA.TEXTOS = {
  idioma: 'pt-BR',

  'nav.inicio': 'Início',
  'nav.explorar': 'Explorar',
  'nav.guia': 'Meu Guia',
  'nav.espaco': 'Meu Espaço',
  'nav.rotulo': 'Navegação principal',

  'saudacao.manha': 'Bom dia',
  'saudacao.tarde': 'Boa tarde',
  'saudacao.noite': 'Boa noite',
  'momento.manha': 'Para esta manhã',
  'momento.tarde': 'Para esta tarde',
  'momento.noite': 'Para esta noite',

  'inicio.pergunta': 'Como você está hoje?',
  'inicio.complemento': 'O que você gostaria de melhorar em sua vida?',
  'inicio.opcoes': 'Escolha o que você quer melhorar',
  'inicio.guiaTitulo': 'Não sabe por onde começar?',
  'inicio.guiaTexto': 'Converse com seu guia SOMA.',
  'inicio.guiaBotao': 'Conversar com meu guia',
  'inicio.guiaVoz': 'Falar com o guia',
  'inicio.hoje': 'Minha experiência de hoje',
  'inicio.ouvirAgora': 'Ouvir agora',
  'inicio.momentoTitulo': 'Meu momento',
  'inicio.momentoTexto': 'Quanto tempo você tem agora? Montamos uma sequência com os áudios disponíveis.',
  'inicio.momentoGrupo': 'Quanto tempo você tem',
  'inicio.momentoMinutos': '{n} minutos',
  'inicio.momentoDuracao': 'Duração real: {tempo} · {n} áudios em sequência',
  'inicio.momentoOuvir': 'Ouvir meu momento',
  'inicio.momentoFuturo': 'Opções de {lista} minutos chegam com novos conteúdos.',
  'inicio.jornadaContinuar': 'Continue sua jornada',
  'inicio.jornadaComecar': 'Minha jornada',
  'inicio.pilaresTitulo': 'O caminho que o SOMA segue com você',
  'inicio.pilaresTexto': 'São quatro passos. Você não precisa decorar nenhum deles para começar.',
  'inicio.universosTitulo': 'Descobrindo novas possibilidades',
  'inicio.verTodos': 'Ver todos',
  'inicio.descanso': 'Um momento de tranquilidade',
  'inicio.misturar': 'Misturar sons',
  'inicio.whatsapp': 'Seu guia SOMA também no WhatsApp',
  'inicio.whatsappAbrir': 'Acessar pelo WhatsApp',
  'inicio.whatsappPrep': 'Este canal ainda está em preparação.',
  'inicio.rodape': 'Ajuda, apoio e privacidade',

  'conteudo.emPreparacao': 'Este conteúdo ainda está em preparação.',
  'selo.emPreparacao': 'Em preparação',

  'audio.semInternet': 'Você está sem internet. Sem conexão, só tocam os áudios baixados neste aparelho.',
  'audio.falha': 'Não foi possível carregar este áudio. Verifique a conexão e toque em reproduzir para tentar de novo.',
  'audio.indisponivel': 'Este áudio ainda não está disponível para ouvir.',
  'audio.toqueParaComecar': 'Toque no botão de reproduzir para começar.',
  'audio.temporizadorFim': 'O temporizador terminou. Bom descanso.',

  'erro.semEspaco': 'Não há espaço para guardar neste aparelho.',
  'erro.paginaTitulo': 'Página não encontrada',
  'erro.paginaTexto': 'Este endereço não existe ou mudou de lugar.',
  'erro.paginaBotao': 'Ir para o início',
  'erro.telaTitulo': 'Algo não saiu como esperado',
  'erro.telaTexto': 'Não foi possível abrir esta página agora. Seus dados continuam guardados.',

  'conexao.caiu': 'Você está sem internet. Só tocam os áudios baixados neste aparelho.',
  'conexao.voltou': 'A conexão voltou.'
};
SOMA.t = function (chave, v) {
  var s = SOMA.TEXTOS[chave];
  if (s == null) return chave;
  return v ? s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }) : s;
};
