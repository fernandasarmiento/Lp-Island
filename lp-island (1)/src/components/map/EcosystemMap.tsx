/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProgress } from "../../types";
import { AMAZON_PRINCIPLES, EDUCATIONAL_PRINCIPLES } from "../../data/leadershipPrinciples";
import { DinoSVG } from "../dinosaurs/DinoSVG";
import { DinoAvatar } from "../dinosaurs/DinoAvatar";
import { Compass, Search, Sparkles, CheckCircle2, Award, GraduationCap } from "lucide-react";

interface EcosystemMapProps {
  progress: UserProgress;
  onSelectWorld: (id: number) => void;
  onSelectDay: (day: string) => void;
  onShowAlert: (title: string, text: string) => void;
  onToggleMode: (mode: "amazon" | "educational") => void;
}

export const EcosystemMap: React.FC<EcosystemMapProps> = ({
  progress,
  onSelectWorld,
  onSelectDay,
  onShowAlert,
  onToggleMode,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const activeMode = progress.activeMode || "amazon";

  const daysOfWeek = [
    { key: "mon", label: "MON", num: "12" },
    { key: "tue", label: "TUE", num: "13" },
    { key: "wed", label: "WED", num: "14" },
    { key: "thu", label: "THU", num: "15" },
    { key: "fri", label: "FRI", num: "16" },
  ];

  const handleDayClick = (dayKey: string) => {
    onSelectDay(dayKey);
    onShowAlert(
      "Misión Diaria Seleccionada 📅",
      `¡Has activado el entrenamiento del día! Continúa explorando los mundos de la isla con tus guardianes.`
    );
  };

  const principlesList = activeMode === "amazon" ? AMAZON_PRINCIPLES : EDUCATIONAL_PRINCIPLES;
  const completedWorldsList = activeMode === "amazon" 
    ? (progress.completedWorlds || []) 
    : (progress.completedWorldsEducational || []);

  const filteredPrinciples = principlesList.filter(
    (lp) =>
      lp.enName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lp.esName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completedCount = completedWorldsList.length;
  const totalCount = principlesList.length;
  const progressPercent = Math.min(100, Math.ceil((completedCount / totalCount) * 100));

  // Visual sticker locations on the map coordinates
  const amazonStickers = [
    { id: 0, top: "12%", left: "14%", emoji: "🌸", color: "#F6B2B2" }, // Customer Obsession
    { id: 1, top: "10%", left: "36%", emoji: "⚙️", color: "#FFA45C" }, // Ownership
    { id: 2, top: "8%", left: "58%", emoji: "💡", color: "#D1D5FF" }, // Invent & Simplify
    { id: 3, top: "11%", left: "80%", emoji: "🎓", color: "#9CD582" }, // Are Right
    { id: 4, top: "28%", left: "82%", emoji: "🔍", color: "#FDE49C" }, // Learn & Be Curious
    { id: 5, top: "30%", left: "60%", emoji: "🦕", color: "#FFF9E7" }, // Hire & Develop
    { id: 6, top: "32%", left: "38%", emoji: "⭐", color: "#FFD54F" }, // Highest Standards
    { id: 7, top: "30%", left: "16%", emoji: "🔭", color: "#D1D5FF" }, // Think Big
    { id: 8, top: "50%", left: "14%", emoji: "👟", color: "#77BE66" }, // Bias for Action
    { id: 9, top: "52%", left: "36%", emoji: "🪵", color: "#FFF2CC" }, // Frugality
    { id: 10, top: "48%", left: "58%", emoji: "🤝", color: "#FF758F" }, // Earn Trust
    { id: 11, top: "52%", left: "80%", emoji: "⛏️", color: "#5D9C97" }, // Dive Deep
    { id: 12, top: "72%", left: "82%", emoji: "🛡️", color: "#FFA45C" }, // Backbone
    { id: 13, top: "74%", left: "60%", emoji: "🎯", color: "#9CD582" }, // Deliver Results
    { id: 14, top: "70%", left: "38%", emoji: "🏡", color: "#FFF9E7" }, // Best Employer
    { id: 15, top: "74%", left: "16%", emoji: "🌍", color: "#BEE9E8" }, // Responsibility
  ];

  const educationalStickers = [
    { id: 0, top: "28%", left: "30%", emoji: "🍎", color: "#F6B2B2" }, // Student Focus
    { id: 1, top: "62%", left: "70%", emoji: "🧠", color: "#FFA45C" }, // Active Learning
  ];

  const currentStickers = activeMode === "amazon" ? amazonStickers : educationalStickers;

  return (
    <div className="space-y-4 animate-fade-in" id="ecosystem-map">
      {/* Daily Quests Selector */}
      <div className="space-y-1">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
          Misiones Diarias / Daily Quests
        </p>
        <div className="grid grid-cols-5 gap-2">
          {daysOfWeek.map((d) => {
            const isActive = progress.lastCompletedDay === d.key;
            return (
              <button
                key={d.key}
                onClick={() => handleDayClick(d.key)}
                className={`py-2 rounded-2xl text-center flex flex-col items-center transition-all duration-100 ${
                  isActive
                    ? "bg-[#9CD582] text-white shadow-[0_4px_0_0_#72B056]"
                    : "bg-white text-gray-700 shadow-[0_4px_0_0_#CBE4E8] hover:translate-y-[1px] hover:shadow-[0_3px_0_0_#CBE4E8] active:translate-y-[3px] active:shadow-[0_1px_0_0_#CBE4E8]"
                }`}
              >
                <span className="text-[9px] uppercase font-bold opacity-80">{d.label}</span>
                <span className="text-xs font-bold">{d.num}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Illustrated Interactive Map */}
      <div className="rounded-[28px] bg-[#CBE4E8] p-3 shadow-sm relative overflow-hidden mt-4">
        {/* Sección del Mapa (Eliminamos "Biomas" y ponemos "Mundos") */}
        <div className="px-2 mb-3">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-bold text-nintendo-navy uppercase tracking-widest">Elige tu siguiente destino</h3>
            <span className="text-[9px] text-white bg-nintendo-pink px-2.5 py-0.5 rounded-full font-bold">
              {totalCount} Mundos
            </span>
          </div>
        </div>

        <div className="relative h-[340px] bg-[#A9DCE3] rounded-2xl overflow-hidden shadow-inner">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M8,45 Q20,5 50,6 Q85,8 90,45 Q88,88 52,94 Q12,90 8,45 Z"
              fill="#9CD582"
            />
            <path
              d="M30,30 Q50,8 75,10 Q85,30 80,68 Q65,85 45,82 Q20,72 30,30 Z"
              fill="#77BE66"
              opacity="0.65"
            />

            <path
              d="M50,8 Q54,40 38,55 T65,82"
              fill="none"
              stroke="#A9DCE3"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <g transform="translate(10, 20) scale(0.08)">
              <path d="M 0 100 L 40 10 L 60 10 L 100 100 Z" fill="#7A6558" />
              <path d="M 40 10 Q 50 20 60 10 Z" fill="#BF533B" />
            </g>
            <g transform="translate(80, 75) scale(0.07)">
              <path d="M 0 100 L 40 10 L 60 10 L 100 100 Z" fill="#6E5C51" />
              <path d="M 40 10 Q 50 20 60 10 Z" fill="#BF533B" />
            </g>

            {activeMode === "amazon" ? (
              <path
                d="M 14,12 L 36,10 L 58,8 L 80,11 L 82,28 L 60,30 L 38,32 L 16,30 L 14,50 L 36,52 L 58,48 L 80,52 L 82,72 L 60,74 L 38,70 L 16,74"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="3"
                opacity="0.8"
              />
            ) : (
              <path
                d="M 30,28 L 70,62"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeDasharray="4"
                opacity="0.9"
              />
            )}
          </svg>

          {currentStickers.map((loc) => {
            const isCompleted = completedWorldsList.includes(loc.id);
            return (
              <button
                key={loc.id}
                onClick={() => onSelectWorld(loc.id)}
                style={{ top: loc.top, left: loc.left }}
                className="absolute w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-white transition-transform hover:scale-110 active:scale-95"
                title={principlesList[loc.id]?.enName}
              >
                <div
                  style={{ backgroundColor: loc.color }}
                  className="w-full h-full rounded-full flex items-center justify-center text-sm relative overflow-hidden"
                >
                  <DinoAvatar worldId={String(loc.id + 1)} className="w-full h-full select-none scale-110" />
                  {isCompleted && (
                    <div className="absolute -top-1 -right-1 bg-white rounded-full z-10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 fill-white" />
                    </div>
                  )}
                </div>
              </button>
            );
          })}

          <div className="absolute bottom-2 right-2 bg-white/95 px-2.5 py-1 rounded-xl text-[9px] font-bold text-gray-600 shadow-sm">
            Toca los stickers del mapa 🧭
          </div>
        </div>
      </div>

      {/* Principles List Section */}
      <div className="space-y-2">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            {activeMode === "amazon" ? "Mundos de Liderazgo" : "Mundos Educativos"}
          </h3>
          <div className="relative w-44">
            <input
              type="text"
              placeholder="Buscar principio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-white rounded-xl py-1.5 pl-7 pr-2.5 border-none shadow-inner focus:ring-1 focus:ring-emerald-400 text-gray-700"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 max-h-[300px] overflow-y-auto no-scrollbar pr-1">
          {filteredPrinciples.map((lp) => {
            const isCompleted = completedWorldsList.includes(lp.id);
            return (
              <button
                key={lp.id}
                onClick={() => onSelectWorld(lp.id)}
                className="w-full bg-white p-3.5 rounded-3xl flex items-center justify-between shadow-sm border-b-4 border-gray-100 hover:translate-y-[1px] hover:border-b-2 active:translate-y-[3px] active:border-b-0 transition-all text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 bg-gray-50 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden border border-gray-100">
                    <DinoAvatar worldId={String(lp.id + 1)} className="w-full h-full select-none scale-110" />
                  </div>
                  <div>
                    <p className="text-[8px] font-bold text-nintendo-pink uppercase tracking-widest leading-none mb-1">
                      MUNDO {String(lp.id + 1).padStart(2, "0")}
                    </p>
                    <h4 className="text-xs font-bold leading-tight text-gray-800">
                      {lp.enName}
                    </h4>
                    <h5 className="text-[10px] text-gray-400 font-medium leading-none">
                      {lp.esName}
                    </h5>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isCompleted && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-50" />
                  )}
                  <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center">
                    <Compass className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </button>
            );
          })}

          {filteredPrinciples.length === 0 && (
            <div className="text-center py-8 bg-white rounded-3xl p-5 shadow-sm">
              <span className="text-2xl">🔍</span>
              <p className="text-xs font-bold text-gray-400 mt-2">
                No encontramos mundos con ese nombre.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
