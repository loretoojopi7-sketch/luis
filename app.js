
const audio = document.getElementById("musica");

function abrirInvitacion() {
  document.getElementById("sobre").style.display = "none";

  document.getElementById("contenido")
    .classList.remove("oculto");

  audio.play().then(() => {
    document.getElementById("musicBtn").textContent =
      "🎵 Pausar música";
  }).catch(() => {
    document.getElementById("musicBtn").textContent =
      "🎵 Activar música";
  });
}

function musica() {
  if (audio.paused) {
    audio.play().then(() => {
      document.getElementById("musicBtn").textContent =
        "🎵 Pausar música";
    }).catch(() => {});
  } else {
    audio.pause();

    document.getElementById("musicBtn").textContent =
      "🎵 Activar música";
  }
}

function responder(opcion) {
  const respuesta = document.getElementById("respuesta");

  if (opcion === "Sí") {
    respuesta.innerHTML =
      "💍 ¡VALERIA SALVATIERRA! 💙<br><br>" +
      "¡MUCHAS GRACIAS POR ACEPTAR SER MI " +
      "MADRINA DE ANILLO!<br>" +
      "Será un honor compartir este momento contigo. ✨";
  } else {
    respuesta.innerHTML =
      "💙 Gracias por recibir esta invitación " +
      "y formar parte de este momento especial.";
  }

  document.querySelector(".botones").style.display = "none";
}
