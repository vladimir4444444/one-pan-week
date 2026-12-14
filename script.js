// Находим на странице всё, с чем будем работать
const form = document.getElementById("form");
const email = document.getElementById("email");
const error = document.getElementById("error");
const thanks = document.getElementById("thanks");

// Возвращает текст ошибки. Пустая строка означает, что всё в порядке.
function checkEmail(value) {
  if (value === "") return "Enter your email address.";
  // Простая проверка: что-то @ что-то . что-то, без пробелов
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Check the address. It should look like name@example.com.";
  }
  return "";
}

function showError(message) {
  error.textContent = message;
  email.setAttribute("aria-invalid", String(message !== ""));
}

// Что происходит после нажатия кнопки
form.addEventListener("submit", (event) => {
  event.preventDefault(); // не даём странице перезагрузиться

  const message = checkEmail(email.value.trim());
  showError(message);

  if (message !== "") {
    email.focus(); // возвращаем курсор в поле с ошибкой
    return;
  }

  // УЧЕБНЫЙ РЕЖИМ: адрес никуда не отправляется.
  // В настоящем заказе здесь подключается форма MailerLite клиента.
  form.reset();
  form.hidden = true;
  thanks.hidden = false;
  thanks.focus();
});

// Убираем ошибку, как только человек начал исправлять адрес
email.addEventListener("input", () => showError(""));
