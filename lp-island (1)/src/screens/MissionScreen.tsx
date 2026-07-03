/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LeadershipPrinciple } from "../types";
import { ScenarioQuest } from "../components/ScenarioQuest";

interface MissionScreenProps {
  principle: LeadershipPrinciple;
  onClose: () => void;
  onComplete: () => void;
  onShowAlert: (title: string, text: string) => void;
}

export const MissionScreen: React.FC<MissionScreenProps> = ({
  principle,
  onClose,
  onComplete,
  onShowAlert,
}) => {
  return (
    <div id="mission-screen" className="animate-fade-in">
      <ScenarioQuest
        principle={principle}
        onClose={onClose}
        onComplete={onComplete}
        onShowAlert={onShowAlert}
      />
    </div>
  );
};
