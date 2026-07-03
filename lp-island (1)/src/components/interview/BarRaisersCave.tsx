/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { LeadershipPrinciple, GeminiEvaluation, SavedInterviewReview } from "../../types";
import { DinoSVG } from "../dinosaurs/DinoSVG";
import { useInterview } from "../../hooks/useInterview";
import { Mic, Square, Send, Loader2, Award, ChevronLeft, RotateCcw, AlertTriangle } from "lucide-react";

interface BarRaisersCaveProps {
  principle: LeadershipPrinciple;
  userName: string;
  onClose: () => void;
  onComplete: (xpEarned: number, savedReview: SavedInterviewReview) => void;
  onShowAlert: (title: string, text: string) => void;
  mode: "amazon" | "educational";
}

export const BarRaisersCave: React.FC<BarRaisersCaveProps> = ({
  principle,
  userName,
  onClose,
  onComplete,
  onShowAlert,
  mode,
}) => {
  const {
    answerText,
    setAnswerText,
    isRecording,
    recordingSeconds,
    startRecording,
    stopRecording,
    formatTime,
    resetAnswer,
  } = useInterview(principle.id, onShowAlert);

  const [isLoading, setIsLoading] = useState(false);
  const [evaluation, setEvaluation] = useState<GeminiEvaluation | null>(null);

  const handleSubmitEvaluation = async () => {
    if (!answerText || answerText.trim().length < 10) {
      onShowAlert(
        "Respuesta muy corta 🥚",
        "Por favor escribe o graba una respuesta estructurada con más detalles para que Dinoa pueda evaluarte."
      );
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          principle: `${principle.enName} (${principle.esName})`,
          question: principle.interviewQuestion,
          answer: answerText,
          userName: userName,
        }),
      });

      if (!response.ok) {
        throw new Error("No se pudo conectar con el evaluador de la isla.");
      }

      const data: GeminiEvaluation = await response.json();
      setEvaluation(data);
    } catch (error: any) {
      console.error(error);
      onShowAlert(
        "Error de Sincronización 🌋",
        "Dinoa no pudo recibir tu respuesta debido a una falla en el servidor. Inténtalo de nuevo."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishSession = () => {
    if (!evaluation) return;
    
    const savedReview: SavedInterviewReview = {
      id: Math.random().toString(36).substring(2, 9),
      principleId: principle.id,
      mode: mode,
      date: new Date().toLocaleDateString("es-ES", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      question: principle.interviewQuestion,
      userAnswer: answerText,
      evaluation: evaluation,
    };

    onComplete(45, savedReview);
  };

  const handleRetry = () => {
    setEvaluation(null);
    resetAnswer();
  };

  return (
    <div className="space-y-4 animate-fade-in" id="bar-raisers-cave">
      <div className="flex justify-between items-center px-1">
        <button
          onClick={onClose}
          className="text-xs font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          Volver
        </button>
        <span className="text-[10px] bg-amber-400 text-white font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Bar Raiser's Cave
        </span>
      </div>

      {!evaluation ? (
        <>
          <div className="rounded-[32px] bg-white p-5 text-center shadow-sm border-b-4 border-gray-100 relative overflow-hidden">
            <div className="w-24 h-24 mx-auto mb-2 bg-[#E5F1F4] rounded-full flex items-center justify-center overflow-hidden shadow-inner border border-gray-100">
              <DinoSVG type="dinoa_recruiter" color="#77BE66" size={80} />
            </div>
            <h4 className="text-xs font-bold text-gray-800 font-nintendo">Recruiter Dinoa</h4>
            <p className="text-[9px] text-emerald-600 uppercase tracking-widest font-bold">
              Senior Amazon Bar Raiser
            </p>

            <div className="mt-4 bg-[#EAF6F9] p-4 rounded-2xl text-xs text-gray-700 italic leading-relaxed text-left relative border border-cyan-100">
              <div className="absolute -top-1.5 left-8 w-3 h-3 bg-[#EAF6F9] border-t border-l border-cyan-100 rotate-45"></div>
              <strong>Dinoa pregunta:</strong>
              <p className="mt-1 font-semibold not-italic text-gray-800">
                "{principle.interviewQuestion}"
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-[#CBE4E8] rounded-[24px] p-4 shadow-inner flex flex-col items-center justify-center space-y-3 relative overflow-hidden">
              {isRecording ? (
                <>
                  <div className="flex gap-1 justify-center items-center h-8 animate-pulse">
                    <div className="w-1 bg-emerald-500 rounded-full h-3 animate-[flat-wave_0.8s_ease-in-out_infinite]"></div>
                    <div className="w-1 bg-emerald-500 rounded-full h-6 animate-[flat-wave_0.8s_ease-in-out_infinite_0.1s]"></div>
                    <div className="w-1 bg-emerald-500 rounded-full h-4 animate-[flat-wave_0.8s_ease-in-out_infinite_0.2s]"></div>
                    <div className="w-1 bg-emerald-500 rounded-full h-7 animate-[flat-wave_0.8s_ease-in-out_infinite_0.3s]"></div>
                    <div className="w-1 bg-emerald-500 rounded-full h-5 animate-[flat-wave_0.8s_ease-in-out_infinite_0.1s]"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
                    <span className="text-xs font-bold text-gray-800 tracking-wider">
                      GRABANDO: {formatTime(recordingSeconds)}
                    </span>
                  </div>
                </>
              ) : (
                <div className="text-center py-2">
                  <span className="text-xl">🎙️</span>
                  <p className="text-[10px] font-bold text-gray-500 mt-1">
                    Puedes responder hablando o escribiendo abajo.
                  </p>
                </div>
              )}
            </div>

            <div className="relative">
              <textarea
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                disabled={isRecording || isLoading}
                placeholder="Escribe tu respuesta siguiendo el formato STAR (Situación, Tarea, Acción, Resultado)..."
                className="w-full h-28 text-xs bg-white rounded-2xl p-4 border-b-4 border-gray-100 shadow-sm focus:ring-1 focus:ring-emerald-400 text-gray-700 resize-none"
              />
              {answerText && (
                <button
                  onClick={() => setAnswerText("")}
                  className="absolute right-3 bottom-3 text-gray-400 hover:text-gray-600 text-[10px] font-bold"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {isRecording ? (
              <button
                onClick={stopRecording}
                className="w-full bg-[#FF758F] text-white font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#E18585] active:translate-y-[4px] active:shadow-[0_1px_0_0_#E18585] transition-all flex items-center justify-center gap-2"
              >
                <Square className="w-4 h-4 fill-white" />
                Detener Grabación / Stop
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  disabled={isLoading}
                  onClick={startRecording}
                  className="bg-[#A0E4CB] text-gray-700 font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#7BCBB0] active:translate-y-[4px] active:shadow-[0_1px_0_0_#7BCBB0] transition-all flex items-center justify-center gap-2"
                >
                  <Mic className="w-4 h-4" />
                  Grabar Respuesta
                </button>
                <button
                  disabled={isLoading}
                  onClick={handleSubmitEvaluation}
                  className="bg-[#9CD582] text-white font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#72B056] active:translate-y-[4px] active:shadow-[0_1px_0_0_#72B056] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Evaluar STAR
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-4 animate-fade-in">
          <div className="rounded-[32px] p-6 bg-white shadow-sm border-b-4 border-gray-100 text-center space-y-4">
            <span className="text-[10px] bg-amber-400 text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Evaluación del Bar Raiser
            </span>
            <div>
              <h3 className="text-base font-bold text-gray-800 font-nintendo">
                {evaluation.feedbackTitle}
              </h3>
              <p className="text-xs text-gray-500 italic mt-0.5">
                Evaluado con Inteligencia Artificial Gemini
              </p>
            </div>

            <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full flex items-center justify-center overflow-hidden shadow-inner border border-emerald-100">
              <DinoSVG type="dinoa_recruiter" color="#77BE66" size={54} />
            </div>

            <p className="text-xs text-gray-600 leading-relaxed text-left border-t border-dashed border-gray-100 pt-4 font-medium">
              {evaluation.evaluation}
            </p>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-sm border-b-4 border-gray-100 space-y-3">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">
              Puntuación del Método STAR
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "S", name: "Situación", val: evaluation.scores.S },
                { label: "T", name: "Tarea", val: evaluation.scores.T },
                { label: "A", name: "Acción", val: evaluation.scores.A },
                { label: "R", name: "Resultado", val: evaluation.scores.R },
              ].map((score) => {
                const color = score.val >= 4 ? "text-emerald-500" : score.val >= 3 ? "text-amber-500" : "text-rose-500";
                return (
                  <div key={score.label} className="bg-gray-50 rounded-2xl p-3 text-center border border-gray-100">
                    <span className="text-base font-bold text-gray-800 block leading-none mb-0.5">
                      {score.label}
                    </span>
                    <span className="text-[8px] text-gray-400 font-bold uppercase block leading-none mb-2">
                      {score.name}
                    </span>
                    <span className={`text-sm font-extrabold block leading-none ${color}`}>
                      {score.val}/5
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-[28px] p-5 shadow-sm border-b-4 border-gray-100 space-y-2.5">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              Sugerencias del Bar Raiser
            </h4>
            <ul className="space-y-2 text-xs text-gray-600 font-medium">
              {evaluation.tips.map((tip, idx) => (
                <li key={idx} className="flex gap-2 items-start">
                  <span className="text-amber-500 text-sm mt-0.5">•</span>
                  <p>{tip}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleRetry}
              className="bg-white text-gray-700 font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#CBE4E8] active:translate-y-[4px] active:shadow-[0_1px_0_0_#CBE4E8] transition-all flex items-center justify-center gap-2 border border-gray-100"
            >
              <RotateCcw className="w-4 h-4" />
              Reintentar
            </button>
            <button
              onClick={handleFinishSession}
              className="bg-[#9CD582] text-white font-bold text-xs py-4 rounded-3xl uppercase tracking-wider shadow-[0_5px_0_0_#72B056] active:translate-y-[4px] active:shadow-[0_1px_0_0_#72B056] transition-all flex items-center justify-center gap-2"
            >
              <Award className="w-4 h-4 fill-emerald-100" />
              Finalizar (+45 XP)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
