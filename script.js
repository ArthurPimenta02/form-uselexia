const researchForm = document.getElementById("research-form");
const successBox = document.getElementById("form-success");

if (researchForm) {
  const requiredGroups = Array.from(researchForm.querySelectorAll("[data-required-group]"));
  const requiredFields = Array.from(
    researchForm.querySelectorAll("select[required], textarea[required], input[required]:not([type='radio']):not([type='checkbox'])")
  );

  const validateField = (field) => {
    const wrapper = field.closest(".field");
    const isValid = field.checkValidity();

    if (wrapper) {
      wrapper.classList.toggle("is-invalid", !isValid);
    }

    return isValid;
  };

  const validateGroup = (group) => {
    const inputs = Array.from(group.querySelectorAll("input"));
    const error = group.querySelector(".field-error");
    const minChecks = Number(group.dataset.minChecks || "0");
    let isValid = true;

    if (inputs.some((input) => input.type === "radio")) {
      isValid = inputs.some((input) => input.checked);
    } else if (minChecks > 0) {
      isValid = inputs.filter((input) => input.checked).length >= minChecks;
    }

    group.classList.toggle("is-invalid", !isValid);

    if (error) {
      error.textContent = isValid ? "" : "Please complete this section.";
    }

    return isValid;
  };

  requiredFields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("change", () => validateField(field));
    field.addEventListener("input", () => {
      const wrapper = field.closest(".field");
      if (wrapper?.classList.contains("is-invalid")) {
        validateField(field);
      }
    });
  });

  requiredGroups.forEach((group) => {
    group.querySelectorAll("input").forEach((input) => {
      input.addEventListener("change", () => validateGroup(group));
    });
  });

  researchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    requiredFields.forEach((field) => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    requiredGroups.forEach((group) => {
      if (!validateGroup(group)) {
        isValid = false;
      }
    });

    if (!isValid) {
      const firstInvalid =
        researchForm.querySelector(".field.is-invalid input, .field.is-invalid select, .field.is-invalid textarea") ||
        researchForm.querySelector(".field-group.is-invalid");

      firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });

      if (firstInvalid instanceof HTMLElement) {
        const focusTarget = firstInvalid.matches("input, select, textarea")
          ? firstInvalid
          : firstInvalid.querySelector("input, select, textarea");

        focusTarget?.focus();
      }

      return;
    }

    researchForm.reset();
    requiredGroups.forEach((group) => {
      group.classList.remove("is-invalid");
      const error = group.querySelector(".field-error");
      if (error) error.textContent = "";
    });
    requiredFields.forEach((field) => {
      const wrapper = field.closest(".field");
      wrapper?.classList.remove("is-invalid");
    });

    if (successBox) {
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}
