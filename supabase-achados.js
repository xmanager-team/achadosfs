export const SUPABASE_URL = 'https://SEU-PROJETO.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_wx-CwiU_Fjt0_cui7ovtKw_mOOHn52m';

const FOTOS_GENERICAS_POR_CATEGORIA = {
  'Celulares': [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80'
  ],
  'Móveis': [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=700&q=80'
  ],
  'Praia e Esporte': [
    'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80'
  ],
  'Ferramentas': [
    'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80'
  ],
  'Bebês': [
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80'
  ],
  'Roupas': [
    'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80'
  ],
  'Livros': [
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80'
  ],
  'Outros': [
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80'
  ]
};

export function fotoGenericaPorCategoria(categoria, seed = '') {
  const lista = FOTOS_GENERICAS_POR_CATEGORIA[categoria] || FOTOS_GENERICAS_POR_CATEGORIA['Outros'];
  const hash = [...String(categoria) + String(seed)].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return lista[hash % lista.length];
}

export function paginaPorTipo(tipo) {
  if (tipo === 'aluguel') return 'aluguel.html';
  if (tipo === 'doacao') return 'doacao.html';
  return 'produto.html';
}

export async function buscarAnunciosReais({ tipo = null, categoria = null } = {}) {
  const url = new URL(`${SUPABASE_URL}/rest/v1/anuncios`);
  url.searchParams.set('select', '*');
  url.searchParams.set('ativo', 'eq.true');
  url.searchParams.set('order', 'created_at.desc');
  if (tipo) url.searchParams.set('tipo', `eq.${tipo}`);
  if (categoria) url.searchParams.set('categoria', `eq.${categoria}`);

  const res = await fetch(url.toString(), {
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
    }
  });

  if (!res.ok) throw new Error(`Erro ao carregar anúncios (${res.status})`);
  const rows = await res.json();
  return Array.isArray(rows) ? rows : [];
}

export async function inserirAnuncioReal(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/anuncios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Prefer: 'return=representation'
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Falha ao publicar (${res.status})`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data[0] : data;
}
