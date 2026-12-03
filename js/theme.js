// Общая палитра для трёх страниц. localStorage запоминает строку в браузере.
const themeButtonEl = document.querySelector("#theme-button");
let isDawn = false;

function renderPalette() {
   if (isDawn === true) {
      document.body.classList.add("theme-dawn");
      themeButtonEl.textContent = "Тема: светлая";
      themeButtonEl.setAttribute("aria-pressed", "true");
   } else {
      document.body.classList.remove("theme-dawn");
      themeButtonEl.textContent = "Тема: тёмная";
      themeButtonEl.setAttribute("aria-pressed", "false");
   }
   document.querySelector('meta[name="theme-color"]').setAttribute(
      "content", isDawn ? "#f6f7f8" : "#181a1d"
   );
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
   // Если хранилище недоступно, начинаем с тёмной темы.
}

themeButtonEl.addEventListener("click", changePalette);
renderPalette();
