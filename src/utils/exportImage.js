export function exportCanvas(canvas) {
  const link = document.createElement("a");
  link.download = "emoji.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}