// plant — показатели растения, game — день и действия.
// Кнопки меняют данные, renderGame обновляет текст, полоски и картинку.
const amountInputEl = document.querySelector("#care-amount");
const waterButtonEl = document.querySelector("#water-button");
const warmthButtonEl = document.querySelector("#warmth-button");
const lightButtonEl = document.querySelector("#light-button");
const nextDayButtonEl = document.querySelector("#next-day-button");
const restartButtonEl = document.querySelector("#restart-button");
const waterValueEl = document.querySelector("#water-value");
const warmthValueEl = document.querySelector("#warmth-value");
const lightValueEl = document.querySelector("#light-value");
const waterBarEl = document.querySelector("#water-bar");
const warmthBarEl = document.querySelector("#warmth-bar");
const lightBarEl = document.querySelector("#light-bar");
const dayLabelEl = document.querySelector("#day-label");
const actionsLeftEl = document.querySelector("#actions-left");
const plantStatusEl = document.querySelector("#plant-status");
const sceneDescriptionEl = document.querySelector("#scene-description");
const plantPictureEl = document.querySelector("#plant-picture");
const gameMessageEl = document.querySelector("#game-message");

const plant = {
   waterLevel: 60,
   warmthLevel: 60,
   sunlightLevel: 60,
   status: "healthy",
   isAlive: true,
};

const game = {
   day: 1,
   daysToWin: 7,
   actionsLeft: 2,
   finished: false,
};

function showMessage(text) {
   gameMessageEl.textContent = text;
   gameMessageEl.classList.remove("error", "success");
}

function limitLevel(level) {
   if (level < 0) {
      return 0;
   } else if (level > 100) {
      return 100;
   } else {
      return level;
   }
}

function checkPlant() {
   let reason = "";
   if (plant.waterLevel === 0) {
      reason = "Воды не осталось. Растение засохло.";
   } else if (plant.waterLevel === 100) {
      reason = "Слишком много воды. Корни затоплены.";
   } else if (plant.warmthLevel === 0) {
      reason = "Слишком холодно. Растение замёрзло.";
   } else if (plant.warmthLevel === 100) {
      reason = "Слишком жарко. Растение перегрелось.";
   } else if (plant.sunlightLevel === 0) {
      reason = "Свет закончился. Растение погибло.";
   } else if (plant.sunlightLevel === 100) {
      reason = "Слишком ярко. Листья обожжены.";
   }

   if (reason !== "") {
      plant.status = "dead";
      plant.isAlive = false;
      game.finished = true;
      return reason;
   }

   if (plant.waterLevel < 30 || plant.waterLevel > 80 ||
       plant.warmthLevel < 30 || plant.warmthLevel > 80 ||
       plant.sunlightLevel < 30 || plant.sunlightLevel > 80) {
      plant.status = "wilting";
   } else {
      plant.status = "healthy";
   }
   return "";
}

function renderGame() {
   waterValueEl.textContent = plant.waterLevel + " / 100";
   warmthValueEl.textContent = plant.warmthLevel + " / 100";
   lightValueEl.textContent = plant.sunlightLevel + " / 100";
   waterBarEl.style.width = plant.waterLevel + "%";
   warmthBarEl.style.width = plant.warmthLevel + "%";
   lightBarEl.style.width = plant.sunlightLevel + "%";
   dayLabelEl.textContent = "День " + game.day + " / " + game.daysToWin;
   actionsLeftEl.textContent = game.actionsLeft + " / 2";

   let picture = "healthy";
   let soilText = "Почва умеренно влажная.";
   let leafText = "Листья тянутся к свету.";
   plantStatusEl.textContent = "Растение здорово";

   if (plant.waterLevel < 30) {
      picture = "dry";
      soilText = "Почва сухая и потрескалась.";
   } else if (plant.waterLevel > 80) {
      picture = "flooded";
      soilText = "Почва залита, на листьях капли.";
   } else if (plant.waterLevel >= 70) {
      picture = "wet";
      soilText = "Почва влажная, на листьях блестит роса.";
   }

   if (plant.status === "wilting") {
      plantStatusEl.textContent = "Листья поникли — нужен уход";
      leafText = "Проверь воду, тепло и свет.";
      if (picture === "healthy" || picture === "wet") {
         picture = "wilting";
      }
   } else if (plant.status === "dead") {
      picture = "dead";
      plantStatusEl.textContent = "Растение погибло";
      leafText = "Можно попробовать вырастить новый цветок.";
   } else if (plant.status === "blooming") {
      picture = "blooming";
      plantStatusEl.textContent = "Твой цветок расцвёл!";
      leafText = "Семь дней заботы — и появился первый цветок.";
   }

   plantPictureEl.src = "../../images/plant-" + picture + ".png";
   plantPictureEl.alt = "Пиксельная комната. " + plantStatusEl.textContent;
   sceneDescriptionEl.textContent = soilText + " " + leafText;
   waterButtonEl.disabled = game.finished || game.actionsLeft === 0;
   warmthButtonEl.disabled = game.finished || game.actionsLeft === 0;
   lightButtonEl.disabled = game.finished || game.actionsLeft === 0;
   amountInputEl.disabled = game.finished || game.actionsLeft === 0;
   nextDayButtonEl.disabled = game.finished;
}

function careForPlant(kind) {
   if (game.finished === true || game.actionsLeft === 0) {
      return;
   }

   const amount = Number(amountInputEl.value);
   // Number.isInteger проверяет, что число целое. Ошибка не тратит действие.
   if (Number.isInteger(amount) === false || amount < 1 || amount > 30) {
      showMessage("Введи целое число от 1 до 30. Действие не потрачено.");
      gameMessageEl.classList.add("error");
      amountInputEl.setAttribute("aria-invalid", "true");
      amountInputEl.focus();
      return;
   }
   amountInputEl.setAttribute("aria-invalid", "false");

   let message = "";
   if (kind === "water") {
      plant.waterLevel = limitLevel(plant.waterLevel + amount);
      message = "Растение полито: +" + amount + " воды.";
   } else if (kind === "warmth") {
      plant.warmthLevel = limitLevel(plant.warmthLevel + amount);
      message = "В комнате стало уютнее: +" + amount + " тепла.";
   } else if (kind === "light") {
      plant.sunlightLevel = limitLevel(plant.sunlightLevel + amount);
      message = "Лампа включена: +" + amount + " света.";
   } else {
      return;
   }

   game.actionsLeft -= 1;
   const reason = checkPlant();
   if (reason !== "") {
      showMessage(reason + " Попробуй вырастить новый цветок.");
      gameMessageEl.classList.add("error");
   } else {
      if (game.actionsLeft === 0) {
         message += " На сегодня уход закончен. Заверши день.";
      }
      showMessage(message);
   }
   renderGame();
}

function nextDay() {
   if (game.finished === true) {
      return;
   }
   amountInputEl.setAttribute("aria-invalid", "false");
   plant.waterLevel = limitLevel(plant.waterLevel - 15);
   plant.warmthLevel = limitLevel(plant.warmthLevel - 10);
   plant.sunlightLevel = limitLevel(plant.sunlightLevel - 20);
   const reason = checkPlant();

   if (reason !== "") {
      showMessage("Ночь оказалась трудной. " + reason);
      gameMessageEl.classList.add("error");
   } else if (game.day === game.daysToWin) {
      plant.status = "blooming";
      game.finished = true;
      showMessage("Победа! Цветок пережил семь дней и распустился. Спасибо за твою заботу.");
      gameMessageEl.classList.add("success");
   } else {
      game.day += 1;
      game.actionsLeft = 2;
      showMessage("Доброе утро! За ночь: −15 воды, −10 тепла, −20 света. Снова два действия.");
   }
   renderGame();
}

function restartGame() {
   plant.waterLevel = 60;
   plant.warmthLevel = 60;
   plant.sunlightLevel = 60;
   plant.status = "healthy";
   plant.isAlive = true;
   game.day = 1;
   game.actionsLeft = 2;
   game.finished = false;
   amountInputEl.value = 15;
   amountInputEl.setAttribute("aria-invalid", "false");
   showMessage("Новая маленькая жизнь. Начнём с двух действий в день.");
   renderGame();
}

waterButtonEl.addEventListener("click", function () { careForPlant("water"); });
warmthButtonEl.addEventListener("click", function () { careForPlant("warmth"); });
lightButtonEl.addEventListener("click", function () { careForPlant("light"); });
nextDayButtonEl.addEventListener("click", nextDay);
restartButtonEl.addEventListener("click", restartGame);

renderGame();
