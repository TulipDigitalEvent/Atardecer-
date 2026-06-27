/* ==========================================================================
   David & Evelin — Invitación Digital Premium
   Lógica de la invitación: carga, revelado, cuenta regresiva, RSVP y música.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     ✏️ CONFIGURACIÓN RÁPIDA
     Modifica estos valores para adaptar la invitación a una nueva pareja.
     ------------------------------------------------------------------------ */
  var CONFIG = {
    // ✏️ EDITAR FECHA: fecha y hora de la ceremonia. Se usa para la cuenta
    // regresiva. Formato ISO: "AAAA-MM-DDTHH:MM:SS".
    WEDDING_DATE: "2027-07-07T17:00:00",

    // ✏️ EDITAR MÚSICA: identificador del video de YouTube.
    // Se obtiene de la URL: https://youtu.be/MJCX-5LKDEG  →  "mjcX-5lKdeg"
    YT_VIDEO_ID: "mjcX-5lKdeg",

    // Tiempo mínimo (ms) que se muestra la pantalla de carga, para que la
    // animación del monograma no se sienta abrupta en conexiones rápidas.
    LOADER_MIN_TIME: 1400
  };

  /* ------------------------------------------------------------------------
     1. PANTALLA DE CARGA
     ------------------------------------------------------------------------ */
  var loadStart = Date.now();
  function hideLoader() {
    var loader = document.getElementById("loader");
    if (!loader) return;
    var elapsed = Date.now() - loadStart;
    var remaining = Math.max(0, CONFIG.LOADER_MIN_TIME - elapsed);
    setTimeout(function () {
      loader.classList.add("is-hidden");
    }, remaining);
  }
  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
    // Respaldo: si algún recurso tarda demasiado, no bloquear la invitación.
    setTimeout(hideLoader, 4000);
  }

  /* ------------------------------------------------------------------------
     2. PANTALLA DE BIENVENIDA → abrir invitación
     ------------------------------------------------------------------------ */
  var coverEl = document.getElementById("cover");
  var btnOpen = document.getElementById("btn-open-invitation");
  if (btnOpen && coverEl) {
    btnOpen.addEventListener("click", function () {
      coverEl.classList.add("is-open");
      document.body.style.overflow = "";
      // La música solo puede iniciar tras una interacción real del usuario;
      // este clic cuenta como tal para las políticas de autoplay del navegador.
      playMusic();
      coverEl.addEventListener(
        "transitionend",
        function () {
          coverEl.style.display = "none";
        },
        { once: true }
      );
    });
  }

  /* ------------------------------------------------------------------------
     3. ANIMACIONES DE REVELADO AL HACER SCROLL
     ------------------------------------------------------------------------ */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
    );
    revealItems.forEach(function (item) { revealObserver.observe(item); });

    // Red de seguridad: en saltos de scroll extremos (por ejemplo la tecla
    // "Fin" en algunos navegadores) el IntersectionObserver podría no
    // alcanzar a disparar para un elemento muy breve. Esta verificación
    // adicional asegura que ninguna sección quede oculta para siempre.
    var safetyCheckPending = false;
    function safetyRevealCheck() {
      var viewportH = window.innerHeight;
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (item) {
        var rect = item.getBoundingClientRect();
        if (rect.top < viewportH + 200 && rect.bottom > -200) {
          item.classList.add("is-visible");
          revealObserver.unobserve(item);
        }
      });
      safetyCheckPending = false;
    }
    window.addEventListener("scroll", function () {
      if (!safetyCheckPending) {
        safetyCheckPending = true;
        window.requestAnimationFrame(safetyRevealCheck);
      }
    });

    // Último respaldo: pasado un tiempo razonable, cualquier sección que por
    // alguna razón nunca se reveló (casos extremos de scroll) se muestra de
    // todas formas, para que ningún contenido quede oculto permanentemente.
    setTimeout(function () {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(function (item) {
        item.classList.add("is-visible");
      });
    }, 6000);
  } else {
    // Sin soporte de IntersectionObserver: mostrar todo de inmediato.
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ------------------------------------------------------------------------
     4. PARALLAX SUTIL (hero y despedida)
     ------------------------------------------------------------------------ */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var parallaxLayers = document.querySelectorAll("[data-parallax]");
  if (!reduceMotion && parallaxLayers.length) {
    var ticking = false;
    function updateParallax() {
      var viewportH = window.innerHeight;
      parallaxLayers.forEach(function (layer) {
        var rect = layer.parentElement.getBoundingClientRect();
        var progress = (rect.top) / viewportH; // ~1 cuando entra, ~-1 cuando sale
        var offset = Math.max(-22, Math.min(22, progress * -22));
        layer.style.transform = "translateY(" + offset + "px) scale(1.06)";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
    updateParallax();
  }

  /* ------------------------------------------------------------------------
     5. CUENTA REGRESIVA
     ------------------------------------------------------------------------ */
  (function countdown() {
    var target = new Date(CONFIG.WEDDING_DATE).getTime();
    var elDays = document.getElementById("cd-days");
    var elHours = document.getElementById("cd-hours");
    var elMinutes = document.getElementById("cd-minutes");
    var elSeconds = document.getElementById("cd-seconds");
    if (!elDays) return;

    function pad(n) { return String(n).padStart(2, "0"); }

    function tick() {
      var diff = target - Date.now();
      if (diff < 0) diff = 0;
      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      var minutes = Math.floor((diff / (1000 * 60)) % 60);
      var seconds = Math.floor((diff / 1000) % 60);
      elDays.textContent = pad(days);
      elHours.textContent = pad(hours);
      elMinutes.textContent = pad(minutes);
      elSeconds.textContent = pad(seconds);
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ------------------------------------------------------------------------
     6. CONFIRMACIÓN DE ASISTENCIA (RSVP)
     --------------------------------------------------------------------------
     Arquitectura pensada para conectarse fácilmente a un backend real:

       • Google Sheets:  publica un Google Apps Script como Web App (POST)
         que reciba { guestId, name, status, updatedAt } y haga upsert en una
         hoja buscando una fila existente con el mismo "guestId"; si existe,
         actualízala; si no, agrega una nueva fila. Así un mismo invitado
         puede cambiar su respuesta sin generar registros duplicados.

       • Firebase / Firestore: usa
           db.collection("rsvps").doc(guestId).set(data, { merge: true })
         El id del documento (guestId) es la clave que evita duplicados.

       • Cualquier otra base de datos: aplica la misma idea — "guestId" es
         siempre la clave única de upsert (actualizar si existe, crear si no).

     Mientras no haya un backend conectado, la respuesta se guarda localmente
     en este navegador (localStorage), lo que ya permite que el mismo
     invitado abra la invitación de nuevo y modifique su respuesta sin
     crear un registro nuevo.
     ------------------------------------------------------------------------ */
  var RSVP_CONFIG = {
    // ✏️ EDITAR CONFIRMACIÓN DE ASISTENCIA:
    // Pega aquí la URL de tu Google Apps Script Web App, tu función de
    // Firebase, o el endpoint de tu API. Mientras sea "null", la app
    // funciona en modo local (localStorage) sin necesidad de backend.
    endpointUrl: null
  };

  function getGuestId() {
    var key = "deWedding_guestId";
    var id = localStorage.getItem(key);
    if (!id) {
      id =
        "guest_" +
        Date.now().toString(36) +
        "_" +
        Math.random().toString(36).slice(2, 8);
      localStorage.setItem(key, id);
    }
    return id;
  }

  function getStoredRSVP() {
    try {
      var raw = localStorage.getItem("deWedding_rsvp");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setStoredRSVP(data) {
    localStorage.setItem("deWedding_rsvp", JSON.stringify(data));
  }

  // Envía (o reintenta enviar) la respuesta a un backend real, si existe.
  // El backend debe hacer "upsert" usando data.guestId como llave única.
  async function syncRSVP(data) {
    if (!RSVP_CONFIG.endpointUrl) return; // Modo local: no hay nada que enviar.
    try {
      await fetch(RSVP_CONFIG.endpointUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      /* Ejemplo equivalente con Firestore (descomentar si se usa Firebase):
         import { doc, setDoc } from "firebase/firestore";
         await setDoc(doc(db, "rsvps", data.guestId), data, { merge: true });
      */
    } catch (err) {
      console.warn("No se pudo sincronizar la confirmación con el servidor:", err);
    }
  }

  var rsvpBackdrop = document.getElementById("rsvp-modal-backdrop");
  var btnRsvpOpen = document.getElementById("btn-rsvp-open");
  var btnRsvpClose = document.getElementById("rsvp-modal-close");
  var rsvpForm = document.getElementById("rsvp-form");
  var rsvpNameInput = document.getElementById("rsvp-name");
  var rsvpOptions = document.querySelectorAll(".rsvp-option");
  var rsvpStatus = document.getElementById("rsvp-status");
  var rsvpStatusText = document.getElementById("rsvp-status-text");
  var rsvpError = document.getElementById("rsvp-form-error");
  var selectedStatus = null;

  var STATUS_LABELS = {
    "asistire": "¡Asistiré!",
    "no-asistire": "No podré asistir",
    "aun-no-se": "Aún no lo sé"
  };

  function paintStatus(data) {
    if (!data) return;
    if (rsvpStatusText) rsvpStatusText.textContent = "Respuesta guardada: " + (STATUS_LABELS[data.status] || data.status);
    if (rsvpStatus) rsvpStatus.classList.add("is-visible");
    if (btnRsvpOpen) btnRsvpOpen.textContent = "Modificar mi respuesta";
  }

  function openRsvpModal() {
    var existing = getStoredRSVP();
    if (existing) {
      if (rsvpNameInput) rsvpNameInput.value = existing.name || "";
      selectedStatus = existing.status || null;
      rsvpOptions.forEach(function (opt) {
        opt.setAttribute("aria-pressed", opt.dataset.value === selectedStatus ? "true" : "false");
      });
    }
    if (rsvpBackdrop) {
      rsvpBackdrop.classList.add("is-visible");
      document.body.style.overflow = "hidden";
      if (rsvpNameInput) setTimeout(function () { rsvpNameInput.focus(); }, 250);
    }
  }

  function closeRsvpModal() {
    if (rsvpBackdrop) {
      rsvpBackdrop.classList.remove("is-visible");
      document.body.style.overflow = "";
    }
  }

  if (btnRsvpOpen) btnRsvpOpen.addEventListener("click", openRsvpModal);
  if (btnRsvpClose) btnRsvpClose.addEventListener("click", closeRsvpModal);
  if (rsvpBackdrop) {
    rsvpBackdrop.addEventListener("click", function (e) {
      if (e.target === rsvpBackdrop) closeRsvpModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && rsvpBackdrop && rsvpBackdrop.classList.contains("is-visible")) {
      closeRsvpModal();
    }
  });

  rsvpOptions.forEach(function (opt) {
    opt.addEventListener("click", function () {
      selectedStatus = opt.dataset.value;
      rsvpOptions.forEach(function (o) { o.setAttribute("aria-pressed", o === opt ? "true" : "false"); });
      if (rsvpError) rsvpError.style.display = "none";
    });
  });

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (rsvpNameInput && rsvpNameInput.value || "").trim();
      if (!name || !selectedStatus) {
        if (rsvpError) rsvpError.style.display = "block";
        return;
      }
      var data = {
        guestId: getGuestId(), // clave única usada para evitar duplicados
        name: name,
        status: selectedStatus,
        updatedAt: new Date().toISOString()
      };
      setStoredRSVP(data);
      syncRSVP(data);
      paintStatus(data);
      closeRsvpModal();
    });
  }

  // Si el invitado ya había respondido antes (misma visita o visitas previas
  // en este navegador), mostramos su respuesta guardada al cargar la página.
  paintStatus(getStoredRSVP());

  /* ------------------------------------------------------------------------
     7. REPRODUCTOR DE MÚSICA — YouTube IFrame API oculto
     ------------------------------------------------------------------------ */
  var ytPlayer = null;
  var ytReady = false;
  var pendingPlay = false;
  var musicToggleBtn = document.getElementById("music-toggle");

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady();
      return;
    }
    var tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    var firstScript = document.getElementsByTagName("script")[0];
    firstScript.parentNode.insertBefore(tag, firstScript);
  }

  // La API de YouTube llama a esta función global cuando está lista.
  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new window.YT.Player("yt-player", {
      videoId: CONFIG.YT_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        rel: 0
      },
      events: {
        onReady: function () {
          ytReady = true;
          if (pendingPlay) {
            pendingPlay = false;
            ytPlayer.playVideo();
          }
        },
        onStateChange: function (event) {
          if (event.data === window.YT.PlayerState.PLAYING) {
            setMusicButtonState(true);
          } else if (event.data === window.YT.PlayerState.PAUSED) {
            setMusicButtonState(false);
          } else if (event.data === window.YT.PlayerState.ENDED) {
            // Bucle manual: la canción vuelve a empezar al terminar.
            ytPlayer.seekTo(0);
            ytPlayer.playVideo();
          }
        }
      }
    });
  };

  function setMusicButtonState(isPlaying) {
    if (!musicToggleBtn) return;
    musicToggleBtn.classList.toggle("is-playing", isPlaying);
    musicToggleBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    musicToggleBtn.setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
  }

  function playMusic() {
    if (ytReady && ytPlayer) {
      ytPlayer.playVideo();
    } else {
      pendingPlay = true;
    }
  }

  function toggleMusic() {
    if (!ytReady || !ytPlayer) {
      pendingPlay = true;
      return;
    }
    var state = ytPlayer.getPlayerState();
    if (state === window.YT.PlayerState.PLAYING) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.playVideo();
    }
  }

  loadYouTubeAPI();
  if (musicToggleBtn) musicToggleBtn.addEventListener("click", toggleMusic);

  /* ------------------------------------------------------------------------
     8. VOLVER AL INICIO (monograma del footer)
     ------------------------------------------------------------------------ */
  var btnScrollTop = document.getElementById("btn-scroll-top");
  if (btnScrollTop) {
    btnScrollTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
