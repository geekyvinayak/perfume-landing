import * as THREE from "three";

/* Draws the front label of the bottle (as printed on the real one)
   onto a transparent canvas and returns it as a texture. */
const W = 512;
const H = 680;
const INK = "#1d1b19";

function draw(ctx) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Monogram + brand
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W / 2, 70, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = "600 28px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("M", W / 2, 72);
  ctx.font = "500 36px Manrope, system-ui, sans-serif";
  ctx.fillText("Mahek", W / 2, 126);

  // Oval frame
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(W / 2, 360, 178, 170, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Small mountain inside the oval
  ctx.beginPath();
  ctx.moveTo(W / 2 - 110, 300);
  ctx.lineTo(W / 2 - 40, 230);
  ctx.lineTo(W / 2 - 10, 258);
  ctx.lineTo(W / 2 + 30, 214);
  ctx.lineTo(W / 2 + 110, 300);
  ctx.closePath();
  ctx.fill();

  // Name
  ctx.font = "800 70px Manrope, system-ui, sans-serif";
  ctx.fillText("MOUNTAIN", W / 2, 362);
  ctx.font = "800 74px Manrope, system-ui, sans-serif";
  ctx.fillText("ICE", W / 2, 432);

  // Bottom line
  ctx.font = "600 30px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("Eau de parfum", W / 2, 590);
  ctx.font = "500 24px Manrope, system-ui, sans-serif";
  ctx.fillText("50 ml", W / 2, 628);
}

export function createLabelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  draw(ctx);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  // Redraw once the web fonts are ready so the label uses them.
  document.fonts?.ready.then(() => {
    draw(ctx);
    texture.needsUpdate = true;
  });
  return texture;
}

export const LABEL_ASPECT = W / H;
