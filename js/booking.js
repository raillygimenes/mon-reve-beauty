document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const language = window.currentSiteLanguage || "en";
    const message = translations[language]?.previewMessage || translations.en.previewMessage;
    status.textContent = message;
    status.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
