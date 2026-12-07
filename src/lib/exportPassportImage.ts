import type { QuizResult } from "@/types/quiz";

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 2,
): number {
  const words = text.split(/\s+/);
  let line = "";
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const candidate = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(candidate).width > maxWidth && line) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = words[i];
      lineCount += 1;
      if (lineCount >= maxLines - 1) {
        const remaining = [line, ...words.slice(i + 1)].join(" ");
        let trimmed = remaining;
        while (
          trimmed.length > 3 &&
          ctx.measureText(`${trimmed}...`).width > maxWidth
        ) {
          trimmed = trimmed.slice(0, -1);
        }
        ctx.fillText(
          trimmed === remaining ? trimmed : `${trimmed}...`,
          x,
          y + lineCount * lineHeight,
        );
        return y + (lineCount + 1) * lineHeight;
      }
    } else {
      line = candidate;
    }
  }

  if (line) {
    ctx.fillText(line, x, y + lineCount * lineHeight);
    lineCount += 1;
  }

  return y + lineCount * lineHeight;
}

export function downloadPassportCard(result: QuizResult): boolean {
  if (typeof document === "undefined") return false;

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 675;
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  // Clean Swiss technical background
  ctx.fillStyle = "#F5F8FC";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(8, 31, 61, 0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= canvas.width; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y <= canvas.height; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Main Swiss Bento card
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#D8E2EF";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(44, 44, 1112, 587, 20);
  ctx.fill();
  ctx.stroke();

  // Top precision header bar
  ctx.fillStyle = "#081F3D";
  ctx.beginPath();
  ctx.roundRect(44, 44, 1112, 74, [20, 20, 0, 0]);
  ctx.fill();

  ctx.fillStyle = "#D4B478";
  ctx.font = "700 16px monospace";
  ctx.fillText("UET PASSPORT 2026  ·  UET PLAY", 80, 88);

  ctx.fillStyle = "#CBE7FF";
  ctx.font = "600 15px sans-serif";
  ctx.fillText("TRƯỜNG ĐẠI HỌC CÔNG NGHỆ — ĐHQGHN", 785, 88);

  // Stamp seal top right of card body
  ctx.save();
  ctx.translate(970, 210);
  ctx.rotate(-0.12);
  ctx.strokeStyle = "rgba(180, 42, 42, 0.85)";
  ctx.lineWidth = 3;
  ctx.strokeRect(-92, -34, 184, 68);
  ctx.fillStyle = "rgba(180, 42, 42, 0.9)";
  ctx.font = "800 18px monospace";
  ctx.textAlign = "center";
  ctx.fillText("UET QUALIFIED", 0, -2);
  ctx.font = "700 12px monospace";
  ctx.fillText(result.primaryStamp.stampCode, 0, 19);
  ctx.restore();
  ctx.textAlign = "left";

  // Green verified indicator & cluster headline
  ctx.fillStyle = "#16A34A";
  ctx.beginPath();
  ctx.arc(92, 178, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(86, 178);
  ctx.lineTo(90, 182);
  ctx.lineTo(98, 173);
  ctx.stroke();

  ctx.fillStyle = "#1764B0";
  ctx.font = "700 16px sans-serif";
  ctx.fillText("LĨNH VỰC NỔI BẬT CỦA BẠN", 114, 184);

  ctx.fillStyle = "#081F3D";
  ctx.font = "800 32px sans-serif";
  wrapText(ctx, result.primaryStamp.name, 80, 228, 760, 40, 2);

  ctx.fillStyle = "#475569";
  ctx.font = "500 18px sans-serif";
  wrapText(ctx, result.summaryNote, 80, 290, 760, 26, 2);

  // 3 Bento Major Tiles
  const cardWidth = 328;
  const gap = 24;
  result.recommendations.slice(0, 3).forEach((rec, index) => {
    const x = 80 + index * (cardWidth + gap);
    const y = 360;
    const h = 210;

    ctx.fillStyle = index === 0 ? "#F5F8FC" : "#FFFFFF";
    ctx.strokeStyle = index === 0 ? "#1764B0" : "#D8E2EF";
    ctx.lineWidth = index === 0 ? 2 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, cardWidth, h, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = index === 0 ? "#081F3D" : "#1764B0";
    ctx.font = "700 13px monospace";
    ctx.fillText(`${rec.badge} · ${rec.major.code}`, x + 20, y + 34);

    ctx.fillStyle = "#081F3D";
    ctx.font = "700 20px sans-serif";
    const nextY = wrapText(ctx, rec.major.name, x + 20, y + 70, cardWidth - 40, 26, 2);

    ctx.fillStyle = "#1764B0";
    ctx.font = "600 14px sans-serif";
    wrapText(ctx, rec.major.faculty, x + 20, Math.max(nextY + 8, y + 124), cardWidth - 40, 20, 2);

    ctx.fillStyle = "#64748B";
    ctx.font = "500 13px monospace";
    ctx.fillText(
      `Mã XT: ${rec.major.admissionCode ?? "Đang cập nhật"}`,
      x + 20,
      y + h - 22,
    );
  });

  ctx.fillStyle = "#64748B";
  ctx.font = "500 14px sans-serif";
  ctx.fillText(
    "Kết quả mang tính gợi ý khám phá ngành học · uet-quiz.vercel.app",
    80,
    608,
  );

  const link = document.createElement("a");
  link.download = `uet-passport-${result.recommendations[0]?.major.code.toLowerCase() ?? "2026"}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  return true;
}
