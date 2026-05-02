"use client";

import { useState, useEffect } from "react";
import {
  SignInButton,
  SignUpButton,
  UserButton,
  Show,
  useUser,
} from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { DailyLog } from "@/components/DailyLog";
import { ExerciseLibrary } from "@/components/ExerciseLibrary";
import { ExerciseDetail } from "@/components/ExerciseDetail";
import { Stats } from "@/components/Stats";
import { Dumbbell, LayoutDashboard, Library, BarChart2 } from "lucide-react";

import { AlertModal } from "@/components/AlertModal";

export default function Home() {
  const { user, isLoaded } = useUser();
  const storeUser = useMutation(api.users.storeUser);
  const [view, setView] = useState<"daily" | "library" | "detail" | "analytic">(
    "daily",
  );
  const [prevView, setPrevView] = useState<"daily" | "library">("daily");
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [modal, setModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "info" | "error" | "confirm";
    onConfirm?: () => void;
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "info",
  });

  const showAlert = (title: string, message: string) => {
    setModal({ isOpen: true, title, message, type: "info" });
  };

  const showConfirm = (
    title: string,
    message: string,
    onConfirm: () => void,
  ) => {
    setModal({ isOpen: true, title, message, type: "confirm", onConfirm });
  };

  const openLibrary = () => {
    setPrevView("daily");
    setView("library");
  };

  const openDetail = (ex: string, cat?: string) => {
    // Determine where we came from
    if (view === "daily" || view === "library") {
      setPrevView(view);
    }
    setSelectedExercise(ex);
    setSelectedCategory(cat || null);
    setView("detail");
  };

  const goBack = () => {
    setView(prevView);
  };

  useEffect(() => {
    if (isLoaded && user) {
      storeUser();
    }
  }, [isLoaded, user, storeUser]);

  return (
    <main className="min-h-screen px-4 py-8 max-w-lg mx-auto relative mb-32 bg-gym-bg-main text-gym-text-primary">
      <Show when="signed-out">
        <div className="h-[80vh] flex flex-col items-center justify-center text-center px-4 space-y-12 animate-in fade-in duration-1000">
          <div className="w-28 h-28 bg-white flex items-center justify-center p-1 border border-white/10">
            <img
              src="/icon.png"
              alt="LIFT LOG"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="space-y-4">
            <h1 className="text-6xl font-black tracking-tighter uppercase italic leading-none">
              LIFT<span className="text-gym-text-secondary/20">LOG</span>
            </h1>
            <p className="text-gym-text-secondary text-[10px] tracking-[0.5em] font-bold uppercase">
              Technical Strength Archive
            </p>
          </div>
          <div className="flex flex-col gap-3 w-full pt-8">
            <SignUpButton mode="modal">
              <button className="w-full btn-minimal py-6 bg-white text-black hover:bg-gym-text-primary border-none text-xs font-black">
                INITIALIZE SESSION
              </button>
            </SignUpButton>
            <SignInButton mode="modal">
              <button className="w-full btn-minimal py-6 border-white/10 text-gym-text-secondary hover:text-black text-xs font-black">
                RESUME ARCHIVE
              </button>
            </SignInButton>
          </div>
        </div>
      </Show>

      <Show when="signed-in">
        <div className="animate-in fade-in duration-500">
          <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-6">
            <div className="space-y-1">
              <h2 className="text-[10px] tracking-[0.5em] text-gym-text-secondary uppercase font-black">
                LOG ARCHIVE / {view}
              </h2>
              <div className="text-[8px] font-mono text-gym-text-secondary/20 uppercase tracking-widest leading-none">
                ID: {user?.id}
              </div>
            </div>
            <UserButton
              appearance={{
                elements: {
                  userButtonAvatarBox:
                    "w-10 h-10 rounded-none border-2 border-white/10",
                },
              }}
            />
          </div>

          {view === "daily" && (
            <DailyLog
              onAddClick={openLibrary}
              onSelect={openDetail}
              showConfirm={showConfirm}
            />
          )}
          {view === "library" && (
            <ExerciseLibrary onSelect={openDetail} showAlert={showAlert} />
          )}
          {view === "detail" && selectedExercise && (
            <ExerciseDetail
              exercise={selectedExercise}
              onBack={goBack}
              category={selectedCategory || undefined}
              showAlert={showAlert}
              showConfirm={showConfirm}
            />
          )}
          {view === "analytic" && <Stats />}

          <nav className="fixed bottom-0 left-0 right-0 bg-gym-bg-main border-t border-white/5 px-8 pt-6 pb-10 flex justify-between z-50">
            <button
              className={`nav-item ${view === "daily" ? "nav-item-active" : ""}`}
              onClick={() => setView("daily")}
            >
              <LayoutDashboard size={22} />
              <span>LOG</span>
            </button>

            <button
              className={`nav-item ${view === "library" ? "nav-item-active" : ""}`}
              onClick={() => setView("library")}
            >
              <Library size={22} />
              <span>INDEX</span>
            </button>

            <button
              className={`nav-item ${view === "analytic" ? "nav-item-active" : ""}`}
              onClick={() => setView("analytic")}
            >
              <BarChart2 size={22} />
              <span>DATA</span>
            </button>
          </nav>
        </div>
      </Show>

      <AlertModal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        type={modal.type}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={modal.onConfirm}
      />
    </main>
  );
}
