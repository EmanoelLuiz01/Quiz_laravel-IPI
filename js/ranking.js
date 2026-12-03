// Ranking online com Firebase (Auth anônima + Firestore). Fica inativo sem configuração.
(() => {
  const cfg = window.FIREBASE_CONFIG;
  const disponivel = !!(cfg && cfg.projectId && window.firebase);
  const KEY = "treino-laravel:ranking:v1";
  const local = { apelido: "", dominadas: [], respondidas: 0, certas: 0 };
  try { Object.assign(local, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const salvarLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(local)); } catch (e) {} };

  let db, uid, iniciando, timer;

  function iniciar() {
    if (iniciando) return iniciando;
    iniciando = (async () => {
      firebase.initializeApp(cfg);
      const cred = await firebase.auth().signInAnonymously();
      uid = cred.user.uid;
      db = firebase.firestore();
      // junta o que já existe na nuvem com o que está salvo neste aparelho
      const snap = await db.collection("jogadores").doc(uid).get();
      if (snap.exists) {
        const d = snap.data();
        local.dominadas = [...new Set([...local.dominadas, ...(d.dominadas || [])])];
        local.respondidas = Math.max(local.respondidas, d.respondidas || 0);
        local.certas = Math.max(local.certas, d.certas || 0);
        if (!local.apelido && d.apelido) local.apelido = d.apelido;
        salvarLocal();
      }
    })().catch((e) => { iniciando = null; throw e; });
    return iniciando;
  }

  async function sincronizar() {
    if (!disponivel || !local.apelido) return;
    await iniciar();
    await db.collection("jogadores").doc(uid).set({
      apelido: local.apelido,
      dominadas: local.dominadas,
      pontos: local.dominadas.length,
      respondidas: local.respondidas,
      certas: local.certas,
      atualizado: firebase.firestore.FieldValue.serverTimestamp(),
    });
  }

  function registrar(id, acertou) {
    local.respondidas++;
    if (acertou) {
      local.certas++;
      if (!local.dominadas.includes(id)) local.dominadas.push(id);
    }
    salvarLocal();
    clearTimeout(timer);
    timer = setTimeout(() => sincronizar().catch(() => {}), 2500);
  }

  function definirApelido(nome) {
    nome = String(nome || "").replace(/\s+/g, " ").trim();
    if (nome.length < 2 || nome.length > 20) return false;
    local.apelido = nome;
    salvarLocal();
    sincronizar().catch(() => {});
    return true;
  }

  async function top(n) {
    await iniciar();
    const snap = await db.collection("jogadores").orderBy("pontos", "desc").limit(n).get();
    return snap.docs.map((d) => {
      const x = d.data();
      return { id: d.id, apelido: x.apelido, pontos: x.pontos || 0,
               precisao: x.respondidas ? Math.round((x.certas / x.respondidas) * 100) : 0 };
    }).sort((a, b) => b.pontos - a.pontos || b.precisao - a.precisao);
  }

  window.Ranking = {
    disponivel,
    apelido: () => local.apelido,
    limparApelido: () => { local.apelido = ""; salvarLocal(); },
    definirApelido, registrar, sincronizar, top,
    meuId: () => uid,
  };
})();
