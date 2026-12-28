import { useEffect } from "react";
import { startEngine } from "./engine";
import { Stage } from "./components/Stage";
import { ControlBar } from "./components/ControlBar";
import { EditorPanel } from "./components/EditorPanel";

export function App() {
  useEffect(startEngine, []);
  return (
    <>
      <div className={"app"}>
        <Stage />
        <ControlBar />
        <EditorPanel />
      </div>
    </>
  );
}
