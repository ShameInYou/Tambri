/* ==========================================================================
   CARTA DE AÑO NUEVO 2027 — LÓGICA Y CONFIGURACIÓN EDITABLE (script.js)
   ==========================================================================
   ¡Hola! Aquí arriba tienes TODA la información editable de la página:
   el texto de la carta, las 2 fotos Polaroid, los GIFs/videos cortos,
   la canción de fondo y los mensajitos secretos del mapache + Cinnamoroll.
   Solo usa rutas relativas que empiecen con "./assets/..." para que funcione
   perfecto tanto en tu computadora como en GitHub Pages.
   ========================================================================== */

const CONFIG = {
  // 1. Textos de la pantalla inicial (Antes de abrir el sobre)
  sobre: {
    titulo: "Tienes una cartita para empezar el 2027",
    subtitulo: "Hecha con mucho cariño especialmente para ti ✨"
  },

  // 2. Música de fondo (coloca tu archivo MP3 en ./assets/musica.mp3)
  musica: {
    ruta: "./assets/musica.mp3",
    tituloCancion: "Nuestra melodía 2027 ♪",
    volumenInicial: 0.4 // Volumen suave al abrir (de 0.0 a 1.0)
  },

  // 3. Contenido principal de la Carta
  carta: {
    fecha: "1 de enero de 2027",
    saludo: "Querida mejor amiga,",
    // Cada texto dentro de esta lista será un párrafo con aparición suave progresiva:
    parrafos: [
      "Si estás leyendo esto, significa que se tendrás que soportarme este nuevo año: No quería dejar pasar esta noche sin escribirte algo especial para agradecerte por ser tan buena conmigo, eres la persona que hace que hasta los días más pesados sean bonitos.",
      "Gracias por cada conversación interminable, por las bromas y por escucharme siempre con tanto cariño. Mirar hacia atrás y ver todo lo que compartimos me hace sentir inmensamente afortunado de tenerte en mi vida.",
      "Para este 2027 te deseo noches tranquilas, sueños cumplidos, muchas aventuras nuevas y momentos que te hagan sonreír muuucho. Ya sabes que te tengo un cariño inmenso, espero de corazón que sigamos coleccionando recuerdos inolvidables.",
      "Pase lo que pase en este nuevo año, recuerda que aquí voy a estar siempre caminando a tu lado, aunque estemos lejos, y celebrando cada uno de tus logros. ¡Feliz Año Nuevo!"
    ],
    despedida: "Con todo mi cariño,",
    firma: "Un machape con acceso a internet ✨",
    postdata:
      "P.D.: Desliza un poquito más abajo… guardé un par de fotitos con mensajes detrás y un mapachito escondido en la esquina con sorpresas para ti."
  },

  // 4. Sección de Fotos tipo Polaroid (coloca foto1.jpg y foto2.jpg en ./assets/)
  polaroids: [
    {
      ruta: "./assets/laucha.png",
      alt: "Pequeño recuerdo especial 1",
      textoAbajo: "Que agradable se siente ser lauchas",
      fecha: "Recuerdo · 2026",
      mensajeSecreto:
        "Espero podamos seguir compartiendo momentos así juntos, tkm <3"
    },
    {
      ruta: "./assets/pescao.png",
      alt: "Pequeño recuerdo especial 2",
      textoAbajo: "Pescadores profesionales 🦝💫",
      fecha: "Recuerdo · 2026",
      mensajeSecreto:
        "Te agradezco de corazón tu amistad, no puedo estar más orgulloso de ti ✨"
    }
  ],

  // 5. Rincón de GIFs o Clips cortos (.gif, .webp o .mp4)
  // Puedes dejar 1 animación o agregar una 2da descomentando el segundo bloque.
  animaciones: [
    {
      ruta: "./assets/Gansitos.mp4", // También soporta "./assets/animacion1.mp4"
      descripcion: "Sigamos compartiendo mas momentos así juntos✨"
    }
    
    ,
    {
      ruta: "./assets/skate.mp4", // O "./assets/animacion2.mp4"
      descripcion: "Te quiero mucho tambri ☁️💙"
    },
    {
      ruta: "./assets/overwasho.mp4", // O "./assets/animacion2.mp4"
      descripcion: "Por mas fails como este xD 🥂"
    },
    {
      ruta: "./assets/machape.mp4", // O "./assets/animacion2.mp4"
      descripcion: "Sé que siempre puedo contar contigo, y sabes que siempre puedes contar conmigo💙"
    }  
  ],

  // 6. Mensajes secretos aleatorios del sticker Mapache + Nubecita Cinnamoroll
  mensajesMascota: [
    "🦝☁️ Gracias por ser tú, eres la mejor.",
    "✨ Este machape se robó una estrella fugaz para pedir que tengas un año precioso.",
    "🌙 Espero de corazón que este año te traiga mucha felicidad tambri.",
    "✨ Ya sabes que aquí estaré siempre que necesites de mi apoyo."
  ],

  // 7. Mensaje final del cierre
  cierre: {
    deseoFinal: "Que este 2027 nos encuentre siempre riendo juntos 🌙💙"
  }
};

/* ==========================================================================
   INICIALIZACIÓN Y LÓGICA INTERACTIVA (No necesitas tocar nada aquí abajo
   a menos que quieras personalizar animaciones avanzadas)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = reduceMotionQuery.matches;

  reduceMotionQuery.addEventListener("change", (e) => {
    prefersReducedMotion = e.matches;
  });

  // Referencias principales del DOM
  const body = document.body;
  const envelopeStage = document.getElementById("envelope-stage");
  const envelopeTrigger = document.getElementById("envelope-trigger");
  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const letterExperience = document.getElementById("letter-experience");

  // Reproductor de música
  const musicWidget = document.getElementById("music-widget");
  const bgMusic = document.getElementById("bg-music");
  const musicToggleBtn = document.getElementById("music-toggle-btn");
  const musicTitleEl = document.getElementById("music-title");
  const musicStatusEl = document.getElementById("music-status");
  const volumeToggleBtn = document.getElementById("volume-toggle-btn");
  const volumeSlider = document.getElementById("volume-slider");

  // Mascota interactiva (Mapache + Cinnamoroll)
  const mascotCorner = document.getElementById("mascot-corner");
  const mascotBtn = document.getElementById("mascot-btn");
  const mascotBubble = document.getElementById("mascot-bubble");
  const mascotBubbleText = document.getElementById("mascot-bubble-text");
  const mascotBubbleClose = document.getElementById("mascot-bubble-close");

  // Botones de cierre y capa de chispitas
  const extraSparklesBtn = document.getElementById("extra-sparkles-btn");
  const replayEnvelopeBtn = document.getElementById("replay-envelope-btn");
  const clickSparklesLayer = document.getElementById("click-sparkles-layer");

  let isEnvelopeOpening = false;
  let isLetterOpened = false;
  let audioMissing = false;

  /* ------------------------------------------------------------------------
     1. CARGAR CONTENIDO DESDE CONFIG AL DOM
     ------------------------------------------------------------------------ */
  function aplicarConfiguracion() {
    // Pantalla del sobre
    const headingEl = document.getElementById("envelope-heading");
    const subtextEl = document.querySelector(".envelope-subtext");
    if (headingEl) headingEl.textContent = CONFIG.sobre.titulo;
    if (subtextEl) subtextEl.textContent = CONFIG.sobre.subtitulo;

    // Carta principal
    const dateEl = document.getElementById("letter-date");
    const greetingEl = document.getElementById("letter-greeting");
    const letterBodyEl = document.getElementById("letter-body");
    const closingEl = document.getElementById("letter-closing");
    const signatureEl = document.getElementById("letter-signature");
    const psWrapEl = document.getElementById("letter-ps");
    const psTextEl = document.getElementById("letter-ps-text");

    if (dateEl) dateEl.textContent = CONFIG.carta.fecha;
    if (greetingEl) greetingEl.textContent = CONFIG.carta.saludo;
    if (closingEl) closingEl.textContent = CONFIG.carta.despedida;
    if (signatureEl) signatureEl.textContent = CONFIG.carta.firma;

    if (psWrapEl && psTextEl) {
      if (CONFIG.carta.postdata && CONFIG.carta.postdata.trim() !== "") {
        psTextEl.textContent = CONFIG.carta.postdata;
        psWrapEl.hidden = false;
      } else {
        psWrapEl.hidden = true;
      }
    }

    if (letterBodyEl && Array.isArray(CONFIG.carta.parrafos)) {
      letterBodyEl.innerHTML = "";
      CONFIG.carta.parrafos.forEach((texto) => {
        const p = document.createElement("p");
        p.className = "letter-paragraph";
        p.textContent = texto;
        letterBodyEl.appendChild(p);
      });
    }

    // Polaroids (2 fotos con detección limpia de imagen o placeholder SVG)
    CONFIG.polaroids.slice(0, 2).forEach((item, index) => {
      const num = index + 1;
      const boxEl = document.getElementById(`photo-box-${num}`);
      const imgEl = document.getElementById(`polaroid-img-${num}`);
      const captionEl = document.getElementById(`polaroid-caption-${num}`);
      const dateTagEl = document.getElementById(`polaroid-date-${num}`);
      const secretEl = document.getElementById(`polaroid-secret-${num}`);
      const placeholderEl = document.getElementById(`placeholder-foto-${num}`);

      if (captionEl) captionEl.textContent = item.textoAbajo;
      if (dateTagEl) dateTagEl.textContent = item.fecha;
      if (secretEl) secretEl.textContent = item.mensajeSecreto;

      if (placeholderEl) {
        const badge = placeholderEl.querySelector(".placeholder-badge");
        if (badge) badge.textContent = `Coloca aquí ${item.ruta}`;
      }

      if (imgEl && boxEl) {
        boxEl.classList.remove("has-media");
        imgEl.alt = item.alt || `Recuerdo ${num}`;

        const onImageReady = () => {
          if (imgEl.naturalWidth > 0) {
            boxEl.classList.add("has-media");
          }
        };

        const onImageError = () => {
          boxEl.classList.remove("has-media");
        };

        imgEl.addEventListener("load", onImageReady, { once: true });
        imgEl.addEventListener("error", onImageError, { once: true });
        imgEl.src = item.ruta;

        if (imgEl.complete && imgEl.naturalWidth > 0) {
          onImageReady();
        }
      }
    });

    // Rincón de GIFs / Clips animados (.gif o .mp4)
    renderizarAnimaciones();

    // Mensaje de cierre
    const closingWishEl = document.getElementById("closing-wish");
    if (closingWishEl && CONFIG.cierre?.deseoFinal) {
      closingWishEl.textContent = CONFIG.cierre.deseoFinal;
    }

    // Música
    if (musicTitleEl) {
      musicTitleEl.textContent = CONFIG.musica.tituloCancion;
    }
  }

  /* ------------------------------------------------------------------------
     2. RENDERIZADO INTELIGENTE DE GIFS O CLIPS .MP4 (CON PLACEHOLDER SVG)
     ------------------------------------------------------------------------ */
  function crearPlaceholderClipHTML(rutaTexto, index = 0) {
    const gradId = `clipSkyDyn-${index}`;
    return `
      <div class="clip-placeholder">
        <svg viewBox="0 0 320 185" class="clip-placeholder-svg" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22254a" />
              <stop offset="100%" stop-color="#48548c" />
            </linearGradient>
          </defs>
          <rect width="320" height="185" rx="14" fill="url(#${gradId})" />
          <g class="svg-twinkle-group">
            <path d="M52 36L54.5 43.5L62 46L54.5 48.5L52 56L49.5 48.5L42 46L49.5 43.5Z" fill="#ffe7a8" />
            <path d="M268 32L270.5 39.5L278 42L270.5 44.5L268 52L265.5 44.5L258 42L265.5 39.5Z" fill="#bde4ff" />
            <circle cx="160" cy="26" r="3" fill="#ffd6e8" />
          </g>
          <text x="160" y="64" text-anchor="middle" fill="#fff5d6" font-family="Quicksand, sans-serif" font-weight="700" font-size="22" letter-spacing="3">✦ 2027 ✦</text>
          <g class="svg-bob-left">
            <ellipse cx="86" cy="122" rx="14" ry="6" transform="rotate(-18 86 122)" fill="#ffffff" />
            <ellipse cx="138" cy="122" rx="14" ry="6" transform="rotate(18 138 122)" fill="#ffffff" />
            <ellipse cx="112" cy="118" rx="21" ry="16" fill="#ffffff" />
            <circle cx="105" cy="117" r="2.2" fill="#599fd6" />
            <circle cx="119" cy="117" r="2.2" fill="#599fd6" />
            <ellipse cx="100" cy="121" rx="3.4" ry="1.8" fill="#ffb8cc" />
            <ellipse cx="124" cy="121" rx="3.4" ry="1.8" fill="#ffb8cc" />
          </g>
          <path class="svg-pulse-star" d="M160 98L163 106L171 109L163 112L160 120L157 112L149 109L157 106Z" fill="#ffe6a7" />
          <g class="svg-bob-right">
            <circle cx="194" cy="103" r="8" fill="#6b677a" />
            <circle cx="226" cy="103" r="8" fill="#6b677a" />
            <ellipse cx="210" cy="118" rx="22" ry="17" fill="#9d99ad" />
            <ellipse cx="200" cy="118" rx="8" ry="5.5" fill="#433f52" />
            <ellipse cx="220" cy="118" rx="8" ry="5.5" fill="#433f52" />
            <circle cx="201" cy="118" r="2.3" fill="#ffffff" />
            <circle cx="219" cy="118" r="2.3" fill="#ffffff" />
            <ellipse cx="210" cy="123" rx="6.5" ry="4.8" fill="#f7f9fd" />
            <circle cx="210" cy="121" r="2.1" fill="#3a3647" />
          </g>
        </svg>
        <span class="placeholder-badge">Espacio para ${rutaTexto} o .mp4</span>
      </div>
    `;
  }

  function renderizarAnimaciones() {
    const clipsGrid = document.getElementById("clips-grid");
    if (!clipsGrid || !Array.isArray(CONFIG.animaciones)) return;

    clipsGrid.innerHTML = "";
    clipsGrid.classList.toggle("two-clips", CONFIG.animaciones.length > 1);

    CONFIG.animaciones.forEach((clip, idx) => {
      const figure = document.createElement("figure");
      figure.className = "clip-card";

      const windowDiv = document.createElement("div");
      windowDiv.className = "clip-window";
      windowDiv.innerHTML = crearPlaceholderClipHTML(clip.ruta, idx);

      const esVideo = /\.(mp4|webm|ogg)$/i.test(clip.ruta);

      if (esVideo) {
        adjuntarVideoClip(windowDiv, clip.ruta);
      } else {
        const img = document.createElement("img");
        img.className = "clip-media";
        img.alt = clip.descripcion || "Animación de Año Nuevo";
        img.loading = "lazy";

        img.addEventListener("load", () => {
          if (img.naturalWidth > 0) {
            windowDiv.classList.add("has-media");
          }
        });

        // Si el usuario colocó animacion1.mp4 en vez de animacion1.gif sin editar la ruta, lo probamos automáticamente:
        img.addEventListener("error", () => {
          windowDiv.classList.remove("has-media");
          if (/\.gif$/i.test(clip.ruta)) {
            const rutaMp4Alternativa = clip.ruta.replace(/\.gif$/i, ".mp4");
            img.remove();
            adjuntarVideoClip(windowDiv, rutaMp4Alternativa);
          }
        });

        img.src = clip.ruta;
        windowDiv.prepend(img);
      }

      const caption = document.createElement("figcaption");
      caption.className = "clip-caption";
      caption.textContent = clip.descripcion || "";

      figure.appendChild(windowDiv);
      figure.appendChild(caption);
      clipsGrid.appendChild(figure);
    });
  }

  function adjuntarVideoClip(container, rutaVideo) {
    const video = document.createElement("video");
    video.className = "clip-media";
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");

    video.addEventListener("loadeddata", () => {
      container.classList.add("has-media");
    });

    video.addEventListener("error", () => {
      container.classList.remove("has-media");
    });

    video.src = rutaVideo;
    container.prepend(video);
  }

  /* ------------------------------------------------------------------------
     3. REPRODUCTOR DE MÚSICA MINIMALISTA
     ------------------------------------------------------------------------ */
  function inicializarMusica() {
    if (!bgMusic) return;

    const volInicial = Math.min(1, Math.max(0, Number(CONFIG.musica.volumenInicial) || 0.4));
    bgMusic.volume = volInicial;
    if (volumeSlider) volumeSlider.value = String(volInicial);

    bgMusic.addEventListener("error", () => {
      audioMissing = true;
      actualizarEstadoMusicaUI(false, "Agrega musica.mp3 en /assets");
    });

    bgMusic.addEventListener("canplay", () => {
      audioMissing = false;
    });

    // Configurar ruta desde CONFIG después de registrar los eventos
    bgMusic.src = CONFIG.musica.ruta;

    bgMusic.addEventListener("play", () => {
      musicToggleBtn?.classList.remove("needs-pulse");
      actualizarEstadoMusicaUI(true, "Sonando suave ♪");
    });

    bgMusic.addEventListener("pause", () => {
      actualizarEstadoMusicaUI(false, "En pausa");
    });

    musicToggleBtn?.addEventListener("click", () => {
      musicToggleBtn.classList.remove("needs-pulse");

      if (audioMissing) {
        // Reintentar cargar por si acaban de añadir el archivo
        bgMusic.load();
      }

      if (bgMusic.paused) {
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            if (audioMissing) {
              actualizarEstadoMusicaUI(false, "Coloca musica.mp3 en /assets");
            } else {
              actualizarEstadoMusicaUI(false, "Toca de nuevo para activar");
            }
          });
        }
      } else {
        bgMusic.pause();
      }
    });

    // Control de volumen desplegable
    volumeToggleBtn?.addEventListener("click", () => {
      const abierto = musicWidget.classList.toggle("volume-open");
      volumeToggleBtn.setAttribute("aria-expanded", String(abierto));
    });

    volumeSlider?.addEventListener("input", (e) => {
      const nuevoVol = parseFloat(e.target.value);
      bgMusic.volume = nuevoVol;
    });
  }

  function actualizarEstadoMusicaUI(reproduciendo, textoEstado) {
    musicWidget?.classList.toggle("is-playing", reproduciendo);
    if (musicStatusEl && textoEstado) {
      musicStatusEl.textContent = textoEstado;
    }
    if (musicToggleBtn) {
      musicToggleBtn.setAttribute(
        "aria-label",
        reproduciendo ? "Pausar música" : "Reproducir música"
      );
    }
  }

  function intentarAutoplayAlAbrir() {
    if (!bgMusic || !bgMusic.paused) return;

    const volInicial = Math.min(1, Math.max(0, Number(CONFIG.musica.volumenInicial) || 0.4));
    bgMusic.volume = volInicial;

    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          musicToggleBtn?.classList.remove("needs-pulse");
          actualizarEstadoMusicaUI(true, "Sonando suave ♪");
        })
        .catch(() => {
          // Si el navegador bloquea el autoplay o aún no existe musica.mp3,
          // mostramos un pulso suave en el botón Play para invitar a tocarlo.
          musicToggleBtn?.classList.add("needs-pulse");
          actualizarEstadoMusicaUI(
            false,
            audioMissing ? "Coloca musica.mp3 en /assets" : "Toca Play para escuchar ♪"
          );
        });
    }
  }

  /* ------------------------------------------------------------------------
     4. TRANSICIÓN 3D DEL SOBRE -> EXPERIENCIA DE LA CARTA ABIERTA
     ------------------------------------------------------------------------ */
  function abrirSobre() {
    if (isEnvelopeOpening || isLetterOpened) return;
    isEnvelopeOpening = true;

    // Intentar iniciar la música aprovechando el gesto directo de clic/toque
    intentarAutoplayAlAbrir();

    // Ejecutar animación 3D del sello, solapa y hoja deslizándose
    envelopeTrigger?.classList.add("is-opening");

    // Iluminar gradualmente el cielo hacia tonos cálidos pastel de madrugada
    setTimeout(() => {
      body.classList.remove("state-envelope");
      body.classList.add("state-opened");
      lanzarTandaDestellosCelebracion(3);
    }, prefersReducedMotion ? 60 : 280);

    const duracionApertura = prefersReducedMotion ? 260 : 1280;

    setTimeout(() => {
      envelopeStage?.classList.add("stage-exit");

      setTimeout(() => {
        if (envelopeStage) envelopeStage.hidden = true;

        if (letterExperience) {
          letterExperience.hidden = false;
          letterExperience.setAttribute("aria-hidden", "false");

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              letterExperience.classList.add("is-visible");
              revelarParrafosProgresivamente();
              observarSeccionesAlBajar();
            });
          });
        }

        if (mascotCorner) {
          mascotCorner.hidden = false;
        }

        isLetterOpened = true;
        isEnvelopeOpening = false;
      }, prefersReducedMotion ? 80 : 420);
    }, duracionApertura);
  }

  function volverAlSobre() {
    if (isEnvelopeOpening) return;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });

    letterExperience?.classList.remove("is-visible");
    if (mascotCorner) mascotCorner.hidden = true;
    if (mascotBubble) mascotBubble.hidden = true;

    // Regresar ambiente al cielo nocturno del Estado 1
    body.classList.remove("state-opened");
    body.classList.add("state-envelope");

    setTimeout(() => {
      if (letterExperience) {
        letterExperience.hidden = true;
        letterExperience.setAttribute("aria-hidden", "true");
      }

      // Reiniciar estado de párrafos y sobre para poder repetir la animación completa
      document.querySelectorAll(".letter-paragraph").forEach((p) => {
        p.classList.remove("is-revealed");
      });
      document.querySelectorAll(".reveal-block").forEach((b) => {
        b.classList.remove("is-revealed");
      });

      envelopeTrigger?.classList.remove("is-opening");
      envelopeStage?.classList.remove("stage-exit");
      if (envelopeStage) envelopeStage.hidden = false;

      isLetterOpened = false;
    }, prefersReducedMotion ? 100 : 520);
  }

  function revelarParrafosProgresivamente() {
    const parrafos = document.querySelectorAll(".letter-paragraph");
    parrafos.forEach((parrafo, idx) => {
      const delay = prefersReducedMotion ? 0 : 180 + idx * 240;
      setTimeout(() => {
        parrafo.classList.add("is-revealed");
      }, delay);
    });
  }

  let sectionObserver = null;
  function observarSeccionesAlBajar() {
    const bloques = document.querySelectorAll(".reveal-block");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      bloques.forEach((b) => b.classList.add("is-revealed"));
      return;
    }

    if (sectionObserver) sectionObserver.disconnect();

    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    bloques.forEach((b) => sectionObserver.observe(b));
  }

  // Eventos para abrir y volver a ver el sobre
  envelopeTrigger?.addEventListener("click", abrirSobre);
  envelopeTrigger?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrirSobre();
    }
  });
  openEnvelopeBtn?.addEventListener("click", abrirSobre);
  replayEnvelopeBtn?.addEventListener("click", volverAlSobre);

  /* ------------------------------------------------------------------------
     5. TARJETAS POLAROID INTERACTIVAS (GIRO 3D AL TOCAR)
     ------------------------------------------------------------------------ */
  function inicializarPolaroids() {
    const tarjetas = [
      document.getElementById("polaroid-card-1"),
      document.getElementById("polaroid-card-2")
    ];

    tarjetas.forEach((card) => {
      if (!card) return;

      const alternarGiro = () => {
        const girada = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(girada));

        // Pequeño destello suave alrededor al voltear la Polaroid
        if (!prefersReducedMotion) {
          const rect = card.getBoundingClientRect();
          crearChispitasToque(
            rect.left + rect.width * 0.82,
            rect.top + rect.height * 0.18,
            5
          );
        }
      };

      card.addEventListener("click", alternarGiro);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          alternarGiro();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. EASTER EGG: MAPACHE + NUBECITA CINNAMOROLL CON MENSAJES ALEATORIOS
     ------------------------------------------------------------------------ */
  let bolsaMensajes = [];
  let timerGlobito = null;

  function obtenerSiguienteMensajeMascota() {
    const lista = CONFIG.mensajesMascota;
    if (!Array.isArray(lista) || lista.length === 0) {
      return "¡Feliz Año Nuevo 2027! ✨";
    }

    if (bolsaMensajes.length === 0) {
      bolsaMensajes = [...lista];
      // Mezclar aleatoriamente (Fisher-Yates) para no repetir seguido
      for (let i = bolsaMensajes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bolsaMensajes[i], bolsaMensajes[j]] = [bolsaMensajes[j], bolsaMensajes[i]];
      }
    }

    return bolsaMensajes.pop();
  }

  mascotBtn?.addEventListener("click", () => {
    const mensaje = obtenerSiguienteMensajeMascota();
    if (mascotBubbleText) mascotBubbleText.textContent = mensaje;
    if (mascotBubble) mascotBubble.hidden = false;

    // Animación elástica en el sticker
    if (!prefersReducedMotion) {
      mascotBtn.classList.remove("boing");
      void mascotBtn.offsetWidth;
      mascotBtn.classList.add("boing");

      const rect = mascotBtn.getBoundingClientRect();
      crearChispitasToque(
        rect.left + rect.width / 2,
        rect.top + rect.height / 3,
        6
      );
    }

    clearTimeout(timerGlobito);
    timerGlobito = setTimeout(() => {
      if (mascotBubble) mascotBubble.hidden = true;
    }, 6800);
  });

  mascotBubbleClose?.addEventListener("click", (e) => {
    e.stopPropagation();
    clearTimeout(timerGlobito);
    if (mascotBubble) mascotBubble.hidden = true;
  });

  /* ------------------------------------------------------------------------
     7. CHISPITAS / ESTRELLITAS AL HACER CLIC EN EL FONDO VACÍO
     ------------------------------------------------------------------------ */
  const COLORES_CHISPITAS = ["#aee0ff", "#ffe6a7", "#ffc4d9", "#e4d4ff", "#ffffff"];
  const SIMBOLOS_CHISPITAS = ["✦", "✧", "⋆", "☁", "✦"];

  function crearChispitasToque(x, y, cantidad = 9) {
    if (!clickSparklesLayer) return;
    const total = prefersReducedMotion ? Math.min(3, cantidad) : cantidad;

    for (let i = 0; i < total; i++) {
      const span = document.createElement("span");
      span.className = "tap-sparkle";
      span.textContent =
        SIMBOLOS_CHISPITAS[Math.floor(Math.random() * SIMBOLOS_CHISPITAS.length)];

      const angulo = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.5;
      const distancia = prefersReducedMotion ? 16 : 24 + Math.random() * 44;
      const dx = Math.cos(angulo) * distancia;
      const dy = Math.sin(angulo) * distancia - 10;
      const rot = `${Math.round((Math.random() - 0.5) * 140)}deg`;
      const color =
        COLORES_CHISPITAS[Math.floor(Math.random() * COLORES_CHISPITAS.length)];

      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.color = color;
      span.style.fontSize = `${12 + Math.random() * 11}px`;
      span.style.textShadow = `0 0 10px ${color}`;
      span.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      span.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      span.style.setProperty("--rot", rot);

      clickSparklesLayer.appendChild(span);
      setTimeout(() => span.remove(), 900);
    }
  }

  document.addEventListener("click", (e) => {
    if (!isLetterOpened) return;

    // Verificar que el toque haya sido en una parte vacía del fondo
    const elementoInteractivoOCarta = e.target.closest(
      "button, a, input, .letter-paper, .polaroid-wrapper, .clip-card, .music-widget, .mascot-corner, .closing-card"
    );

    if (!elementoInteractivoOCarta) {
      crearChispitasToque(e.clientX, e.clientY, 10);
      crearDestelloCanvas(e.clientX, e.clientY, 14);
    }
  });

  // Botón final para lanzar una tanda extra de destellos de Año Nuevo 2027
  extraSparklesBtn?.addEventListener("click", () => {
    lanzarTandaDestellosCelebracion(6);
    if (!prefersReducedMotion) {
      const rect = extraSparklesBtn.getBoundingClientRect();
      crearChispitasToque(rect.left + rect.width / 2, rect.top, 8);
    }
  });

  /* ------------------------------------------------------------------------
     8. MOTOR DE CIELO EN <CANVAS> (ESTRELLAS, PARTÍCULAS Y FUEGOS DISCRETOS)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let estrellas = [];
  let motas = [];
  let particulasFuegos = [];
  let ondasLuz = [];
  let ultimoFuegoAuto = 0;

  const PALETA_PASTEL_FUEGOS = [
    "#aee0ff", // Celeste Cinnamoroll
    "#ffe6a7", // Dorado suave
    "#ffc4d9", // Rosado pastel
    "#e4d4ff", // Lavanda suave
    "#ffffff"  // Blanco estrella
  ];

  function ajustarTamanoCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    generarCieloBase();
  }

  function generarCieloBase() {
    const cantidadEstrellas = Math.min(115, Math.max(55, Math.floor((width * height) / 11500)));
    estrellas = Array.from({ length: cantidadEstrellas }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radio: 0.7 + Math.random() * 1.7,
      alfaBase: 0.25 + Math.random() * 0.65,
      velocidadTitileo: 0.0008 + Math.random() * 0.0022,
      fase: Math.random() * Math.PI * 2,
      color:
        Math.random() > 0.35
          ? "#ffffff"
          : Math.random() > 0.5
          ? "#cbe8ff"
          : "#ffe9b5"
    }));

    const cantidadMotas = prefersReducedMotion ? 8 : 20;
    motas = Array.from({ length: cantidadMotas }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radio: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.24,
      alfa: 0.15 + Math.random() * 0.35,
      color: Math.random() > 0.5 ? "#aee0ff" : "#ffe6a7"
    }));
  }

  function crearDestelloCanvas(x, y, numParticulas = 20) {
    if (!ctx) return;
    const colorPrincipal =
      PALETA_PASTEL_FUEGOS[Math.floor(Math.random() * PALETA_PASTEL_FUEGOS.length)];
    const colorSecundario =
      PALETA_PASTEL_FUEGOS[Math.floor(Math.random() * PALETA_PASTEL_FUEGOS.length)];

    ondasLuz.push({
      x,
      y,
      radio: 2,
      maxRadio: prefersReducedMotion ? 28 : 54 + Math.random() * 24,
      alfa: 0.45,
      color: colorPrincipal
    });

    const cantidad = prefersReducedMotion ? Math.min(8, numParticulas) : numParticulas;

    for (let i = 0; i < cantidad; i++) {
      const angulo = (Math.PI * 2 * i) / cantidad + (Math.random() - 0.5) * 0.25;
      const velocidad = prefersReducedMotion
        ? 0.7 + Math.random() * 0.8
        : 1.1 + Math.random() * 2.3;

      particulasFuegos.push({
        x,
        y,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad,
        radio: 1.3 + Math.random() * 1.8,
        alfa: 0.95,
        decay: 0.013 + Math.random() * 0.01,
        color: i % 2 === 0 ? colorPrincipal : colorSecundario
      });
    }
  }

  function lanzarTandaDestellosCelebracion(cantidad = 5) {
    const total = prefersReducedMotion ? Math.min(2, cantidad) : cantidad;
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const x = width * (0.15 + Math.random() * 0.7);
        const y = height * (0.12 + Math.random() * 0.45);
        crearDestelloCanvas(x, y, 22);
      }, i * 320);
    }
  }

  function animarCanvas(tiempo) {
    if (!ctx) return;

    if (!document.hidden) {
      ctx.clearRect(0, 0, width, height);

      // 1. Dibujar estrellas titilando suavemente
      for (let i = 0; i < estrellas.length; i++) {
        const s = estrellas[i];
        const oscilacion = prefersReducedMotion
          ? 0.85
          : 0.55 + 0.45 * Math.sin(tiempo * s.velocidadTitileo + s.fase);
        ctx.globalAlpha = s.alfaBase * oscilacion;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radio, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Partículas flotantes sutiles (polvo de estrellas)
      for (let i = 0; i < motas.length; i++) {
        const m = motas[i];
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }
        ctx.globalAlpha = isLetterOpened ? m.alfa * 1.3 : m.alfa;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radio, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Fuegos artificiales discretos automáticos cuando la carta está abierta
      if (isLetterOpened && !prefersReducedMotion) {
        if (tiempo - ultimoFuegoAuto > 3800 + Math.random() * 2200) {
          ultimoFuegoAuto = tiempo;
          const fx = width * (0.12 + Math.random() * 0.76);
          const fy = height * (0.1 + Math.random() * 0.42);
          crearDestelloCanvas(fx, fy, 18);
        }
      }

      // 4. Dibujar ondas de luz minimalistas
      for (let i = ondasLuz.length - 1; i >= 0; i--) {
        const o = ondasLuz[i];
        o.radio += (o.maxRadio - o.radio) * 0.08;
        o.alfa -= 0.014;

        if (o.alfa <= 0.01) {
          ondasLuz.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = o.alfa;
        ctx.strokeStyle = o.color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.radio, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Dibujar partículas de destellos / fuegos artificiales pastel
      for (let i = particulasFuegos.length - 1; i >= 0; i--) {
        const p = particulasFuegos[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.018; // Gravedad muy ligera
        p.alfa -= p.decay;

        if (p.alfa <= 0.01) {
          particulasFuegos.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alfa;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(animarCanvas);
  }

  window.addEventListener("resize", ajustarTamanoCanvas);

  /* ------------------------------------------------------------------------
     ARRANQUE INICIAL
     ------------------------------------------------------------------------ */
  aplicarConfiguracion();
  inicializarMusica();
  inicializarPolaroids();
  ajustarTamanoCanvas();
  requestAnimationFrame(animarCanvas);
});
