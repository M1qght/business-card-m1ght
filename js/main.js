// Кнопка раскрывает описание. Общая палитра находится в theme.js.
const aboutButtonEl = document.querySelector("#about-button");
const aboutTextEl = document.querySelector("#about-text");

let isAboutOpen = false;

function showAbout() {
   if (isAboutOpen === false) {
      aboutTextEl.classList.remove("hidden");
      aboutButtonEl.textContent = "Скрыть описание";
      aboutButtonEl.setAttribute("aria-expanded", "true");
      isAboutOpen = true;
   } else {
      aboutTextEl.classList.add("hidden");
      aboutButtonEl.textContent = "Что я изучаю?";
      aboutButtonEl.setAttribute("aria-expanded", "false");
      isAboutOpen = false;
   }
}

aboutButtonEl.addEventListener("click", showAbout);
