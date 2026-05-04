const emailJsConfig = {
  publicKey: "COLOQUE_SUA_PUBLIC_KEY_AQUI",
  serviceId: "COLOQUE_SEU_SERVICE_ID_AQUI",
  templateId: "COLOQUE_SEU_TEMPLATE_ID_AQUI"
};

const form = document.querySelector("#contact-form");
const statusMessage = document.querySelector("#form-status");
const phoneInput = document.querySelector("#phone");
const navToggle = document.querySelector(".nav-toggle");
const siteMenu = document.querySelector(".site-menu");
const revealElements = document.querySelectorAll(".reveal");

const emailJsReady = typeof emailjs !== "undefined" &&
  !Object.values(emailJsConfig).some((value) => value.startsWith("COLOQUE"));

if (emailJsReady) {
  emailjs.init({ publicKey: emailJsConfig.publicKey });
}

const setStatus = (message, type = "") => {
  statusMessage.textContent = message;
  statusMessage.className = `form-status ${type}`.trim();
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

    const formData = new FormData(form);
    const payload = {
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      phone: formData.get("phone")?.toString().trim(),
      message: formData.get("message")?.toString().trim(),
      to_email: "queromeudocumento@gmail.com"
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.message) {
      setStatus("Preencha todos os campos antes de enviar.", "is-error");
      return;
    }

    if (!emailJsReady) {
      setStatus("Configure a public key, o service ID e o template ID do EmailJS no arquivo script.js para ativar o envio.", "is-error");
      return;
    }

    setStatus("Enviando sua mensagem...");

    try {
      await emailjs.send(emailJsConfig.serviceId, emailJsConfig.templateId, payload);
      form.reset();
      setStatus("Mensagem enviada com sucesso. Em breve entraremos em contato.", "is-success");
    } catch (error) {
      setStatus("Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.", "is-error");
      console.error("EmailJS error:", error);
    }
  });
}
