/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { LeadershipPrinciple } from "../types";
import { DinoSVG } from "./dinosaurs/DinoSVG";
import { DinoAvatar } from "./dinosaurs/DinoAvatar";
import { Award, ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";

interface ScenarioQuestProps {
  principle: LeadershipPrinciple;
  onClose: () => void;
  onComplete: () => void;
  onShowAlert: (title: string, text: string) => void;
}

export const ScenarioQuest: React.FC<ScenarioQuestProps> = ({
  principle,
  onClose,
  onComplete,
  onShowAlert,
}) => {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);

  const handleOptionSelect = (index: number) => {
    if (isAnswerChecked) return;
    setSelectedOptionIndex(index);
  };

  const handleActionClick = () => {
    if (selectedOptionIndex === null) {
      onShowAlert("Elige una opción 🥚", "Por favor selecciona una de las respuestas de simulación antes de continuar.");
      return;
    }

    if (!isAnswerChecked) {
      setIsAnswerChecked(true);
    } else {
      const isCorrect = principle.options[selectedOptionIndex].isCorrect;
      if (isCorrect) {
        onComplete();
      } else {
        // Reset to let them try again
        setSelectedOptionIndex(null);
        setIsAnswerChecked(false);
      }
    }
  };

  const isSelectedCorrect =
    selectedOptionIndex !== null ? principle.options[selectedOptionIndex].isCorrect : false;

  return (
    <div
      id="scenario-quest"
      className="p-6 bg-gradient-to-br from-orange-50 to-white rounded-[40px] border-4 border-orange-200 shadow-[0_8px_0_#FBD38D] animate-fade-in text-slate-800"
    >
      {/* Cabecera de Misión (Estilo Nintendo) */}
      <div className="flex justify-between items-center mb-6">
        <span className="bg-orange-500 text-white font-bold px-4 py-2 rounded-full shadow-[0_4px_0_#C05621] uppercase text-[12px] tracking-widest">
          ¡Misión de Supervivencia!
        </span>
        <button
          onClick={onClose}
          className="text-orange-400 font-bold hover:text-orange-600 transition-all text-xs uppercase tracking-wider"
        >
          SALIR
        </button>
      </div>

      {/* Guía del Mundo */}
      <div className="flex items-center gap-4 mb-6">
        <DinoAvatar worldId={String(principle.id + 1)} className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-inner border-2 border-orange-100 select-none overflow-hidden scale-110" />
        <div>
          <h3 className="text-orange-900 font-bold text-lg leading-tight">
            {principle.guardianName} el Guardián
          </h3>
          <p className="text-orange-600 text-[10px] uppercase font-bold tracking-widest mt-0.5">
            {principle.esName}
          </p>
        </div>
      </div>

      {/* Texto de Historia */}
      <div className="bg-white p-6 rounded-[30px] border-2 border-orange-100 mb-6 shadow-inner">
        <p className="text-slate-800 text-sm leading-relaxed font-medium">
          "{principle.narrativeMission}"
        </p>
      </div>

      {/* Opciones de Acción (Botones RPG) */}
      <div className="space-y-3 mb-6">
        {principle.options.map((option, index) => {
          const isSelected = selectedOptionIndex === index;
          const isDisabled = isAnswerChecked;

          let btnStyles = "";
          if (isSelected) {
            if (isAnswerChecked) {
              if (option.isCorrect) {
                btnStyles = "bg-emerald-500 border-emerald-600 text-white shadow-[0_4px_0_#065F46]";
              } else {
                btnStyles = "bg-rose-500 border-rose-600 text-white shadow-[0_4px_0_#9B1C1C]";
              }
            } else {
              btnStyles = "bg-orange-400 border-orange-500 text-white shadow-[0_4px_0_#C05621]";
            }
          } else {
            btnStyles =
              "bg-white border-2 border-slate-200 text-slate-700 hover:border-orange-400 hover:text-orange-600 shadow-[0_4px_0_#E2E8F0]";
          }

          return (
            <button
              key={index}
              disabled={isDisabled}
              onClick={() => handleOptionSelect(index)}
              className={`w-full text-left p-4 border-2 rounded-2xl font-bold transition-all text-sm flex items-start gap-2 ${btnStyles} ${
                !isDisabled ? "hover:translate-y-[1px] active:translate-y-[2px]" : ""
              }`}
            >
              <span
                className={`mr-3 shrink-0 ${
                  isSelected ? "text-white/70" : "text-orange-500"
                }`}
              >
                {index + 1}.
              </span>
              <span className="leading-normal">{option.text}</span>
            </button>
          );
        })}
      </div>

      {/* Outcome Dialog after Checking Answer */}
      {isAnswerChecked && selectedOptionIndex !== null && (
        <div
          className={`p-5 rounded-3xl border-2 mb-6 shadow-inner ${
            isSelectedCorrect
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-rose-50 border-rose-200 text-rose-900"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            {isSelectedCorrect ? (
              <>
                <span className="text-xl">🏆</span>
                <strong className="font-extrabold text-xs uppercase text-emerald-700 tracking-wider">
                  ¡Excelente Decisión!
                </strong>
              </>
            ) : (
              <>
                <span className="text-xl">💡</span>
                <strong className="font-extrabold text-xs uppercase text-rose-700 tracking-wider">
                  Inténtalo de nuevo
                </strong>
              </>
            )}
          </div>
          <p className="text-[11px] leading-relaxed font-semibold">
            {principle.options[selectedOptionIndex].outcome}
          </p>
        </div>
      )}

      {/* Button Controls */}
      <button
        onClick={handleActionClick}
        className={`w-full font-bold text-xs py-4 rounded-2xl uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-2 ${
          !isAnswerChecked
            ? "bg-orange-500 border-orange-600 text-white shadow-[0_4px_0_#C05621] hover:bg-orange-600 active:translate-y-[2px] active:shadow-none"
            : isSelectedCorrect
            ? "bg-emerald-500 border-emerald-600 text-white shadow-[0_4px_0_#065F46] hover:bg-emerald-600 active:translate-y-[2px] active:shadow-none"
            : "bg-rose-500 border-rose-600 text-white shadow-[0_4px_0_#9B1C1C] hover:bg-rose-600 active:translate-y-[2px] active:shadow-none"
        }`}
      >
        {!isAnswerChecked ? (
          <>
            Comprobar Decisión
            <ChevronRight className="w-4 h-4" />
          </>
        ) : isSelectedCorrect ? (
          <>
            Reclamar +30 XP
            <Award className="w-4 h-4 fill-emerald-100" />
          </>
        ) : (
          "Volver a Intentar"
        )}
      </button>
    </div>
  );
};
