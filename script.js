// WhatsApp real con código de país (sin + ni espacios)
const WHATSAPP_NUMBER = "18293204611";

// 2. Pega aquí los enlaces reales de tus demos externas cuando los tengas.
// Mientras estén vacíos (""), mostrarán "Enlace pronto".
const EXTERNAL_DEMOS = {
  viajes: "",
  contadora: "",
  tercero: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Aparición suave al hacer scroll (respetando reducción de movimiento)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (!reduceMotion && "IntersectionObserver" in window && reveals.length) {
    document.documentElement.classList.add("js-enabled");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  // Enlaces externos de ejemplos
  document.querySelectorAll("[data-external-demo]").forEach((link) => {
    const key = link.dataset.externalDemo;
    const url = (EXTERNAL_DEMOS[key] || "").trim();

    if (url) {
      link.href = url;
    } else {
      link.removeAttribute("href");
      link.removeAttribute("target");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-pending");
      link.textContent = "Enlace pronto";
    }
  });

  // Menú móvil
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav-menu");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Botones de planes: preseleccionan el plan en el formulario
  const planSelect = document.getElementById("selected-plan");
  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-select-plan");
      if (planSelect && plan) {
        planSelect.value = plan;
      }
    });
  });

  // Copiar correo
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "hola@emivir.dev";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copiado";
        setTimeout(() => {
          copyBtn.textContent = "Copiar";
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Formulario de WhatsApp
  const form = document.getElementById("whatsapp-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (document.getElementById("client-name")?.value || "").trim();
      const business = (document.getElementById("business-type")?.value || "").trim();
      const plan = (planSelect?.value || "Plan Esencial ($60)").trim();

      const lines = [
        name ? `Hola Emivir, soy ${name}.` : "Hola Emivir.",
        business
          ? `Me interesa hacer una página web para mi negocio (${business}).`
          : "Me interesa hacer una página web para mi negocio.",
        `Estuve viendo el ${plan}. ¿Podemos conversar?`
      ];

      const text = encodeURIComponent(lines.join(" "));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      window.open(url, "_blank", "noopener");
    });
  }
});
