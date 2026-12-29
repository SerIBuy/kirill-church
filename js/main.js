/* ==========================================================================
   Православный храм — скрипты интерфейса
   Нативный JavaScript, без зависимостей.
   ========================================================================== */
(function () {
  "use strict";

  /* Мобильное меню ------------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var list = document.getElementById("primary-nav");

  if (toggle && list) {
    toggle.addEventListener("click", function () {
      var open = list.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    /* Закрытие по Escape — доступность с клавиатуры */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && list.classList.contains("is-open")) {
        list.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    /* Возврат к обычному меню при расширении окна */
    var mq = window.matchMedia("(min-width: 721px)");
    var onChange = function (e) {
      if (e.matches) {
        list.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    };
    if (mq.addEventListener) { mq.addEventListener("change", onChange); }
    else if (mq.addListener) { mq.addListener(onChange); }
  }

  /* Текущий год в подвале ----------------------------------------------- */
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Плавный переход к «сегодняшнему» дню расписания ---------------------- */
  var todayRow = document.querySelector('.schedule [data-today="true"]');
  if (todayRow) { todayRow.classList.add("is-feast"); }
})();
