/* ==========================================================================
   Храм сщмч. Кирилла, митрополита Казанского — скрипты интерфейса
   Нативный JavaScript, без зависимостей.
   ========================================================================== */
(function () {
  "use strict";

  /* Текущий год в подвале ----------------------------------------------- */
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Плавный переход к «сегодняшнему» дню расписания ---------------------- */
  var todayRow = document.querySelector('.schedule [data-today="true"]');
  if (todayRow) { todayRow.classList.add("is-feast"); }
})();
