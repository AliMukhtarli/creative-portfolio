/* Client-side contact form validation for this frontend demonstration */

(function () {
  const form = document.querySelector("[data-contact-form]");
  if (!form) {
    return;
  }

  const status = document.querySelector("[data-form-status]");
  const fields = {
    name: form.querySelector("#full-name"),
    email: form.querySelector("#email"),
    subject: form.querySelector("#subject"),
    message: form.querySelector("#message")
  };

  function setError(field, message) {
    const row = field.closest(".form-row");
    const error = row.querySelector(".field-error");
    row.classList.toggle("has-error", Boolean(message));
    error.textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateField(name) {
    const field = fields[name];
    const value = field.value.trim();

    if (!value) {
      setError(field, "This field is required.");
      return false;
    }

    if (name === "email" && !isValidEmail(value)) {
      setError(field, "Please enter a valid email address.");
      return false;
    }

    if (name === "message" && value.length < 20) {
      setError(field, "Please write at least 20 characters.");
      return false;
    }

    setError(field, "");
    return true;
  }

  Object.keys(fields).forEach(function (name) {
    fields[name].addEventListener("blur", function () {
      validateField(name);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const isValid = results.every(Boolean);

    if (!isValid) {
      if (status) {
        status.classList.remove("is-visible");
      }
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    /* No backend is connected, so the form only confirms a successful demo submit */
    form.reset();
    Object.keys(fields).forEach(function (name) {
      setError(fields[name], "");
    });

    if (status) {
      status.textContent = "Thank you. This is a frontend demonstration, so the message was not sent to a server.";
      status.classList.add("is-visible");
    }
  });
})();
