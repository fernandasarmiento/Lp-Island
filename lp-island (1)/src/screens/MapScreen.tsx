/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { UserProgress } from "../types";
import { EcosystemMap } from "../components/map/EcosystemMap";

interface MapScreenProps {
  progress: UserProgress;
  onSelectWorld: (id: number) => void;
  onSelectDay: (day: string) => void;
  onShowAlert: (title: string, text: string) => void;
  onToggleMode: (mode: "amazon" | "educational") => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({
  progress,
  onSelectWorld,
  onSelectDay,
  onShowAlert,
  onToggleMode,
}) => {
  return (
    <div id="map-screen" className="animate-fade-in">
      <EcosystemMap
        progress={progress}
        onSelectWorld={onSelectWorld}
        onSelectDay={onSelectDay}
        onShowAlert={onShowAlert}
        onToggleMode={onToggleMode}
      />
    </div>
  );
};
