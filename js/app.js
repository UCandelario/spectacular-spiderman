/* ===== Menú accesible ===== */
const menuBtn = document.querySelector(".menu-toggle");
const nav = document.getElementById("menu-principal");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    nav.dataset.open = String(!expanded);
    menuBtn.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
  });
}

/* ===== Tema claro/oscuro ===== */
const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "spidey-theme";
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  localStorage.setItem(THEME_KEY, mode);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", mode !== "system");
    const themeText = mode === "system" ? "Sistema" : mode === "light" ? "Claro" : "Oscuro";
    themeToggle.setAttribute("aria-label", `Cambiar a tema ${mode === "dark" ? "claro" : "oscuro"}`);
  }
}
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    setTheme(saved);
  }
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
    announce(`Tema cambiado a modo ${next}`);
  });
}
initTheme();


/* ===== ARIA-live helper ===== */
function announce(message) {
  const live = document.querySelector("#avisos, #notificador, #status");
  if (live) {
    live.textContent = message;
    setTimeout(() => (live.textContent = ""), 3000);
  }
}

/* ===== Sistema de notificaciones accesibles (Toast) ===== */
document.addEventListener("DOMContentLoaded", () => {
  const notificationContainer = document.createElement("div");
  notificationContainer.setAttribute("aria-live", "polite");
  notificationContainer.setAttribute("aria-atomic", "true");
  notificationContainer.style.position = "fixed";
  notificationContainer.style.bottom = "1.5rem";
  notificationContainer.style.right = "1.5rem";
  notificationContainer.style.zIndex = "9999";
  document.body.appendChild(notificationContainer);

  window.showNotification = function (message, type = "info") {
    const notif = document.createElement("div");
    notif.className = `toast toast-${type}`;
    notif.role = "status";
    notif.tabIndex = -1;
    notif.textContent = message;
    notificationContainer.appendChild(notif);

    // Autoocultar
    setTimeout(() => {
      notif.classList.add("fade-out");
      notif.addEventListener("animationend", () => notif.remove());
    }, 4000);
  };
});

/* ===== Comprobar novedades ===== */
const btnEstado = document.getElementById("btnComprobarEstado");
if (btnEstado) {
  btnEstado.addEventListener("click", () => {
    showNotification("No hay novedades por ahora", "info");
    announce("Sin novedades oficiales. La serie permanece finalizada.");
  });
}

/* ===== Filtros de episodios ===== */
document.addEventListener("DOMContentLoaded", () => {
    const table = document.querySelector("table");
    if (!table) return;

    const tbody = table.querySelector("tbody");
    const rows = Array.from(tbody.querySelectorAll("tr"));

    const btnFiltrarS1 = document.getElementById("btnFiltrarS1");
    const btnFiltrarS2 = document.getElementById("btnFiltrarS2");
    const btnLimpiar = document.getElementById("btnLimpiar");

    if (btnFiltrarS1) {
        btnFiltrarS1.addEventListener("click", () => {
            rows.forEach(tr => {
                const season = tr.children[2]?.textContent?.trim();
                tr.style.display = season === "1" ? "" : "none";
            });
            showNotification("Mostrando solo la Temporada 1.", "info");
            announce("Mostrando solo la Temporada 1.");
        });
    }

    if (btnFiltrarS2) {
        btnFiltrarS2.addEventListener("click", () => {
            rows.forEach(tr => {
                const season = tr.children[2]?.textContent?.trim();
                tr.style.display = season === "2" ? "" : "none";
            });
            showNotification("Mostrando solo la Temporada 2.", "info");
            announce("Mostrando solo la Temporada 2.");
        });
    }

    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", () => {
            rows.forEach(tr => (tr.style.display = ""));
            showNotification("Filtros limpiados.", "success");
            announce("Se han limpiado los filtros.");
        });
    }
});


/* ===== Formulario accesible mejorado ===== */
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    // Limpia errores previos
    form.querySelectorAll(".error").forEach((err) => (err.textContent = ""));

    const nombre = form.querySelector("#nombre");
    const email = form.querySelector("#email");
    const mensaje = form.querySelector("#mensaje");

    // Validar nombre
    if (!nombre.value.trim()) {
      valid = false;
      nombre.setAttribute("aria-invalid", "true");
      document.getElementById("err-nombre").textContent =
        "Por favor ingresa tu nombre.";
      showNotification("⚠️ Falta el campo: Nombre.", "error");
      announce("Campo nombre incompleto.");
    } else nombre.removeAttribute("aria-invalid");

    // Validar correo
    if (!email.value.trim() || !email.value.includes("@")) {
      valid = false;
      email.setAttribute("aria-invalid", "true");
      document.getElementById("err-email").textContent =
        "Ingresa un correo electrónico válido.";
      showNotification("⚠️ Falta el campo: Correo electrónico.", "error");
      announce("Campo correo electrónico incompleto.");
    } else email.removeAttribute("aria-invalid");

    // Validar mensaje
    if (!mensaje.value.trim()) {
      valid = false;
      mensaje.setAttribute("aria-invalid", "true");
      document.getElementById("err-mensaje").textContent =
        "Escribe un mensaje.";
      showNotification("⚠️ Falta el campo: Mensaje.", "error");
      announce("Campo mensaje incompleto.");
    } else mensaje.removeAttribute("aria-invalid");

    // Si algo está mal, notificación global
    if (!valid) {
      showNotification("Revisa los campos marcados en rojo.", "error");
      announce("Formulario incompleto. Revisa los campos requeridos.");
      return;
    }

    // Simula envío exitoso
    form.reset();
    showNotification(
      "✅ Mensaje enviado correctamente. ¡Gracias por contactarnos!",
      "success"
    );
    announce("Mensaje enviado correctamente.");
  });
}
