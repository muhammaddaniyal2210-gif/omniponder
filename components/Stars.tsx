/**
 * The night sky, placed by hand so that no star sits behind a word. Positions
 * are percentages of the band the stars belong to. A phone and a wide screen
 * leave different parts of the sky empty, so each has its own stars.
 */
type Star = [x: number, y: number, size: 1 | 2 | 3, twinkles?: 1]

type Sky = { phone: Star[]; wide: Star[]; veryWide?: Star[] }

const skies = {
  /** The strip behind the site's name and menu. */
  masthead: {
    phone: [[46, 24, 1], [48.5, 78, 1]],
    wide: [
      [2, 34, 1], [17, 8, 1], [28, 95, 1], [38, 22, 2], [42, 74, 1], [46, 40, 1, 1], [51, 18, 1],
      [55.5, 66, 2], [66, 94, 1], [76, 7, 1], [97.8, 48, 1],
    ],
  },
  /** Over the building on the homepage. */
  street: {
    phone: [
      [88, 1.5, 1], [50, 2.5, 1], [96, 9, 1, 1], [2, 20, 1], [97.5, 27, 2, 1], [2.5, 35.5, 1],
      [97, 39, 1], [94, 47, 2], [1.8, 47, 1, 1], [97.5, 51.5, 1], [5, 53.5, 2], [1.8, 57, 1, 1],
      [61, 54.4, 1], [96, 54, 1],
    ],
    wide: [
      [4, 7, 3, 1], [11, 4, 1], [18, 9, 1], [24, 3, 1], [30, 8, 3], [36, 4.5, 1, 1], [42, 6, 1],
      [48.2, 20, 1], [48.5, 31, 1, 1], [48, 43, 1], [58, 5, 1], [63, 3, 3, 1], [69, 7.5, 1],
      [74, 4, 1], [79, 9, 1], [85, 3.5, 2, 1], [90, 8, 1], [94, 14, 1], [97.5, 6, 1],
      [96, 27, 3], [98.5, 39, 1, 1], [95.5, 52, 1], [97, 68, 1], [2.5, 24, 1], [1.2, 41, 1, 1],
      [1.5, 55, 3], [4, 72, 1], [2, 88, 1], [30, 95, 1], [42, 74, 1, 1], [47, 60, 1], [46, 90, 3, 1],
    ],
    veryWide: [
      [9, 17, 1], [12, 33, 2, 1], [8, 48, 1], [13.5, 63, 1], [10, 82, 1, 1], [90, 20, 1, 1],
      [88, 34, 1], [92, 45, 2], [89, 60, 1], [91.5, 80, 1],
    ],
  },
  /** Beside an essay's title. The candle gives the light at the bottom. */
  title: {
    phone: [
      [45, 4, 1], [58, 9, 3, 1], [72, 3.5, 1], [84, 12, 1], [93, 6, 2], [66, 16, 1, 1], [96.5, 22, 1],
      [90, 17.5, 1], [8, 91, 1], [27, 94.5, 1, 1], [46, 89.5, 2],
    ],
    wide: [
      [2, 12, 1], [15, 5, 2], [27, 8, 1, 1], [38, 4, 1], [47, 9, 1], [56, 16, 3, 1], [62, 6, 1],
      [58, 38, 1], [63, 55, 1, 1], [70, 4.5, 1], [79, 7, 1], [88, 4, 2], [96, 13, 1, 1],
      [97.5, 34, 1], [95.5, 58, 3], [98, 80, 1], [2.5, 40, 1, 1], [1.5, 68, 1], [3, 90, 2],
      [22, 94, 1], [76, 94, 1], [88, 91, 1, 1],
    ],
  },
  /** Beside the heading of the essay list. */
  list: {
    phone: [
      [38, 4, 1, 1], [57, 7.5, 2], [76, 3.5, 1], [92, 8, 3, 1], [95, 30, 1], [93, 47, 1, 1],
      [12, 93, 1], [33, 95.5, 2, 1], [55, 92, 1], [74, 95, 1], [90, 91, 2],
    ],
    wide: [
      [3, 22, 2], [12, 7, 1], [24, 10, 1, 1], [37, 6, 2], [49, 11, 1], [63, 9, 1, 1], [68, 28, 3, 1],
      [74, 14, 1], [80, 40, 1], [71, 55, 1, 1], [86, 20, 2], [92, 33, 1], [97, 12, 1, 1],
      [89, 62, 3], [77, 76, 1], [95, 82, 1, 1], [64, 88, 2], [2, 64, 1, 1], [5, 90, 1], [28, 93, 1],
      [46, 91, 1], [83, 92, 1],
    ],
  },
  /** Around the five subjects on the homepage. The last cell of the grid is empty. */
  subjects: {
    phone: [
      [70, 2.5, 1], [88, 4, 3, 1], [96, 10, 1], [94, 24, 1, 1], [97, 41, 2], [95, 58, 1, 1],
      [97, 75, 1], [82, 96.5, 2, 1], [60, 95, 1], [18, 96, 1, 1],
    ],
    wide: [
      [3, 9, 1, 1], [14, 5, 1], [52, 8, 2], [61, 15, 1, 1], [70, 7, 1], [79, 17, 3, 1], [88, 9, 1],
      [96, 20, 2], [1.8, 36, 2, 1], [2.5, 64, 1], [1.5, 88, 1, 1], [47, 40, 1], [46.5, 66, 1, 1],
      [97, 45, 1, 1], [94, 62, 1], [55, 80, 1], [63, 74, 3, 1], [71, 88, 1], [78, 78, 1, 1],
      [86, 84, 2], [93, 92, 1], [49, 93, 1],
    ],
  },
  /** Behind the last lines of every page. */
  footer: {
    phone: [
      [80, 4, 2, 1], [92, 9, 1], [64, 3, 1], [95, 20, 1, 1], [97, 60, 1], [76, 73, 1], [93, 82, 2, 1],
      [62, 96.5, 1],
    ],
    wide: [
      [4, 9, 1, 1], [17, 6, 2], [31, 11, 1], [43, 5, 1], [52, 13, 1, 1], [60, 7, 3], [71, 16, 1],
      [82, 8, 1, 1], [91, 18, 3, 1], [97, 10, 1], [49.6, 30, 1], [49, 55, 1, 1], [85, 34, 1],
      [94, 46, 1, 1], [79, 60, 1], [89, 66, 2], [97.5, 71, 1], [2.5, 38, 1], [5, 62, 2, 1],
      [38, 63, 1], [41, 88, 1, 1], [55, 90, 1], [2, 91, 1],
    ],
  },
} satisfies Record<string, Sky>

const radius = { 1: 0.95, 2: 1.35, 3: 1.9 }
const light = { 1: 0.55, 2: 0.85, 3: 1 }

function Layer({ stars, className }: { stars: Star[]; className: string }) {
  return (
    <g className={className}>
      {stars.map(([x, y, size, twinkles], index) => (
        <circle
          key={index}
          cx={`${x}%`}
          cy={`${y}%`}
          r={radius[size]}
          opacity={light[size]}
          className={twinkles ? 'star-twinkles' : undefined}
          style={
            twinkles
              ? {
                  animationDuration: `${5 + (index % 5) * 1.1}s`,
                  animationDelay: `${(index * 0.83) % 5}s`,
                }
              : undefined
          }
        />
      ))}
    </g>
  )
}

export default function Stars({ sky }: { sky: keyof typeof skies }) {
  const { phone, wide, veryWide }: Sky = skies[sky]
  return (
    <svg
      aria-hidden="true"
      className="stars fill-moon pointer-events-none absolute inset-0 h-full w-full"
    >
      <Layer stars={phone} className="lg:hidden" />
      <Layer stars={wide} className="hidden lg:inline" />
      {veryWide && <Layer stars={veryWide} className="hidden 2xl:inline" />}
    </svg>
  )
}
