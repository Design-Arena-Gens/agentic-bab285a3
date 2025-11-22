"use client";
import { Scene } from "@/lib/parser";

export default function SceneDetail({ scene }: { scene: Scene }) {
  return (
    <div className="card">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>?????? ?????? #{scene.number}</h3>
        <span className="tag">{scene.wordCount} ????</span>
      </div>
      <div className="section-title">??? ??????</div>
      <div className="mono" style={{ whiteSpace: "pre-wrap" }}>
        {scene.heading}
      </div>

      <div className="section-title">?????? / ?????</div>
      <div className="row">
        <span className="tag">{scene.location || "??? ????"}</span>
        <span className="tag">{scene.timeOfDay || "?"}</span>
      </div>

      <div className="section-title">????????</div>
      <div className="chips">
        {scene.characters.length ? (
          scene.characters.map((c) => <span key={c} className="tag">{c}</span>)
        ) : (
          <span className="muted">?? ???? ????? ???????</span>
        )}
      </div>

      <div className="section-title">????</div>
      <div className="muted" style={{ whiteSpace: "pre-wrap" }}>
        {scene.summary || "?"}
      </div>

      <div className="section-title">????? ??????? ????????</div>
      <ul className="list">
        {scene.shots.map((sh, i) => (
          <li key={i}>
            <div>
              <strong>{sh.type}</strong>
              <div className="muted">{sh.subject}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

