"use client";
import { Scene } from "@/lib/parser";

export default function SceneList({
  scenes,
  selectedId,
  onSelect
}: {
  scenes: Scene[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>??????? ({scenes.length})</h3>
      </div>
      <ul className="list">
        {scenes.map((s) => {
          const meta = [s.location, s.timeOfDay].filter(Boolean).join(" ? ");
          return (
            <li
              key={s.id}
              onClick={() => onSelect(s.id)}
              style={{
                border:
                  selectedId === s.id ? "1px solid var(--primary)" : "none",
                borderRadius: 10
              }}
            >
              <div>
                <div className="scene-heading">
                  {s.number}. {s.heading}
                </div>
                <div className="muted">{meta || "?"}</div>
              </div>
              <div className="chips">
                <span className="tag">{s.characters.length} ??????</span>
                <span className="tag">{s.shots.length} ?????</span>
                <span className="tag">{s.pageEstimate} ????</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

