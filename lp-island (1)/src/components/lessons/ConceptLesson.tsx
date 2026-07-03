/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { LeadershipPrinciple } from "../../types";
import { DinoSVG } from "../dinosaurs/DinoSVG";
import { DinoAvatar } from "../dinosaurs/DinoAvatar";
import { X, ChevronRight, GraduationCap, Award, CheckCircle2, AlertTriangle, Lightbulb, Briefcase, Calendar, ShieldAlert } from "lucide-react";

interface ConceptLessonProps {
  principle: LeadershipPrinciple;
  onClose: () => void;
  onComplete: () => void;
}

export const ConceptLesson: React.FC<ConceptLessonProps> = ({
  principle,
  onClose,
  onComplete,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<"a" | "b" | "c" | null>(null);
  const [isQuizChecked, setIsQuizChecked] = useState(false);

  const steps = [
    {
      type: "intro",
      title: "La idea en pocas palabras 💡",
      subtitle: principle.en_pocas_palabras,
      desc: principle.concept_simple,
      badge: "Concepto Simple",
      colorClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: <Lightbulb className="w-4 h-4 text-emerald-500" />
    },
    {
      type: "history",
      title: `Aventura de ${principle.guardianName} 🦕`,
      desc: principle.historia_dinosaurio,
      badge: "Historia Dino",
      colorClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: <Award className="w-4 h-4 text-indigo-500" />,
      correct: principle.ejemplo_dinosaurios.decision_correcta,
      incorrect: principle.ejemplo_dinosaurios.decision_incorrecta,
    },
    {
      type: "practical",
      title: "Aplicación en el Mundo Real 🌍",
      badge: "Casos Prácticos",
      colorClass: "bg-amber-50 text-amber-700 border-amber-200",
      icon: <Briefcase className="w-4 h-4 text-amber-500" />,
      work: principle.aplicacion_laboral,
      daily: principle.ejemplo_vida_diaria,
    },
    {
      type: "summary",
      title: "El Resumen de Oro ⭐",
      badge: "Qué recordar",
      colorClass: "bg-teal-50 text-teal-700 border-teal-200",
      icon: <CheckCircle2 className="w-4 h-4 text-teal-500" />,
      hacer: principle.resumen_final.hacer,
      evitar: principle.resumen_final.evitar,
      recordar: principle.resumen_final.recordar,
    },
    {
      type: "formal",
      title: "Definición Oficial de Amazon 📋",
      badge: "Formación Técnica",
      colorClass: "bg-purple-50 text-purple-700 border-purple-200",
      icon: <ShieldAlert className="w-4 h-4 text-purple-500" />,
      desc: principle.definicion_formal_amazon,
      interview: principle.interviewQuestion,
    },
    {
      type: "quiz",
      title: "¡Pon a prueba tu instinto! 🎯",
      badge: "Trivia Interactiva",
      colorClass: "bg-rose-50 text-rose-700 border-rose-200",
      icon: <Award className="w-4 h-4 text-rose-500" />,
    }
  ];

  const currentStepData = steps[activeStep];
  const totalSlides = steps.length;
  const progressPercent = ((activeStep + 1) / totalSlides) * 100;

  const handleNext = () => {
    if (currentStepData.type === "quiz") {
      if (!isQuizChecked) {
        if (!selectedQuizOption) return;
        setIsQuizChecked(true);
      } else {
        const selectedOptObj =
          selectedQuizOption === "a"
            ? principle.actividad_inmediata.opcion_a
            : selectedQuizOption === "b"
            ? principle.actividad_inmediata.opcion_b
            : principle.actividad_inmediata.opcion_c;

        if (selectedOptObj.correcta) {
          onComplete();
        } else {
          setSelectedQuizOption(null);
          setIsQuizChecked(false);
        }
      }
    } else {
      if (activeStep < totalSlides - 1) {
        setActiveStep(activeStep + 1);
      }
    }
  };

  const getQuizOptionObject = (optKey: "a" | "b" | "c") => {
    if (optKey === "a") return principle.actividad_inmediata.opcion_a;
    if (optKey === "b") return principle.actividad_inmediata.opcion_b;
    return principle.actividad_inmediata.opcion_c;
  };

  const isCurrentQuizOptionCorrect = selectedQuizOption
    ? getQuizOptionObject(selectedQuizOption).correcta
    : false;

  return (
    <div className="space-y-4 animate-fade-in" id="concept-lesson">
      <div className="flex justify-between items-center gap-3">
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-all"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex-grow bg-[#E5F1F4] h-3 rounded-full p-[1px] overflow-hidden">
          <div
            className="bg-emerald-400 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <span className="text-[10px] font-bold text-gray-400">
          {activeStep + 1} / {totalSlides}
        </span>
      </div>

      <div className="bg-white rounded-[32px] p-4 shadow-sm border-b-4 border-gray-100 flex items-center gap-4 relative overflow-hidden">
        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden border border-gray-100 shrink-0 p-1">
          <DinoAvatar worldId={String(principle.id + 1)} className="w-full h-full select-none scale-110" />
        </div>
        <div>
          <span className="text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
            Guardián {principle.guardianName}
          </span>
          <h2 className="text-xs font-bold text-gray-800 leading-tight">
            {principle.esName} ({principle.enName})
          </h2>
        </div>
      </div>

      <div className="space-y-4 pt-1 min-h-[320px]">
        <div className="rounded-[28px] p-5 bg-white shadow-sm border-b-4 border-gray-100 space-y-4">
          <span className={`text-[10px] ${currentStepData.colorClass} px-3 py-1 rounded-full font-bold flex items-center gap-1.5 w-max border`}>
            {currentStepData.icon}
            {currentStepData.badge}
          </span>
          <h4 className="text-sm font-bold text-gray-800 flex items-center gap-1.5 font-headline-md leading-tight">
            {currentStepData.title}
          </h4>

          {currentStepData.type === "intro" && (
            <div className="space-y-3">
              <div className="p-3.5 bg-amber-50 border-l-4 border-amber-400 rounded-xl text-xs text-amber-900 font-bold leading-relaxed">
                "{currentStepData.subtitle}"
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                {currentStepData.desc}
              </p>
            </div>
          )}

          {currentStepData.type === "history" && (
            <div className="space-y-3.5">
              <p className="text-xs text-gray-600 leading-relaxed font-medium bg-gray-50 p-3 rounded-2xl border border-gray-100">
                {currentStepData.desc}
              </p>
              
              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3 bg-emerald-50 border-l-4 border-emerald-500 rounded-xl flex gap-2.5 items-start">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[10px] text-emerald-800 uppercase tracking-wider block font-bold">Decisión Correcta</strong>
                    <p className="text-xs text-emerald-950 font-semibold mt-0.5 leading-snug">{currentStepData.correct}</p>
                  </div>
                </div>

                <div className="p-3 bg-rose-50 border-l-4 border-rose-500 rounded-xl flex gap-2.5 items-start">
                  <AlertTriangle className="w-4.5 h-4.5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[10px] text-rose-800 uppercase tracking-wider block font-bold">Decisión Incorrecta</strong>
                    <p className="text-xs text-rose-950 font-semibold mt-0.5 leading-snug">{currentStepData.incorrect}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStepData.type === "practical" && (
            <div className="space-y-3">
              <div className="p-3 bg-sky-50 border border-sky-100 rounded-2xl space-y-1">
                <div className="flex items-center gap-1.5 text-sky-800 font-bold text-xs">
                  <Briefcase className="w-3.5 h-3.5 text-sky-500" />
                  En el Trabajo de Oficina:
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-medium pl-5">
                  {currentStepData.work}
                </p>
              </div>

              <div className="p-3 bg-teal-50 border border-teal-100 rounded-2xl space-y-1">
                <div className="flex items-center gap-1.5 text-teal-800 font-bold text-xs">
                  <Calendar className="w-3.5 h-3.5 text-teal-500" />
                  En la Vida Diaria:
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-medium pl-5">
                  {currentStepData.daily}
                </p>
              </div>
            </div>
          )}

          {currentStepData.type === "summary" && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-wider">Hacer ✅</span>
                  <p className="text-[11px] text-gray-700 font-semibold leading-snug mt-1">{currentStepData.hacer}</p>
                </div>
                <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl">
                  <span className="text-[9px] font-bold text-rose-700 uppercase tracking-wider">Evitar ❌</span>
                  <p className="text-[11px] text-gray-700 font-semibold leading-snug mt-1">{currentStepData.evitar}</p>
                </div>
              </div>

              <div className="p-3.5 bg-amber-50 border-l-4 border-amber-400 rounded-xl">
                <span className="text-[9px] font-bold text-amber-800 uppercase tracking-wider block">Consejo de Oro 🔑</span>
                <p className="text-xs text-amber-950 font-bold mt-0.5 leading-relaxed">{currentStepData.recordar}</p>
              </div>
            </div>
          )}

          {currentStepData.type === "formal" && (
            <div className="space-y-3">
              <p className="text-xs text-gray-700 font-mono italic leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                "{currentStepData.desc}"
              </p>
              
              <div className="p-3 bg-purple-50 border border-purple-100 rounded-2xl space-y-1">
                <span className="text-[9px] font-bold text-purple-800 uppercase tracking-wider block">Pregunta STAR en Entrevista:</span>
                <p className="text-xs text-gray-800 font-semibold leading-relaxed">
                  {currentStepData.interview}
                </p>
              </div>
            </div>
          )}

          {currentStepData.type === "quiz" && (
            <div className="space-y-3.5">
              <p className="text-xs font-bold text-gray-800 leading-relaxed">
                {principle.actividad_inmediata.pregunta}
              </p>

              <div className="space-y-2">
                {(["a", "b", "c"] as const).map((key) => {
                  const opt = getQuizOptionObject(key);
                  const isSelected = selectedQuizOption === key;
                  const isCorrectAnswer = opt.correcta;

                  let optClass = "bg-white text-gray-700 border border-gray-200 shadow-[0_4px_0_0_#E5F1F4]";
                  if (isSelected) {
                    if (isQuizChecked) {
                      optClass = isCorrectAnswer
                        ? "bg-emerald-50 text-emerald-800 border-2 border-emerald-400 shadow-[0_4px_0_0_#9CD582]"
                        : "bg-rose-50 text-rose-800 border-2 border-rose-400 shadow-[0_4px_0_0_#F6B2B2]";
                    } else {
                      optClass = "bg-blue-50 text-blue-800 border-2 border-blue-400 shadow-[0_4px_0_0_#CBE4E8]";
                    }
                  }

                  return (
                    <button
                      key={key}
                      disabled={isQuizChecked}
                      onClick={() => setSelectedQuizOption(key)}
                      className={`w-full p-3 text-left text-xs rounded-2xl flex items-center gap-3 transition-all ${optClass} ${
                        !isQuizChecked && "hover:translate-y-[1px] hover:shadow-[0_3px_0_0_#E5F1F4] active:translate-y-[3px] active:shadow-[0_1px_0_0_#E5F1F4]"
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                        isSelected ? "bg-blue-400 text-white" : "bg-gray-100 text-gray-600"
                      }`}>
                        {key.toUpperCase()}
                      </span>
                      <span className="font-semibold leading-tight">{opt.texto}</span>
                    </button>
                  );
                })}
              </div>

              {isQuizChecked && selectedQuizOption && (
                <div className={`p-3.5 rounded-2xl border-l-4 flex gap-2.5 items-start text-xs ${
                  isCurrentQuizOptionCorrect
                    ? "bg-emerald-50 border-emerald-500 text-emerald-900"
                    : "bg-rose-50 border-rose-500 text-rose-900"
                }`}>
                  {isCurrentQuizOptionCorrect ? (
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4.5 h-4.5 text-rose-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <strong className="font-bold block uppercase tracking-wider text-[9px]">
                      {isCurrentQuizOptionCorrect ? "¡Respuesta Correcta!" : "Sigue Practicando"}
                    </strong>
                    <p className="font-medium mt-0.5 leading-snug">
                      {getQuizOptionObject(selectedQuizOption).feedback}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={currentStepData.type === "quiz" && !selectedQuizOption}
        className={`w-full font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#72B056] active:translate-y-[4px] active:shadow-[0_1px_0_0_#72B056] transition-all flex items-center justify-center gap-1.5 ${
          currentStepData.type === "quiz" && !selectedQuizOption
            ? "bg-gray-300 text-gray-500 shadow-none cursor-not-allowed pointer-events-none"
            : isQuizChecked && !isCurrentQuizOptionCorrect
            ? "bg-rose-500 shadow-[0_5px_0_0_#BF3F58] hover:bg-rose-600"
            : "bg-[#9CD582] text-white"
        }`}
      >
        {currentStepData.type !== "quiz" ? (
          <>
            Continuar / Siguiente
            <ChevronRight className="w-4 h-4" />
          </>
        ) : !isQuizChecked ? (
          <>
            Comprobar Respuesta
            <CheckCircle2 className="w-4 h-4" />
          </>
        ) : isCurrentQuizOptionCorrect ? (
          <>
            Completar Desafío y Reclamar +20 XP 🛡️
            <Award className="w-4 h-4 fill-emerald-100" />
          </>
        ) : (
          "Volver a intentar"
        )}
      </button>
    </div>
  );
};
