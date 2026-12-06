/* Capa de datos. La interfaz SOLO habla con VOCES.store (list, create, toggleLike).
   Para conectar una base de datos, reemplaza el cuerpo de estos tres métodos por llamadas a tu API
   (fetch/Supabase/Firebase). Ahí mismo caben moderación (antes de create), realtime (suscripción que
   avise a app.js) y likes persistentes (guardar por visitante). */
(function (V) {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const now = Date.now();
  const posts = V.seed.map((p, i) => ({ id: 's' + i, name: p.n, text: p.t, likes: p.l, createdAt: now - p.m * 60000 }));
  const liked = new Set();
  const view = p => ({ ...p, liked: liked.has(p.id) });

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  V.store = {
    async list(sort) {
      await wait(450); // simula la red para mostrar el estado de carga
      const c = [...posts];
      if (sort === 'trending') c.sort((a, b) => b.likes - a.likes || b.createdAt - a.createdAt);
      else if (sort === 'recent') c.sort((a, b) => b.createdAt - a.createdAt);
      else shuffle(c);
      return c.map(view);
    },
    async create({ name, text }) {
      await wait(350);
      const p = { id: 'u' + now + posts.length, name: name.slice(0, 24), text: text.slice(0, 280), likes: 0, createdAt: Date.now() };
      posts.push(p);
      return view(p);
    },
    async toggleLike(id) {
      const p = posts.find(x => x.id === id);
      if (!p) return null;
      if (liked.has(id)) { liked.delete(id); p.likes--; } else { liked.add(id); p.likes++; }
      return { likes: p.likes, liked: liked.has(id) };
    }
  };
})(window.VOCES);
