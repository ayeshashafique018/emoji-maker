import Toolbar from "./components/Toolbar/Toolbar";
import Canvas from "./components/Canvas/Canvas";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Advanced Emoji Maker</h1>
      <Toolbar />
      <Canvas />
    </div>
  );
}

export default App;