import React from "react";

interface DinoAvatarProps {
  worldId: string;
  className?: string;
}

export const DinoAvatar: React.FC<DinoAvatarProps> = ({ worldId, className }) => {
  const formattedWorldId = worldId.toString().padStart(2, "0");

  // Modern Flat, Minimalist, Cute Vector style (No glasses, extremely sweet Kawaii eyes, cute flat shapes)
  // Each dinosaur is built of clean geometric blocks, curves, beautiful flat colors, rosy cheeks, and heartwarming smiles.
  const renderDino = () => {
    switch (formattedWorldId) {
      case "01": // Luna (Parasaurolophus) - Pink & Purple
        return (
          <>
            {/* Parasaurolophus Crest (Sleek minimalist curved shape) */}
            <path d="M 32 38 C 24 15, 55 10, 52 32 Z" fill="#C084FC" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#F472B6" />
            {/* Cute Cheek Blush */}
            <circle cx="36" cy="58" r="6" fill="#FB7185" opacity="0.6" />
            <circle cx="64" cy="58" r="6" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes with double shiny glints */}
            <circle cx="38" cy="44" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="42" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="46" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="44" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="42" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="46" r="0.7" fill="#FFFFFF" />
            {/* Sweet curved little mouth */}
            <path d="M 46 52 Q 50 56 54 52" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Body/Torso Suit (Matching the reference's collar style) */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#C084FC" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
            <circle cx="50" cy="86" r="3" fill="#1E293B" />
          </>
        );

      case "02": // Rex (T-Rex) - Orange & Gold
        return (
          <>
            {/* Main Squircle Head */}
            <rect x="26" y="24" width="48" height="48" rx="16" fill="#FB923C" />
            {/* T-Rex Jaw Overlap */}
            <rect x="32" y="52" width="36" height="16" rx="6" fill="#E05A00" />
            {/* Cute cheeks */}
            <circle cx="34" cy="58" r="5" fill="#EF4444" opacity="0.5" />
            <circle cx="66" cy="58" r="5" fill="#EF4444" opacity="0.5" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="40" r="5.5" fill="#1E293B" />
            <circle cx="36.2" cy="38" r="2" fill="#FFFFFF" />
            <circle cx="39.8" cy="42" r="0.8" fill="#FFFFFF" />

            <circle cx="62" cy="40" r="5.5" fill="#1E293B" />
            <circle cx="60.2" cy="38" r="2" fill="#FFFFFF" />
            <circle cx="63.8" cy="42" r="0.8" fill="#FFFFFF" />
            {/* Cute Tiny Smile inside mouth */}
            <path d="M 45 54 Q 50 61 55 54" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Cute Tooth */}
            <polygon points="44,52 48,52 46,57" fill="#FFFFFF" />
            <polygon points="52,52 56,52 54,57" fill="#FFFFFF" />
            {/* Torso V-Neck Suit */}
            <path d="M 32 72 L 68 72 L 64 92 L 36 92 Z" fill="#D97706" />
            <polygon points="50,72 42,84 58,84" fill="#FFFFFF" />
            <circle cx="50" cy="88" r="3" fill="#1E293B" />
          </>
        );

      case "03": // Nova (Triceratops) - Green & White
        return (
          <>
            {/* Triceratops Frill Backplate (Large round polygon) */}
            <path d="M 20 40 Q 50 12 80 40 Z" fill="#22C55E" />
            {/* Left and Right Frill Spikes */}
            <circle cx="24" cy="36" r="4" fill="#F8FAFC" />
            <circle cx="36" cy="22" r="4" fill="#F8FAFC" />
            <circle cx="50" cy="16" r="4" fill="#F8FAFC" />
            <circle cx="64" cy="22" r="4" fill="#F8FAFC" />
            <circle cx="76" cy="36" r="4" fill="#F8FAFC" />
            {/* Main Squircle Head */}
            <rect x="28" y="32" width="44" height="44" rx="16" fill="#4ADE80" />
            {/* Horns */}
            <path d="M 34 32 L 28 16 L 38 26 Z" fill="#F8FAFC" />
            <path d="M 66 32 L 72 16 L 62 26 Z" fill="#F8FAFC" />
            {/* Cute Cheek Blush */}
            <circle cx="38" cy="62" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="62" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="46" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="44" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="48" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="46" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="44" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="48" r="0.7" fill="#FFFFFF" />
            {/* Little tiny nose horn */}
            <polygon points="50,56 50,48 46,52" fill="#F8FAFC" />
            {/* Sweet tiny smile */}
            <path d="M 46 58 Q 50 62 54 58" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Torso Suit */}
            <path d="M 32 76 L 68 76 L 62 92 L 38 92 Z" fill="#166534" />
            <polygon points="50,76 44,86 56,86" fill="#FFFFFF" />
          </>
        );

      case "04": // Spike (Ankylosaurus) - Blue & White spikes
        return (
          <>
            {/* Horn Spikes on Head */}
            <polygon points="28,28 20,20 34,26" fill="#F8FAFC" />
            <polygon points="72,28 80,20 66,26" fill="#F8FAFC" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#3B82F6" />
            {/* Spiky Cheek Protectors */}
            <polygon points="28,54 18,58 28,62" fill="#1D4ED8" />
            <polygon points="72,54 82,58 72,62" fill="#1D4ED8" />
            {/* Cute Cheek Blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 46 53 Q 50 57 54 53" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Body Torso */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#1E40AF" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
          </>
        );

      case "05": // Flash (Velociraptor) - Turquoise
        return (
          <>
            {/* Feather Crest */}
            <path d="M 28 28 Q 16 12 36 18 Z" fill="#FACC15" />
            <path d="M 32 24 Q 22 8 40 14 Z" fill="#FACC15" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#22D3EE" />
            {/* Cheek blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes - shiny & friendly */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Tiny happy curve smile */}
            <path d="M 46 52 Q 50 56 54 52" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Body Torso */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#0891B2" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
            <circle cx="50" cy="86" r="3" fill="#1E293B" />
          </>
        );

      case "06": // Bubbles (Brontosaurus) - Pale Pink
        return (
          <>
            {/* Long Neck Base (Rises up behind torso) */}
            <rect x="44" y="16" width="12" height="60" fill="#FBCFE8" />
            {/* Head Squircle */}
            <rect x="34" y="14" width="32" height="32" rx="10" fill="#FBCFE8" />
            {/* Cheek */}
            <circle cx="40" cy="34" r="3" fill="#FB7185" opacity="0.6" />
            <circle cx="60" cy="34" r="3" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="42" cy="25" r="3.5" fill="#1E293B" />
            <circle cx="41" cy="23.5" r="1.2" fill="#FFFFFF" />
            <circle cx="43" cy="26" r="0.5" fill="#FFFFFF" />

            <circle cx="58" cy="25" r="3.5" fill="#1E293B" />
            <circle cx="57" cy="23.5" r="1.2" fill="#FFFFFF" />
            <circle cx="59" cy="26" r="0.5" fill="#FFFFFF" />
            {/* Sweet tiny smile */}
            <path d="M 47 31 Q 50 33 53 31" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Cute spots on neck */}
            <circle cx="50" cy="46" r="3" fill="#C084FC" />
            <circle cx="50" cy="56" r="2.5" fill="#C084FC" />
            {/* Torso Suit */}
            <path d="M 30 72 L 70 72 L 64 92 L 36 92 Z" fill="#C084FC" />
            <polygon points="50,72 42,84 58,84" fill="#FFFFFF" />
          </>
        );

      case "07": // Stella (Stegosaurus) - Yellow & Orange
        return (
          <>
            {/* Stego Plates in background */}
            <circle cx="26" cy="32" r="10" fill="#FB923C" />
            <circle cx="50" cy="18" r="12" fill="#FB923C" />
            <circle cx="74" cy="32" r="10" fill="#FB923C" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#FDE047" />
            {/* Cheek Blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 46 52 Q 50 56 54 52" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Torso Suit */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#CA8A04" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
          </>
        );

      case "08": // Sky (Brachiosaurus) - Light Blue
        return (
          <>
            {/* Long Neck */}
            <rect x="44" y="16" width="12" height="60" fill="#7DD3FC" />
            {/* Head Squircle */}
            <rect x="34" y="14" width="32" height="32" rx="10" fill="#7DD3FC" />
            {/* Cheek */}
            <circle cx="40" cy="34" r="3" fill="#FB7185" opacity="0.6" />
            <circle cx="60" cy="34" r="3" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="42" cy="25" r="3.5" fill="#1E293B" />
            <circle cx="41" cy="23.5" r="1.2" fill="#FFFFFF" />
            <circle cx="43" cy="26" r="0.5" fill="#FFFFFF" />

            <circle cx="58" cy="25" r="3.5" fill="#1E293B" />
            <circle cx="57" cy="23.5" r="1.2" fill="#FFFFFF" />
            <circle cx="59" cy="26" r="0.5" fill="#FFFFFF" />
            {/* Tiny mouth */}
            <path d="M 47 31 Q 50 33 53 31" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Neck Spots */}
            <circle cx="50" cy="48" r="3" fill="#38BDF8" />
            <circle cx="50" cy="58" r="2.5" fill="#38BDF8" />
            {/* Torso Suit */}
            <path d="M 30 72 L 70 72 L 64 92 L 36 92 Z" fill="#0284C7" />
            <polygon points="50,72 42,84 58,84" fill="#FFFFFF" />
          </>
        );

      case "09": // Hunter (Velociraptor-2) - Green with stripes
        return (
          <>
            {/* Feather Crest */}
            <path d="M 28 28 Q 16 12 36 18 Z" fill="#15803D" />
            <path d="M 32 24 Q 22 8 40 14 Z" fill="#15803D" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#4ADE80" />
            {/* Stripes */}
            <path d="M 28 42 L 34 42" stroke="#166534" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 72 42 L 66 42" stroke="#166534" strokeWidth="3.5" strokeLinecap="round" />
            {/* Cheek blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 46 52 Q 50 56 54 52" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Torso */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#15803D" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
          </>
        );

      case "10": // Dusty (Ankylosaurus-2) - Warm Grey/Brown
        return (
          <>
            {/* Horn Spikes on Head */}
            <polygon points="28,28 20,20 34,26" fill="#78716C" />
            <polygon points="72,28 80,20 66,26" fill="#78716C" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#A8A29E" />
            {/* Blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 46 52 Q 50 60 54 52" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Body Torso */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#78716C" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
          </>
        );

      case "11": // Olive (Triceratops-2) - Olive Green
        return (
          <>
            {/* Triceratops Frill Backplate */}
            <path d="M 20 40 Q 50 12 80 40 Z" fill="#84CC16" />
            <circle cx="24" cy="36" r="4" fill="#F8FAFC" />
            <circle cx="36" cy="22" r="4" fill="#F8FAFC" />
            <circle cx="50" cy="16" r="4" fill="#F8FAFC" />
            <circle cx="64" cy="22" r="4" fill="#F8FAFC" />
            <circle cx="76" cy="36" r="4" fill="#F8FAFC" />
            {/* Main Squircle Head */}
            <rect x="28" y="32" width="44" height="44" rx="16" fill="#BEF264" />
            {/* Horns */}
            <path d="M 34 32 L 28 16 L 38 26 Z" fill="#F8FAFC" />
            <path d="M 66 32 L 72 16 L 62 26 Z" fill="#F8FAFC" />
            {/* Cheek Blush */}
            <circle cx="38" cy="62" r="4.5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="62" r="4.5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="46" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="44" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="48" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="46" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="44" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="48" r="0.7" fill="#FFFFFF" />
            {/* Sweet tiny smile */}
            <path d="M 46 58 Q 50 62 54 58" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Torso Suit */}
            <path d="M 32 76 L 68 76 L 62 92 L 38 92 Z" fill="#4F7A28" />
            <polygon points="50,76 44,86 56,86" fill="#FFFFFF" />
          </>
        );

      case "12": // Marina (Plesiosaurus) - Purple
        return (
          <>
            {/* Water Ripple Layer behind */}
            <ellipse cx="50" cy="80" rx="36" ry="10" fill="#E0F2FE" />
            {/* Elegant neck */}
            <path d="M 44 26 Q 40 55 50 76 Q 60 55 56 26 Z" fill="#C084FC" />
            {/* Head Squircle */}
            <rect x="36" y="16" width="28" height="28" rx="10" fill="#C084FC" />
            {/* Cheek blush */}
            <circle cx="39" cy="34" r="2.5" fill="#FB7185" opacity="0.6" />
            <circle cx="61" cy="34" r="2.5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="41" cy="25" r="3.2" fill="#1E293B" />
            <circle cx="39.8" cy="23.8" r="1.2" fill="#FFFFFF" />
            <circle cx="42.2" cy="26.2" r="0.5" fill="#FFFFFF" />

            <circle cx="59" cy="25" r="3.2" fill="#1E293B" />
            <circle cx="57.8" cy="23.8" r="1.2" fill="#FFFFFF" />
            <circle cx="60.2" cy="26.2" r="0.5" fill="#FFFFFF" />
            {/* Cute mouth */}
            <path d="M 47 31 Q 50 33 53 31" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Torso Suit */}
            <path d="M 32 74 L 68 74 L 62 92 L 38 92 Z" fill="#A855F7" />
            <polygon points="50,74 44,84 56,84" fill="#FFFFFF" />
          </>
        );

      case "13": // Rocky (Pachy) - Red & Pink Dome
        return (
          <>
            {/* Pachy Dome crown */}
            <ellipse cx="50" cy="28" rx="16" ry="12" fill="#FECDD3" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#F87171" />
            {/* Blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 46 52 Q 50 56 54 52" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Torso Suit */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#991B1B" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
          </>
        );

      case "14": // Horns (Carnotaurus) - Orange & Red horns
        return (
          <>
            {/* Bull-like Horns */}
            <polygon points="34,28 26,14 38,22" fill="#EF4444" />
            <polygon points="66,28 74,14 62,22" fill="#EF4444" />
            {/* Main Squircle Head */}
            <rect x="28" y="28" width="44" height="44" rx="16" fill="#FB923C" />
            {/* Blush */}
            <circle cx="38" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            <circle cx="62" cy="58" r="5" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="38" cy="43" r="5" fill="#1E293B" />
            <circle cx="36.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="39.5" cy="45" r="0.7" fill="#FFFFFF" />

            <circle cx="62" cy="43" r="5" fill="#1E293B" />
            <circle cx="60.5" cy="41" r="1.8" fill="#FFFFFF" />
            <circle cx="63.5" cy="45" r="0.7" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 46 52 Q 50 56 54 52" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Torso Suit */}
            <path d="M 32 72 L 68 72 L 62 90 L 38 90 Z" fill="#C2410C" />
            <polygon points="50,72 44,82 56,82" fill="#FFFFFF" />
          </>
        );

      case "15": // Leafy (Diplodocus) - Mint Green
        return (
          <>
            {/* Long Neck */}
            <rect x="44" y="16" width="12" height="60" fill="#A7F3D0" />
            {/* Head Squircle */}
            <rect x="34" y="14" width="32" height="32" rx="10" fill="#A7F3D0" />
            {/* Blush */}
            <circle cx="41" cy="34" r="3" fill="#FB7185" opacity="0.6" />
            <circle cx="59" cy="34" r="3" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="42" cy="25" r="3.5" fill="#1E293B" />
            <circle cx="41" cy="23.5" r="1.2" fill="#FFFFFF" />
            <circle cx="43" cy="26" r="0.5" fill="#FFFFFF" />

            <circle cx="58" cy="25" r="3.5" fill="#1E293B" />
            <circle cx="57" cy="23.5" r="1.2" fill="#FFFFFF" />
            <circle cx="59" cy="26" r="0.5" fill="#FFFFFF" />
            {/* Cute smile */}
            <path d="M 47 31 Q 50 33 53 31" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Neck Spots */}
            <circle cx="50" cy="48" r="3" fill="#34D399" />
            <circle cx="50" cy="58" r="2.5" fill="#34D399" />
            {/* Torso Suit */}
            <path d="M 30 72 L 70 72 L 64 92 L 36 92 Z" fill="#047857" />
            <polygon points="50,72 42,84 58,84" fill="#FFFFFF" />
          </>
        );

      case "16": // Titan (Argentinosaurus) - Colossal Blue
        return (
          <>
            {/* Huge Neck */}
            <rect x="42" y="14" width="16" height="62" fill="#60A5FA" />
            {/* Head Squircle */}
            <rect x="34" y="10" width="32" height="32" rx="10" fill="#60A5FA" />
            {/* Blush */}
            <circle cx="41" cy="30" r="3" fill="#FB7185" opacity="0.6" />
            <circle cx="59" cy="30" r="3" fill="#FB7185" opacity="0.6" />
            {/* Extremely Cute Kawaii Eyes */}
            <circle cx="42" cy="21" r="3.5" fill="#1E293B" />
            <circle cx="41" cy="19.5" r="1.2" fill="#FFFFFF" />
            <circle cx="43" cy="22.2" r="0.5" fill="#FFFFFF" />

            <circle cx="58" cy="21" r="3.5" fill="#1E293B" />
            <circle cx="57" cy="19.5" r="1.2" fill="#FFFFFF" />
            <circle cx="59" cy="22.2" r="0.5" fill="#FFFFFF" />
            {/* Cute smile */}
            <path d="M 47 27 Q 50 29 53 27" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Neck spots */}
            <circle cx="50" cy="42" r="3.5" fill="#1D4ED8" />
            <circle cx="50" cy="54" r="3" fill="#1D4ED8" />
            {/* Torso Suit */}
            <path d="M 28 72 L 72 72 L 66 94 L 34 94 Z" fill="#1D4ED8" />
            <polygon points="50,72 40,86 60,86" fill="#FFFFFF" />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={
        className ||
        "w-16 h-16 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-sm select-none overflow-hidden"
      }
    >
      <svg viewBox="0 0 100 100" className="w-full h-full select-none pointer-events-none">
        {/* Soft shadow at the bottom to ground the character, matching the reference style */}
        <ellipse cx="50" cy="94" rx="28" ry="4" fill="#E2E8F0" opacity="0.8" />
        {renderDino()}
      </svg>
    </div>
  );
};
