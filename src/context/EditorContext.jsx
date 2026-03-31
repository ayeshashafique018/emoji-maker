// import { createContext, useContext, useReducer } from "react";

// const EditorContext = createContext();

// const initialState = {
//   tool: "brush",
//   color: "#000000",
//   brushSize: 5,
//   history: [],
//   historyStep: -1,
//   layers: [
//     {
//       id: Date.now(),
//       name: "Layer 1",
//       visible: true,
//       elements: [],
//     },
//   ],
//   activeLayerId: null,
// };

// const ACTIONS = {
//   SET_TOOL: "SET_TOOL",
//   SET_COLOR: "SET_COLOR",
//   SET_BRUSH_SIZE: "SET_BRUSH_SIZE",
//   ADD_LAYER: "ADD_LAYER",
//   UPDATE_LAYER: "UPDATE_LAYER",
//   SET_ACTIVE_LAYER: "SET_ACTIVE_LAYER",
//   ADD_HISTORY: "ADD_HISTORY",
//   UNDO: "UNDO",
//   REDO: "REDO",
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case ACTIONS.SET_TOOL:
//       return { ...state, tool: action.payload };

//     case ACTIONS.SET_COLOR:
//       return { ...state, color: action.payload };

//     case ACTIONS.SET_BRUSH_SIZE:
//       return { ...state, brushSize: action.payload };

//     case ACTIONS.ADD_LAYER:
//       return {
//         ...state,
//         layers: [...state.layers, action.payload],
//       };

//     case ACTIONS.SET_ACTIVE_LAYER:
//       return {
//         ...state,
//         activeLayerId: action.payload,
//       };

//     case ACTIONS.UPDATE_LAYER:
//       return {
//         ...state,
//         layers: state.layers.map((layer) =>
//           layer.id === action.payload.id ? action.payload : layer
//         ),
//       };

//     case ACTIONS.ADD_HISTORY: {
//       const newHistory = state.history.slice(0, state.historyStep + 1);
//       newHistory.push(action.payload);

//       return {
//         ...state,
//         history: newHistory,
//         historyStep: newHistory.length - 1,
//       };
//     }

//     case ACTIONS.UNDO:
//       if (state.historyStep <= 0) return state;
//       return {
//         ...state,
//         historyStep: state.historyStep - 1,
//       };

//     case ACTIONS.REDO:
//       if (state.historyStep >= state.history.length - 1) return state;
//       return {
//         ...state,
//         historyStep: state.historyStep + 1,
//       };

//     default:
//       return state;
//   }
// }

// export function EditorProvider({ children }) {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <EditorContext.Provider value={{ state, dispatch, ACTIONS }}>
//       {children}
//     </EditorContext.Provider>
//   );
// }

// export function useEditor() {
//   return useContext(EditorContext);
// }
import { createContext, useContext, useReducer } from "react";

const EditorContext = createContext();

export const ACTIONS = {
  SET_COLOR: "SET_COLOR",
  SET_BRUSH_SIZE: "SET_BRUSH_SIZE",
  SET_TOOL: "SET_TOOL",
  SET_CANVAS: "SET_CANVAS",
  UNDO: "UNDO",
  REDO: "REDO",
  SAVE_STATE: "SAVE_STATE",
};

const initialState = {
  color: "#000000",
  brushSize: 5,
  tool: "brush",
  canvas: null,
  history: [],
  future: [],
};

function reducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_COLOR:
      return { ...state, color: action.payload };

    case ACTIONS.SET_BRUSH_SIZE:
      return { ...state, brushSize: action.payload };

    case ACTIONS.SET_TOOL:
      return { ...state, tool: action.payload };

    case ACTIONS.SET_CANVAS:
      return { ...state, canvas: action.payload };

    case ACTIONS.SAVE_STATE:
      return {
        ...state,
        history: [...state.history, action.payload],
        future: [],
      };

    case ACTIONS.UNDO:
      if (state.history.length === 0) return state;
      const prev = state.history[state.history.length - 1];
      return {
        ...state,
        future: [state.canvas.toDataURL(), ...state.future],
        history: state.history.slice(0, -1),
      };

    case ACTIONS.REDO:
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        ...state,
        history: [...state.history, state.canvas.toDataURL()],
        future: state.future.slice(1),
      };

    default:
      return state;
  }
}

export function EditorProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <EditorContext.Provider value={{ state, dispatch, ACTIONS }}>
      {children}
    </EditorContext.Provider>
  );
}

export const useEditor = () => useContext(EditorContext);