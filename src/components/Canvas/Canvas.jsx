import { useEffect, useRef } from "react";
import { useEditor } from "../../context/EditorContext";
import { getCanvasCoordinates } from "./useCanvas";

export default function Canvas() {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);

  const { state, dispatch, ACTIONS } = useEditor();

  useEffect(() => {
    const canvas = canvasRef.current;
    dispatch({ type: ACTIONS.SET_CANVAS, payload: canvas });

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

    dispatch({
      type: ACTIONS.SAVE_STATE,
      payload: canvasRef.current.toDataURL(),
    });
  };

  const draw = (e) => {
    if (!isDrawing.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const { x, y } = getCanvasCoordinates(canvas, e);

    ctx.strokeStyle = state.tool === "eraser" ? "#ffffff" : state.color;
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
        display: "block",
        margin: "0 auto",
      }}
    />
  );
}