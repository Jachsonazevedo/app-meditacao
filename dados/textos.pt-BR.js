/* Textos da interface (português do Brasil) e a função de tradução SOMA.t.

   Dois jeitos de usar, ambos centralizados por SOMA.t:
   1. Por chave:  SOMA.t('audio.falha')  -> procura em SOMA.TEXTOS (mensagens de sistema e ajudas faladas).
   2. Pelo próprio texto em português:  SOMA.t('Ver todos')  -> o texto é a "chave de origem".
      Para traduzir, um arquivo dados/textos.<idioma>.js define SOMA.TRADUCOES['<idioma>'] = { 'Ver todos': 'Ver todo', ... }.
      "node ferramentas/extrair-textos.js" lista todos os textos usados no código, para entregar a um tradutor.
   {marca} em qualquer texto vira o nome da marca (js/core/marca.js). {nome}, {n} etc. vêm do segundo argumento. */
window.SOMA = window.SOMA || {};
SOMA.TEXTOS = {
  'nav.inicio': 'Início', 'nav.explorar': 'Explorar', 'nav.guia': 'Meu guia', 'nav.perfil': 'Meu perfil', 'nav.rotulo': 'Navegação principal',
  'nav.manual': 'Meu Manual', 'nav.radio': 'Minha rádio', 'nav.jornadas': 'Jornadas', 'nav.favoritos': 'Favoritos', 'nav.historico': 'Histórico',

  'saudacao.manha': 'Bom dia', 'saudacao.tarde': 'Boa tarde', 'saudacao.noite': 'Boa noite',
  'momento.manha': 'Para esta manhã', 'momento.tarde': 'Para esta tarde', 'momento.noite': 'Para esta noite',

  'selo.emPreparacao': 'Em preparação',
  'conteudo.emPreparacao': 'Este conteúdo ainda está em preparação.',

  'audio.semInternet': 'Você está sem internet. Sem conexão, só tocam os áudios baixados neste aparelho.',
  'audio.falha': 'Não foi possível carregar este áudio. Verifique a conexão e toque em reproduzir para tentar de novo.',
  'audio.indisponivel': 'Este áudio ainda não está disponível para ouvir.',
  'audio.toqueParaComecar': 'Toque no botão de reproduzir para começar.',
  'audio.temporizadorFim': 'O temporizador terminou. Bom descanso.',

  'erro.semEspaco': 'Não há espaço para guardar neste aparelho.',
  'erro.paginaTitulo': 'Página não encontrada', 'erro.paginaTexto': 'Este endereço não existe ou mudou de lugar.', 'erro.paginaBotao': 'Ir para o início',
  'erro.telaTitulo': 'Algo não saiu como esperado', 'erro.telaTexto': 'Não foi possível abrir esta página agora. Seus dados continuam guardados.',
  'conexao.caiu': 'Você está sem internet. Só tocam os áudios baixados neste aparelho.', 'conexao.voltou': 'A conexão voltou.',

  /* Ajuda sonora: o que é lido quando a pessoa toca em "Ajuda" em cada tela essencial.
     São instruções do aplicativo, faladas pela voz do aparelho - não são conteúdos educativos. */
  'ajuda.boas-vindas': 'Esta é a porta de entrada do {marca}. Para começar sem cadastro, toque no botão dourado: Experimente grátis. Se você já usou neste aparelho, toque em Entrar, no alto da tela.',
  'ajuda.inicio': 'Esta é a sua página inicial. Para procurar um assunto, toque no microfone dourado, no campo de busca, e fale. Ou escreva no campo. Mais abaixo estão os assuntos com fotos: toque em uma foto para abrir. Depois vêm os seus universos, a sua rádio, as jornadas e os sons para relaxar. Os botões de baixo levam ao início, a explorar, ao seu guia e ao seu perfil.',
  'ajuda.explorar': 'Aqui estão todos os assuntos. Os dois cartões grandes separam o que fala de você e o que fala do mundo. Toque em uma foto para abrir o assunto. Para procurar, escreva no campo de busca ou toque no microfone.',
  'ajuda.categoria': 'Esta é a página de um assunto. Quando houver áudio, toque no botão de tocar ao lado do título. Para voltar, toque em Voltar, no alto da tela.',
  'ajuda.guia': 'Este é o seu guia. Escreva ou fale o que você quer aprender, e o guia mostra o que existe no aplicativo. Nesta versão ele funciona com regras simples e ainda não é uma inteligência artificial.',
  'ajuda.manual': 'Este é o seu Manual. Aqui você anota o que descobre sobre você mesmo. Toque em Registrar descoberta, escolha o assunto e escreva. Ninguém além de você vê estas anotações.',
  'ajuda.radio': 'Esta é a sua rádio. Escolha quanto tempo você tem, e o aplicativo monta uma sequência com os áudios que já existem. Depois toque em Ouvir.',
  'ajuda.perfil': 'Este é o seu perfil. Aqui você muda o seu nome, o tamanho das letras e as cores. Para sair, use o botão Sair, no final da página.',
  'ajuda.entrar': 'Para continuar com o perfil deste aparelho, toque no botão dourado. O acesso com telefone e senha ainda não está disponível.',
  'ajuda.player': 'Este é o tocador. O botão redondo do meio toca e pausa. Os botões dos lados voltam ou avançam quinze segundos. Para fechar, toque na seta, no alto da tela.'
};

SOMA.idiomaAtual = 'pt-BR';
SOMA.TRADUCOES = SOMA.TRADUCOES || {};
SOMA.t = function (chave, v) {
  var s;
  if (Object.prototype.hasOwnProperty.call(SOMA.TEXTOS, chave)) s = SOMA.TEXTOS[chave];
  else {
    var tr = SOMA.idiomaAtual !== 'pt-BR' && SOMA.TRADUCOES[SOMA.idiomaAtual];
    s = tr && Object.prototype.hasOwnProperty.call(tr, chave) ? tr[chave] : chave;
  }
  s = String(s);
  if (s.indexOf('{') < 0) return s;
  return s.replace(/\{(\w+)\}/g, function (_, k) {
    if (v && v[k] != null) return v[k];
    if (k === 'marca') return (SOMA.MARCA && SOMA.MARCA.nomeExibicao) || '';
    return '';
  });
};
/* datas e moedas no formato do idioma atual */
SOMA.formatar = {
  data: function (ts, o) { try { return new Date(ts).toLocaleDateString(SOMA.idiomaAtual, o || { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } },
  moeda: function (valor, moeda) { try { return new Intl.NumberFormat(SOMA.idiomaAtual, { style: 'currency', currency: moeda || 'BRL' }).format(valor); } catch (e) { return String(valor); } }
};
