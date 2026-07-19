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
     Implicit deschide clientul de e-mail cu mesajul precompletat (site static,
     fără backend). Pentru trimitere directă, conectați un serviciu precum
     Formspree: setați FORM_ENDPOINT la URL-ul formularului vostru. */
  const FORM_ENDPOINT = ""; // ex: "https://formspree.io/f/abcdwxyz"
  const CONTACT_EMAIL = "contact@avocatlefter.ro";

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const nume = data.get("nume");
    const telefon = data.get("telefon") || "—";
    const email = data.get("email");
    const subiect = data.get("subiect");
    const mesaj = data.get("mesaj");

    if (FORM_ENDPOINT) {
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Eroare la trimitere");
        form.reset();
        status.classList.add("ok");
        status.textContent = "Mesajul a fost trimis. Vă mulțumim — revenim în cel mai scurt timp.";
      } catch (err) {
        status.classList.add("err");
        status.textContent = "Mesajul nu a putut fi trimis. Vă rugăm să ne scrieți direct la " + CONTACT_EMAIL + ".";
      }
      return;
    }

    const subject = encodeURIComponent("[Site] " + subiect + " — " + nume);
    const body = encodeURIComponent(
      "Nume: " + nume + "\n" +
      "Telefon: " + telefon + "\n" +
      "E-mail: " + email + "\n\n" +
      mesaj
    );
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
    status.classList.add("ok");
    status.textContent = "S-a deschis clientul dumneavoastră de e-mail pentru a trimite mesajul.";
  });

  /* ---------- Anul curent în subsol ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
