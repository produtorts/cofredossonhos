/* Tour guiado que aponta os botões de verdade da tela (padrão de todos os apps, 07/12/2026).
   Uso: Tour.iniciar("chave-unica", [{ sel: "#botao", titulo: "Criar", texto: "O que esse botão faz" }, ...], { cor: "#e0b84a" })
   Mostra 1 vez por aparelho (chave no localStorage). Tour.reabrir("chave", passos) mostra de novo.
   Pula sozinho os passos cujo botão não está visível na tela (ex.: menu de baixo no computador). */
(function () {
  const visivel = el => { if (!el) return false; const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 4 && r.height > 4 && s.visibility !== "hidden" && s.display !== "none"; };
  const ja = k => { try { return localStorage.getItem("tour:" + k) === "1"; } catch { return false; } };
  const marcar = k => { try { localStorage.setItem("tour:" + k, "1"); } catch {} };
  let aberto = null;

  function css(cor) {
    if (document.getElementById("tour-css")) return;
    const st = document.createElement("style"); st.id = "tour-css";
    st.textContent = `
.tour-anel{position:fixed;z-index:2147483000;border-radius:14px;box-shadow:0 0 0 3px ${cor},0 0 0 9999px rgba(0,0,0,.72);transition:all .28s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.tour-balao{position:fixed;z-index:2147483001;left:12px;right:12px;max-width:380px;margin:0 auto;background:#16161a;color:#f4f4f5;border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:16px 16px 12px;font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.5);transition:top .28s,bottom .28s}
.tour-balao b{display:block;font-size:16px;margin-bottom:4px}
.tour-balao p{margin:0 0 12px;color:#cfcfd4}
.tour-rodape{display:flex;align-items:center;gap:8px}
.tour-rodape span{flex:1;font-size:13px;color:#9a9aa2}
.tour-rodape button{min-height:44px;padding:0 16px;border-radius:12px;border:0;font:600 15px system-ui,sans-serif;cursor:pointer}
.tour-pular{background:transparent;color:#9a9aa2}
.tour-prox{background:${cor};color:#111}`;
    document.head.appendChild(st);
  }

  function fechar() { if (!aberto) return; aberto.anel.remove(); aberto.balao.remove(); window.removeEventListener("resize", aberto.pos); aberto = null; }

  function mostrar(chave, passos, op) {
    fechar();
    const lista = passos.filter(p => visivel(typeof p.sel === "string" ? document.querySelector(p.sel) : p.sel));
    if (!lista.length) return false;
    css(op.cor || "#e0b84a");
    const anel = document.createElement("div"); anel.className = "tour-anel";
    const balao = document.createElement("div"); balao.className = "tour-balao"; balao.setAttribute("role", "dialog"); balao.setAttribute("aria-live", "polite");
    document.body.append(anel, balao);
    let i = 0;
    const pos = () => {
      const p = lista[i]; const el = typeof p.sel === "string" ? document.querySelector(p.sel) : p.sel;
      if (!el) return;
      const r = el.getBoundingClientRect(), m = 6;
      const t = Math.max(2, r.top - m), l = Math.max(2, r.left - m), b = Math.min(innerHeight - 2, r.bottom + m), d = Math.min(innerWidth - 2, r.right + m);
      Object.assign(anel.style, { top: t + "px", left: l + "px", width: (d - l) + "px", height: (b - t) + "px" });
      const embaixo = r.top + r.height / 2 > innerHeight / 2;
      balao.style.top = embaixo ? "auto" : Math.min(innerHeight - 200, r.bottom + 16) + "px";
      balao.style.bottom = embaixo ? (innerHeight - r.top + 16) + "px" : "auto";
    };
    const desenhar = () => {
      const p = lista[i]; const el = typeof p.sel === "string" ? document.querySelector(p.sel) : p.sel;
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      balao.innerHTML = `<b></b><p></p><div class="tour-rodape"><span>${i + 1} de ${lista.length}</span><button type="button" class="tour-pular">Pular</button><button type="button" class="tour-prox">${i === lista.length - 1 ? "Entendi" : "Próximo"}</button></div>`;
      balao.querySelector("b").textContent = p.titulo; balao.querySelector("p").textContent = p.texto;
      balao.querySelector(".tour-pular").onclick = () => { marcar(chave); fechar(); };
      balao.querySelector(".tour-prox").onclick = () => { if (i < lista.length - 1) { i++; desenhar(); } else { marcar(chave); fechar(); if (op.aoTerminar) op.aoTerminar(); } };
      setTimeout(pos, 260); pos();
      balao.querySelector(".tour-prox").focus({ preventScroll: true });
    };
    aberto = { anel, balao, pos };
    window.addEventListener("resize", pos);
    desenhar();
    return true;
  }

  window.Tour = {
    iniciar(chave, passos, op = {}) { if (ja(chave)) return false; return mostrar(chave, passos, op); },
    reabrir(chave, passos, op = {}) { return mostrar(chave, passos, op); },
    jaViu: ja,
    fechar,
  };
})();
