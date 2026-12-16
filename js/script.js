(function () {
  "use strict";

  // ===========================================================
  // 1) ENLACE DE COMPRA — venta de entradas en Eventbrite
  // ===========================================================
  var TICKET_URL = "https://www.eventbrite.es/e/xtreme-fighters-kontact-tickets-2006914160278?aff=oddtdtcreator";

  document.querySelectorAll("[data-buy]").forEach(function (btn) {
    btn.setAttribute("href", TICKET_URL);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
  });

  // ===========================================================
  // 2) CUENTA ATRÁS — edita la fecha/hora del evento
  // ===========================================================
  var EVENT_DATE = new Date("2027-01-30T18:00:00+01:00");

  var tickerContents = document.querySelectorAll(".ticker-content");
  var REPEATS = 6;

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function updateTicker() {
    var diff = EVENT_DATE.getTime() - Date.now();
    var days = 0, hours = 0, mins = 0, secs = 0;

    if (diff > 0) {
      var totalSeconds = Math.floor(diff / 1000);
      days = Math.floor(totalSeconds / 86400);
      hours = Math.floor((totalSeconds % 86400) / 3600);
      mins = Math.floor((totalSeconds % 3600) / 60);
      secs = totalSeconds % 60;
    }

    var phrase =
      "PRÓXIMO EVENTO: " +
      days + " DÍAS " +
      pad(hours) + " HORAS " +
      pad(mins) + " MIN " +
      pad(secs) + " SEG";

    var text = (phrase + "      •      ").repeat(REPEATS);

    tickerContents.forEach(function (el) {
      el.textContent = text;
    });
  }

  if (tickerContents.length) {
    updateTicker();
    setInterval(updateTicker, 1000);
  }

  // ===========================================================
  // 3) PLACEHOLDERS DE IMAGEN
  //    Mientras no se sustituyan las imágenes reales (images/...),
  //    se muestra una caja con el nombre del hueco para saber
  //    dónde insertar cada foto/logo.
  // ===========================================================
  document.querySelectorAll(".ph-img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("img-missing");
    });
    if (img.complete && img.naturalWidth === 0) {
      img.classList.add("img-missing");
    }
  });

  // ===========================================================
  // 4) COPIAR EMAIL AL PORTAPAPELES
  // ===========================================================
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var original = btn.textContent;

      function showCopied() {
        btn.textContent = "¡Copiado! ✓";
        setTimeout(function () {
          btn.textContent = original;
        }, 1500);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied, function () {
          fallbackCopy(text);
          showCopied();
        });
      } else {
        fallbackCopy(text);
        showCopied();
      }
    });
  });

  // ===========================================================
  // 4b) VÍDEO ÚLTIMA VELADA — botón de sonido
  // ===========================================================
  document.querySelectorAll("[data-sound]").forEach(function (btn) {
    var video = btn.parentElement.querySelector("video");
    if (!video) return;
    btn.addEventListener("click", function () {
      video.muted = !video.muted;
      if (!video.muted) video.play();
      btn.textContent = video.muted ? "🔇 ACTIVAR SONIDO" : "🔊 SILENCIAR";
      btn.setAttribute("aria-label", video.muted ? "Activar sonido" : "Silenciar");
    });
  });

  // ===========================================================
  // 4c) BARRA FIJA DE COMPRA — aparece al pasar la portada y se
  //     esconde cuando se ve el bloque final de compra
  // ===========================================================
  var stickyBuy = document.querySelector(".sticky-buy");
  var heroEl = document.querySelector(".hero");
  var finalEl = document.querySelector(".final-cta");

  function updateStickyBuy() {
    if (!stickyBuy || !heroEl) return;
    var pastHero = heroEl.getBoundingClientRect().bottom < 0;
    var finalVisible = finalEl && finalEl.getBoundingClientRect().top < window.innerHeight &&
      finalEl.getBoundingClientRect().bottom > 0;
    var show = pastHero && !finalVisible;
    stickyBuy.classList.toggle("is-visible", show);
    stickyBuy.setAttribute("aria-hidden", show ? "false" : "true");
    var btn = stickyBuy.querySelector("a");
    if (btn) btn.setAttribute("tabindex", show ? "0" : "-1");
    document.body.classList.toggle("has-sticky-buy", show);
  }

  if (stickyBuy) {
    window.addEventListener("scroll", updateStickyBuy, { passive: true });
    window.addEventListener("resize", updateStickyBuy);
    updateStickyBuy();
  }

  // ===========================================================
  // 5) SCROLL REVEAL
  // ===========================================================
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -80px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });

    // Red de seguridad: si algo impide que el observer dispare
    // (secciones muy largas, navegadores raros...), el contenido
    // se muestra igualmente para que nunca quede invisible.
    setTimeout(function () {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 2500);
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
