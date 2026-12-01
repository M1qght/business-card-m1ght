<h1 align="center">M1ght · Pixel card</h1>

<p align="center">Моя визитка в пиксельном стиле.<br>Контакты, ночная и рассветная палитры, две игры на JavaScript.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML">
  <img src="https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <a href="[games/crystal-quest/index.html](https://m1qght.github.io/business-card-m1ght/)">Играть</a> ·
  <a href="games/crystal-quest/index.html">Поход за кристаллами</a> ·
  <a href="games/plant-care/index.html">Полив растения</a>
</p>

---

### Version · 0.2.1

---

#### Изменения

- Обновлён стек в блоке «Что я изучаю?».
- Убраны дополнительные подписи в разделе аркады.

#### 0.2.0


- Добавлен «Полив растения» — семь дней ухода, вода, тепло и свет.
- На главной появились карточки обеих игр.
- Выбранная палитра сохраняется между страницами.
- В походе видны собранные кристаллы, противники отличаются цветом.
- Добавлена проверка ввода в поливе. Ошибка не тратит действие.
- Доработаны мобильная вёрстка, управление с клавиатуры и экраны завершения игр.
- Сокращён README, добавлены описание кода и структура проекта.

---

### Код

---

У каждой страницы свои HTML, CSS и JavaScript. Общий `theme.js` переключает палитру и сохраняет выбор в `localStorage`.

В играх данные хранятся в объектах. Обработчики кнопок меняют их, а `renderGame()` обновляет текст, изображения и полоски показателей. Прогресс хранится до обновления страницы.

---

### Структура

```text
index.html             — главная страница
css/style.css          — оформление визитки
js/main.js             — раскрытие описания
js/theme.js            — общая палитра
games/crystal-quest/   — пошаговый бой
games/plant-care/      — уход за растением
images/                — иллюстрации и иконки
fonts/                 — шрифт Tiny5 и его лицензия
```

---

### Запуск

---

Открой `index.html` в браузере или через **Live Server** в VS Code. Через локальный сервер выбранная палитра сохраняется между всеми страницами.

**GitHubPages**: https://m1qght.github.io/business-card-m1ght/
