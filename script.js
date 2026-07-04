(function () {
  const form = document.querySelector("#leadForm");
  const error = document.querySelector("#formError");
  const success = document.querySelector("#formSuccess");
  const formLinks = document.querySelectorAll(".js-scroll-form");

  if (!form || !error || !success) {
    return;
  }

  const fields = Array.from(form.querySelectorAll("input, select"));

  formLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => fields[0]?.focus({ preventScroll: true }), 450);
    });
  });

  function markInvalid(field, invalid) {
    field.classList.toggle("is-invalid", invalid);
    field.setAttribute("aria-invalid", invalid ? "true" : "false");
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      markInvalid(field, false);
      error.textContent = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const emptyFields = fields.filter((field) => !field.value.trim());
    fields.forEach((field) => markInvalid(field, emptyFields.includes(field)));

    if (emptyFields.length > 0) {
      error.textContent = "Заполните имя, контакт и цель, чтобы получить рекомендацию.";
      success.hidden = true;
      emptyFields[0].focus();
      return;
    }

    error.textContent = "";
    success.hidden = false;
    form.querySelector("button[type='submit']").textContent = "Отправлено";
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
