function updateCV() {
  document.getElementById("cv-name").textContent =
    document.getElementById("name").value || "Tu nombre";

  document.getElementById("cv-title").textContent =
    document.getElementById("title").value || "Tu título";

  document.getElementById("cv-experience").textContent =
    document.getElementById("experience").value || "Tu experiencia";

  document.getElementById("cv-education").textContent =
    document.getElementById("education").value || "Tu educación";
}

function downloadPDF() {
  const cv = document.getElementById("cv");
  html2pdf().from(cv).save("mi-cv.pdf");
}
alert("¡JavaScript conectado!");
