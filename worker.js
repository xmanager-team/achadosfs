export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const temExtensao = /\.[a-z0-9]+$/i.test(pathname);

    // Se for arquivo real (.html, .css, .js, imagem) ou a raiz, entrega direto
    if (pathname === '/' || pathname === '/anuncio' || temExtensao) {
      return env.ASSETS.fetch(request);
    }

    // Se for um slug de anúncio (ex: /prancha-de-surf), busca /anuncio sem redirecionar
    const segmentos = pathname.split('/').filter(Boolean);
    if (segmentos.length === 1) {
      const alvo = new URL('/anuncio', url.origin);
      alvo.search = url.search;
      const res = await env.ASSETS.fetch(alvo.toString());
      return new Response(res.body, {
        status: res.status,
        headers: res.headers,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
