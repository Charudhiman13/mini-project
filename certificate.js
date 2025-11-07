// Extract query parameters
const params = new URLSearchParams(window.location.search);
const name = params.get("name");
const course = params.get("course");
const date = params.get("date");
const id = params.get("id");
const type = params.get("type");

// Fill certificate data
document.getElementById("certName").textContent = name;
document.getElementById("certCourse").textContent = course;
document.getElementById("certDate").textContent = date;
document.getElementById("certId").textContent = id;

// Change text & background depending on type
const certTitle = document.getElementById("certTitle");
const certExtra = document.getElementById("certExtra");
const certLine1 = document.getElementById("certLine1");
const certLine2 = document.getElementById("certLine2");
const signTitle = document.getElementById("signTitle");
const certificate = document.getElementById("certificate");

if (type === "faculty") {
  certTitle.textContent = "Certificate of Appreciation";
  certLine1.textContent = "This certificate is awarded to";
  certLine2.textContent = "for exceptional contribution and dedication in";
  certExtra.textContent =
    "We deeply value your guidance and commitment in shaping future professionals.";
  signTitle.textContent = "Head of Department";
  certificate.style.backgroundImage = "url('faculty certificate.jpg')";
} else {
  certTitle.textContent = "Certificate of Achievement";
  certLine1.textContent = "This certificate is proudly presented to";
  certLine2.textContent = "for successfully completing the course";
  certExtra.textContent =
    "Your outstanding dedication and perseverance have been remarkable.";
  signTitle.textContent = "Authorized Signatory";
  certificate.style.backgroundImage = "url('student certificate.png')";
}

// Generate QR Code
new QRCode(document.getElementById("qrcode"), {
  text: `https://example.org/verify/${id}`,
  width: 100,
  height: 100,
});

// Download button
async function downloadCertificateFromView() {
  const canvas = await html2canvas(document.getElementById("certificate"));
  const imgData = canvas.toDataURL("image/png");
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF("l", "pt", [canvas.width, canvas.height]);
  pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
  pdf.save(`${name}_certificate.pdf`);
}

// Home button
function goHome() {
  window.location.href = "index.html";
}
