"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#0c1324";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#e6edf7";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("G0181 Comet Rider — Ready", canvas.width / 2, canvas.height / 2);
});
