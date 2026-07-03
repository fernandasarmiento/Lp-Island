/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LeadershipPrinciple, SavedInterviewReview } from "../types";
import { BarRaisersCave } from "../components/interview/BarRaisersCave";

interface InterviewScreenProps {
  principle: LeadershipPrinciple;
  userName: string;
  onClose: () => void;
  onComplete: (xpEarned: number, savedReview: SavedInterviewReview) => void;
  onShowAlert: (title: string, text: string) => void;
  mode: "amazon" | "educational";
}

export const InterviewScreen: React.FC<InterviewScreenProps> = ({
  principle,
  userName,
  onClose,
  onComplete,
  onShowAlert,
  mode,
}) => {
  return (
    <div id="interview-screen" className="animate-fade-in">
      <BarRaisersCave
        principle={principle}
        userName={userName}
        onClose={onClose}
        onComplete={onComplete}
        onShowAlert={onShowAlert}
        mode={mode}
      />
    </div>
  );
};
