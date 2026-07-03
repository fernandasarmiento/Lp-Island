/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";

const SIMULATED_ANSWERS = [
  "En mi anterior puesto como biólogo de la isla, noté que las crías de triceratops estaban desnutridas debido a que las frutas caían en grietas profundas donde los adultos no podían llegar. Mi responsabilidad era optimizar la alimentación. Diseñé un recolector especial de lianas flexibles para extraer las frutas intactas. Gracias a esto, la nutrición infantil mejoró un 40% en un mes.",
  "Estábamos migrando a los valles altos y el puente principal empezó a colapsar. Aunque yo no era del equipo de obras públicas, me sentí dueño del problema porque la manada corría peligro. Reuní madera resistente y piedras pesadas para fijar el puente antes de que pasaran las crías. El puente resistió y toda la caravana cruzó con seguridad a tiempo.",
  "El agua de los nidos altos de pterodáctilo se evaporaba rápido por el sol. Se requería subirla volando constantemente, lo que agotaba a los jóvenes. Inventé un canalizado de hojas de palmera gigantes en los riscos que filtraba el agua de lluvia directamente a los nidos superiores. Esto simplificó la tarea y redujo el tiempo de vuelo de acarreo en un 80%."
];

export const useInterview = (principleId: number, onShowAlert: (title: string, text: string) => void) => {
  const [answerText, setAnswerText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    };
  }, []);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
    recordingIntervalRef.current = setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
      recordingIntervalRef.current = null;
    }
    setIsRecording(false);
    
    // Auto-fill with a contextual answer based on the selected principle
    const answer = SIMULATED_ANSWERS[principleId % SIMULATED_ANSWERS.length];
    setAnswerText(answer);
    onShowAlert(
      "🎙️ Grabación Finalizada",
      "Hemos transcrito tu respuesta de voz simulada. Puedes editar el texto en el recuadro antes de enviarlo a Dinoa."
    );
  };

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60).toString().padStart(2, "0");
    const secs = (totalSecs % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const resetAnswer = () => {
    setAnswerText("");
    setIsRecording(false);
    setRecordingSeconds(0);
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
      recordingIntervalRef.current = null;
    }
  };

  return {
    answerText,
    setAnswerText,
    isRecording,
    recordingSeconds,
    startRecording,
    stopRecording,
    formatTime,
    resetAnswer,
  };
};
