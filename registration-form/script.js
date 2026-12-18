const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");
const togglePasswordBtn = document.getElementById("togglePasswordBtn");
const clearBtn = document.getElementById("clearBtn");
const formStatus = document.getElementById("formStatus");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldState(input, errorMessage) {
  const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);

  if (errorMessage) {
    input.classList.remove("valid");
    input.classList.add("invalid");
    if (errorEl) errorEl.textContent = errorMessage;
    return false;
  }

  input.classList.remove("invalid");
  input.classList.add("valid");
  if (errorEl) errorEl.textContent = "";
  return true;
}

function validateName() {
  const value = nameInput.value.trim();
  if (value.length < 2) {
    return setFieldState(nameInput, "Ім'я повинно містити щонайменше 2 символи.");
  }
  return setFieldState(nameInput, "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    return setFieldState(emailInput, "Email є обов'язковим полем.");
  }
  if (!emailRegex.test(value)) {
    return setFieldState(emailInput, "Введіть коректний email (наприклад, user@mail.com).");
  }
  return setFieldState(emailInput, "");
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 6) {
    return setFieldState(passwordInput, "Пароль повинен містити щонайменше 6 символів.");
  }
  return setFieldState(passwordInput, "");
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (!value) {
    return setFieldState(confirmPasswordInput, "Підтвердіть пароль.");
  }
  if (value !== passwordInput.value) {
    return setFieldState(confirmPasswordInput, "Паролі не збігаються.");
  }
  return setFieldState(confirmPasswordInput, "");
}

function validateTerms() {
  const errorEl = document.querySelector('[data-error-for="terms"]');
  if (!termsInput.checked) {
    if (errorEl) errorEl.textContent = "Необхідно погодитися з умовами.";
    return false;
  }
  if (errorEl) errorEl.textContent = "";
  return true;
}

const validators = [
  { el: nameInput, fn: validateName },
  { el: emailInput, fn: validateEmail },
  { el: passwordInput, fn: validatePassword },
  { el: confirmPasswordInput, fn: validateConfirmPassword }
];

for (const { el, fn } of validators) {
  el.addEventListener("input", () => {
    fn();
    if (el === passwordInput && confirmPasswordInput.value) {
      validateConfirmPassword();
    }
    formStatus.textContent = "";
    formStatus.className = "status-message";
  });

  el.addEventListener("blur", fn);
}

termsInput.addEventListener("change", () => {
  validateTerms();
  formStatus.textContent = "";
  formStatus.className = "status-message";
});

togglePasswordBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  confirmPasswordInput.type = isHidden ? "text" : "password";
  togglePasswordBtn.textContent = isHidden ? "Сховати" : "Показати";
});

clearBtn.addEventListener("click", () => {
  form.reset();
  formStatus.textContent = "";
  formStatus.className = "status-message";

  for (const { el } of validators) {
    el.classList.remove("valid", "invalid");
    const errorEl = document.querySelector(`[data-error-for="${el.id}"]`);
    if (errorEl) errorEl.textContent = "";
  }

  const termsError = document.querySelector('[data-error-for="terms"]');
  if (termsError) termsError.textContent = "";

  passwordInput.type = "password";
  confirmPasswordInput.type = "password";
  togglePasswordBtn.textContent = "Показати";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = [
    validateName(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword(),
    validateTerms()
  ];

  const allValid = results.every(Boolean);

  if (!allValid) {
    formStatus.textContent = "Перевірте правильність заповнення полів.";
    formStatus.className = "status-message error";
    return;
  }

  formStatus.textContent = "Форму успішно заповнено!";
  formStatus.className = "status-message success";
});