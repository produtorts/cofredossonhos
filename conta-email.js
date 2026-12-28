// Confirmação de e-mail por código (27/12/2026), igual em todos os apps: Fábrica Dark, afiliados, Mark.IA, Rhema e Cofre.
// criar(): cria a conta e abre a tela do código. confirmar(): conta que ficou sem confirmar (login). recuperar(): link de senha nova.
(function () {
  "use strict";
  var FN = "https://rvkziyvihxweyrqnhuuh.supabase.co/functions/v1/conta-email", CHAVE = "sb_publishable_LHIUAPcrjo-5A62OVVAe6w_qfPlIAjv";
  var T = {
    pt: { t: "Confirme seu e-mail", s: "Mandamos um código de 6 números para", l: "Código", b: "Confirmar", c: "Conferindo…", r: "Mandar outro código", rs: "Outro código em ", v: "Trocar o e-mail", spam: "Não chegou? Olhe também no spam ou em Promoções.", ruim: "Código errado ou vencido. Confira ou peça outro.", novo: "Pronto, mandamos outro código. Vale só o último.", rede: "Sem conexão agora. Tente de novo.",
      existe: "Esse e-mail já tem conta. Toque em Entrar.", email: "Confira o seu e-mail.", senha: "Escolha uma senha mais forte.", muitos: "Muitos pedidos agora. Espere alguns minutos e tente de novo.", cedo: "Espere uns segundos e tente de novo.", cheio: "Não conseguimos mandar o código agora. Tente de novo mais tarde ou chame a gente no WhatsApp.", envio: "Não conseguimos mandar o e-mail agora. Tente de novo em instantes.", agora: "Não deu certo agora. Tente de novo em instantes." },
    en: { t: "Confirm your email", s: "We sent a 6-digit code to", l: "Code", b: "Confirm", c: "Checking…", r: "Send another code", rs: "Send another in ", v: "Change email", spam: "Didn't get it? Check your spam folder too.", ruim: "Wrong or expired code. Check it or ask for another one.", novo: "Done, we sent another code. Only the latest one works.", rede: "No connection right now. Try again.",
      existe: "This email already has an account. Sign in instead.", email: "Check your email address.", senha: "Choose a stronger password.", muitos: "Too many requests. Wait a few minutes and try again.", cedo: "Wait a few seconds and try again.", cheio: "We couldn't send the code right now. Try again later.", envio: "We couldn't send the email right now. Try again shortly.", agora: "Something went wrong. Try again shortly." },
    es: { t: "Confirma tu correo", s: "Enviamos un código de 6 números a", l: "Código", b: "Confirmar", c: "Comprobando…", r: "Enviar otro código", rs: "Enviar otro en ", v: "Cambiar el correo", spam: "¿No llegó? Mira también en spam.", ruim: "Código incorrecto o vencido. Revísalo o pide otro.", novo: "Listo, enviamos otro código. Solo vale el último.", rede: "Sin conexión ahora. Inténtalo de nuevo.",
      existe: "Ese correo ya tiene cuenta. Entra con ella.", email: "Revisa tu correo.", senha: "Elige una contraseña más segura.", muitos: "Demasiados intentos. Espera unos minutos.", cedo: "Espera unos segundos e inténtalo de nuevo.", cheio: "No pudimos enviar el código ahora. Inténtalo más tarde.", envio: "No pudimos enviar el correo ahora. Inténtalo en un momento.", agora: "Algo falló. Inténtalo en un momento." }
  };
  function tx() { return T[String(document.documentElement.lang || "pt").slice(0, 2)] || T.pt; }
  function falha(cod) { var e = new Error(tx()[cod] || tx().agora); e.codigo = cod; return e; }
  function chamar(corpo) {
    return fetch(FN, { method: "POST", headers: { "Content-Type": "application/json", apikey: CHAVE }, body: JSON.stringify(corpo) })
      .catch(function () { throw falha("rede"); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw falha(j.erro || "agora"); return j; }); });
  }
  var CORES = {
    escuro: { f: "#17171A", x: "#EDE8DF", m: "#A39E95", i: "#0E0E10", l: "#3a3a40", b: "#FF4A1C", bt: "#140a06", e: "#FF9C8A" },
    claro: { f: "#FFFDF8", x: "#26241d", m: "#6d675a", i: "#ffffff", l: "#cfc8b8", b: "#4b5a26", bt: "#ffffff", e: "#a5341c" }
  };
  // tela do código; resolve com { user, session } ou rejeita com codigo "cancelado"
  function tela(sb, o) {
    var t = tx(), c = Object.assign({}, CORES[o.tema || "escuro"], o.cor ? { b: o.cor } : {}, o.corTexto ? { bt: o.corTexto } : {});
    return new Promise(function (ok, nao) {
      var d = document.createElement("div"); d.id = "conta-codigo"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "cc-t"); d.setAttribute("translate", "no");
      d.innerHTML = '<style>#conta-codigo{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto;font-family:"Instrument Sans",Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}'
        + '#conta-codigo form{box-sizing:border-box;width:100%;max-width:400px;margin:auto;background:' + c.f + ';color:' + c.x + ';border-radius:20px;padding:26px 22px;text-align:left}'
        + '#conta-codigo h2{margin:0 0 8px;font-family:inherit;font-weight:700;letter-spacing:0;text-transform:none;font-size:22px;line-height:1.2;color:' + c.x + '}#conta-codigo p{margin:0;font-size:15px;line-height:1.5;color:' + c.m + '}#conta-codigo p b{color:' + c.x + ';overflow-wrap:anywhere}'
        + '#conta-codigo label{display:block;margin:18px 0 6px;font-size:14px;font-weight:600;letter-spacing:0;text-transform:none;color:' + c.x + '}'
        + '#conta-codigo input{box-sizing:border-box;width:100%;height:60px;margin:0;padding:0 8px;border:1.5px solid ' + c.l + ';border-radius:14px;background:' + c.i + ';color:' + c.x + ';font-size:28px;font-weight:700;letter-spacing:8px;text-align:center;font-family:inherit}#conta-codigo input:focus{outline:3px solid ' + c.b + ';outline-offset:1px}'
        + '#conta-codigo button{font-family:inherit;cursor:pointer;min-height:48px;border-radius:14px;font-size:16px}#conta-codigo .cc-ok{width:100%;margin:14px 0 0;border:0;background:' + c.b + ';color:' + c.bt + ';font-weight:700}#conta-codigo .cc-ok:disabled{opacity:.6}'
        + '#conta-codigo .cc-l{display:flex;gap:8px;margin-top:8px}#conta-codigo .cc-l button{flex:1;border:0;background:none;color:' + c.x + ';text-decoration:underline;font-size:14px;font-weight:500;padding:0 2px;white-space:nowrap}#conta-codigo .cc-l button:disabled{color:' + c.m + ';text-decoration:none}'
        + '#conta-codigo .cc-m{min-height:22px;margin-top:10px;font-size:14px}#conta-codigo .cc-m.erro{color:' + c.e + '}</style>'
        + '<form novalidate><h2 id="cc-t"></h2><p><span></span> <b></b></p><label for="cc-c"></label><input id="cc-c" inputmode="numeric" autocomplete="one-time-code" maxlength="6"><button class="cc-ok" type="submit"></button><p class="cc-m" role="status" aria-live="polite"></p><div class="cc-l"><button type="button" class="cc-r"></button><button type="button" class="cc-v"></button></div></form>';
      var q = function (s) { return d.querySelector(s); }, inp = q("input"), bt = q(".cc-ok"), m = q(".cc-m"), r = q(".cc-r"), v = q(".cc-v"), foco = document.activeElement, rel, ocupado = false;
      q("h2").textContent = t.t; q("p span").textContent = t.s; q("p b").textContent = o.email; q("label").textContent = t.l; bt.textContent = t.b; v.textContent = t.v; m.textContent = t.spam;
      function msg(s, erro) { m.textContent = s; m.className = "cc-m" + (erro ? " erro" : ""); }
      function espera(n) { clearInterval(rel); r.disabled = true; r.textContent = t.rs + n + "s"; rel = setInterval(function () { n--; if (n <= 0) { clearInterval(rel); r.disabled = false; r.textContent = t.r; } else r.textContent = t.rs + n + "s"; }, 1000); }
      function sair() { clearInterval(rel); d.remove(); if (foco && foco.focus) try { foco.focus(); } catch (_) {} }
      inp.addEventListener("input", function () { inp.value = inp.value.replace(/\D/g, "").slice(0, 6); if (inp.value.length === 6) conferir(); });
      q("form").addEventListener("submit", function (e) { e.preventDefault(); conferir(); });
      function conferir() {
        if (ocupado) return; var cod = inp.value.replace(/\D/g, ""); if (cod.length < 6) return msg(t.ruim, true);
        ocupado = true; bt.disabled = true; bt.textContent = t.c; msg("");
        sb.auth.verifyOtp({ email: o.email, token: cod, type: "email" }).then(function (x) {
          if (x.error || !x.data || !x.data.session) { msg(/fetch|network/i.test((x.error || {}).message || "") ? t.rede : t.ruim, true); inp.select(); return; }
          // garante que a senha que vale é a que esta pessoa digitou
          var p = o.senha ? sb.auth.updateUser({ password: o.senha }).catch(function () {}) : Promise.resolve();
          return p.then(function () { return sb.auth.getSession(); }).then(function (s) { sair(); ok({ user: x.data.user, session: (s.data && s.data.session) || x.data.session }); });
        }).catch(function () { msg(t.rede, true); }).then(function () { ocupado = false; bt.disabled = false; bt.textContent = t.b; });
      }
      r.addEventListener("click", function () { espera(30); chamar({ acao: "reenviar", app: o.app, email: o.email }).then(function () { msg(t.novo); inp.value = ""; inp.focus(); }).catch(function (e) { msg(e.message, true); }); });
      v.addEventListener("click", function () { sair(); nao(Object.assign(new Error(""), { codigo: "cancelado" })); });
      document.body.appendChild(d); espera(30); setTimeout(function () { inp.focus(); }, 60);
    });
  }
  window.ContaEmail = {
    criar: function (sb, o) { o.email = String(o.email).trim().toLowerCase(); return chamar({ acao: "criar", app: o.app, email: o.email, senha: o.senha, dados: o.dados || {} }).then(function () { return tela(sb, o); }); },
    naoConfirmado: function (erro) { return !!erro && (erro.code === "email_not_confirmed" || /email not confirmed/i.test(erro.message || "")); },
    confirmar: function (sb, o) { o.email = String(o.email).trim().toLowerCase(); return chamar({ acao: "reenviar", app: o.app, email: o.email }).catch(function (e) { if (e.codigo !== "cedo") throw e; }).then(function () { return tela(sb, o); }); },
    recuperar: function (app, email, caminho) { return chamar({ acao: "recuperar", app: app, email: String(email).trim().toLowerCase(), caminho: caminho || "/" }); }
  };
})();
