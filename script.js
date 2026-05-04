const form = document.querySelector("#form-contato");
const statusMessage = document.querySelector("#form-status");
const phoneInput = document.querySelector("#telefone");
const submitButton = document.querySelector("#form-submit");
const navToggle = document.querySelector(".nav-toggle");
const siteMenu = document.querySelector(".site-menu");
const revealElements = document.querySelectorAll(".reveal");

const setStatus = (message, type = "") => {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.className = `form-status ${type}`.trim();
};

const setSubmitting = (isSubmitting) => {
  if (!submitButton) return;
  submitButton.disabled = isSubmitting;
  submitButton.textContent = isSubmitting ? "Enviando..." : "Enviar mensagem";
};

const normalizePhone = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

if (phoneInput) {
  phoneInput.addEventListener("input", (event) => {
    event.target.value = normalizePhone(event.target.value);
  });
}

if (navToggle && siteMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealElements.forEach((element) => observer.observe(element));

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    setSubmitting(true);
    setStatus("Enviando...");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: new FormData(form)
      });

      if (!response.ok) {
        throw new Error(`Formspree returned ${response.status}`);
      }

      form.reset();
      setStatus("Mensagem enviada com sucesso!", "is-success");
    } catch (error) {
      console.error("Formspree error:", error);
      setStatus("Erro ao enviar. Tente novamente.", "is-error");
    } finally {
      setSubmitting(false);
    }
  });
}
