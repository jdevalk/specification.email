// Print buttons. An external file rather than an onclick attribute, so the CSP
// can allow inline scripts by hash instead of 'unsafe-inline'.
for (const button of document.querySelectorAll("[data-print]")) {
  button.addEventListener("click", () => window.print());
}
