// MENU MOBILE

const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    const menuAberto = navMenu.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(menuAberto));

    menuButton.setAttribute(
      "aria-label",
      menuAberto ? "Fechar menu" : "Abrir menu"
    );
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    });
  });
}

// ANO AUTOMÁTICO NO RODAPÉ

const anoAtual = document.querySelector("#year");

if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

// ANIMAÇÃO SUAVE AO ENTRAR NAS SEÇÕES

const elementosAnimados = document.querySelectorAll(
  ".skill-card, .project-card, .education-item, .about-intro"
);

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  elementosAnimados.forEach((elemento) => {
    elemento.classList.add("reveal");
    observador.observe(elemento);
  });
}