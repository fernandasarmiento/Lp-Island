/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface DinoSVGProps {
  type: string;
  color: string;
  className?: string;
  size?: number;
}

export const DinoSVG: React.FC<DinoSVGProps> = ({
  type,
  color,
  className = "",
  size = 120,
}) => {
  const style = { width: size, height: size };

  switch (type) {
    case "rex":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-rex">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="30" y="30" width="50" height="50" rx="16" fill={color} />
          <rect x="55" y="55" width="40" height="25" rx="10" fill={color} />
          <rect x="40" y="50" width="25" height="25" rx="8" fill="#FFF2CC" />
          <rect x="75" y="55" width="12" height="15" rx="3" fill={color} />
          <polygon points="65,65 69,60 73,65" fill="#FFFFFF" />
          <polygon points="73,65 77,60 81,65" fill="#FFFFFF" />
          <circle cx="52" cy="46" r="6" fill="#2C4059" />
          <circle cx="50" cy="44" r="2" fill="#FFFFFF" />
          <circle cx="52" cy="46" r="10" fill="none" stroke="#625E51" strokeWidth="2.5" />
          <line x1="62" y1="46" x2="68" y2="46" stroke="#625E51" strokeWidth="2.5" />
          <polygon points="32,30 38,16 44,30" fill="#FFD8BE" />
          <polygon points="46,30 52,16 58,30" fill="#FFD8BE" />
          <rect x="70" y="65" width="10" height="8" rx="2" fill={color} />
          <rect x="62" y="70" width="24" height="12" rx="3" fill="#A9DCE3" stroke="#2C4059" strokeWidth="1.5" />
          <line x1="65" y1="76" x2="83" y2="76" stroke="#2C4059" strokeWidth="1" strokeDasharray="2" />
        </svg>
      );

    case "tricy":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-tricy">
          <ellipse cx="60" cy="110" rx="42" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="45" width="65" height="40" rx="20" fill={color} />
          <path d="M 75,55 C 95,35 90,15 75,10 C 60,15 65,35 75,55 Z" fill="#FFE3E3" />
          <circle cx="85" cy="25" r="5" fill="#FFD8BE" />
          <circle cx="75" cy="12" r="5" fill="#FFD8BE" />
          <circle cx="65" cy="20" r="5" fill="#FFD8BE" />
          <rect x="65" y="40" width="30" height="30" rx="10" fill={color} />
          <polygon points="85,42 102,30 90,48" fill="#ECE5D8" />
          <polygon points="75,38 88,20 80,42" fill="#ECE5D8" />
          <polygon points="93,52 102,48 94,58" fill="#ECE5D8" />
          <circle cx="78" cy="50" r="5" fill="#2C4059" />
          <circle cx="76" cy="48" r="1.5" fill="#FFFFFF" />
          <path d="M 35,55 C 30,45 15,45 15,60 C 15,75 35,90 35,90 C 35,90 55,75 55,60 C 55,45 40,45 35,55 Z" fill="#FFD54F" />
        </svg>
      );

    case "ptery":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-ptery">
          <ellipse cx="60" cy="110" rx="35" ry="6" fill="rgba(92, 64, 51, 0.15)" />
          <path d="M 20,45 Q 45,15 55,40 Z" fill="#FFF2CC" />
          <path d="M 100,45 Q 75,15 65,40 Z" fill="#FFF2CC" />
          <rect x="40" y="35" width="40" height="40" rx="14" fill={color} />
          <rect x="50" y="42" width="20" height="25" rx="6" fill="#FFF9E7" />
          <rect x="45" y="15" width="30" height="25" rx="8" fill={color} />
          <circle cx="55" cy="25" r="4.5" fill="#2C4059" />
          <polygon points="68,20 95,28 68,32" fill="#FFA45C" />
          <path d="M 50,75 L 50,105" stroke="#2C4059" strokeWidth="2" strokeDasharray="3" />
          <circle cx="50" cy="105" r="5" fill="#7A776E" />
          <circle cx="60" cy="8" r="6" fill="#FFF2CC" />
          <line x1="60" y1="14" x2="60" y2="15" stroke="#2C4059" strokeWidth="2" />
        </svg>
      );

    case "stegy_grad":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-stegy">
          <ellipse cx="60" cy="110" rx="44" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="20" y="45" width="65" height="40" rx="20" fill={color} />
          <rect x="30" y="55" width="45" height="25" rx="10" fill="#E2F0D9" />
          <polygon points="30,45 38,25 46,45" fill="#FFC7C7" />
          <polygon points="48,45 56,22 64,45" fill="#FFE4C4" />
          <polygon points="66,45 74,25 82,45" fill="#C6F1E6" />
          <rect x="75" y="50" width="22" height="22" rx="6" fill={color} />
          <circle cx="83" cy="58" r="4" fill="#2C4059" />
          <polygon points="70,38 92,38 88,44 74,44" fill="#2C4059" />
          <rect x="78" y="44" width="6" height="6" fill="#2C4059" />
          <path d="M 88,41 L 94,48" stroke="#FFD54F" strokeWidth="1.5" />
          <rect x="10" y="65" width="18" height="22" rx="3" fill="#964736" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="14" y="68" width="10" height="16" fill="#FFFFFF" />
        </svg>
      );

    case "para_curious":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-para">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="40" width="50" height="45" rx="16" fill={color} />
          <path d="M 60,30 Q 35,0 30,10" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
          <rect x="52" y="22" width="24" height="24" rx="6" fill={color} />
          <circle cx="60" cy="30" r="4" fill="#2C4059" />
          <rect x="15" y="46" width="12" height="22" rx="4" fill="#964736" />
          <rect x="13" y="52" width="16" height="5" rx="1" fill="#FFD8BE" />
          <circle cx="78" cy="64" r="10" fill="none" stroke="#2C4059" strokeWidth="2.5" />
          <line x1="85" y1="71" x2="95" y2="81" stroke="#2C4059" strokeWidth="3" strokeLinecap="round" />
          <circle cx="85" cy="95" r="6" fill="#FFF2CC" />
          <circle cx="85" cy="95" r="3" fill="#FFD54F" />
        </svg>
      );

    case "pink_teacher":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-diplo">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="45" width="55" height="35" rx="15" fill={color} />
          <rect x="62" y="18" width="14" height="40" rx="5" fill={color} />
          <rect x="62" y="12" width="22" height="15" rx="5" fill={color} />
          <circle cx="72" cy="18" r="3.5" fill="#2C4059" />
          <line x1="28" y1="48" x2="62" y2="72" stroke="#FFF2CC" strokeWidth="8" strokeLinecap="round" />
          <text x="32" y="62" fill="#964736" fontSize="5" fontWeight="bold">TEACHER</text>
          <rect x="92" y="95" width="3" height="10" fill="#77BE66" />
          <path d="M93,95 Q100,90 97,93 Q85,90 93,95" fill="#77BE66" />
          <rect x="80" y="65" width="14" height="10" rx="3" fill="#FFD54F" />
          <line x1="94" y1="68" x2="100" y2="74" stroke="#FFD54F" strokeWidth="3" />
        </svg>
      );

    case "pachy_standards":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-pachy">
          <ellipse cx="60" cy="110" rx="38" ry="7" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="30" y="40" width="48" height="42" rx="15" fill={color} />
          <rect x="55" y="24" width="24" height="24" rx="8" fill={color} />
          <circle cx="67" cy="20" r="10" fill="#FFFFFF" />
          <circle cx="63" cy="28" r="4" fill="#2C4059" />
          <rect x="55" y="65" width="35" height="7" rx="2" fill="#BEE9E8" stroke="#2C4059" strokeWidth="1.5" />
          <line x1="62" y1="65" x2="62" y2="72" stroke="#2C4059" strokeWidth="1" />
          <line x1="72" y1="65" x2="72" y2="72" stroke="#2C4059" strokeWidth="1" />
          <line x1="82" y1="65" x2="82" y2="72" stroke="#2C4059" strokeWidth="1" />
          <circle cx="72" cy="68" r="1.5" fill="#FF758F" />
        </svg>
      );

    case "bronto_star":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-bronto">
          <ellipse cx="60" cy="110" rx="44" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="55" width="60" height="35" rx="16" fill={color} />
          <circle cx="35" cy="65" r="1.5" fill="#FFFFFF" />
          <circle cx="45" cy="70" r="1.5" fill="#FFFFFF" />
          <circle cx="55" cy="62" r="1.5" fill="#FFFFFF" />
          <line x1="35" y1="65" x2="45" y2="70" stroke="rgba(255,255,255,0.4)" strokeWidth="0.75" />
          <line x1="45" y1="70" x2="55" y2="62" stroke="rgba(255,255,255,0.4)" strokeWidth="0.75" />
          <rect x="62" y="22" width="14" height="40" rx="6" fill={color} />
          <rect x="62" y="15" width="24" height="15" rx="5" fill={color} />
          <circle cx="72" cy="21" r="3" fill="#2C4059" />
          <rect x="74" y="12" width="14" height="6" rx="1" fill="#964736" />
          <circle cx="88" cy="15" r="2.5" fill="#BEE9E8" />
        </svg>
      );

    case "velo_action":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-velo">
          <ellipse cx="60" cy="110" rx="42" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <path d="M 25,55 Q 5,65 10,45" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
          <rect x="25" y="40" width="50" height="28" rx="10" fill={color} />
          <rect x="52" y="25" width="30" height="22" rx="6" fill={color} />
          <circle cx="65" cy="33" r="4.5" fill="#2C4059" />
          <circle cx="63" cy="31" r="1" fill="#FFFFFF" />
          <rect x="32" y="68" width="15" height="10" rx="3" fill="#BF533B" />
          <line x1="39" y1="63" x2="39" y2="68" stroke="#2C4059" strokeWidth="2.5" />
          <rect x="55" y="68" width="15" height="10" rx="3" fill="#BF533B" />
          <line x1="62" y1="63" x2="62" y2="68" stroke="#2C4059" strokeWidth="2.5" />
          <line x1="12" y1="35" x2="2" y2="35" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="42" x2="6" y2="42" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "anky_frugal":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-anky">
          <ellipse cx="60" cy="110" rx="42" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="20" y="45" width="60" height="35" rx="16" fill={color} />
          <rect x="35" y="48" width="15" height="15" rx="3" fill="#FFD54F" stroke="#2C4059" strokeWidth="1" />
          <line x1="42" y1="48" x2="42" y2="63" stroke="#964736" strokeDasharray="2" />
          <path d="M22,62 L4,62" stroke={color} strokeWidth="7" strokeLinecap="round" />
          <circle cx="4" cy="62" r="8" fill="#FF758F" />
          <rect x="75" y="50" width="18" height="18" rx="5" fill={color} />
          <circle cx="81" cy="56" r="3.5" fill="#2C4059" />
          <rect x="72" y="70" width="14" height="4" fill="#7A776E" />
          <circle cx="86" cy="72" r="3.5" fill="#7A776E" />
        </svg>
      );

    case "trust_heart":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-coryth">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="40" width="50" height="35" rx="14" fill={color} />
          <rect x="55" y="24" width="20" height="22" rx="6" fill={color} />
          <path d="M 55,24 Q 65,4 75,24 Z" fill="#FF758F" />
          <circle cx="62" cy="30" r="3.5" fill="#2C4059" />
          <rect x="68" y="55" width="18" height="18" rx="4" fill="#ECE5D8" stroke="#2C4059" strokeWidth="1.5" />
          <path d="M 77,60 Q 72,55 68,60 Q 72,68 77,71 Q 82,68 86,60 Z" fill="#FF758F" />
        </svg>
      );

    case "dive_deep":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-raptor">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="45" width="48" height="35" rx="14" fill={color} />
          <rect x="55" y="25" width="22" height="22" rx="6" fill={color} />
          <circle cx="62" cy="31" r="3.5" fill="#2C4059" />
          <path d="M 52,25 Q 66,10 80,25 Z" fill="#FFD54F" />
          <polygon points="76,18 105,8 105,28" fill="rgba(255, 213, 79, 0.25)" />
          <circle cx="76" cy="18" r="3" fill="#FFFFFF" />
          <rect x="42" y="65" width="5" height="25" rx="1" fill="#964736" />
          <path d="M 32,70 Q 44.5,62 57,70" fill="none" stroke="#7A776E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case "backbone":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-kentro">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="20" y="42" width="58" height="35" rx="15" fill={color} />
          <polygon points="28,42 22,12 34,42" fill="#FFA45C" />
          <polygon points="44,42 40,6 48,42" fill="#FFA45C" />
          <polygon points="60,42 58,12 64,42" fill="#FFA45C" />
          <rect x="72" y="48" width="18" height="18" rx="5" fill={color} />
          <circle cx="78" cy="54" r="3.5" fill="#2C4059" />
          <rect x="80" y="58" width="16" height="24" rx="4" fill="#964736" stroke="#2C4059" strokeWidth="2" />
          <line x1="88" y1="58" x2="88" y2="82" stroke="#2C4059" strokeWidth="2" />
        </svg>
      );

    case "deliver":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-carnot">
          <ellipse cx="60" cy="110" rx="40" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="40" width="50" height="35" rx="14" fill={color} />
          <rect x="54" y="24" width="22" height="22" rx="6" fill={color} />
          <circle cx="62" cy="30" r="3.5" fill="#2C4059" />
          <polygon points="56,24 60,16 64,24" fill="#FFA45C" />
          <rect x="42" y="62" width="18" height="15" rx="3" fill="#BF533B" />
          <line x1="51" y1="66" x2="51" y2="72" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="48" y1="69" x2="54" y2="69" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case "employer":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-maias">
          <ellipse cx="60" cy="110" rx="42" ry="8" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="45" width="55" height="38" rx="16" fill={color} />
          <rect x="20" y="78" width="40" height="12" rx="4" fill="#E8D2A6" />
          <ellipse cx="30" cy="76" rx="6" ry="8" fill="#FFFFFF" />
          <ellipse cx="40" cy="75" rx="6" ry="8" fill="#FFF2CC" />
          <ellipse cx="50" cy="76" rx="6" ry="8" fill="#FFF9E7" />
          <rect x="62" y="24" width="20" height="22" rx="6" fill={color} />
          <circle cx="68" cy="31" r="3.5" fill="#2C4059" />
        </svg>
      );

    case "broad":
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-titan">
          <ellipse cx="60" cy="110" rx="46" ry="9" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="25" y="50" width="65" height="42" rx="18" fill={color} />
          <rect x="40" y="65" width="35" height="25" fill="#FFF9E7" opacity="0.1" />
          <rect x="68" y="16" width="16" height="42" rx="6" fill={color} />
          <rect x="68" y="10" width="24" height="15" rx="5" fill={color} />
          <circle cx="76" cy="16" r="3.5" fill="#2C4059" />
          <circle cx="102" cy="98" r="3.5" fill="#BEE9E8" />
          <rect x="101" y="100" width="1.5" height="10" fill="#77BE66" />
        </svg>
      );

    case "dinoa_recruiter":
    default:
      return (
        <svg viewBox="0 0 120 120" style={style} className={className} id="dino-dinoa">
          <ellipse cx="60" cy="110" rx="38" ry="7" fill="rgba(92, 64, 51, 0.15)" />
          <rect x="30" y="30" width="60" height="60" rx="22" fill="#77BE66" />
          <path d="M 35,90 L 85,90 L 80,68 L 40,68 Z" fill="#5D9C97" />
          <polygon points="52,68 68,68 60,78" fill="#FFFFFF" />
          <polygon points="60,72 54,78 66,78" fill="#FF758F" />
          <circle cx="60" cy="72" r="3" fill="#2C4059" />
          <circle cx="48" cy="48" r="6" fill="#2C4059" />
          <circle cx="72" cy="48" r="6" fill="#2C4059" />
          <rect x="40" y="41" width="16" height="14" rx="4" fill="none" stroke="#2C4059" strokeWidth="2" />
          <rect x="64" y="41" width="16" height="14" rx="4" fill="none" stroke="#2C4059" strokeWidth="2" />
          <line x1="56" y1="48" x2="64" y2="48" stroke="#2C4059" strokeWidth="2" />
        </svg>
      );
  }
};
