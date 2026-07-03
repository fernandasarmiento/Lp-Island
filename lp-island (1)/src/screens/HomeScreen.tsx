/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DinoSVG } from "../components/dinosaurs/DinoSVG";
import { ChevronRight, Sparkles } from "lucide-react";

interface HomeScreenProps {
  onCompleteOnboarding: (name: string) => void;
  onShowAlert: (title: string, text: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onCompleteOnboarding,
  onShowAlert,
}) => {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (!name || name.trim().length < 2) {
      onShowAlert(
        "Nombre inválido 🦕",
        "Por favor escribe un nombre de al menos 2 letras para otorgarte tu Credencial de Explorador."
      );
      return;
    }
    onCompleteOnboarding(name.trim());
  };

  return (
    <div className="space-y-5 py-6 text-center animate-fade-in" id="home-screen">
      <div className="w-32 h-32 mx-auto bg-white rounded-[32px] shadow-md border-b-8 border-cyan-100 flex items-center justify-center p-3 animate-bounce">
        <DinoSVG type="dinoa_recruiter" color="#77BE66" size={100} />
      </div>

      <div className="space-y-1.5">
        <h2 className="text-lg font-extrabold text-slate-800 leading-tight font-nintendo">
          LP ISLAND
        </h2>
        <p className="text-xs text-slate-500 px-4 leading-relaxed font-semibold">
          ¡Te damos la bienvenida al santuario de entrenamiento prehistórico de los Principios de Liderazgo!
        </p>
      </div>

      {/* Form card */}
      <div className="bg-white rounded-[32px] p-6 shadow-sm border-b-4 border-gray-100 text-left space-y-4">
        <div>
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
            Nombre de Explorador / Name
          </label>
          <input
            type="text"
            maxLength={15}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Escribe tu nombre aquí..."
            className="w-full text-xs bg-gray-50 rounded-2xl p-4 border-none shadow-inner focus:ring-1 focus:ring-emerald-400 text-gray-700 font-bold"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSubmit();
              }
            }}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#9CD582] text-white font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#72B056] active:translate-y-[4px] active:shadow-[0_1px_0_0_#72B056] transition-all flex items-center justify-center gap-1"
        >
          Comenzar Aventura
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
