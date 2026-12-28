import styles from "./LearningPathway.module.css";

function Wheel({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" fill="var(--bp-forest)" />
      <circle r="11" fill="var(--bp-cream)" />
      <circle r="5" fill="#ffb24c" />
    </g>
  );
}

function Rover() {
  return (
    <g>
      <path d="M72 65Q40 40 47 89M65 66Q30 57 55 93M97 34l7-18" />
      <circle cx="105" cy="14" r="5" fill="#ff9554" />
      <rect x="58" y="33" width="62" height="43" rx="11" fill="var(--bp-blue)" />
      <rect x="69" y="41" width="52" height="27" rx="8" fill="var(--bp-forest)" />
      <path d="M86 51v7m20-7v7" stroke="white" strokeWidth="5" />
      <path d="M84 76v9m16-9v9" strokeWidth="5" />
      <rect x="27" y="84" width="112" height="25" rx="7" fill="var(--bp-lime)" />
      <path d="M32 91h98" strokeWidth="1.5" />
      <circle cx="130" cy="99" r="3" fill="#ff9554" />
      <Wheel x={53} y={106} />
      <Wheel x={111} y={106} />
    </g>
  );
}

function Notebook() {
  return (
    <g transform="rotate(-9 100 72)">
      <rect x="39" y="13" width="116" height="119" rx="6" fill="var(--bp-blue)" />
      <rect x="45" y="9" width="104" height="117" rx="5" fill="white" />
      <path d="M50 29h94M50 46h94M50 63h94M50 80h94M50 97h94M50 114h94" stroke="var(--bp-blue)" strokeWidth="1" />
      <path d="M34 28h16M34 46h16M34 64h16M34 82h16M34 100h16M34 118h16" strokeWidth="4" />
      <g transform="translate(45 26) scale(.61)" strokeWidth="3">
        <path d="M31 86l107-4-1 22-109 3zM64 71l-2-39 55 2 1 37zM90 32l6-15M84 73v11m13-12v11M75 36l-8 9m19-9L68 54m44 5-9 8" />
        <circle cx="98" cy="14" r="4" />
        <circle cx="53" cy="104" r="17" fill="white" />
        <circle cx="110" cy="103" r="16" fill="white" />
        <path d="M48 104h10m47-1h10M85 50v5m16-5v5" />
      </g>
      <path d="M74 107q30 5 53 0m-45 6 29-1" strokeWidth="1.4" />
      <g transform="translate(184 46) rotate(35)">
        <rect width="14" height="80" rx="3" fill="#ffd16b" />
        <path d="M0 12h14V2Q14-2 7-2T0 2z" fill="var(--bp-pink)" />
        <path d="M0 18h14M7 19v60M0 80l7 19 7-19Z" fill="var(--bp-peach)" />
        <path d="M5 93h4l-2 6z" fill="currentColor" />
      </g>
    </g>
  );
}

function Motor() {
  return (
    <g transform="rotate(-10 100 70)">
      <path d="M54 55C20 53 50 24 15 19M54 63C15 66 36 32 10 31" />
      <path d="M54 55C20 53 50 24 15 19" stroke="#d85c31" strokeWidth="3" />
      <rect x="43" y="41" width="76" height="44" rx="9" fill="var(--bp-blue)" />
      <path d="M57 42v42m10-31v7m8-7v7m8-7v7" />
      <rect x="87" y="34" width="40" height="64" rx="6" fill="var(--bp-lime)" />
      <path d="M97 35v62m7-54h14m-14 46h14" />
      <rect x="116" y="61" width="47" height="10" rx="2" fill="white" />
      <ellipse cx="152" cy="66" rx="30" ry="45" fill="var(--bp-forest)" />
      <ellipse cx="163" cy="66" rx="29" ry="45" fill="#36473d" />
      <ellipse cx="164" cy="66" rx="21" ry="34" fill="#ffd16b" />
      <path d="M165 33v65m-20-42 38 20m-34 13 30-46" strokeWidth="4" />
      <ellipse cx="165" cy="66" rx="9" ry="13" fill="white" />
      <path d="M164 62v8M22 86q7 23 40 22l-8-7m8 7-7 8" />
    </g>
  );
}

export function RoboticsSketch({ step }: { step: string }) {
  return (
    <svg
      viewBox="0 0 210 145"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="104" cy="128" rx="74" ry="6" fill="var(--bp-forest-10)" stroke="none" />
      {step === "01" && <Notebook />}
      {step === "02" && <Motor />}
      {step === "03" && (
        <>
          <g transform="translate(15 4) rotate(-4 85 85)"><Rover /></g>
          <path d="M153 48l13-8m-11 17 18 1m-25-18 5-11M32 97l-13-2m13 10-8 2" />
        </>
      )}
      {step === "04" && (
        <>
          <path d="M21 62V26h45v18h31V18h35v27h36V30h23v48h-18v23h24M21 88v32h70V99h28v21h70" stroke="var(--bp-peach-accent)" strokeWidth="6" />
          <path d="M5 76h40V58h37v21h67V60h26" strokeDasharray="4 6" />
          <path d="M177 60V8l26 9-26 10" fill="#ff9554" />
          <g className={styles.drive}>
            <g transform="translate(30 38) scale(.68)"><Rover /></g>
          </g>
        </>
      )}
    </svg>
  );
}
