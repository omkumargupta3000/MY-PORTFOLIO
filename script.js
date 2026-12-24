// Updates the copyright year on each page.
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// The résumé page uses the browser's own print/save PDF feature.
const printButton = document.getElementById("print-resume");
if (printButton) {
  printButton.addEventListener("click", () => window.print());
}
