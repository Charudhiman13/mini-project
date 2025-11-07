let generated = false;
let certData = {};

function generateCertificate(type) {
  const name = document.getElementById("name").value.trim();
  const course = document.getElementById("course").value.trim();
  const date = document.getElementById("date").value;

  if (!name || !course || !date) {
    alert("⚠ Please fill all fields!");
    return;
  }

  const certId = "CERT-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
  certData = { name, course, date, certId, type };

  document.getElementById("certName").textContent = name;
  document.getElementById("certCourse").textContent = course;
  document.getElementById("certDate").textContent = date;
  document.getElementById("certId").textContent = certId;

  const qrContainer = document.getElementById("qrcode");
  qrContainer.innerHTML = "";
  new QRCode(qrContainer, {
    text: `https://example.org/verify/${certId}`,
    width: 100,
    height: 100,
  });

  document.getElementById("notification").classList.remove("hidden");
  document.getElementById("actionButtons").classList.remove("hidden");

  generated = true;
}

function openCertificate() {
  if (!generated) {
    alert("⚠ Please generate certificate first!");
    return;
  }
  const url = `certificate.html?name=${encodeURIComponent(certData.name)}&course=${encodeURIComponent(certData.course)}&date=${encodeURIComponent(certData.date)}&id=${encodeURIComponent(certData.certId)}&type=${certData.type}`;
  window.open(url, "_blank");
}

async function downloadCertificate() {
  if (!generated) {
    alert("⚠ Please generate certificate first!");
    return;
  }
  const certificate = document.getElementById("certificate");
  certificate.classList.remove("hidden");

  const canvas = await html2canvas(certificate);
  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("l", "pt", [certificate.offsetWidth, certificate.offsetHeight]);
  pdf.addImage(imgData, "PNG", 0, 0, certificate.offsetWidth, certificate.offsetHeight);
  pdf.save("certificate.pdf");

  certificate.classList.add("hidden");
}
