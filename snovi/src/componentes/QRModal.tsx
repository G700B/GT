import { useEffect } from "react";

declare global {
  interface Window {
    Html5QrcodeScanner: any;
  }
}

function QRModal() {
  useEffect(() => {
    if (window.Html5QrcodeScanner) {
      const scanner = new window.Html5QrcodeScanner("reader", {
        fps: 10,
        qrbox: 250,
      });
      scanner.render(
        (decodedText: string) => {
          alert("QR Detectado: " + decodedText);
        },
        (error: any) => {
          console.log("Error escaneo:", error);
        }
      );
    }
  }, []);

  return (
    <div id="qr-modal">
      <div id="qr-box">
        <span id="cerrar-qr">&times;</span>
        <div id="reader" style={{ width: "300px", height: "300px" }}></div>
      </div>
    </div>
  );
}

export default QRModal;
