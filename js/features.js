/* ==========================================================================
   twintail.in (vocaloid.in) — Essential Lightweight Interactions
   (Scroll Progress, Image Lazy-Load, Highlights Keyboard Lightbox, Events IST Countdown + .ICS)
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Top Scroll Progress Bar */
  function initScrollProgress() {
    if (document.getElementById("tw-scroll-progress")) return;
    const bar = document.createElement("div");
    bar.id = "tw-scroll-progress";
    document.body.prepend(bar);

    window.addEventListener("scroll", function () {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
      bar.style.width = pct + "%";
    }, { passive: true });
  }

  /* 2. Image Lazy-Loading & Safe Fallback */
  function initImages() {
    document.querySelectorAll("img").forEach(function (img) {
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
      img.addEventListener("error", function () {
        if (!img.dataset.twFallback) {
          img.dataset.twFallback = "1";
          img.src = "assets/images/hero-banner.webp";
        }
      });
    });
  }

  /* 3. Events Page: Live Next Monday 8:00 PM IST Countdown + .ICS Export */
  function getNextMonday8PMIST() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const istNow = new Date(utcMs + 330 * 60000);
    let daysUntil = (1 - istNow.getDay() + 7) % 7;
    if (daysUntil === 0 && istNow.getHours() >= 21) daysUntil = 7;
    const target = new Date(istNow);
    target.setDate(istNow.getDate() + daysUntil);
    target.setHours(20, 0, 0, 0);
    return Math.max(0, target.getTime() - istNow.getTime());
  }

  function downloadICS() {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//twintail.in//Monday Music Night//EN",
      "BEGIN:VEVENT",
      "SUMMARY:Monday Music Night | twintail.in",
      "DESCRIPTION:Weekly Indian Vocaloid & Virtual Singer Discord listening session at 8:00 PM IST.",
      "LOCATION:https://discord.gg/3jhAzkhpvz",
      "RRULE:FREQ=WEEKLY;BYDAY=MO",
      "DTSTART;TZID=Asia/Kolkata:20261221T200000",
      "DURATION:PT1H",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "twintail-monday-music-night.ics";
    a.click();
  }

  function initEventCountdown() {
    const mount = document.getElementById("tw-event-countdown");
    if (!mount) return;
    mount.className = "tw-event-box";
    mount.innerHTML =
      "<div class='tw-event-head'>" +
        "<div>" +
          "<div class='tw-event-kicker'>Next Session Countdown</div>" +
          "<h2 class='tw-event-title'>Monday Music Night — 8:00 PM IST</h2>" +
        "</div>" +
        "<button type='button' class='tw-event-btn' id='tw-ev-ics'>Add to Calendar (.ics)</button>" +
      "</div>" +
      "<div class='tw-countdown-grid' id='tw-ev-cd-grid'></div>";

    document.getElementById("tw-ev-ics").addEventListener("click", downloadICS);

    function renderTick() {
      const total = Math.floor(getNextMonday8PMIST() / 1000);
      const d = Math.floor(total / 86400);
      const h = Math.floor((total % 86400) / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      document.getElementById("tw-ev-cd-grid").innerHTML =
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + d + "</div><div class='tw-cd-lbl'>Days</div></div>" +
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + h + "</div><div class='tw-cd-lbl'>Hours</div></div>" +
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + m + "</div><div class='tw-cd-lbl'>Mins</div></div>" +
        "<div class='tw-cd-box'><div class='tw-cd-val'>" + s + "</div><div class='tw-cd-lbl'>Secs</div></div>";
    }
    renderTick();
    setInterval(renderTick, 1000);
  }

  /* 4. Highlights Page: Escape key support for native lightbox overlay */
  function initLightboxEsc() {
    const overlay = document.querySelector(".overlay");
    if (!overlay) return;
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("active")) {
        overlay.classList.remove("active");
      }
    });
  }

  function init() {
    initScrollProgress();
    initImages();
    initEventCountdown();
    initLightboxEsc();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
