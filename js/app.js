(() => {
  const $ = (s) => document.querySelector(s);
  const app = $("#app");

  const escapar = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const embaralhar = (a) => {
    a = [...a];
    for (let k = a.length - 1; k > 0; k--) {
      const j = (Math.random() * (k + 1)) | 0;
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  };
  // Verdadeiro/Falso mantém a ordem original das alternativas
  const ehVF = (o) => o.length === 2 && o[0] === "Verdadeiro";
  const totalQuestoes = TESTES.reduce((n, t) => n + t.questoes.length, 0);

  const estado = {
    selecionados: new Set(TESTES.map((t) => t.id)),
    embaralhar: true,
    fila: [],
    i: 0,
    acertos: 0,
    erradas: [],
    ativa: false, // há uma rodada em andamento?
  };

  // ---- Progresso salvo no navegador (localStorage) ----
  const CHAVE = "treino-laravel:v1";
  const porId = {};
  TESTES.forEach((t) => t.questoes.forEach((q, n) => {
    q.id = `${t.id}:${n}`;
    porId[q.id] = q;
  }));

  function salvar() {
    const dados = {
      selecionados: [...estado.selecionados],
      embaralhar: estado.embaralhar,
      sessao: estado.ativa ? {
        fila: estado.fila.map((q) => q.id),
        i: estado.i,
        acertos: estado.acertos,
        erradas: estado.erradas.map((q) => q.id),
      } : null,
    };
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) {}
  }

  function carregar() {
    let d = {};
    try { d = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) {}
    if (Array.isArray(d.selecionados)) {
      estado.selecionados = new Set(d.selecionados.filter((id) => TESTES.some((t) => t.id === id)));
    }
    if (typeof d.embaralhar === "boolean") estado.embaralhar = d.embaralhar;
    const s = d.sessao;
    if (s && Array.isArray(s.fila) && s.fila.length && s.fila.every((id) => porId[id]) && s.i < s.fila.length) {
      estado.fila = s.fila.map((id) => porId[id]);
      estado.i = s.i;
      estado.acertos = s.acertos || 0;
      estado.erradas = (s.erradas || []).filter((id) => porId[id]).map((id) => porId[id]);
      estado.ativa = true;
    }
  }

  function telaInicial() {
    app.innerHTML = `<h1>Treino — Laravel</h1>
      <p class="s">Escolha os minitestes e comece.</p>
      ${blocoRanking()}
      ${estado.ativa ? `<div class="card"><b>Rodada em andamento</b>
        <p class="s" style="margin:4px 0 10px">Questão ${estado.i + 1} de ${estado.fila.length} · ${estado.acertos} acertos</p>
        <div class="row" style="margin-top:0"><button class="btn" id="cont">Continuar</button>
        <button class="btn g" id="desc">Descartar</button></div></div>` : ""}
      <div class="row" style="margin:0 0 10px">
        <button class="btn g" id="todos" style="padding:8px 14px" ${estado.selecionados.size === TESTES.length ? "disabled" : ""}>Marcar todos</button>
        <button class="btn g" id="nenhum" style="padding:8px 14px" ${estado.selecionados.size === 0 ? "disabled" : ""}>Desmarcar tudo</button>
      </div>
      <div class="grid">${TESTES.map((t) => `
        <button class="t ${estado.selecionados.has(t.id) ? "on" : ""}" data-id="${t.id}">
          <span>${t.titulo}${t.novo ? ' <em class="selo">Novo</em>' : ""}</span><small>${t.questoes.length} questões</small>
        </button>`).join("")}</div>
      <label><input type="checkbox" id="emb" ${estado.embaralhar ? "checked" : ""}> Embaralhar questões e alternativas</label>
      <div class="row"><button class="btn" id="go" ${estado.selecionados.size ? "" : "disabled"}>Começar</button></div>`;

    if (estado.ativa) {
      $("#cont").onclick = mostrarQuestao;
      $("#desc").onclick = () => { estado.ativa = false; salvar(); telaInicial(); };
    }
    ligarRanking();
    $("#todos").onclick = () => { estado.selecionados = new Set(TESTES.map((t) => t.id)); salvar(); telaInicial(); };
    $("#nenhum").onclick = () => { estado.selecionados.clear(); salvar(); telaInicial(); };
    app.querySelectorAll(".t").forEach((b) => (b.onclick = () => {
      const id = b.dataset.id;
      estado.selecionados.has(id) ? estado.selecionados.delete(id) : estado.selecionados.add(id);
      salvar();
      telaInicial();
    }));
    $("#emb").onchange = (e) => { estado.embaralhar = e.target.checked; salvar(); };
    $("#go").onclick = () => iniciar(
      TESTES.filter((t) => estado.selecionados.has(t.id)).flatMap((t) => t.questoes)
    );
  }

  // ---- Ranking online (só aparece se o Firebase estiver configurado) ----
  function blocoRanking() {
    if (!window.Ranking || !Ranking.disponivel) return "";
    const nome = Ranking.apelido();
    if (nome) {
      return `<div class="card topo"><span>Jogando como <b>${escapar(nome)}</b>
        <button class="btn g" id="troca" style="padding:2px 10px;min-height:30px;margin-left:6px">trocar</button></span>
        <button class="btn" id="rk" style="padding:8px 14px">🏆 Ranking</button></div>`;
    }
    return `<div class="card"><b>🏆 Entre no ranking</b>
      <p class="s" style="margin:4px 0 10px">Escolha um apelido (não use seu nome completo).</p>
      <div class="row" style="margin:0"><input id="apelido" maxlength="20" placeholder="Seu apelido"
        style="flex:1;min-width:0;padding:10px;border:1px solid var(--bd);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit">
        <button class="btn" id="salvarNome">Entrar</button></div>
      <p id="erroNome" class="s" style="margin:6px 0 0;color:var(--er)"></p></div>`;
  }

  function ligarRanking() {
    if (!window.Ranking || !Ranking.disponivel) return;
    if (Ranking.apelido()) {
      $("#rk").onclick = telaRanking;
      $("#troca").onclick = () => { Ranking.limparApelido(); telaInicial(); };
    } else {
      $("#salvarNome").onclick = () => {
        if (Ranking.definirApelido($("#apelido").value)) telaInicial();
        else $("#erroNome").textContent = "Use de 2 a 20 caracteres.";
      };
    }
  }

  async function telaRanking() {
    app.innerHTML = `<div class="topo"><h1 style="margin:0">🏆 Ranking</h1><button class="btn g" id="inicio">← Início</button></div>
      <p class="s" style="margin:6px 0 14px">Pontos = questões diferentes que você já acertou (máx. ${totalQuestoes}). Empate: maior precisão.</p>
      <div id="lista" class="card">Carregando…</div>
      <div class="row"><button class="btn g" id="atualizar">Atualizar</button></div>`;
    $("#inicio").onclick = telaInicial;
    $("#atualizar").onclick = telaRanking;
    try {
      await Ranking.sincronizar();
      const lista = await Ranking.top(50);
      const medalhas = ["🥇", "🥈", "🥉"];
      $("#lista").innerHTML = lista.length ? lista.map((j, n) => `
        <div class="lin ${j.id === Ranking.meuId() ? "eu" : ""}">
          <span class="pos">${medalhas[n] || n + 1}</span><span>${escapar(j.apelido || "—")}</span>
          <span class="pt">${j.pontos}/${totalQuestoes}</span><small>${j.precisao}%</small></div>`).join("")
        : "Ninguém no ranking ainda. Seja o primeiro!";
    } catch (e) {
      $("#lista").textContent = "Não foi possível carregar o ranking agora. Verifique a internet e tente de novo.";
    }
  }

  function iniciar(lista) {
    estado.fila = estado.embaralhar ? embaralhar(lista) : lista;
    estado.i = 0;
    estado.acertos = 0;
    estado.erradas = [];
    estado.ativa = true;
    mostrarQuestao();
  }

  function mostrarQuestao() {
    salvar();
    const q = estado.fila[estado.i];
    const total = estado.fila.length;
    let opcoes = q.alternativas.map((texto, n) => ({ texto, certa: n === q.correta }));
    if (estado.embaralhar && !ehVF(q.alternativas)) opcoes = embaralhar(opcoes);

    app.innerHTML = `<div class="topo">
        <p class="s">Questão ${estado.i + 1} de ${total} · Acertos: ${estado.acertos}</p>
        <button class="btn g" id="inicio">← Início</button>
      </div>
      <div class="bar"><i style="width:${(estado.i / total) * 100}%"></i></div>
      <div class="card"><b>${escapar(q.pergunta)}</b></div>
      <div id="opcoes"></div><div id="feedback"></div>`;
    $("#inicio").onclick = telaInicial;

    const caixa = $("#opcoes");
    opcoes.forEach((op) => {
      const b = document.createElement("button");
      b.className = "o";
      b.textContent = op.texto;
      b.onclick = () => responder(b, op, opcoes, q);
      caixa.appendChild(b);
    });
  }

  function responder(botao, op, opcoes, q) {
    $("#opcoes").querySelectorAll("button").forEach((x, n) => {
      x.disabled = true;
      if (opcoes[n].certa) x.classList.add("ok");
    });
    if (window.Ranking) Ranking.registrar(q.id, op.certa);
    if (op.certa) estado.acertos++;
    else { botao.classList.add("er"); estado.erradas.push(q); }

    const ultima = estado.i + 1 >= estado.fila.length;
    $("#feedback").innerHTML = `<div class="fb ${op.certa ? "ok" : "er"}">
        <b>${op.certa ? "Correto." : "Errou."}</b> ${escapar(q.feedback)}</div>
      <div class="row sticky"><button class="btn" id="prox">${ultima ? "Ver resultado" : "Próxima"}</button></div>`;
    $("#prox").onclick = () => {
      estado.i++;
      ultima ? mostrarResultado() : mostrarQuestao();
    };
  }

  function mostrarResultado() {
    estado.ativa = false;
    salvar();
    if (window.Ranking) Ranking.sincronizar().catch(() => {});
    const total = estado.fila.length;
    const pct = Math.round((estado.acertos / total) * 100);
    app.innerHTML = `<h1>Resultado</h1>
      <div class="big">${estado.acertos}/${total}</div>
      <p class="s">${pct}% de acertos</p>
      <div class="row">
        ${estado.erradas.length ? `<button class="btn" id="refazer">Refazer as ${estado.erradas.length} que errei</button>` : ""}
        ${window.Ranking && Ranking.disponivel && Ranking.apelido() ? '<button class="btn" id="rk2">🏆 Ver ranking</button>' : ""}
        <button class="btn g" id="inicio">Voltar ao início</button>
      </div>`;
    if (estado.erradas.length) $("#refazer").onclick = () => iniciar(estado.erradas);
    if ($("#rk2")) $("#rk2").onclick = telaRanking;
    $("#inicio").onclick = telaInicial;
  }

  carregar();
  estado.ativa ? mostrarQuestao() : telaInicial();
})();
