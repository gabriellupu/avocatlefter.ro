/* Cabinet de Avocat Bianca Maria Lefter — interacțiuni */

(function () {
  "use strict";

  /* ---------- Header: fundal la scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Meniu mobil ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Închide meniul" : "Deschide meniul");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Link activ în navigație ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = siteNav.querySelectorAll("ul a");

  if ("IntersectionObserver" in window && sections.length) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ---------- Animații reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Formular de contact ----------
     La trimitere, deschide WhatsApp catre cabinet cu un mesaj precompletat
     din campurile formularului (site static, fara backend). */
  const WHATSAPP_NUMBER = "40746774892";

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const nume = (data.get("nume") || "").trim();
    const telefon = (data.get("telefon") || "").trim();
    const email = (data.get("email") || "").trim();
    const subiect = data.get("subiect");
    const mesaj = (data.get("mesaj") || "").trim();

    let text = "Buna ziua, sunt " + nume + ".\n";
    text += "Subiect: " + subiect + "\n\n";
    text += mesaj + "\n\n";
    text += "Date de contact:\n";
    text += "E-mail: " + email;
    if (telefon) text += "\nTelefon: " + telefon;

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener");

    status.classList.add("ok");
    status.textContent = "V-am redirectionat catre WhatsApp pentru a trimite mesajul.";
    form.reset();
  });

  /* ---------- Anul curent în subsol ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
