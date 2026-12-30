/* ==========================================================================
   Bottega Landing — SAVAELYON — v1.0
   JavaScript minimo, senza dipendenze:
   1) menu mobile accessibile
   2) selettore tema (Terracotta / Salvia / Notte), ricordato nel browser
   3) modulo contatti statico via mailto
   4) anno corrente nel footer
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 1. Menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu-principale");

  function closeMenu(returnFocus) {
    if (!toggle || !nav) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", toggle.dataset.labelOpen || "Apri il menu");
    if (returnFocus) toggle.focus();
  }

  if (toggle && nav) {
    toggle.dataset.labelOpen = toggle.getAttribute("aria-label") || "Apri il menu";
    var labelClose = document.documentElement.lang === "en" ? "Close menu" : "Chiudi il menu";

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeMenu(false);
      } else {
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", labelClose);
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) closeMenu(false);
    });
  }

  /* ---------- 2. Selettore tema ---------- */
  var themeButtons = document.querySelectorAll("[data-set-theme]");
  var root = document.documentElement;

  function applyTheme(name, save) {
    if (name === "notte" || name === "salvia") {
      root.setAttribute("data-theme", name);
    } else {
      name = "terracotta";
      root.removeAttribute("data-theme");
    }
    themeButtons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.setTheme === name));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      var bg = getComputedStyle(root).getPropertyValue("--bg").trim();
      if (bg) meta.setAttribute("content", bg);
    }
    if (save) {
      try { localStorage.setItem("bottega-theme", name); } catch (e) {}
    }
  }

  if (themeButtons.length) {
    applyTheme(root.getAttribute("data-theme") || "terracotta", false);
    themeButtons.forEach(function (b) {
      b.addEventListener("click", function () { applyTheme(b.dataset.setTheme, true); });
    });
  }

  /* ---------- 3. Modulo contatti (mailto) ---------- */
  var form = document.getElementById("modulo-contatto");
  if (form && !form.hasAttribute("data-native")) {
    form.addEventListener("submit", function (e) {
      if (!form.checkValidity()) return; // lascia la validazione nativa del browser
      e.preventDefault();
      var en = root.lang === "en";
      var data = new FormData(form);
      var to = form.getAttribute("data-mailto") || "";
      var name = (data.get("nome") || data.get("name") || "").toString();
      var email = (data.get("email") || "").toString();
      var reason = (data.get("motivo") || data.get("reason") || "").toString();
      var message = (data.get("messaggio") || data.get("message") || "").toString();

      var subject = (en ? "Message from website: " : "Messaggio dal sito: ") + (reason || name);
      var body = (en ? "Name: " : "Nome: ") + name + "\n" +
                 "Email: " + email + "\n" +
                 (reason ? (en ? "Reason: " : "Motivo: ") + reason + "\n" : "") +
                 "\n" + message;

      var status = form.querySelector(".form-status");
      if (status) {
        status.textContent = en
          ? "Opening your email app… If nothing happens, write to " + to + "."
          : "Apertura del programma di posta… Se non succede nulla, scrivi a " + to + ".";
      }
      window.location.href = "mailto:" + to +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- 4. Anno nel footer ---------- */
  var year = document.getElementById("anno") || document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
