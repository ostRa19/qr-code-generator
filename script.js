function buildQrSrc(text, size = 220) {
  const encoded = encodeURIComponent(String(text).trim());
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}`;
}

const input = document.querySelector("#text");
const img = document.querySelector("#qr");

function updateQr() {
  const value = input.value.trim() || "https://example.com";
  img.src = buildQrSrc(value, 220);
}

input.addEventListener("input", updateQr);
updateQr();
