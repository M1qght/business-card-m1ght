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

const socialItems = document.querySelectorAll("#social-links > li");
const socialPrev = document.querySelector("#social-prev");
const socialNext = document.querySelector("#social-next");
const socialPage = document.querySelector("#social-page");
const socialPagination = document.querySelector("#social-pagination");

const itemsPerPage = 3;
const totalPages = Math.ceil(socialItems.length / itemsPerPage);
let currentPage = 0;

function renderSocialPage() {
    const start = currentPage * itemsPerPage;
    const end = start + itemsPerPage;

    socialItems.forEach((item, index) => {
        item.hidden = index < start || index >= end;
    });

    socialPage.textContent = `${currentPage + 1} / ${totalPages}`;
    socialPagination.hidden = totalPages <= 1;
}

socialPrev.addEventListener("click", () => {
    currentPage = (currentPage - 1 + totalPages) % totalPages;
    renderSocialPage();
});

socialNext.addEventListener("click", () => {
    currentPage = (currentPage + 1) % totalPages;
    renderSocialPage();
});

renderSocialPage();
aboutButtonEl.addEventListener("click", showAbout);
