// Общая палитра для трёх страниц. localStorage запоминает строку в браузере.
const themeButtonEl = document.querySelector("#theme-button");
let isDawn = false;

function renderPalette() {
   if (isDawn === true) {
      document.body.classList.add("theme-dawn");
      themeButtonEl.textContent = "Палитра: рассвет";
      themeButtonEl.setAttribute("aria-pressed", "true");
   } else {
      document.body.classList.remove("theme-dawn");
      themeButtonEl.textContent = "Палитра: ночь";
      themeButtonEl.setAttribute("aria-pressed", "false");
   }
}

function changePalette() {
   if (isDawn === false) {
      isDawn = true;
   } else {
      isDawn = false;
   }
   renderPalette();

   // try/catch позволяет переключать цвета даже при запрете хранилища.
   try {
      if (isDawn === true) {
         localStorage.setItem("m1ght-palette", "dawn");
      } else {
         localStorage.setItem("m1ght-palette", "night");
      }
   } catch (error) {
      // Цвета уже применены. Просто не запоминаем выбор.
   }
}

try {
   if (localStorage.getItem("m1ght-palette") === "dawn") {
      isDawn = true;
   }
} catch (error) {
   // Если хранилище недоступно, начинаем с ночной палитры.
}

themeButtonEl.addEventListener("click", changePalette);
renderPalette();
