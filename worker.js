export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const temExtensao = /\.[a-z0-9]+$/i.test(pathname);

    if (pathname === '/' || pathname === '/anuncio' || pathname === '/anuncio.html' || temExtensao) {
      return env.ASSETS.fetch(request);
    }

    const segmentos = pathname.split('/').filter(Boolean);
    if (segmentos.length === 1) {
      const alvo = new URL('/anuncio.html', url.origin);
      alvo.search = url.search;
      return env.ASSETS.fetch(new Request(alvo.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};
