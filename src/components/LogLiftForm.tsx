"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Dumbbell, Save, Calculator } from "lucide-react";

export function LogLiftForm() {
  const [exercise, setExercise] = useState("");
  const [category, setCategory] = useState("Other");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [loading, setLoading] = useState(false);

  const createLog = useMutation(api.logs.createLog);
  const existingExercises = useQuery(api.logs.getExercises) || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exercise || !weight || !reps) return;

    setLoading(true);
    try {
      await createLog({
        date: new Date().toISOString().split('T')[0],
        exercise,
        category,
        weight: parseFloat(weight),
        weightUnit: "kgs",
        reps: parseInt(reps),
      });
      setWeight("");
      setReps("");
      alert("Lift logged successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to log lift");
    } finally {
      setLoading(false);
    }
  };

  // 1RM Calculation for preview
  const oneRepMax = weight && reps ? Math.round(parseFloat(weight) * (1 + parseInt(reps) / 30)) : 0;

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>Log a Lift</h1>
      
      <form onSubmit={handleSubmit} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>Exercise Name</label>
          <input 
            list="exercises"
            className="input-field" 
            placeholder="e.g. Bench Press" 
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            required
          />
          <datalist id="exercises">
            {existingExercises.map(ex => <option key={ex} value={ex} />)}
          </datalist>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>Weight (kg)</label>
            <input 
              type="number" 
              step="0.5"
              className="input-field" 
              placeholder="0" 
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>Reps</label>
            <input 
              type="number" 
              className="input-field" 
              placeholder="0" 
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              required
            />
          </div>
        </div>

        {oneRepMax > 0 && (
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Calculator size={18} color="#3b82f6" />
            <span style={{ fontSize: '14px' }}>Estimated 1RM: <strong>{oneRepMax} kg</strong></span>
          </div>
        )}

        <button 
          type="submit" 
          className="btn-primary" 
          disabled={loading}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '10px' }}
        >
          {loading ? "Saving..." : <><Save size={18} /> Save Lift</>}
        </button>
      </form>
    </div>
  );
}
