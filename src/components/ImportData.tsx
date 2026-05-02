"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Upload, CheckCircle, AlertCircle, FileJson } from "lucide-react";

export function ImportData() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const createLog = useMutation(api.logs.createLog);

  const importLogs = useMutation(api.logs.importLogs);

  const syncLocalFile = async () => {
    setStatus("loading");
    setProgress(0);
    try {
      const res = await fetch("/traininglog.json");
      const data = await res.json();
      await importLogs({ logs: data });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setStatus("loading");
    setProgress(0);

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      await importLogs({ logs: data });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <FileJson size={14} className="text-white/40" />
        <h3 className="text-[10px] font-bold tracking-[0.4em] uppercase">ARCHIVE SYNCHRONIZATION</h3>
      </div>
      
      <div className="bg-white/5 border border-white/10 p-8 space-y-6">
        <p className="text-[10px] leading-relaxed text-white/40 uppercase tracking-widest">
          Sync existing training archives from local JSON storage to the cloud repository.
        </p>

        {status === "idle" && (
          <div className="flex flex-col gap-4">
            <button 
              onClick={syncLocalFile}
              className="w-full btn-minimal py-4 bg-white text-black hover:bg-white/90 transition-all font-bold"
            >
              SYNC TRAININGLOG.JSON
            </button>
            <div className="relative">
              <input 
                type="file" 
                accept=".json" 
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              <button className="w-full btn-minimal py-4 border-dashed border-white/20 hover:bg-white/10 transition-all">
                UPLOAD OTHER JSON
              </button>
            </div>
          </div>
        )}

        {status === "loading" && (
          <div className="space-y-4 py-2">
            <div className="flex justify-between text-[8px] font-bold tracking-[0.3em] uppercase">
              <span>MIGRATING ARCHIVES</span>
              <span>{progress}%</span>
            </div>
            <div className="h-[1px] w-full bg-white/10">
              <div 
                className="h-full bg-white transition-all duration-300" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {status === "success" && (
          <div className="flex items-center gap-3 text-white py-2">
            <CheckCircle size={14} />
            <span className="text-[10px] font-bold tracking-widest uppercase">SYNCHRONIZATION COMPLETE</span>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-center gap-3 text-red-500 py-2">
            <AlertCircle size={14} />
            <span className="text-[10px] font-bold tracking-widest uppercase">SYNCHRONIZATION FAILED</span>
          </div>
        )}
      </div>
    </div>
  );
}
