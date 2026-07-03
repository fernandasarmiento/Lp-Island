/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LeadershipPrinciple } from "../types";
import { ConceptLesson } from "../components/lessons/ConceptLesson";

interface LessonScreenProps {
  principle: LeadershipPrinciple;
  onClose: () => void;
  onComplete: () => void;
}

export const LessonScreen: React.FC<LessonScreenProps> = ({
  principle,
  onClose,
  onComplete,
}) => {
  return (
    <div id="lesson-screen" className="animate-fade-in">
      <ConceptLesson
        principle={principle}
        onClose={onClose}
        onComplete={onComplete}
      />
    </div>
  );
};
