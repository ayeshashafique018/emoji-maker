import { useEditor } from "../../context/EditorContext";

export default function ExportPanel() {
  const { state } = useEditor();

  const downloadImage = () => {
    const link = document.createElement("a");
    link.download = "emoji.png";
    link.href = state.canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div style={{ padding: "10px" }}>
      <button onClick={downloadImage}>Download PNG</button>
    </div>
  );
}