
"use client";

import { useEffect, useState, memo } from "react";
import { Lightbulb } from "lucide-react";
import "./ChristmasTheme.css";

/* =========================================
   SNOW PARTICLES
========================================= */

const SNOWFLAKES = Array.from(
  { length: 36 },
  (_, i) => ({
    left: `${(i * 37 + 7) % 100}%`,
    size: `${12 + (i % 5) * 6}px`,
    duration: `${8 + (i % 8) * 1.5}s`,
    delay: `-${i * 1.4}s`,
  })
);

const CHARACTERS = [
  "🎅🏻",
  "🎅🏻",
  "🎅🏻",
  "🎅🏻",
  "🎁",
  "⛄",
];

/* =========================================
   SANTA CLAUS ILLUSTRATION
========================================= */

const SantaCharacter = memo(function SantaCharacter() {
  return (
    <svg
      viewBox="0 0 180 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Boots */}
      <rect x="47" y="183" width="35" height="25"
        rx="9" fill="#18332d" />

      <rect x="98" y="183" width="35" height="25"
        rx="9" fill="#18332d" />

      {/* Body */}
      <ellipse cx="90" cy="143" rx="55" ry="50"
        fill="#c92332" />

      {/* Coat bottom */}
      <rect x="40" y="171" width="100" height="15"
        rx="7" fill="#fff7e8" />

      {/* Belt */}
      <rect x="36" y="144" width="108" height="17"
        rx="6" fill="#203b33" />

      <rect x="77" y="140" width="26" height="25"
        rx="4" fill="#e9b94e" />

      <rect x="83" y="146" width="14" height="13"
        rx="2" fill="#203b33" />

      {/* Waving arm */}
      <g className="santa-wave-arm">
        <path
          d="M48 119 Q16 105 20 71"
          fill="none"
          stroke="#c92332"
          strokeWidth="24"
          strokeLinecap="round"
        />

        <circle cx="20" cy="67" r="13"
          fill="#fff7e8" />

        <circle cx="19" cy="55" r="12"
          fill="#f3c2a0" />
      </g>

      {/* Right arm */}
      <path
        d="M133 120 Q155 132 156 150"
        stroke="#c92332"
        strokeWidth="23"
        strokeLinecap="round"
        fill="none"
      />

      <circle cx="156" cy="151" r="12"
        fill="#fff7e8" />

      <circle cx="160" cy="160" r="10"
        fill="#f3c2a0" />

      {/* Face */}
      <circle cx="90" cy="72" r="39"
        fill="#f4c19b" />

      {/* Ears */}
      <circle cx="51" cy="75" r="8"
        fill="#efb18e" />

      <circle cx="129" cy="75" r="8"
        fill="#efb18e" />

      {/* Beard */}
      <path
        d="M53 77
           Q40 109 69 128
           Q90 150 111 128
           Q140 108 127 77
           Q110 93 90 86
           Q70 94 53 77Z"
        fill="#fffdf4"
        stroke="#e7e2d4"
        strokeWidth="1.5"
      />

      {/* Beard detail */}
      <path
        d="M67 104 Q67 121 85 133
           M111 104 Q111 122 96 134"
        stroke="#e5ded0"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <ellipse cx="77" cy="70" rx="3" ry="5"
        fill="#29382f" />

      <ellipse cx="104" cy="70" rx="3" ry="5"
        fill="#29382f" />

      {/* Eyebrows */}
      <path
        d="M69 61 Q77 56 83 61
           M97 61 Q105 56 112 61"
        stroke="#fffdf4"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cheeks */}
      <circle cx="65" cy="81" r="7"
        fill="#ec9686" opacity=".7" />

      <circle cx="115" cy="81" r="7"
        fill="#ec9686" opacity=".7" />

      {/* Nose */}
      <ellipse cx="91" cy="81" rx="9" ry="7"
        fill="#df9177" />

      {/* Moustache */}
      <path
        d="M90 87 Q77 78 65 92
           Q79 102 90 91
           Q102 102 116 92
           Q104 78 90 87"
        fill="#ffffff"
      />

      {/* Santa hat */}
      <path
        d="M49 53
           Q44 8 91 9
           Q126 6 151 42
           L124 57 Z"
        fill="#c92332"
      />

      <rect x="45" y="43" width="87" height="18"
        rx="9" fill="#fff7e8" />

      <circle cx="151" cy="42" r="13"
        fill="#fffdf4" />
    </svg>
  );
});

/* =========================================
   FLYING SANTA SLEIGH
========================================= */

const SantaSleigh = memo(function SantaSleigh() {
  return (
    <svg
      viewBox="0 0 480 155"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Sleigh */}
      <path
        d="M12 76 H142
           Q168 76 155 100
           Q135 117 45 108Z"
        fill="#b91c2c"
        stroke="#eac16c"
        strokeWidth="4"
      />

      <path
        d="M20 126 H151
           Q176 126 176 108"
        fill="none"
        stroke="#d4a74e"
        strokeWidth="6"
        strokeLinecap="round"
      />

      <path
        d="M42 106 L34 126
           M129 106 L137 126"
        stroke="#d4a74e"
        strokeWidth="5"
      />

      {/* Gift boxes */}
      {[
        [18, 49, "#087f5b"],
        [46, 39, "#d4a74e"],
        [75, 53, "#9f1c32"],
      ].map(([x, y, color], i) => (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width="28"
            height="30"
            rx="3"
            fill={color}
          />

          <path
            d={`M${x + 14} ${y} v30
                M${x} ${y + 12} h28`}
            stroke="#f8e1a3"
            strokeWidth="4"
          />
        </g>
      ))}

      {/* Santa */}
      <ellipse cx="125" cy="72"
        rx="25" ry="28" fill="#c62828" />

      <circle cx="125" cy="37"
        r="18" fill="#f5c39f" />

      <path
        d="M108 36
           Q97 61 125 66
           Q151 60 142 36"
        fill="#ffffff"
      />

      <path
        d="M107 32 Q109 1 139 13
           L150 29Z"
        fill="#dc2626"
      />

      <rect x="103" y="27" width="41"
        height="10" rx="5" fill="#ffffff" />

      <circle cx="150" cy="27"
        r="7" fill="#ffffff" />

      <circle cx="120" cy="38"
        r="2" fill="#222" />

      <circle cx="132" cy="38"
        r="2" fill="#222" />

      <circle cx="126" cy="45"
        r="4" fill="#e7a184" />

      <path
        d="M143 59 L165 73"
        stroke="#c62828"
        strokeWidth="15"
        strokeLinecap="round"
      />

      <circle cx="166" cy="74"
        r="7" fill="#ffffff" />

      {/* Golden reins */}
      <path
        d="M166 74 Q280 105 449 46"
        fill="none"
        stroke="#d4a74e"
        strokeWidth="2.5"
      />

      {/* Three reindeer */}
      {[188, 280, 372].map((x, i) => (
        <g
          key={x}
          transform={`translate(${x}, ${-i * 5})`}
        >
          {/* Body */}
          <ellipse cx="28" cy="72"
            rx="27" ry="15" fill="#a66b3f" />

          {/* Neck */}
          <path
            d="M45 66 L51 41"
            stroke="#a66b3f"
            strokeWidth="15"
          />

          {/* Head */}
          <ellipse cx="58" cy="37"
            rx="15" ry="11" fill="#b98250" />

          {/* Nose */}
          <circle
            cx="72"
            cy="38"
            r="5"
            fill={i === 2 ? "#ef263a" : "#513022"}
          />

          <circle cx="59" cy="34"
            r="2.5" fill="#222" />

          {/* Antlers */}
          <path
            d="M51 29 L45 8
               M48 20 L35 12
               M59 28 L66 7
               M64 19 L76 11"
            stroke="#6d482d"
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Legs */}
          <path
            d="M12 83 L1 104 L-7 99
               M23 84 L39 103
               M42 82 L56 94 L65 83"
            fill="none"
            stroke="#8b5734"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Harness */}
          <path
            d="M46 48 L57 55"
            stroke="#be252c"
            strokeWidth="6"
          />

          <circle cx="52" cy="57"
            r="4" fill="#ffd166" />

          {/* Tail */}
          <path
            d="M3 68 L-8 59"
            stroke="#865231"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
});

/* =========================================
   PREMIUM SNOWMAN
========================================= */

const SnowmanCharacter = memo(function SnowmanCharacter() {
  return (
    <svg
      viewBox="0 0 180 220"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="90" cy="207"
        rx="58" ry="9" fill="#83aabd" opacity=".25" />

      {/* Snow body */}
      <circle cx="90" cy="161" r="48"
        fill="#edf8ff" stroke="#b9d5e7"
        strokeWidth="2" />

      <circle cx="90" cy="104" r="35"
        fill="#ffffff" stroke="#d5e7f0"
        strokeWidth="2" />

      <circle cx="90" cy="59" r="32"
        fill="#ffffff" stroke="#d5e7f0"
        strokeWidth="2" />

      {/* Buttons */}
      {[125, 147, 169].map((y) => (
        <circle key={y} cx="90" cy={y}
          r="5" fill="#263746" />
      ))}

      {/* Arms */}
      <g className="snowman-wave-arm">
        <path
          d="M58 120 L24 88
             M25 89 L14 70
             M25 89 L7 86
             M25 89 L32 68"
          stroke="#91613a"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <path
        d="M122 120 L153 88
           M152 89 L144 70
           M152 89 L171 77
           M152 89 L170 96"
        stroke="#91613a"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes */}
      <circle cx="78" cy="53" r="4.5"
        fill="#203040" />

      <circle cx="103" cy="53" r="4.5"
        fill="#203040" />

      {/* Carrot nose */}
      <path
        d="M88 63 L129 71 L89 77Z"
        fill="#ef8b22"
      />

      {/* Smile */}
      <path
        d="M73 77 Q88 94 107 79"
        stroke="#354958"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Cheeks */}
      <circle cx="68" cy="68" r="6"
        fill="#f6b4b5" opacity=".6" />

      {/* Red scarf */}
      <path
        d="M58 89 Q90 106 123 89
           L124 108 Q90 121 56 107Z"
        fill="#bf2434"
      />

      <path
        d="M111 105 Q139 120 135 156
           L115 160 Q120 129 99 113Z"
        fill="#d93442"
      />

      {/* Santa cap */}
      <path
        d="M58 39 Q49 1 88 4
           Q122 2 142 35
           L119 45Z"
        fill="#c92332"
      />

      <rect x="54" y="30" width="72"
        height="16" rx="8" fill="#ffffff" />

      <circle cx="142" cy="35"
        r="11" fill="#ffffff" />
    </svg>
  );
});

/* =========================================
   CHRISTMAS TREE
========================================= */

const ChristmasTree = memo(function ChristmasTree() {
  return (
    <svg viewBox="0 0 170 210" aria-hidden="true">
      <rect x="73" y="168" width="20" height="28"
        rx="3" fill="#7c5134" />

      <path
        d="M83 20 L30 91 H52
           L14 137 H42
           L2 178 H164
           L125 137 H150
           L113 91 H137Z"
        fill="#075e50"
      />

      <path
        d="M83 38 L45 88
           M83 88 L35 136
           M83 131 L25 175"
        stroke="#e5f3ed"
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".8"
      />

      <path
        d="M83 0 L89 13 L104 15
           L93 25 L96 40
           L83 33 L70 40
           L73 25 L62 15
           L77 13Z"
        fill="#e9b94e"
      />

      {[
        [70, 69],
        [101, 84],
        [47, 123],
        [115, 128],
        [75, 148],
        [125, 162],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="6"
          fill={i % 2 ? "#e9b94e" : "#d32e3f"}
        />
      ))}

      {/* Gifts */}
      <rect x="10" y="174" width="38"
        height="31" rx="3" fill="#c92332" />

      <path d="M29 174 V205 M10 185 H48"
        stroke="#f9d879" strokeWidth="5" />

      <rect x="115" y="179" width="35"
        height="26" rx="3" fill="#d4ad61" />

      <path d="M132 179 V205 M115 189 H150"
        stroke="#fff4d7" strokeWidth="4" />
    </svg>
  );
});

/* =========================================
   MEMOISED SNOWFALL
========================================= */

const Snowfall = memo(function Snowfall() {
  return (
    <div className="christmas-snow">
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="christmas-snowflake"
          style={{
            "--snow-left": flake.left,
            "--snow-size": flake.size,
            "--snow-duration": flake.duration,
            "--snow-delay": flake.delay,
          }}
        />
      ))}
    </div>
  );
});

/* =========================================
   MAIN CHRISTMAS THEME
========================================= */

export default function ChristmasTheme() {
  const [mode, setMode] = useState("day");
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [surprise, setSurprise] = useState(null);

  /* Restore saved mode */

  useEffect(() => {
    try {
      const savedMode = localStorage.getItem(
        "christmas-mode"
      );

      setMode(
        savedMode === "night" || savedMode === "day"
          ? savedMode
          : window.matchMedia(
              "(prefers-color-scheme: dark)"
            ).matches
            ? "night"
            : "day"
      );
    } catch {
      setMode("day");
    }

    setReady(true);
  }, []);

  /* Apply global theme */

  useEffect(() => {
    if (!ready) return;

    const root = document.documentElement;

    root.dataset.christmas = "on";
    root.dataset.christmasMode = mode;

    try {
      localStorage.setItem("christmas-mode", mode);
    } catch {}

    return () => {
      delete root.dataset.christmas;
      delete root.dataset.christmasMode;
    };
  }, [ready, mode]);

  /* Pause when browser tab is inactive */

  useEffect(() => {
    const handleVisibility = () => {
      setPaused(document.hidden);
    };

    handleVisibility();

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  /* Random Santa surprise */

  useEffect(() => {
    if (!ready || paused) {
      setSurprise(null);
      return;
    }

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let showTimer;
    let hideTimer;

    const scheduleSurprise = (first = false) => {
      if (motion.matches || document.hidden) return;

      const delay = first
        ? 1500
        : 4000 + Math.random() * 4000;

      showTimer = setTimeout(() => {
        if (document.hidden || motion.matches) return;

        const emoji = first
          ? "🎅🏻"
          : CHARACTERS[
              Math.floor(Math.random() * CHARACTERS.length)
            ];

        setSurprise({
          id: Date.now(),
          emoji,
          left: 15 + Math.random() * 65,
          top: 22 + Math.random() * 45,
        });

        hideTimer = setTimeout(() => {
          setSurprise(null);
          scheduleSurprise();
        }, 4500);
      }, delay);
    };

    const handleMotionChange = () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      setSurprise(null);

      if (!motion.matches) {
        scheduleSurprise(true);
      }
    };

    scheduleSurprise(true);

    motion.addEventListener("change", handleMotionChange);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);

      motion.removeEventListener(
        "change",
        handleMotionChange
      );
    };
  }, [ready, paused]);

  if (!ready) return null;

  return (
    <>
      <div
        className={`christmas-overlay ${
          paused ? "christmas-paused" : ""
        }`}
        aria-hidden="true"
      >
        {/* Christmas lights */}
        <div className="christmas-lights" />

        {/* Falling snow */}
        <Snowfall />

        {/* Flying Santa with sleigh */}
        <div className="christmas-santa">
          <SantaSleigh />
        </div>

        {/* Random large Santa popup */}
        {surprise && (
          <div
            key={surprise.id}
            className="christmas-surprise"
            style={{
              left: `${surprise.left}%`,
              top: `${surprise.top}%`,
            }}
          >
            <div className="christmas-surprise-character">
              {surprise.emoji === "🎅🏻" ? (
                <SantaCharacter />
              ) : (
                surprise.emoji
              )}
            </div>

            <span className="christmas-surprise-star star-one">
              ✦
            </span>

            <span className="christmas-surprise-star star-two">
              ✧
            </span>

            <span className="christmas-surprise-star star-three">
              ✦
            </span>
          </div>
        )}

        {/* Golden sparkles */}
        <div className="christmas-sparkles">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 27 + 11) % 95}%`,
                top: `${15 + (i * 19) % 75}%`,
                animationDelay: `${i * -1.8}s`,
              }}
            >
              ✦
            </span>
          ))}
        </div>

        {/* Christmas tree and gift boxes */}
        <div className="christmas-tree">
          <ChristmasTree />
        </div>

        {/* Large walking snowman */}
        <div className="christmas-snowman">
          <span className="snowman-character">
            <SnowmanCharacter />
          </span>

          <span className="snowman-snow">
            ❄
          </span>
        </div>

        {/* Sun / moon */}
        <div className="christmas-celestial">
          {mode === "night" ? "🌙" : "☀️"}
        </div>
      </div>

      {/* Top-right light bulb */}
      <button
        type="button"
        className={`christmas-mode-bulb ${
          mode === "day" ? "bulb-on" : "bulb-off"
        }`}
        onClick={() =>
          setMode((previous) =>
            previous === "day" ? "night" : "day"
          )
        }
        aria-label="Night mode"
        aria-pressed={mode === "night"}
        title={
          mode === "day"
            ? "Switch to Night Mode"
            : "Switch to Day Mode"
        }
      >
        <Lightbulb size={23} strokeWidth={1.8} />
      </button>
    </>
  );
}
