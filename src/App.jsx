import Toolbar from "./components/Toolbar/Toolbar";
import Canvas from "./components/Canvas/Canvas";
import Layers from "./components/Layers/Layers";
import ExportPanel from "./components/Export/ExportPanel";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Advanced Emoji Maker</h1>

      <Toolbar />
      <ExportPanel />

      <div style={{ display: "flex", justifyContent: "center" }}>
        <Canvas />
        <Layers />
      </div>
    </div>
  );
}

export default App;