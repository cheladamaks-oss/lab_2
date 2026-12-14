const VARIANT = 17;

// 1. Збереження інформації про ОС та браузер у localStorage
const sysInfo = {
  platform: navigator.platform || "Невідома ОС",
  userAgent: navigator.userAgent,
  language: navigator.language,
  screen: `${window.screen.width}x${window.screen.height}`
};
localStorage.setItem("systemInfo", JSON.stringify(sysInfo));

const footerSys = document.getElementById("sys-info");
const savedSys = JSON.parse(localStorage.getItem("systemInfo"));
if (footerSys && savedSys) {
  footerSys.textContent = `ОС: ${savedSys.platform} | Браузер: ${savedSys.userAgent} | Екран: ${savedSys.screen}`;
}

// 2. Отримання коментарів роботодавців із JSONPlaceholder (Варіант 17)
fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
  .then(res => res.json())
  .then(comments => {
    const list = document.getElementById("comments-list");
    if (!list) return;
    list.innerHTML = comments.map(c => `
      <article class="comment-card">
        <h4>${c.name}</h4>
        <p class="comment-email">${c.email}</p>
        <p>${c.body}</p>
      </article>
    `).join("");
  })
  .catch(err => console.error("Помилка завантаження відгуків:", err));

// 3. Модальне вікно форми зворотного зв'язку через 1 хвилину (60 000 мс)
const modal = document.getElementById("feedback-modal");
const closeModalBtn = document.getElementById("close-modal");
setTimeout(() => {
  if (modal) modal.classList.add("open");
}, 60000);
if (closeModalBtn && modal) {
  closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
}

// 4. Денна (07:00-21:00) та нічна тема + ручний перемикач
const themeBtn = document.getElementById("theme-toggle");
function applyTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  if (themeBtn) themeBtn.textContent = isDark ? "☀️ Денна тема" : "🌙 Нічна тема";
}
const hour = new Date().getHours();
applyTheme(hour < 7 || hour >= 21);

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("dark-theme"));
  });
}
