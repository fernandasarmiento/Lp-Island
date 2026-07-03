/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProgress, SavedInterviewReview } from "../types";
import { AMAZON_PRINCIPLES, EDUCATIONAL_PRINCIPLES } from "../data/leadershipPrinciples";
import { Medal, Trophy, Star, RefreshCw, Sparkles, CheckCircle2 } from "lucide-react";
import { DinoAvatar } from "../components/dinosaurs/DinoAvatar";

interface ProfileScreenProps {
  progress: UserProgress;
  savedReviews: SavedInterviewReview[];
  onResetProgress: () => void;
  onShowAlert: (title: string, text: string) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  progress,
  savedReviews,
  onResetProgress,
  onShowAlert,
}) => {
  const [activeTab, setActiveTab] = useState<"stats" | "history">("stats");

  const activeCompletedList = progress.activeMode === "educational" ? (progress.completedWorldsEducational || []) : (progress.completedWorlds || []);
  const currentWorldId = Math.min(16, activeCompletedList.length + 1);

  const completedWorldsCount = (progress.completedWorlds || []).length + (progress.completedWorldsEducational || []).length;

  const badges = [
    {
      id: "first_step",
      name: "Primer Paso",
      desc: "Desbloqueaste tu primer bioma de liderazgo prehistórico.",
      emoji: "🦕",
      earned: completedWorldsCount >= 1,
    },
    {
      id: "streak_5",
      name: "Racha Activa",
      desc: "Mantén una racha activa de entrenamiento en la isla de 5 días.",
      emoji: "🔥",
      earned: progress.streak >= 5,
    },
    {
      id: "all_16",
      name: "Gran Protector",
      desc: "Domina la totalidad de los 16 principios en la isla de liderazgo.",
      emoji: "🏆",
      earned: (progress.completedWorlds || []).length >= 16,
    },
    {
      id: "perfect_star",
      name: "Estrella STAR",
      desc: "Consigue una puntuación perfecta de 5 en cualquier criterio de STAR.",
      emoji: "⭐",
      earned: (savedReviews || []).some(
        (r) =>
          r.evaluation.scores.S === 5 ||
          r.evaluation.scores.T === 5 ||
          r.evaluation.scores.A === 5 ||
          r.evaluation.scores.R === 5
      ),
    },
  ];

  const handleSyncCloud = () => {
    onShowAlert(
      "Isla Sincronizada! 🏝️",
      `Tu cuenta de explorador, racha de ${progress.streak} días y evaluaciones se han respaldado de forma segura en la base de datos del ecosistema de simulación.`
    );
  };

  return (
    <div className="space-y-4 animate-fade-in" id="user-profile">
      {/* Profile Card Header */}
      <div className="rounded-[32px] p-6 bg-white text-center shadow-sm border-b-4 border-gray-100 space-y-2">
        <div className="flex justify-center">
          <DinoAvatar worldId={currentWorldId.toString()} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-800 font-nintendo flex items-center justify-center gap-1.5">
            {progress.userName || "Explorador de la Isla"}
            <span className="text-[10px] bg-amber-400 text-white px-2 py-0.5 rounded-full font-extrabold uppercase">
              PRO
            </span>
          </h3>
          <p className="text-[10px] text-emerald-600 uppercase tracking-widest font-extrabold">
            Nivel {progress.level} - Explorador Certificado
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-2xl">
        <button
          onClick={() => setActiveTab("stats")}
          className={`py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === "stats"
              ? "bg-white text-gray-800 shadow-sm"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          Insignias y Progreso
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`py-2 rounded-xl text-xs font-bold transition-all relative ${
            activeTab === "history"
              ? "bg-white text-gray-800 shadow-sm"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          Historial STAR
          {(savedReviews || []).length > 0 && (
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-[#FF758F] rounded-full animate-ping" />
          )}
        </button>
      </div>

      {activeTab === "stats" ? (
        <>
          {/* Unlocked Badges (Stickers) */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-1">
              <Medal className="w-3.5 h-3.5 text-amber-500" />
              Insignias de la Isla / Badges
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-3xl bg-white shadow-sm border-b-4 border-gray-100 flex flex-col items-center text-center space-y-1 transition-all ${
                    badge.earned ? "opacity-100" : "opacity-40"
                  }`}
                >
                  <span className="text-3xl block filter drop-shadow-sm">{badge.emoji}</span>
                  <h5 className="text-xs font-bold text-gray-800 leading-tight">
                    {badge.name}
                  </h5>
                  <p className="text-[9px] text-gray-400 leading-tight font-medium px-1">
                    {badge.desc}
                  </p>
                  {badge.earned ? (
                    <span className="text-[8px] bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Ganada
                    </span>
                  ) : (
                    <span className="text-[8px] bg-gray-300 text-gray-600 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Bloqueada
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sincronización database simulation card */}
          <div className="rounded-3xl p-5 bg-[#FFF9E7] border-b-4 border-amber-200 shadow-sm space-y-2.5">
            <h4 className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500 fill-amber-100" />
              💾 Sincronización del Ecosistema
            </h4>
            <p className="text-[10px] text-gray-600 leading-relaxed font-semibold">
              Tu racha diaria, insignias desbloqueadas y todo tu historial de entrevistas con la Bar Raiser Dinoa se guardan de forma segura en tu navegador.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={handleSyncCloud}
                className="bg-amber-400 text-white text-[10px] font-bold py-2.5 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#D97746] active:translate-y-[2px]"
              >
                Respaldar Cuenta
              </button>
              <button
                onClick={onResetProgress}
                className="bg-white text-rose-500 text-[10px] font-bold py-2.5 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#F6B2B2] border border-rose-100 active:translate-y-[2px]"
              >
                Borrar Datos
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {/* Dino-Aventura Clásica (HTML Static Edition) Card */}
            <div className="rounded-3xl p-5 bg-gradient-to-br from-emerald-50 to-emerald-100/50 border-b-4 border-emerald-300 shadow-sm space-y-2.5 text-left">
              <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5 font-nintendo">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                🕹️ MODO CLÁSICO
              </h4>
              <p className="text-[10px] text-emerald-700 leading-relaxed font-semibold">
                Juega la versión estática de un solo archivo con 16 mundos completos, efectos de sintetizador retro y contador de XP local.
              </p>
              <a
                href="/dino_aventura.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-[#72B056] hover:bg-[#629E48] text-white text-[10px] font-bold py-3 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#497435] active:translate-y-[2px] transition-all"
              >
                Abrir Dino-Aventura Clásica
              </a>
            </div>

            {/* Retro Triangle Oscillator Card */}
            <div className="rounded-3xl p-5 bg-gradient-to-br from-neutral-900 to-neutral-950 border-b-4 border-neutral-700 shadow-sm space-y-2.5 text-left text-white">
              <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                📟 SINTETIZADOR DE ONDA
              </h4>
              <p className="text-[10px] text-neutral-400 leading-relaxed font-semibold">
                Prueba el oscilador triangular puro y visualiza en tiempo real las ondas de sonido chiptune prehistóricas con diferentes tonos.
              </p>
              <a
                href="/oscilador_triangular.html"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold py-3 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#065f46] active:translate-y-[2px] transition-all"
              >
                Abrir Oscilador Triangular
              </a>
            </div>
          </div>
        </>
      ) : (
        /* History of past submissions with Gemini Evaluations */
        <div className="space-y-3 max-h-[460px] overflow-y-auto no-scrollbar pr-1">
          {savedReviews && savedReviews.length > 0 ? (
            savedReviews.map((review) => {
              const principlesList = review.mode === "educational" ? EDUCATIONAL_PRINCIPLES : AMAZON_PRINCIPLES;
              const principle = principlesList[review.principleId];
              
              if (!principle) return null;

              return (
                <div
                  key={review.id}
                  className="bg-white rounded-3xl p-4 shadow-sm border-b-4 border-gray-100 space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[8px] bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full uppercase">
                        {review.date}
                      </span>
                      <h4 className="text-xs font-bold text-gray-800 mt-1 leading-tight">
                        {principle.enName}
                      </h4>
                      <h5 className="text-[10px] text-gray-400 font-medium">
                        {principle.esName}
                      </h5>
                    </div>
                    <div className="bg-amber-50 text-amber-600 font-extrabold text-[10px] px-2.5 py-1 rounded-xl">
                      ★ {review.evaluation.feedbackTitle}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 text-[10px] text-gray-600 leading-relaxed italic border border-gray-100">
                    <strong>Tu respuesta:</strong> "{review.userAnswer}"
                  </div>

                  {/* Tiny scores breakdown */}
                  <div className="grid grid-cols-4 gap-1 text-center">
                    {[
                      { key: "S", val: review.evaluation.scores.S },
                      { key: "T", val: review.evaluation.scores.T },
                      { key: "A", val: review.evaluation.scores.A },
                      { key: "R", val: review.evaluation.scores.R },
                    ].map((s) => (
                      <div key={s.key} className="bg-[#EAF6F9] rounded-lg py-1.5 border border-cyan-100">
                        <span className="text-[10px] font-bold text-gray-700 block">{s.key}</span>
                        <span className="text-[10px] font-extrabold text-cyan-600 block">{s.val}/5</span>
                      </div>
                    ))}
                  </div>

                  {/* Feedback summary */}
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed bg-[#FFF9E7] p-3 rounded-xl border border-amber-100">
                    <strong>Dinoa evaluó:</strong> {review.evaluation.evaluation}
                  </p>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl p-6 shadow-sm border-b-4 border-gray-100">
              <span className="text-3xl">🏜️</span>
              <p className="text-xs font-bold text-gray-400 mt-2">
                La cueva está vacía. ¡Completa entrevistas con Dinoa para registrar tu historial STAR!
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
