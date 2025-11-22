"use client";
import { ChangeEvent, useRef } from "react";

export default function ScriptInput({
  value,
  onChange
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      onChange(text);
    };
    reader.readAsText(file);
  }

  function onInputFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>???? ?????????</h3>
        <div className="row">
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.md"
            onChange={onInputFile}
            style={{ display: "none" }}
          />
          <button
            className="button secondary"
            onClick={() => fileRef.current?.click()}
          >
            ????? ???
          </button>
          <button
            className="button ghost"
            onClick={() => onChange("")}
            aria-label="????? ????"
          >
            ?????
          </button>
        </div>
      </div>
      <p className="section-title">
        ???? ???? ??????? ???: INT./EXT. ?? "?????? 1"
      </p>
      <textarea
        className="textarea mono"
        value={value}
        placeholder={
          "????:\nINT. LIVING ROOM - NIGHT\n???? ???? ??????... \n\nEXT. STREET - DAY\n????? ???????..."
        }
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

