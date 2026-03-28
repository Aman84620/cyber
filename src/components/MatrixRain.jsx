import { useEffect, useRef } from "react";

export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const chars =
      "SCAMSHIELD01アイウエカキクケコサシスセソフラウドDETECTSECURE危険警告FRAUD" +
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]<>/\\|@#$%^&*";

    const fontSize = 13;
    let cols = Math.floor(canvas.width / fontSize);
    let drops = Array(cols).fill(0).map(() => Math.random() * -100);

    const paint = () => {
      cols = Math.floor(canvas.width / fontSize);
      if (drops.length !== cols) {
        drops = Array(cols).fill(0).map(() => Math.random() * -100);
      }

      ctx.fillStyle = "rgba(2,8,16,0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drops.forEach((y, x) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const bright = Math.random() > 0.96;
        if (bright) {
          ctx.fillStyle = "#a0ffb0";
          ctx.font = `bold ${fontSize}px monospace`;
        } else {
          const alpha = Math.random() * 0.5 + 0.1;
          ctx.fillStyle = `rgba(0,255,65,${alpha})`;
          ctx.font = `${fontSize}px monospace`;
        }
        ctx.fillText(char, x * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[x] = 0;
        drops[x] += 0.5;
      });
    };

    const interval = setInterval(paint, 45);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="matrix-canvas" />;
}
