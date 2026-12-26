const ROTAS_FIXAS = new Set([
  '/',
  '/index.html',
  '/anuncio',
  '/anuncio.html',
  '/categoria.html',
  '/header.html',
  '/aluguel.html',
  '/anunciar.html',
  '/chat.html',
  '/docacao.html',
  '/gerenciar.html',
  '/login.html',
  '/mensagens.html',
  '/minha-conta.html',
  '/notificacoes.html',
  '/produto.html',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const temExtensao = /\.[a-z0-9]+$/i.test(pathname);

    if (pathname === '/anuncio') {
      const alvo = new URL('/anuncio.html', url.origin);
      alvo.search = url.search;
      return env.ASSETS.fetch(new Request(alvo.toString(), request));
    }

    if (ROTAS_FIXAS.has(pathname) || temExtensao) {
      return env.ASSETS.fetch(request);
    }

    const segmentos = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
    if (segmentos.length === 1) {
      const alvo = new URL('/anuncio.html', url.origin);
      alvo.search = url.search;
      return env.ASSETS.fetch(new Request(alvo.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};
