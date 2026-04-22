import { useState, useEffect } from "react";

export default function NarrativeOS() {
  const [logs, setLogs] = useState(["[1945] INITIALIZING ANALOG AUDIT..."]);

  return (
    <div className="fixed bottom-4 left-4 font-mono text-xs opacity-50 z-50 pointer-events-none">
      {logs.map((log, i) => (
        <div key={i}>{log}</div>
      ))}
    </div>
  );
}
