(function () {
  "use strict";

  var APP_URL = "https://grekooklr.github.io/espoch-limpia-web/";

  // Código QR
  var qrBox = document.getElementById("qrcode");
  if (qrBox) {
    if (typeof QRCode !== "undefined") {
      new QRCode(qrBox, {
        text: APP_URL,
        width: 440,
        height: 440,
        colorDark: "#2E4A17",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.M
      });
    } else {
      qrBox.textContent = "No se pudo generar el QR.";
    }
  }

  // Copiar link
  var copyBtn = document.getElementById("copyBtn");
  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast(msg) {
    toast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.textContent = ""; }, 3000);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var done = function () {
        copyBtn.textContent = "¡Copiado!";
        showToast("Link copiado. Pégalo en WhatsApp o en tu navegador.");
        setTimeout(function () { copyBtn.textContent = "Copiar link"; }, 2500);
      };
      var fail = function () {
        showToast("No se pudo copiar: " + APP_URL);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(APP_URL).then(done, function () {
          fallbackCopy(APP_URL) ? done() : fail();
        });
      } else {
        fallbackCopy(APP_URL) ? done() : fail();
      }
    });
  }

  // Ver QR (solo en móvil)
  var qrBtn = document.getElementById("qrBtn");
  var qrPanel = document.getElementById("qrPanel");
  var qrClose = document.getElementById("qrClose");

  function setQr(open) {
    if (!qrPanel) return;
    qrPanel.classList.toggle("is-open", open);
    if (qrBtn) qrBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && qrClose) qrClose.focus();
    if (!open && qrBtn) qrBtn.focus();
  }

  if (qrBtn) qrBtn.addEventListener("click", function () { setQr(true); });
  if (qrClose) qrClose.addEventListener("click", function () { setQr(false); });
  if (qrPanel) {
    qrPanel.addEventListener("click", function (e) {
      if (e.target === qrPanel) setQr(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && qrPanel && qrPanel.classList.contains("is-open")) setQr(false);
  });
})();
