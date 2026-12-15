/* =========================================================
   CONFIGURACIÓN
   ========================================================= */

// Fecha de inicio del contador (año, mes 0-11, día, hora, minuto).
// Diciembre es el mes 11. Usa la hora local del dispositivo.
const FECHA_INICIO = new Date(2026, 11, 10, 8, 46, 0);

// Recuerdos de la galería, en el orden en que van cayendo.
// Para agregar uno nuevo: sube la foto a la carpeta img/ y añade un bloque aquí.
// Evita comillas dobles dentro de los textos.
const RECUERDOS = [
  {
    foto: "img/foto4.jpg",
    alt: "Noche de luces de colores junto a un hongo gigante iluminado",
    titulo: "Una noche entre luces",
    mensaje: "Una noche mágica bajo las luces, guardando tu sonrisa como mi recuerdo favorito de ese día."
  },
  {
    foto: "img/foto3.jpg",
    alt: "Sendero de montaña entre rocas cubiertas de musgo",
    titulo: "Entre rocas y verde",
    mensaje: "Incluso en medio de las rocas y la naturaleza, lo más bonito del paisaje siempre vas a ser tú."
  },
  {
    foto: "img/foto1.jpg",
    alt: "Abrazo en una habitación con globos rojos y un ramo de flores",
    titulo: "El abrazo",
    mensaje: "Ese abrazo en medio de los globos y las flores donde sentí que el tiempo se detenía. El inicio de nuestra historia y el lugar donde siempre quiero volver."
  },
  {
    foto: "img/foto2.jpg",
    alt: "Manos entrelazadas sobre pétalos de rosa roja",
    titulo: "Manos y pétalos",
    mensaje: "Nuestras manos entrelazadas formando un corazón entre pétalos rojos. No necesito nada más si te tengo así de cerca."
  }
];

// Frases del muro. Agrega todas las que quieras, cada una entre comillas y separada por coma.
const FRASES = [
  "Contigo aprendí que la calma también se puede sentir como emoción.",
  "Me gusta cómo mi día se acomoda cuando sé que vas a aparecer en él.",
  "No sé en qué momento pasó. Solo sé que ahora te busco en todas partes.",
  "Hay lugares que quiero conocer solo para ver cómo los miras tú.",
  "Tu risa es mi sonido favorito y todavía no me acostumbro.",
  "Contigo hasta lo más tonto se convierte en una historia que quiero contar.",
  "Si el mundo se pone pesado, tu nombre me lo vuelve ligero.",
  "Me quedo con lo pequeño: tu mano, tu voz diciendo mi nombre.",
  "No te prometo que todo salga perfecto. Te prometo que me quedo.",
  "Gracias por dejarme entrar, incluso cuando te daba nervios abrir la puerta.",
  "Lo nuestro apenas empieza y ya tiene mi lugar favorito.",
  "Quiero ser el sitio al que se vuelve después de un día largo.",
  "Todo lo que te digo en voz baja lo pienso muy fuerte.",
  "Lo que más me gusta de nosotros es que nada tiene que fingirse.",
  "Algún día vamos a mirar estas fotos y nos va a dar ternura lo mucho que ya nos queríamos."
];

/* =========================================================
   CONTADOR
   ========================================================= */

const els = {
  dias: document.querySelector('[data-unit="dias"]'),
  horas: document.querySelector('[data-unit="horas"]'),
  minutos: document.querySelector('[data-unit="minutos"]'),
  segundos: document.querySelector('[data-unit="segundos"]')
};
const labels = {
  dias: document.querySelector('[data-label="dias"]'),
  horas: document.querySelector('[data-label="horas"]'),
  minutos: document.querySelector('[data-label="minutos"]'),
  segundos: document.querySelector('[data-label="segundos"]')
};

const pad = (n) => String(n).padStart(2, "0");

function actualizarContador() {
  // Si la fecha aún no llega, el contador se queda en cero.
  const total = Math.max(0, Math.floor((Date.now() - FECHA_INICIO.getTime()) / 1000));
  const dias = Math.floor(total / 86400);
  const horas = Math.floor((total % 86400) / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  const segundos = total % 60;

  els.dias.textContent = dias;
  els.horas.textContent = pad(horas);
  els.minutos.textContent = pad(minutos);
  els.segundos.textContent = pad(segundos);

  labels.dias.textContent = dias === 1 ? "día" : "días";
  labels.horas.textContent = horas === 1 ? "hora" : "horas";
  labels.minutos.textContent = minutos === 1 ? "minuto" : "minutos";
  labels.segundos.textContent = segundos === 1 ? "segundo" : "segundos";
}

actualizarContador();
setInterval(actualizarContador, 1000);

/* =========================================================
   MÚSICA
   ========================================================= */

const audio = document.getElementById("audio");
const btnMusica = document.getElementById("musica");

btnMusica.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch (err) {
      btnMusica.title = "No se pudo reproducir musica.mp3";
    }
  } else {
    audio.pause();
  }
});

audio.addEventListener("play", () => {
  btnMusica.classList.add("is-playing");
  btnMusica.setAttribute("aria-pressed", "true");
  btnMusica.setAttribute("aria-label", "Pausar la música");
});
audio.addEventListener("pause", () => {
  btnMusica.classList.remove("is-playing");
  btnMusica.setAttribute("aria-pressed", "false");
  btnMusica.setAttribute("aria-label", "Poner música");
});

/* =========================================================
   GALERÍA EN CASCADA
   ========================================================= */

const stack = document.getElementById("stack");
const hint = document.getElementById("hint");
const cinta = document.getElementById("cinta");
const cintaTexto = document.getElementById("cinta-texto");
const cintaCuenta = document.getElementById("cinta-cuenta");
const deck = document.getElementById("recuerdos");

const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ICONO_SOBRE = `
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="8" y="16" width="48" height="34" rx="3"/>
    <path d="M8 19l24 17 24-17"/>
    <path d="M32 31.5c-3-3.2-7.5-.6-5.2 3 1.4 2.1 5.2 4.7 5.2 4.7s3.8-2.6 5.2-4.7c2.3-3.6-2.2-6.2-5.2-3z" fill="currentColor" stroke="none"/>
  </svg>`;

let visibles = 0;

function crearTarjeta(recuerdo, indice) {
  const card = document.createElement("article");
  card.className = "card is-entering";
  card.style.setProperty("--shift", (indice % 2 === 0 ? -8 : 8) + "px");
  card.style.setProperty("--tilt", (indice % 2 === 0 ? -1.2 : 1.4) + "deg");
  card.style.zIndex = String(indice + 1);

  card.innerHTML = `
    <div class="photo">
      <img src="${recuerdo.foto}" alt="${recuerdo.alt}" loading="lazy">
      <button class="cover" type="button" aria-label="Descubrir este recuerdo">
        ${ICONO_SOBRE}
        <span class="cover__text">Toca para descubrir este recuerdo</span>
      </button>
    </div>
    <div class="card__body">
      <h3 class="card__title">${recuerdo.titulo}</h3>
      <p class="card__msg">${recuerdo.mensaje}</p>
      <button class="recover" type="button" hidden>Volver a cubrir la foto</button>
    </div>`;

  const photo = card.querySelector(".photo");
  const img = card.querySelector("img");
  const cover = card.querySelector(".cover");
  const recover = card.querySelector(".recover");

  // Si falta la imagen, avisa en lugar de dejar un hueco vacío.
  img.addEventListener("error", () => {
    const aviso = document.createElement("div");
    aviso.className = "photo__missing";
    aviso.textContent = "Falta la imagen " + recuerdo.foto;
    img.replaceWith(aviso);
  });

  cover.addEventListener("click", () => {
    photo.classList.add("is-open");
    recover.hidden = false;
  });

  recover.addEventListener("click", () => {
    photo.classList.remove("is-open");
    recover.hidden = true;
    cover.focus({ preventScroll: true });
  });

  return card;
}

function actualizarCinta() {
  const total = RECUERDOS.length;
  if (visibles >= total) {
    cintaTexto.textContent = "Recoger los recuerdos";
    cintaCuenta.textContent = "Ya están todos";
  } else {
    cintaTexto.textContent = visibles === 0 ? "Tirar de la cinta" : "Tirar un poco más";
    cintaCuenta.textContent = visibles + " de " + total;
  }
}

function soltarSiguiente() {
  if (visibles >= RECUERDOS.length) {
    recoger();
    return;
  }
  const card = crearTarjeta(RECUERDOS[visibles], visibles);
  stack.appendChild(card);
  visibles += 1;
  hint.hidden = true;

  // Dos frames para que el navegador registre el estado inicial antes de animar.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => card.classList.remove("is-entering"));
  });

  setTimeout(() => {
    card.scrollIntoView({ behavior: reducirMovimiento ? "auto" : "smooth", block: "center" });
  }, 150);

  actualizarCinta();
}

function recoger() {
  stack.querySelectorAll(".card").forEach((c) => c.remove());
  visibles = 0;
  hint.hidden = false;
  actualizarCinta();
  deck.scrollIntoView({ behavior: reducirMovimiento ? "auto" : "smooth", block: "start" });
}

/* La cinta se puede tocar, arrastrar hacia abajo, o activar con el teclado. */
let inicioY = null;
let desplazamiento = 0;

cinta.addEventListener("pointerdown", (e) => {
  inicioY = e.clientY;
  desplazamiento = 0;
  cinta.setPointerCapture(e.pointerId);
  cinta.classList.add("is-dragging");
});

cinta.addEventListener("pointermove", (e) => {
  if (inicioY === null) return;
  desplazamiento = Math.max(0, Math.min(48, e.clientY - inicioY));
  cinta.style.transform = "translateY(" + desplazamiento + "px)";
});

function terminarArrastre(e) {
  if (inicioY === null) return;
  const movido = Math.abs(e.clientY - inicioY);
  const fueToque = movido < 8;
  inicioY = null;
  cinta.classList.remove("is-dragging");
  cinta.style.transform = "";
  if (e.type === "pointerup" && (desplazamiento > 30 || fueToque)) {
    soltarSiguiente();
  }
  desplazamiento = 0;
}

cinta.addEventListener("pointerup", terminarArrastre);
cinta.addEventListener("pointercancel", terminarArrastre);

// Teclado (Enter o espacio): el ratón y el tacto ya se manejan arriba.
cinta.addEventListener("click", (e) => {
  if (e.detail === 0) soltarSiguiente();
});

actualizarCinta();

/* =========================================================
   MURO DE MENSAJES
   ========================================================= */

const contenedorNotas = document.getElementById("notas");
const inclinaciones = [-1.6, 1.2, -0.6, 1.8, -1.1, 0.7];

FRASES.forEach((frase, i) => {
  const nota = document.createElement("blockquote");
  nota.className = "note";
  nota.style.setProperty("--r", inclinaciones[i % inclinaciones.length] + "deg");
  nota.textContent = frase;
  contenedorNotas.appendChild(nota);
});
