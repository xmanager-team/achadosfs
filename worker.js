const ARQUIVOS_FIXOS = new Set([
  '/',
  '/index',
  '/index.html',
  '/header',
  '/header.html',
  '/anuncio',
  '/anuncio.html',
  '/categoria',
  '/categoria.html',
  '/aluguel',
  '/aluguel.html',
  '/anunciar',
  '/anunciar.html',
  '/chat',
  '/chat.html',
  '/docacao',
  '/docacao.html',
  '/gerenciar',
  '/gerenciar.html',
  '/login',
  '/login.html',
  '/mensagens',
  '/mensagens.html',
  '/minha-conta',
  '/minha-conta.html',
  '/notificacoes',
  '/notificacoes.html',
  '/produto',
  '/produto.html',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const temExtensao = /\.[a-z0-9]+$/i.test(pathname);

    // Qualquer rota fixa ou arquivo com extensão (.html, .css, .js, .png, etc.) passa direto
    if (ARQUIVOS_FIXOS.has(pathname) || temExtensao) {
      return env.ASSETS.fetch(request);
    }

    // Só reescreve para o anúncio se for 1 segmento limpo (ex: /prancha-de-surf-funboard-6)
    const segmentos = pathname.split('/').filter(Boolean);
    if (segmentos.length === 1) {
      const alvo = new URL('/anuncio.html', url.origin);
      alvo.search = url.search;
      return env.ASSETS.fetch(new Request(alvo.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};
