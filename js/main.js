"use strict";

const LOGICAL_WIDTH = 960;
const LOGICAL_HEIGHT = 540;

/**
 * Configures the canvas backing store for crisp HiDPI rendering
 * while preserving the fixed logical coordinate space.
 * @param {HTMLCanvasElement} canvas
 * @param {CanvasRenderingContext2D} ctx
 */
function resizeCanvas(canvas, ctx) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(LOGICAL_WIDTH * dpr);
  canvas.height = Math.round(LOGICAL_HEIGHT * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/**
 * Renders the initial game screen within logical bounds.
 * @param {CanvasRenderingContext2D} ctx
 */
function renderScreen(ctx) {
  ctx.fillStyle = "#0c1324";
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  ctx.strokeStyle = "#1a2742";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, LOGICAL_WIDTH - 24, LOGICAL_HEIGHT - 24);

  ctx.fillStyle = "#e6edf7";
  ctx.font = "600 28px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("G0181 Comet Rider", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 16);

  ctx.fillStyle = "#8ea4c8";
  ctx.font = "400 16px system-ui, sans-serif";
  ctx.fillText("960 × 540 Responsive 2D Canvas Ready", LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 18);
}

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("game-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const update = () => {
    resizeCanvas(canvas, ctx);
    renderScreen(ctx);
  };

  window.addEventListener("resize", update);
  update();
});
