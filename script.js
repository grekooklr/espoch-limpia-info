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
      qrBox.textContent = "No se pudo generar el QR. Abre " + APP_URL;
    }
  }

  // Copiar enlace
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
        copyBtn.textContent = "Enlace copiado";
        showToast("Enlace copiado. Pégalo en WhatsApp o en tu navegador.");
        setTimeout(function () { copyBtn.textContent = "Copiar enlace"; }, 2500);
      };
      var fail = function () {
        showToast("No se pudo copiar. Selecciona el enlace de abajo y cópialo a mano.");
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
})();
