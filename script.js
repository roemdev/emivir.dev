// WhatsApp real con código de país (sin + ni espacios)
const WHATSAPP_NUMBER = "18293204611";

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
      const plan = (planSelect?.value || "Plan Esencial ($80)").trim();

      const planLine =
        plan === "orientacion"
          ? "Todavía no sé qué plan me conviene y me gustaría recibir orientación. ¿Podemos conversar?"
          : `Estuve viendo el ${plan}. ¿Podemos conversar?`;

      const lines = [
        name ? `Hola Emivir, soy ${name}.` : "Hola Emivir.",
        business
          ? `Me interesa hacer una página web (${business}).`
          : "Me interesa hacer una página web.",
        planLine
      ];

      const text = encodeURIComponent(lines.join(" "));
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
      const opened = window.open(url, "_blank", "noopener");
      if (!opened) {
        window.location.href = url;
      }
    });
  }
});
