const PAGINAS = new Set([
  'index',
  'header',
  'anuncio',
  'categoria',
  'aluguel',
  'anunciar',
  'chat',
  'docacao',
  'doacao',
  'gerenciar',
  'login',
  'mensagens',
  'minha-conta',
  'notificacoes',
  'produto',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const segmentos = pathname.split('/').filter(Boolean);

    const servir = (arquivo) => {
      const alvo = new URL(url);
      alvo.pathname = arquivo;
      return env.ASSETS.fetch(new Request(alvo, request));
    };

    if (pathname === '/') return servir('/index.html');
    if (/\.[a-z0-9]+$/i.test(pathname)) return env.ASSETS.fetch(request);

    if (segmentos.length === 1) {
      const nome = segmentos[0];
      return servir(PAGINAS.has(nome) ? `/${nome}.html` : '/anuncio.html');
    }

    return env.ASSETS.fetch(request);
  },
};
