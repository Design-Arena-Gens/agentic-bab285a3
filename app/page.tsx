import ScriptInput from "@/components/ScriptInput";
import SceneList from "@/components/SceneList";
import SceneDetail from "@/components/SceneDetail";
import ExportButtons from "@/components/ExportButtons";
import { useEffect, useMemo, useState } from "react";
import { parseScriptToScenes, Scene } from "@/lib/parser";

export default function HomePage() {
  const [scriptText, setScriptText] = useState<string>("");
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("film.script") : null;
    if (saved) setScriptText(saved);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("film.script", scriptText);
    }
    const result = parseScriptToScenes(scriptText);
    setScenes(result);
    if (result.length && !selectedSceneId) {
      setSelectedSceneId(result[0].id);
    }
  }, [scriptText]);

  const selected = useMemo(
    () => scenes.find((s) => s.id === selectedSceneId) || null,
    [scenes, selectedSceneId]
  );

  return (
    <div className="grid grid-2">
      <div>
        <ScriptInput value={scriptText} onChange={setScriptText} />
        <ExportButtons scenes={scenes} />
      </div>
      <div>
        <SceneList
          scenes={scenes}
          selectedId={selectedSceneId}
          onSelect={setSelectedSceneId}
        />
        {selected ? <SceneDetail scene={selected} /> : null}
      </div>
    </div>
  );
}

