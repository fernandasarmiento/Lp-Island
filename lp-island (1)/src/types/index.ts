/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MissionOption {
  text: string;
  isCorrect: boolean;
  outcome: string; // Dynamic dialog response after selecting this option
}

export interface LessonStep {
  title: string;
  desc: string;
  example: string;
}

export interface ActividadOpcion {
  texto: string;
  correcta: boolean;
  feedback: string;
}

export interface ActividadInmediata {
  pregunta: string;
  opcion_a: ActividadOpcion;
  opcion_b: ActividadOpcion;
  opcion_c: ActividadOpcion;
}

export interface EjemploDinosaurios {
  decision_correcta: string;
  decision_incorrecta: string;
}

export interface ResumenFinal {
  hacer: string;
  evitar: string;
  recordar: string;
}

export interface LeadershipPrinciple {
  id: number; // Unique ID within the mode
  enName: string;
  esName: string;
  guardianName: string;
  dinoType: string;
  dinoColor: string;
  description: string;
  narrativeMission: string;
  options: MissionOption[];
  lessonSteps: LessonStep[];
  interviewQuestion: string;

  // Brilliant/Duolingo Pedagogy Fields
  en: string;
  es: string;
  concept_simple: string;
  en_pocas_palabras: string;
  historia_dinosaurio: string;
  ejemplo_dinosaurios: EjemploDinosaurios;
  aplicacion_laboral: string;
  ejemplo_vida_diaria: string;
  resumen_final: ResumenFinal;
  definicion_formal_amazon: string;
  actividad_inmediata: ActividadInmediata;
}

export interface UserProgress {
  level: number;
  xp: number;
  streak: number;
  completedWorlds: number[]; // Array of completed principle IDs in the active mode
  lastCompletedDay: string; // 'mon', 'tue', etc.
  completedQuests: { [key: number]: boolean }; // Map of principle ID to completed status
  completedLessons: { [key: number]: boolean };
  completedInterviews: { [key: number]: boolean };
  userName: string;
  onboardingCompleted: boolean;
  activeMode: "amazon" | "educational"; // Mode selector!
  completedWorldsEducational: number[]; // Track completed educational worlds
  completedQuestsEducational: { [key: number]: boolean };
  completedLessonsEducational: { [key: number]: boolean };
  completedInterviewsEducational: { [key: number]: boolean };
}

export interface STARScore {
  S: number;
  T: number;
  A: number;
  R: number;
}

export interface GeminiEvaluation {
  feedbackTitle: string;
  evaluation: string;
  scores: STARScore;
  tips: string[];
  isStarComplete: boolean;
}

export interface SavedInterviewReview {
  id: string;
  principleId: number;
  mode: "amazon" | "educational";
  date: string;
  question: string;
  userAnswer: string;
  evaluation: GeminiEvaluation;
}

export interface Dinosaur {
  nombre: string;
  especie: string;
  rol: string;
}

export interface MissionBriefing {
  objetivo: string;
  historia: string;
  desafio_rpg: string;
}

export interface World {
  id: number;
  slug: string; // ej: "la-fortaleza-del-trex"
  nombre: string;
  principio: string;
  coordenadas: { x: number; y: number }; // Para dibujar el mapa estilo Mario
  camino_a: number[]; // Array de IDs de los siguientes mundos desbloqueables
  guardian: Dinosaur;
  mision: MissionBriefing;
}

