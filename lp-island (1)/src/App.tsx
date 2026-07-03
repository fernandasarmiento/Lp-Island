/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { UserProgress, SavedInterviewReview } from "./types";
import { AMAZON_PRINCIPLES, EDUCATIONAL_PRINCIPLES } from "./data/leadershipPrinciples";
import { DinoSVG } from "./components/dinosaurs/DinoSVG";
import { DinoAvatar } from "./components/dinosaurs/DinoAvatar";
import { EcosystemShader } from "./components/EcosystemShader";
import { HomeScreen } from "./screens/HomeScreen";
import { MapScreen } from "./screens/MapScreen";
import { LessonScreen } from "./screens/LessonScreen";
import { MissionScreen } from "./screens/MissionScreen";
import { InterviewScreen } from "./screens/InterviewScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { motion, AnimatePresence } from "motion/react";
import {
  Compass,
  Medal,
  User,
  Flame,
  Award,
  BookOpen,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const INITIAL_PROGRESS: UserProgress = {
  level: 1,
  xp: 0,
  streak: 5,
  completedWorlds: [],
  lastCompletedDay: "mon",
  completedQuests: {},
  completedLessons: {},
  completedInterviews: {},
  userName: "",
  onboardingCompleted: false,
  activeMode: "amazon",
  completedWorldsEducational: [],
  completedQuestsEducational: {},
  completedLessonsEducational: {},
  completedInterviewsEducational: {},
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [savedReviews, setSavedReviews] = useState<SavedInterviewReview[]>([]);
  const [currentScreen, setCurrentScreen] = useState<string>("onboarding");
  const [selectedWorldId, setSelectedWorldId] = useState<number>(0);

  // Custom Alert & Confirm Popup States
  const [customAlert, setCustomAlert] = useState<{
    show: boolean;
    title: string;
    text: string;
    callback?: () => void;
  } | null>(null);

  const [customConfirm, setCustomConfirm] = useState<{
    show: boolean;
    text: string;
    onYes?: () => void;
  } | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const savedProg = localStorage.getItem("lp_island_progress");
      const savedRev = localStorage.getItem("lp_island_reviews");

      if (savedProg) {
        const parsed = JSON.parse(savedProg);
        setProgress({
          ...INITIAL_PROGRESS,
          ...parsed,
        });
        if (parsed.onboardingCompleted) {
          setCurrentScreen("map");
        }
      }
      if (savedRev) {
        setSavedReviews(JSON.parse(savedRev));
      }
    } catch (e) {
      console.error("Failed to load local storage progress", e);
    }
  }, []);

  // Save state helper
  const saveProgress = (p: UserProgress) => {
    const level = Math.max(1, Math.floor(p.xp / 100) + 1);
    const updated = { ...p, level };
    setProgress(updated);
    localStorage.setItem("lp_island_progress", JSON.stringify(updated));
  };

  const saveReviewsList = (r: SavedInterviewReview[]) => {
    setSavedReviews(r);
    localStorage.setItem("lp_island_reviews", JSON.stringify(r));
  };

  const showAlert = (title: string, text: string, callback?: () => void) => {
    setCustomAlert({ show: true, title, text, callback });
  };

  const showConfirm = (text: string, onYes: () => void) => {
    setCustomConfirm({ show: true, text, onYes });
  };

  // Onboarding Complete Handler
  const handleCompleteOnboarding = (name: string) => {
    const newProg: UserProgress = {
      ...INITIAL_PROGRESS,
      userName: name,
      onboardingCompleted: true,
    };
    saveProgress(newProg);
    showScreen("map");
    showAlert(
      "¡Bienvenida a LP Island! 🏝️",
      `Hola ${name}. Tu viaje de liderazgo prehistórico ha comenzado. ¡Entrena duro y conquista todos los principios!`
    );
  };

  const handleResetProgress = () => {
    showConfirm(
      "¿Seguro que deseas borrar tus datos? Perderás de forma permanente toda tu racha y tus evaluaciones STAR.",
      () => {
        setProgress(INITIAL_PROGRESS);
        setSavedReviews([]);
        localStorage.removeItem("lp_island_progress");
        localStorage.removeItem("lp_island_reviews");
        setCurrentScreen("onboarding");
        setCustomConfirm(null);
        showAlert("Progreso Borrado 🏜️", "Tus credenciales y datos de la isla se han reiniciado.");
      }
    );
  };

  const showScreen = (screenId: string) => {
    setCurrentScreen(screenId);
  };

  const activeMode = progress.activeMode || "amazon";
  const selectedWorldList = activeMode === "educational" ? EDUCATIONAL_PRINCIPLES : AMAZON_PRINCIPLES;
  const selectedWorld = selectedWorldList[selectedWorldId] || selectedWorldList[0];

  const handleToggleMode = (mode: "amazon" | "educational") => {
    const updatedProg = {
      ...progress,
      activeMode: mode,
    };
    saveProgress(updatedProg);
    setSelectedWorldId(0);
    showAlert(
      "Cambio de Ecosistema 🧭",
      mode === "amazon"
        ? "Has regresado al ecosistema principal de los 16 principios de liderazgo de Amazon."
        : "Has ingresado al ecosistema de principios educativos."
    );
  };

  // Progression completions handlers
  const handleCompleteLesson = () => {
    const isAmazon = activeMode === "amazon";
    const completedMap = isAmazon ? progress.completedLessons : progress.completedLessonsEducational;
    const isCompletedBefore = completedMap[selectedWorldId];
    let newXp = progress.xp;
    if (!isCompletedBefore) {
      newXp += 20;
    }

    const updatedProg: UserProgress = {
      ...progress,
      xp: newXp,
    };

    if (isAmazon) {
      updatedProg.completedLessons = {
        ...progress.completedLessons,
        [selectedWorldId]: true,
      };
    } else {
      updatedProg.completedLessonsEducational = {
        ...progress.completedLessonsEducational,
        [selectedWorldId]: true,
      };
    }

    saveProgress(updatedProg);
    showScreen("detail");
  };

  const handleCompleteQuest = () => {
    const isAmazon = activeMode === "amazon";
    const completedMap = isAmazon ? progress.completedQuests : progress.completedQuestsEducational;
    const isCompletedBefore = completedMap[selectedWorldId];
    let newXp = progress.xp;
    if (!isCompletedBefore) {
      newXp += 30;
    }

    const updatedProg: UserProgress = {
      ...progress,
      xp: newXp,
    };

    if (isAmazon) {
      updatedProg.completedQuests = {
        ...progress.completedQuests,
        [selectedWorldId]: true,
      };
    } else {
      updatedProg.completedQuestsEducational = {
        ...progress.completedQuestsEducational,
        [selectedWorldId]: true,
      };
    }

    saveProgress(updatedProg);
    showScreen("detail");
  };

  const handleCompleteInterview = (xpEarned: number, savedReview: SavedInterviewReview) => {
    const isAmazon = activeMode === "amazon";
    let newXp = progress.xp + xpEarned;
    const newStreak = progress.streak + 1;

    const updatedProg: UserProgress = {
      ...progress,
      xp: newXp,
      streak: newStreak,
    };

    if (isAmazon) {
      const updatedQuests = { ...progress.completedQuests, [selectedWorldId]: true };
      const updatedInterviews = { ...progress.completedInterviews, [selectedWorldId]: true };

      let completedWorldsList = [...(progress.completedWorlds || [])];
      if (!completedWorldsList.includes(selectedWorldId)) {
        completedWorldsList.push(selectedWorldId);
      }

      updatedProg.completedQuests = updatedQuests;
      updatedProg.completedInterviews = updatedInterviews;
      updatedProg.completedWorlds = completedWorldsList;
    } else {
      const updatedQuests = { ...progress.completedQuestsEducational, [selectedWorldId]: true };
      const updatedInterviews = { ...progress.completedInterviewsEducational, [selectedWorldId]: true };

      let completedWorldsList = [...(progress.completedWorldsEducational || [])];
      if (!completedWorldsList.includes(selectedWorldId)) {
        completedWorldsList.push(selectedWorldId);
      }

      updatedProg.completedQuestsEducational = updatedQuests;
      updatedProg.completedInterviewsEducational = updatedInterviews;
      updatedProg.completedWorldsEducational = completedWorldsList;
    }

    const updatedReviews = [
      { ...savedReview, mode: activeMode },
      ...(savedReviews || []),
    ];

    saveProgress(updatedProg);
    saveReviewsList(updatedReviews);
    showScreen("detail");
    showAlert(
      "¡Felicidades Explorador! 🏆",
      `Has superado la evaluación de Dinoa para el principio: ${selectedWorld.esName}. Sumaste +${xpEarned} XP y tu racha subió a ${newStreak} días.`
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 md:p-6 overflow-hidden relative">
      {/* Dynamic backdrop animation */}
      <EcosystemShader />

      {/* Decorative scenery details for larger screens */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-hidden opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice">
          <circle cx="100" cy="120" r="30" fill="#CAE9FF" />
          <circle cx="880" cy="80" r="45" fill="#EAF6F9" />
          <path d="M 120,480 Q 130,470 140,480 L 142,492 Z" fill="#9CD582" />
          <path d="M 220,520 Q 230,510 240,520 L 242,532 Z" fill="#9CD582" />
        </svg>
      </div>

      {/* Console Frame wrapper */}
      <div className="relative w-full max-w-[395px] h-[835px] bg-[#F4F9FB] rounded-[48px] overflow-hidden flex flex-col shadow-2xl z-10 border-4 border-white">
        {/* Nintendo Console top status bar */}
        <div className="px-6 pt-3.5 pb-2 flex justify-between items-center text-[10px] font-bold text-slate-500 bg-[#E5F1F4] z-20">
          <span className="tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
            LP ISLAND CONSOLE
          </span>
          <div className="flex gap-2 items-center">
            <span>Online</span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
            <span>11:15 AM</span>
          </div>
        </div>

        {/* HEADER LIMPIO (Sin rastros educativos) */}
        {currentScreen !== "onboarding" && (
          <div className="px-5 py-4 bg-white border-b border-gray-100 z-20">
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={() => showScreen("map")}
                className="text-left"
              >
                <h1 className="text-lg font-nintendo text-nintendo-navy tracking-tight">LP ISLAND</h1>
                <p className="text-[9px] text-nintendo-mountain uppercase font-bold tracking-widest">Mapa de Aventuras</p>
              </button>
              <div className="flex gap-2">
                <span className="bg-nintendo-pink text-white px-3 py-1 rounded-full text-[10px] font-bold">🔥 {progress.streak}</span>
                <span className="bg-nintendo-sand text-nintendo-navy px-3 py-1 rounded-full text-[10px] font-bold">⭐ {progress.xp} XP</span>
              </div>
            </div>

            {/* Avance de Aventura */}
            <div className="bg-[#F4F9FB] rounded-[24px] p-4 border border-[#E5F1F4]">
              <div className="flex justify-between items-end mb-2">
                <h2 className="text-[10px] font-bold text-nintendo-navy uppercase">Progreso de la Aventura</h2>
                <span className="text-nintendo-mountain font-bold text-[10px]">
                  {(progress.completedWorlds || []).length} / 16 Mundos
                </span>
              </div>
              <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                <div
                  className="bg-nintendo-hillLight h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.round(((progress.completedWorlds || []).length / 16) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* PRIMARY CONTAINER FRAME */}
        <div className="flex-grow overflow-y-auto no-scrollbar px-4 pb-24 pt-4 z-10 space-y-4 bg-[#F4F9FB]">
          <AnimatePresence mode="wait">
            {/* Screen: ONBOARDING */}
            {currentScreen === "onboarding" && (
              <HomeScreen
                onCompleteOnboarding={handleCompleteOnboarding}
                onShowAlert={showAlert}
              />
            )}

            {/* Screen: ECOSYSTEM MAP */}
            {currentScreen === "map" && (
              <MapScreen
                progress={progress}
                onSelectWorld={(id) => {
                  setSelectedWorldId(id);
                  showScreen("detail");
                }}
                onSelectDay={(day) => {
                  saveProgress({ ...progress, lastCompletedDay: day });
                }}
                onShowAlert={showAlert}
                onToggleMode={handleToggleMode}
              />
            )}

            {/* Screen: BIOME / WORLD DETAIL */}
            {currentScreen === "detail" && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <button
                  onClick={() => showScreen("map")}
                  className="bg-white text-gray-600 text-[10px] font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 w-max shadow-sm border-b-2 border-gray-200"
                >
                  <ChevronRight className="w-3.5 h-3.5 rotate-180" />
                  VOLVER AL MAPA
                </button>

                {/* World Guardian Profile Sticker */}
                <div className="rounded-[32px] p-6 bg-white shadow-sm border-b-4 border-gray-100 text-center relative overflow-hidden">
                  <div className="w-32 h-32 mx-auto mb-3 bg-gray-50 rounded-full flex items-center justify-center shadow-inner overflow-hidden border border-gray-100 p-2">
                    <DinoAvatar worldId={String(selectedWorld.id + 1)} className="w-full h-full select-none scale-110" />
                  </div>

                  <span className="text-[9px] bg-[#FF758F] text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    Guardián {selectedWorld.guardianName}
                  </span>

                  <h2 className="text-base text-gray-800 mt-4 leading-tight font-extrabold font-headline-lg font-nintendo">
                    {selectedWorld.enName}
                  </h2>
                  <h3 className="text-xs text-emerald-600 leading-none mb-4 font-bold">
                    {selectedWorld.esName}
                  </h3>

                  <p className="text-xs text-gray-500 leading-relaxed border-t border-dashed border-gray-100 pt-4 italic px-2 font-medium">
                    "{selectedWorld.description}"
                  </p>
                </div>

                {/* Training Milestones */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Fases de Entrenamiento / Adventure Steps
                  </h4>

                  {/* STEP 1: Lesson */}
                  <div
                    onClick={() => showScreen("lesson")}
                    className="bg-white p-3.5 rounded-3xl flex items-center gap-3.5 cursor-pointer shadow-sm border-b-4 border-gray-100 hover:translate-y-[1px] hover:border-b-2 active:translate-y-[3px] active:border-b-0 transition-all text-left"
                  >
                    <div className="w-10 h-11 bg-[#FFF9E7] rounded-2xl flex items-center justify-center shadow-inner">
                      <BookOpen className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs font-bold text-gray-800">1. Sabiduría del Guardián</p>
                      <p className="text-[9px] text-gray-400 font-medium">
                        Descubre el misterio del Mundo y su sabiduría oculta
                      </p>
                    </div>
                    {(activeMode === "amazon" ? progress.completedLessons : progress.completedLessonsEducational)[selectedWorldId] ? (
                      <span className="text-[9px] bg-emerald-100 text-emerald-600 font-bold px-2 py-0.5 rounded-full uppercase">
                        Hecho
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    )}
                  </div>

                  {/* STEP 2: Mission */}
                  <div
                    onClick={() => showScreen("mission")}
                    className="bg-white p-3.5 rounded-3xl flex items-center gap-3.5 cursor-pointer shadow-sm border-b-4 border-gray-100 hover:translate-y-[1px] hover:border-b-2 active:translate-y-[3px] active:border-b-0 transition-all text-left"
                  >
                    <div className="w-10 h-11 bg-[#EAF6F9] rounded-2xl flex items-center justify-center shadow-inner">
                      <Compass className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs font-bold text-gray-800">2. Misión de Decisión</p>
                      <p className="text-[9px] text-gray-400 font-medium">
                        Decide la acción correcta para salvar a la manada
                      </p>
                    </div>
                    {(activeMode === "amazon" ? progress.completedQuests : progress.completedQuestsEducational)[selectedWorldId] ? (
                      <span className="text-[9px] bg-emerald-100 text-emerald-600 font-bold px-2 py-0.5 rounded-full uppercase">
                        Hecho
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    )}
                  </div>

                  {/* STEP 3: Bar Raiser Interview */}
                  <div
                    onClick={() => showScreen("star")}
                    className="bg-white p-3.5 rounded-3xl flex items-center gap-3.5 cursor-pointer shadow-sm border-b-4 border-gray-100 hover:translate-y-[1px] hover:border-b-2 active:translate-y-[3px] active:border-b-0 transition-all text-left"
                  >
                    <div className="w-10 h-11 bg-[#FFE3E3] rounded-2xl flex items-center justify-center shadow-inner">
                      <Award className="w-5 h-5 text-rose-500" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs font-bold text-gray-800">3. Cueva del Bar Raiser</p>
                      <p className="text-[9px] text-gray-400 font-medium">
                        Simula tu entrevista estructurada evaluada por Dinoa con IA
                      </p>
                    </div>
                    {(activeMode === "amazon" ? progress.completedInterviews : progress.completedInterviewsEducational)[selectedWorldId] ? (
                      <span className="text-[9px] bg-emerald-100 text-emerald-600 font-bold px-2 py-0.5 rounded-full uppercase">
                        Hecho
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Screen: CONCEPT LESSON */}
            {currentScreen === "lesson" && (
              <LessonScreen
                principle={selectedWorld}
                onClose={() => showScreen("detail")}
                onComplete={handleCompleteLesson}
              />
            )}

            {/* Screen: SCENARIO QUEST */}
            {currentScreen === "mission" && (
              <MissionScreen
                principle={selectedWorld}
                onClose={() => showScreen("detail")}
                onComplete={handleCompleteQuest}
                onShowAlert={showAlert}
              />
            )}

            {/* Screen: BAR RAISER INTERVIEW */}
            {currentScreen === "star" && (
              <InterviewScreen
                principle={selectedWorld}
                userName={progress.userName}
                onClose={() => showScreen("detail")}
                onComplete={handleCompleteInterview}
                onShowAlert={showAlert}
                mode={activeMode}
              />
            )}

            {/* Screen: PROFILE */}
            {currentScreen === "profile" && (
              <ProfileScreen
                progress={progress}
                savedReviews={savedReviews}
                onResetProgress={handleResetProgress}
                onShowAlert={showAlert}
              />
            )}
          </AnimatePresence>
        </div>

        {/* CUSTOM ALERT POPUP */}
        <AnimatePresence>
          {customAlert?.show && (
            <motion.div
              initial={{ y: "150%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "150%", opacity: 0 }}
              className="absolute inset-x-4 bottom-24 bg-white p-5 rounded-[28px] shadow-2xl z-50 border-t-4 border-[#9CD582]"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-xl shrink-0">
                  🦕
                </div>
                <div className="flex-grow">
                  <h4 className="text-xs font-bold text-gray-800 font-headline-md">
                    {customAlert.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed font-medium">
                    {customAlert.text}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  const cb = customAlert.callback;
                  setCustomAlert(null);
                  if (cb) cb();
                }}
                className="w-full bg-[#9CD582] text-white font-bold text-xs py-3.5 mt-4 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#72B056]"
              >
                Aceptar / OK
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CUSTOM CONFIRM DIALOG */}
        <AnimatePresence>
          {customConfirm?.show && (
            <motion.div
              initial={{ y: "150%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "150%", opacity: 0 }}
              className="absolute inset-x-4 bottom-24 bg-white p-5 rounded-[28px] shadow-2xl z-50 border-t-4 border-[#FF758F]"
            >
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-gray-800 font-headline-md flex items-center gap-1.5">
                  ⚠️ Confirmación
                </h4>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed font-medium">
                  {customConfirm.text}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <button
                  onClick={() => {
                    if (customConfirm.onYes) customConfirm.onYes();
                    setCustomConfirm(null);
                  }}
                  className="bg-[#9CD582] text-white font-bold text-[10px] py-3.5 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#72B056]"
                >
                  Confirmar / Yes
                </button>
                <button
                  onClick={() => setCustomConfirm(null)}
                  className="bg-white text-gray-600 font-bold text-[10px] py-3.5 rounded-2xl uppercase tracking-wider shadow-[0_4px_0_0_#CBE4E8] border border-gray-100"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GLOBAL CONSOLE FOOTER NAVIGATION BAR */}
        {currentScreen !== "onboarding" && (
          <nav className="absolute bottom-0 left-0 w-full z-30 flex justify-around items-center px-4 pb-6 pt-3.5 bg-white border-t border-cyan-100 shadow-md">
            <button
              onClick={() => showScreen("map")}
              className={`flex flex-col items-center justify-center p-2 transition-all ${
                currentScreen === "map" || currentScreen === "detail" || currentScreen === "lesson" || currentScreen === "mission" || currentScreen === "star"
                  ? "text-emerald-500 font-extrabold scale-105"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Compass className="w-5 h-5 mb-0.5" />
              <span className="text-[8px] font-bold uppercase">Island</span>
            </button>

            <button
              onClick={() => {
                showAlert(
                  "Logros del Ecosistema 🏆",
                  "¡Completa todas las lecciones, misiones y entrevistas con Dinoa para desbloquear todas las insignias de exploradora!"
                );
              }}
              className="flex flex-col items-center justify-center p-2 text-gray-400 hover:text-gray-600"
            >
              <Medal className="w-5 h-5 mb-0.5" />
              <span className="text-[8px] font-bold uppercase">Badges</span>
            </button>

            <button
              onClick={() => showScreen("profile")}
              className={`flex flex-col items-center justify-center p-2 transition-all ${
                currentScreen === "profile"
                  ? "text-emerald-500 font-extrabold scale-105"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <User className="w-5 h-5 mb-0.5" />
              <span className="text-[8px] font-bold uppercase">Profile</span>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
