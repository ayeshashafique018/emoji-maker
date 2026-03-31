import { useEditor } from "../../context/EditorContext";

export default function Toolbar() {
  const { state, dispatch, ACTIONS } = useEditor();

  return (
    <div style={{ display: "flex", gap: "10px", padding: "10px" }}>
      <input
        type="color"
        value={state.color}
        onChange={(e) =>
          dispatch({
            type: ACTIONS.SET_COLOR,
            payload: e.target.value,
          })
        }
      />

      <input
        type="range"
        min="1"
        max="50"
        value={state.brushSize}
        onChange={(e) =>
          dispatch({
            type: ACTIONS.SET_BRUSH_SIZE,
            payload: Number(e.target.value),
          })
        }
      />

      <button onClick={() => dispatch({ type: ACTIONS.SET_TOOL, payload: "brush" })}>
        Brush
      </button>

      <button onClick={() => dispatch({ type: ACTIONS.SET_TOOL, payload: "eraser" })}>
        Eraser
      </button>

      <button onClick={() => dispatch({ type: ACTIONS.UNDO })}>
        Undo
      </button>

      <button onClick={() => dispatch({ type: ACTIONS.REDO })}>
        Redo
      </button>
    </div>
  );
}