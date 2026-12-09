/* "Salve no celular" genérico (padrão de todas as ferramentas, 05/12/2026): folha que sobe sozinha
   uma vez por dia até a pessoa ter o app na tela do celular (e as notificações ligadas, se o app tiver).
   Uso: SalveApp.talvez({ chave, nome, icone, cor, motivo, temPush: async () => bool, ativarNotificacoes: async () => {} }) */
(function () {
  const UA = navigator.userAgent;
  const ehIOS = () => /iPhone|iPad|iPod/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const ehAndroid = () => /Android/i.test(UA);
  const instalado = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const dentroDeApp = () => /Instagram|FBAN|FBAV|FB_IAB|musical_ly|TikTok|Bytedance|Line\/|Snapchat|Pinterest|LinkedInApp/i.test(UA);
  const safari = () => ehIOS() && /Safari/i.test(UA) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//i.test(UA) && !dentroDeApp();
  const hoje = () => new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  let pedido = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); pedido = e; });

  const ico = {
    compartilhar: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>',
    mais: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
    sino: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
    pontos: '<svg width="24" height="24" viewBox="0 0 24 24" fill="#111"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    pontosV: '<svg width="24" height="24" viewBox="0 0 24 24" fill="#111"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
    link: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>',
  };

  function conteudo(o) {
    const temNotif = !!o.ativarNotificacoes;
    const sino = { i: ico.sino, t: "Ative as notificações", s: o.motivoAviso || "Os avisos importantes chegam no celular." };
    if (instalado()) return temNotif ? { modo: "notif", titulo: "Ative as notificações", txt: `Falta só um toque: ${o.motivoAviso || "ligue os avisos"}.`, itens: [sino, { i: ico.check, t: "Toque em Permitir", s: "Quando o celular perguntar." }] } : null;
    if (ehIOS() && (dentroDeApp() || !safari())) return { modo: "copiar", titulo: "Abra no Safari", txt: `Para ter ${o.nome} na tela do iPhone, abra pelo Safari. Daqui não dá para instalar.`, itens: [
      dentroDeApp() ? { i: ico.pontos, t: "Toque nos três pontinhos", s: "E escolha Abrir no navegador (ou no Safari)." } : { i: ico.link, t: "Copie o link no botão abaixo", s: "E cole na barra do Safari." },
      { i: ico.compartilhar, t: "No Safari, toque em Compartilhar", s: "Ou em ··· e depois em Compartilhar." },
      { i: ico.mais, t: "Adicionar à Tela de Início", s: "Role a lista para baixo para achar." }] };
    if (ehIOS()) return { modo: "ok", titulo: "Salve no celular", txt: `Deixe ${o.nome} na tela do seu iPhone: ${o.motivo}`, itens: [
      { i: ico.compartilhar, t: "Toque em Compartilhar", s: "Na barra do Safari (ou em ··· → Compartilhar)." },
      { i: ico.mais, t: "Adicionar à Tela de Início", s: "Role a lista para baixo e toque em Adicionar." },
      temNotif ? { i: ico.sino, t: "Abra pelo ícone e ative os avisos", s: "É pelo ícone que as notificações funcionam no iPhone." } : { i: ico.check, t: "Abra sempre pelo ícone", s: "Abre em tela cheia, como um app." }] };
    if (ehAndroid() && dentroDeApp()) return { modo: "copiar", titulo: "Abra no Chrome", txt: `Para instalar ${o.nome}, abra fora do Instagram/TikTok.`, itens: [
      { i: ico.pontosV, t: "Toque nos três pontinhos", s: "No canto de cima." }, { i: ico.link, t: "Abrir no Chrome", s: "Ou Abrir no navegador." }, { i: ico.mais, t: "Instale o app", s: "Este aviso volta para te guiar." }] };
    if (ehAndroid()) return { modo: pedido ? "instalar" : "ok", titulo: "Salve no celular", txt: `Instale ${o.nome}: ${o.motivo}`, itens: [
      pedido ? { i: ico.mais, t: "Toque em Instalar agora", s: "O ícone aparece junto com os seus apps." } : { i: ico.pontosV, t: "Toque nos três pontinhos", s: "No canto de cima do Chrome." },
      pedido ? { i: `<img src="${o.icone}" alt="" width="34" height="34" style="border-radius:9px">`, t: "Abra pelo ícone", s: "Na tela do celular." } : { i: ico.mais, t: "Instalar app", s: "Ou Adicionar à tela inicial." },
      temNotif ? sino : { i: ico.check, t: "Abra sempre pelo ícone", s: "Abre em tela cheia, como um app." }] };
    return null; // computador: não mostra
  }

  function css(cor) {
    if (document.getElementById("salve-css")) return;
    const st = document.createElement("style"); st.id = "salve-css";
    st.textContent = `
.salve-fundo{position:fixed;inset:0;z-index:2147482000;background:rgba(5,5,8,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}
.salve-fundo.on{opacity:1}
.salve-caixa{position:relative;width:min(520px,100%);max-height:94dvh;overflow:auto;background:#17171b;color:#f4f4f5;border:1px solid rgba(255,255,255,.12);border-radius:26px 26px 0 0;padding:22px 18px calc(18px + env(safe-area-inset-bottom));font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;transform:translateY(30px);transition:transform .3s}
.salve-fundo.on .salve-caixa{transform:none}
.salve-caixa h2{margin:0 44px 12px 2px;font-size:25px;letter-spacing:-.02em}
.salve-x{position:absolute;right:12px;top:12px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:#222;color:#eee;font-size:16px;cursor:pointer}
.salve-topo{display:flex;gap:14px;align-items:center;margin:0 0 16px}
.salve-topo img{flex:none;border-radius:16px;box-shadow:0 10px 26px rgba(0,0,0,.45)}
.salve-topo p{margin:0}
.salve-lista{list-style:none;margin:0 0 8px;padding:0;display:grid;gap:10px}
.salve-lista li{display:flex;align-items:center;gap:12px;background:#0f0f12;border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:12px 14px}
.salve-lista .n{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:${cor};color:#111;font-weight:800}
.salve-lista .ico{flex:none;width:50px;height:50px;border-radius:14px;background:#fff;display:grid;place-items:center}
.salve-lista .ico.pulsa{animation:salvePulsa 1.6s ease-in-out infinite}
@keyframes salvePulsa{0%,100%{box-shadow:0 0 0 0 ${cor}88}50%{box-shadow:0 0 0 8px ${cor}00}}
.salve-lista strong{display:block;font-size:16px;line-height:1.25}
.salve-lista small{display:block;font-size:13px;color:#a1a1aa;margin-top:2px}
.salve-msg{margin:4px 0;font-size:14px;color:#a1a1aa}
.salve-bt{width:100%;min-height:54px;font:700 17px system-ui,sans-serif;border-radius:999px;margin-top:6px;border:0;background:${cor};color:#111;cursor:pointer}
.salve-depois{display:block;margin:12px auto 0;background:none;border:0;color:#a1a1aa;font-size:14px;text-decoration:underline;cursor:pointer;min-height:44px}
@media (min-width:700px){.salve-fundo{align-items:center}.salve-caixa{border-radius:26px}}`;
    document.head.appendChild(st);
  }

  const outraAberta = () => !!document.querySelector('.salve-fundo, .tour-balao, [aria-modal="true"]:not([hidden])');

  function mostrar(c, o) {
    const marcar = () => { try { localStorage.setItem(o.chave, hoje()); } catch (e) {} };
    css(o.cor || "#e0b84a");
    const f = document.createElement("div");
    f.className = "salve-fundo"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true");
    const bt = { notif: "🔔 Ativar notificações", instalar: "📲 Instalar agora", copiar: "📋 Copiar link" }[c.modo] || "Entendi";
    f.innerHTML = `<div class="salve-caixa"><button type="button" class="salve-x" aria-label="Fechar">✕</button><h2></h2>
      <div class="salve-topo"><img src="${o.icone}" alt="" width="60" height="60"><p>${c.txt}</p></div>
      <ol class="salve-lista">${c.itens.map((it, k) => `<li><b class="n">${k + 1}</b><span class="ico${k === 0 ? " pulsa" : ""}">${it.i}</span><span><strong>${it.t}</strong>${it.s ? `<small>${it.s}</small>` : ""}</span></li>`).join("")}</ol>
      <p class="salve-msg" role="status"></p><button type="button" class="salve-bt">${bt}</button><button type="button" class="salve-depois">Fazer depois</button></div>`;
    f.querySelector("h2").textContent = c.titulo;
    const fechar = () => { f.classList.remove("on"); setTimeout(() => f.remove(), 250); marcar(); };
    f.querySelector(".salve-x").onclick = fechar; f.querySelector(".salve-depois").onclick = fechar;
    f.onclick = e => { if (e.target === f) fechar(); };
    const b = f.querySelector(".salve-bt"), msg = f.querySelector(".salve-msg");
    b.onclick = async () => {
      const url = o.url || (location.origin + location.pathname);
      if (c.modo === "copiar") { try { await navigator.clipboard.writeText(url); b.textContent = "✓ Link copiado"; } catch (e) { msg.textContent = url; } return; }
      if (c.modo === "instalar" && pedido) { const p = pedido; pedido = null; try { p.prompt(); const r = await p.userChoice; if (r && r.outcome === "accepted") { b.textContent = "✓ Instalado. Abra pelo ícone"; marcar(); } } catch (e) {} return; }
      if (c.modo === "notif" && o.ativarNotificacoes) { b.disabled = true; b.textContent = "Aguarde…"; try { await o.ativarNotificacoes(); } catch (e) {} fechar(); return; }
      fechar();
    };
    document.body.append(f);
    requestAnimationFrame(() => f.classList.add("on"));
  }

  window.SalveApp = {
    async talvez(o) {
      try { if (localStorage.getItem(o.chave) === hoje()) return; } catch (e) {}
      if (instalado() && (!o.ativarNotificacoes || (o.temPush && await o.temPush()))) return;
      const c = conteudo(o); if (!c) return;
      let n = 0;
      const tentar = () => { if (document.hidden || outraAberta()) { if (++n < 60) setTimeout(tentar, 4000); return; } mostrar(c, o); };
      setTimeout(tentar, o.espera || 5000);
    },
  };
})();
