import { useEffect, useRef, useState } from "react";

const SITE_URL = "https://iamlatifa.github.io/database_schema_explorer";

export default function QRCodeFooter() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    import("qrcode")
      .then((QRCode) => {
        if (canvasRef.current) {
          QRCode.toCanvas(canvasRef.current, SITE_URL, {
            width: 152,
            margin: 2,
            color: {
              dark: "#1e3a5f",
              light: "#f0f7ff",
            },
          });
        }
      })
      .catch(() => setError(true));
  }, []);

  return (
    <div className="qr-footer-block">
      <div className="qr-card">
        <p className="qr-label">Scan to open this report</p>
        <div className="qr-frame">
          {error ? (
            <div className="qr-error">
              Run <code>npm install qrcode @types/qrcode</code> to enable QR
            </div>
          ) : (
            <canvas ref={canvasRef} width={152} height={152} />
          )}
        </div>
        <p className="qr-url">iamlatifa.github.io/database_schema_explorer</p>
      </div>
    </div>
  );
}
