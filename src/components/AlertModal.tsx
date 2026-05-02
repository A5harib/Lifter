"use client";

import { X } from "lucide-react";

interface AlertModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  type?: "info" | "error" | "confirm";
  onClose: () => void;
  onConfirm?: () => void;
}

export function AlertModal({ isOpen, title, message, type = "info", onClose, onConfirm }: AlertModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-sm bg-gym-bg-card border border-white/10 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <h3 className="text-[10px] font-black tracking-[0.4em] uppercase text-gym-text-primary">{title}</h3>
          <button onClick={onClose} className="text-gym-text-secondary hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>
        
        <div className="p-8 space-y-8">
          <p className="text-sm font-medium text-gym-text-secondary leading-relaxed tracking-wide">
            {message}
          </p>
          
          <div className="flex gap-2 pt-2">
            {type === "confirm" ? (
              <>
                <button 
                  onClick={onClose}
                  className="flex-1 btn-minimal py-4 border-white/5 text-gym-text-secondary hover:text-white"
                >
                  CANCEL
                </button>
                <button 
                  onClick={() => { onConfirm?.(); onClose(); }}
                  className="flex-1 btn-minimal py-4 bg-white text-black hover:bg-gym-text-primary border-none"
                >
                  CONFIRM
                </button>
              </>
            ) : (
              <button 
                onClick={onClose}
                className="w-full btn-minimal py-4 bg-white text-black hover:bg-gym-text-primary border-none font-black"
              >
                ACKNOWLEDGE
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
