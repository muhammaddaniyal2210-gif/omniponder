/**
 * An old gas lamp, across the street from the building and nearer to us. It
 * catches when the homepage opens, and the windows answer it.
 *
 * The lantern keeps its size and the post stretches, so the parent only decides
 * where the lamp stands and how tall it is. Drawn lit; the CSS holds it dark for
 * a moment, so it is never left unlit where animation is off.
 */
export default function StreetLamp({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex w-[3.25rem] flex-col items-center ${className}`}
    >
      <div className="relative w-full">
        {/* On a wide screen this one reaches the masthead, so it fades out before it. */}
        <div className="lamp-glow absolute top-[56%] left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 xl:h-[46rem] xl:w-[46rem] xl:mask-[linear-gradient(transparent_24%,black_52%)]" />
        <div className="lamp-glow absolute top-[56%] left-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 xl:h-64 xl:w-64" />
        <svg viewBox="0 0 64 92" className="relative block w-full overflow-visible">
          {/* Glass: dark first, then the lit panes over it. */}
          <path d="M14 32H50L43 70H21Z" className="fill-night-pane" />
          <path d="M14 32H50L43 70H21Z" className="lamp-glass fill-lamp-low" />
          <path d="M22 40H42L39 70H25Z" className="lamp-glass fill-lamp" />

          <g className="lamp-flame">
            <path
              d="M32 66C25.5 62 26.5 53.5 32 43C37.5 53.5 38.5 62 32 66Z"
              className="fill-paper"
            />
            <path
              d="M32 65C28.6 62.4 29.4 57 32 51C34.6 57 35.4 62.4 32 65Z"
              className="fill-moon"
            />
          </g>

          {/* Ironwork */}
          <g className="fill-night-line">
            <circle cx="32" cy="4.5" r="2.6" />
            <path d="M30.8 6H33.2V11H30.8Z" />
            <path d="M25 11H39V15H25Z" />
            <path d="M24 15H40L53 29H11Z" />
            <path d="M9.5 28.5H54.5V32.5H9.5Z" />
            <path d="M19 69.5H45V74H19Z" />
            <path d="M26 74H38L35 92H29Z" />
            <path d="M12 81H52V83.4H12Z" />
            <circle cx="12" cy="82.2" r="2.3" />
            <circle cx="52" cy="82.2" r="2.3" />
          </g>
          <g className="stroke-night-line" strokeWidth="1.8" fill="none">
            <path d="M14 32L21 70M50 32L43 70M26 32L28.4 70M38 32L35.6 70" />
          </g>
        </svg>
      </div>
      <div className="bg-night-line h-1 w-2.5" />
      <div className="bg-night-line w-1 flex-1" />
      <div className="bg-night-line h-1 w-2.5" />
      <div className="bg-night-line h-8 w-1.5" />
      <div className="bg-night-line h-1.5 w-3.5" />
      {/* Where the light reaches the pavement. */}
      <div className="lamp-glow absolute -bottom-8 left-1/2 hidden h-16 w-80 -translate-x-1/2 lg:block" />
    </div>
  )
}
