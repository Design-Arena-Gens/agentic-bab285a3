"use client";
import { Scene, toCSV } from "@/lib/parser";

function download(filename: string, content: string, type = "text/plain") {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ExportButtons({ scenes }: { scenes: Scene[] }) {
  const disabled = scenes.length === 0;
  return (
    <div className="row" style={{ marginBottom: 12 }}>
      <button
        className="button"
        disabled={disabled}
        onClick={() => download("scenes.json", JSON.stringify(scenes, null, 2), "application/json")}
      >
        ????? JSON
      </button>
      <button
        className="button secondary"
        disabled={disabled}
        onClick={() => download("scenes.csv", toCSV(scenes), "text/csv")}
      >
        ????? CSV
      </button>
    </div>
  );
}

