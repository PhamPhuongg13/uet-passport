import type { QuizResult } from "@/types/quiz";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function downloadPassportCard(result: QuizResult): Promise<void> {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Warm passport paper background
  ctx.fillStyle = "#FAF7F0";
  ctx.fillRect(0, 0, width, height);

  // Outer navy frame & gold inner border
  ctx.strokeStyle = "#081F3D";
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, 24, 24, width - 48, height - 48, 24);
  ctx.stroke();

  ctx.strokeStyle = "#D4B478";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 36, 36, width - 72, height - 72, 18);
  ctx.stroke();

  // Top navy header band
  ctx.fillStyle = "#081F3D";
  drawRoundedRect(ctx, 36, 36, width - 72, 92, 16);
  ctx.fill();

  // Draw official logo strip preserving exact aspect ratio (2558x622 visible region inside 2700x3024)
  await new Promise<void>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const sx = 70;
      const sy = 1140;
      const sw = 2560;
      const sh = 640;
      const targetH = 54;
      const targetW = (sw / sh) * targetH;
      ctx.fillStyle = "#FFFFFF";
      drawRoundedRect(ctx, 64, 55, targetW + 20, targetH + 10, 10);
      ctx.fill();
      ctx.drawImage(img, sx, sy, sw, sh, 74, 60, targetW, targetH);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = "/images/tvht-logo.png";
  });

  ctx.fillStyle = "#D4B478";
  ctx.font = "700 18px ui-monospace, monospace";
  ctx.textAlign = "right";
  ctx.fillText("UET PASSPORT • 2026", width - 68, 88);

  // Left: Interest group & UET QUALIFIED ink stamp
  ctx.textAlign = "left";
  ctx.fillStyle = "#1764B0";
  ctx.font = "700 15px sans-serif";
  ctx.fillText("SỞ THÍCH NỔI BẬT", 68, 182);

  ctx.fillStyle = "#081F3D";
  ctx.font = "800 32px sans-serif";
  ctx.fillText(result.primaryStamp.name, 68, 224, 680);

  if (result.secondaryStamp) {
    ctx.fillStyle = "#475569";
    ctx.font = "600 17px sans-serif";
    ctx.fillText(
      `Sở thích khác: ${result.secondaryStamp.name}`,
      68,
      258,
      680,
    );
  }

  // Top 3 recommendations list
  ctx.fillStyle = "#081F3D";
  ctx.font = "700 16px sans-serif";
  ctx.fillText("3 NGÀNH HỌC GỢI Ý DÀNH CHO BẠN", 68, 312);

  result.recommendations.slice(0, 3).forEach((rec, i) => {
    const y = 334 + i * 68;
    ctx.fillStyle = "#FFFFFF";
    drawRoundedRect(ctx, 68, y, 710, 56, 12);
    ctx.fill();
    ctx.strokeStyle = "#DCE5F2";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = i === 0 ? "#D4B478" : "#1764B0";
    drawRoundedRect(ctx, 82, y + 12, 66, 32, 8);
    ctx.fill();

    ctx.fillStyle = i === 0 ? "#081F3D" : "#FFFFFF";
    ctx.font = "700 14px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.fillText(rec.major.code, 115, y + 33);

    ctx.textAlign = "left";
    ctx.fillStyle = "#081F3D";
    ctx.font = "700 19px sans-serif";
    ctx.fillText(rec.major.name, 164, y + 29, 595);

    ctx.fillStyle = "#475569";
    ctx.font = "500 13px sans-serif";
    ctx.fillText(rec.major.faculty, 164, y + 48, 595);
  });

  // Right: Circular UET QUALIFIED Stamp
  ctx.save();
  ctx.translate(975, 315);
  ctx.rotate(-0.08);
  ctx.strokeStyle = "#1764B0";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([7, 5]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 94, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#1764B0";
  ctx.textAlign = "center";
  ctx.font = "700 14px ui-monospace, monospace";
  ctx.fillText("VNU • UET PLAY", 0, -40);
  ctx.font = "800 22px ui-monospace, monospace";
  ctx.fillText("UET", 0, -4);
  ctx.fillText("QUALIFIED", 0, 24);
  ctx.font = "600 13px ui-monospace, monospace";
  ctx.fillText("KHÁM PHÁ 2026", 0, 56);
  ctx.restore();

  // Bottom note
  ctx.textAlign = "left";
  ctx.fillStyle = "#64748B";
  ctx.font = "500 13px sans-serif";
  ctx.fillText(
    "Kết quả mang tính gợi ý khám phá sở thích • uet-quiz.vercel.app",
    68,
    572,
  );

  const link = document.createElement("a");
  link.download = "uet-passport-result.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}
