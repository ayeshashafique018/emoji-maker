import { useEffect, useRef } from "react";
import { useEditor } from "../../context/EditorContext";

export default function Canvas() {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);

  const { state } = useEditor();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 600;
    canvas.height = 600;

    ctx.lineCap = "round";
  }, []);

  const startDrawing = (e) => {
    isDrawing.current = true;
    draw(e);
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const draw = (e) => {
    if (!isDrawing.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle =
      state.tool === "eraser" ? "#ffffff" : state.color;

    ctx.lineWidth = state.brushSize;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseUp={stopDrawing}
      onMouseMove={draw}
      onMouseLeave={stopDrawing}
      style={{
        border: "2px solid black",
        background: "white",
      }}
    />
  );
}