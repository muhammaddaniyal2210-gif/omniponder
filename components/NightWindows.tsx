/**
 * The drawings behind each pane of the homepage building. Flat shapes on a
 * 60 × 80 field; the colours come from the tokens in app/globals.css.
 */

const PERSON = 'fill-night-deep'
const PAGE = 'fill-moon'

/** Someone reading in an armchair, under a floor lamp. */
function Reader() {
  return (
    <>
      <path className="fill-moon" d="M39 20h12l4 11H35z" />
      <path className={PERSON} d="M44.4 31h1.2v45h-1.2z" />
      <path className={PERSON} d="M8 80V45q0-6 6-6h3q5 0 5 6v15h19q5 0 5 5v15z" opacity=".55" />
      <circle className={PERSON} cx="24" cy="38" r="5.4" />
      <path className={PERSON} d="M21.5 42h4.4v5h-4.4z" />
      <path
        className={PERSON}
        d="M17 62V51q0-6 6-6h2q4 0 5 4l2 7 6-1v4l-9 2v1h11q3 0 3 3v15h-5V68H20q-3 0-3-6z"
      />
      <path className={PAGE} d="m36 48 8-2.5v9L36 57z" />
    </>
  )
}

/** Someone standing at the glass with a cup of tea, looking out. */
function Standing() {
  return (
    <>
      <path className={PERSON} d="M2 80V26h6q3 26-1 54z" opacity=".35" />
      <circle className={PERSON} cx="31" cy="28.5" r="3.4" />
      <circle className={PERSON} cx="31" cy="36.5" r="6.8" />
      <path className={PERSON} d="M28 42h6v7h-6z" />
      <path className={PERSON} d="M15 80V61q0-12 11-14h10q11 2 11 14v19z" />
      <path className={PAGE} d="M27 60h8v7h-8zM35 61.500h2.600v4H35v-1.200h1.400v-1.600H35z" />
    </>
  )
}

/** Someone at a table with their head in their hand. */
function AtTable() {
  return (
    <>
      <path className={PERSON} d="M43.5 0h1v14h-1z" />
      <path className="fill-moon" d="M37 21q1-8 7-8t7 8z" />
      <path className={PERSON} d="M12 66V56q0-9 9-9h7q9 0 9 9v10z" />
      <circle className={PERSON} cx="26.5" cy="39.5" r="6.4" />
      <path className={PERSON} d="M22.5 44h6v5h-6z" />
      <path className={PERSON} d="m31.4 40 3.4 1.4L43 65.5H35L31 52z" />
      <path className="fill-moon" d="M45 58h6v7h-6z" />
      <path className={PERSON} d="M4 65h52v3.4H4zM9 68h3v12H9zM48 68h3v12h-3z" />
    </>
  )
}

/** A bookshelf, and a cat on the sill. */
function Cat() {
  return (
    <>
      <g className={PERSON} opacity=".5">
        <path d="M6 41h30v2H6z" />
        <path d="M8 27h3v14H8zM12 24h4v17h-4zM17 29h3v12h-3zM21 26h3v15h-3zM26 28l3-1 4 13-3 1z" />
      </g>
      <path className={PERSON} d="M35 80q-2-13 5-18-2-4-1-9l3.4 3h4.2L50 53q1 5-1 9 6 6 4 18z" />
      <path className={PERSON} d="M36 80q-10 1-12-5-1-4 2-5l1.5 2q-2 1 0 3 3 2 9 1z" />
    </>
  )
}

/** Nobody. A chair, and the wind bringing leaves in past the curtain. */
function EmptyRoom() {
  return (
    <>
      <path className="fill-moon" d="M0 16.600h13q1 15 6 28 5 14 12 23-8 6-16 3-8-3-15 1z" />
      <path
        className={PERSON}
        d="M4.200 16.600h1q.6 27 4 53.400l-1.200-.3Q4.600 43 4.200 16.600zM8.800 16.600h1q2 28 9.700 54l-1.400-.1Q10.500 44 8.800 16.600z"
        opacity=".3"
      />
      <path
        className={PERSON}
        d="M37.500 38.500q7-2.600 14 0v3.200q-7-2.400-14 0zM38 46.500h13v1.800H38zM36.800 38.300h1.700L39 58h-1.800zM50.500 38.300h1.700L51.800 58H50zM35.800 57.500h17.400l1.300 4.700h-20zM35.500 62h2l-.6 18h-1.800zM51.500 62h2l.4 18h-1.800z"
      />
      <path
        className={PERSON}
        d="M27 31q2.500-4 7-3.600-2 4.200-7 3.600zM41 25.500q1.200-3.600 5-4.200-.8 4-5 4.200zM27.500 52q3.600-2 6.500.4-3.600 2.200-6.500-.4zM22 78.500q3-3 7-1.600-2.800 3.200-7 1.600z"
      />
    </>
  )
}

/** Supper on the table, and someone calling a child in to it. */
function Supper() {
  return (
    <>
      <path className={PERSON} d="M43.500 0h1v23h-1z" />
      <path className="fill-moon" d="M36.500 30q1-7.500 7.500-7.500t7.500 7.500z" />
      <circle className={PERSON} cx="19.500" cy="35.500" r="5.700" />
      <circle className={PERSON} cx="13.800" cy="33.200" r="2.700" />
      <path className={PERSON} d="M16 39h5.500v6H16z" />
      <path
        className={PERSON}
        d="M7.500 80q1.500-9 3-15-1.500-6-1-12 .6-8.500 8-9.500h4q5.500 1 6 8 .4 7-1.500 13 3 7 3.500 15.500z"
      />
      <path className={PERSON} d="m21.500 45 8 3.600-3.800-8.200 2.300-1.300 5.700 12.500-1.900 1.900L22.500 51.500z" />
      <circle className={PERSON} cx="26.200" cy="39.200" r="1.900" />
      <path className={PERSON} d="M31.500 63H60v2.600H31.500zM35 65.600h2.400V80H35z" />
      <path
        className="fill-moon"
        d="M36 59.500h9q-.6 3.500-3 3.500h-3q-2.400 0-3-3.500zM48.500 59.500h9q-.6 3.500-3 3.500h-3q-2.400 0-3-3.500z"
      />
      <path
        className="fill-moon"
        d="M40 57.500q-1.800-2.300 0-4.600t0-4.600h1.200q1.800 2.300 0 4.600t0 4.600zM52.500 57.500q-1.800-2.300 0-4.600t0-4.600h1.200q1.800 2.300 0 4.600t0 4.600z"
        opacity=".75"
      />
    </>
  )
}

/** Someone just in from the road, hanging the key beside a child's coat and boots. */
function HomeFromTheRoad() {
  return (
    <>
      <path className={PERSON} d="M37 27.500h19v2.200H37zM41 29.700h1.400v3H41zM51 29.700h1.400v3H51z" />
      <path
        className={PERSON}
        d="M50.500 32.700h2.400q2.700.6 3.300 3.200l1.400 9-2 .4-1.300-5.600.6 10.300h-6.400l.6-10.300-1.300 5.600-2-.4 1.400-9q.6-2.600 3.300-3.200z"
        opacity=".5"
      />
      <circle className={PERSON} cx="21" cy="34" r="5.900" />
      <path className={PERSON} d="M13.800 31.500q.6-6.300 7.200-6.300 5.600 0 6.600 4.600l4.200 1.700z" />
      <path className={PERSON} d="M17 38h6.500v6H17z" />
      <path
        className={PERSON}
        d="M8 80q1.800-10 2-18-.8-7 .6-12 1.600-7 8-7.600h4.200q5.400.8 6.200 7.600.6 6-.4 12 1.200 9 2.400 18z"
      />
      <path className={PERSON} d="m23.500 43.500 12-5.200 4.200-5 1.900 1.500-4.300 6.400L27 50.500z" />
      <path
        className={PAGE}
        d="M41.700 32.800a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zm0 1.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2zM41 37.500h1.400v6.700h2v1.300h-2v1.200h1.500v1.300H41z"
      />
      <path
        className={PERSON}
        d="M43.500 71h3.400v5q2.800.4 3 4h-6.400zM51 71h3.400v5q2.800.4 3 4H51z"
        opacity=".5"
      />
    </>
  )
}

/** A man in his hat and coat before a tall cupboard: both doors open, no shelves, one small book. */
function EmptyCupboard() {
  return (
    <>
      <path
        className={PERSON}
        d="M31 22h22v2.400H31zM33 24.400h1.600V74H33zM49.400 24.400H51V74h-1.600zM32 74h20v3H32zM33.500 77h2.500v3h-2.500zM48 77h2.500v3H48z"
      />
      <path
        className={PERSON}
        d="m33 24.400-6.500 3.600v49L33 74zM51 24.400l6.500 3.600v49L51 74z"
        opacity=".55"
      />
      <path className={PAGE} d="M38.500 71.800h7V74h-7z" />
      <path className={PERSON} d="M9.800 27.600q.2-5.600 1-6.400 3.200-1.400 6.600 0 .8.8 1 6.400l4 .9q-8.400 2.700-16.600 0z" />
      <path className={PERSON} d="M10.300 28h7.600q1 3.600-.2 6.400-1.300 2.600-3.500 2.600-2.600 0-3.700-2.800-.8-2.600-.2-6.200z" />
      <path className={PERSON} d="M11.800 34.500h4.700V40h-4.700z" />
      <path
        className={PERSON}
        d="M11.500 38.500h5.500q4.600 1 5 5.500l1 13.500-2 .3-1.600-8 .6 13.700h-3l-.4 14.500q2.600.4 2.900 2H6.700l.6-16.500H5.600l1.200-19.500q.6-4.500 4.700-5.500z"
      />
    </>
  )
}

/** Two rooms and one wall. Somebody sits up in bed on each side of it, with a phone. */
function AwakeAtThree() {
  const figure = (
    <>
      <path className={PERSON} d="M31 47h4.500q2 0 2 2v21H31z" opacity=".4" />
      <circle className={PERSON} cx="39.500" cy="40" r="5.300" />
      <path className={PERSON} d="M36.800 43.500h4.400V49h-4.400z" />
      <path className={PERSON} d="M33.500 69V55q0-7 6-7h1.500q5 0 5.300 7l.5 14z" />
      <path className={PERSON} d="m42 50.500 3.200.8 1.600 5.200 4-1.300.9 2.500-6.500 2.500z" />
      <path className={PAGE} d="m51.200 48.200 2.900 1-3 8.300-2.900-1z" />
      <path className={PERSON} d="M31 80V68h11q4-7.500 9-7.500 4.500 0 9 6V80z" />
    </>
  )
  return (
    <>
      {figure}
      <g transform="matrix(-1 0 0 1 60 0)">{figure}</g>
      <path className={PERSON} d="M28.600 16h2.800v64h-2.800z" />
    </>
  )
}

/** A very small child in a tall doorway, looking left at the stacked firewood. */
function InTheDoorway() {
  return (
    <>
      <path className={PERSON} d="M27 22h30v3H27zM28.500 25h2.400v52h-2.400zM53.100 25h2.400v52h-2.400z" />
      <path className={PERSON} d="M24.500 76.500H60V80H24.500z" />
      <path className={PERSON} d="M0 77.500h24.500V80H0z" opacity=".55" />
      <path
        className={PERSON}
        d="M4 70.200a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM11.800 70.200a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM19.600 70.200a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM7.900 63.400a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM15.700 63.400a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM4 56.600a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM11.800 56.600a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200z"
      />
      <path
        className={PAGE}
        d="M4 72.600a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM11.800 72.600a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM19.600 72.600a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM7.900 65.800a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM15.700 65.800a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM4 59a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400zM11.800 59a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"
        opacity=".7"
      />
      <path
        className={PERSON}
        d="M42.200 45.600q4.900.2 5 5.200 0 4.800-4.600 5-3.100 0-4.200-2.300l-.2-.8q-.7.1-.9-.3l.7-1.500q-.2-5.200 4.200-5.300z"
      />
      <path className={PERSON} d="M41 54.500h3.600V58H41z" />
      <path
        className={PERSON}
        d="M41 56.800h3.800q2.600.6 3 3.200l1.300 6.600-1.600.4-1.100-4 1 7H38.300l1-7-1.100 4-1.600-.4L38 60q.4-2.600 3-3.200zM39.900 69.500h2.300v5.600q.1 1.400-.2 1.600h-3.600q0-1.400 1.500-1.800zM43.700 69.500H46v7.200h-3.400q0-1.400 1.100-1.800z"
      />
    </>
  )
}

/** Somebody standing in front of a lit stove with its door open, holding a letter. */
function AtTheStove() {
  return (
    <>
      <path className={PERSON} d="M43 16h4.500v28H43z" />
      <path className={PERSON} fillRule="evenodd" d="M35 43h20.500v3H54v26H36.500V46H35zM40 51v11h10.500V51z" />
      <path className={PERSON} d="M37.500 72H41l-1 6h-2.500zM49.500 72H53v6h-2.500zM33 77.500h26V80H33z" />
      <path className={PERSON} d="M40 51v11l-5.500 2.500v-11z" opacity=".55" />
      <path className={PERSON} d="M42 62q-.5-4 2-6 .2 1.800 1.200 2.400.2-3 1.800-4.600.2 3 1.600 4.400.8 1.600.2 3.800z" opacity=".55" />
      <path className={PERSON} d="M17.500 26.500q5.300.3 5.300 5.800 0 5.700-5 5.900-5.300-.2-5.500-5.900.2-5.500 5.200-5.800z" />
      <path className={PERSON} d="M15 36.500h4.500V42H15z" />
      <path
        className={PERSON}
        d="M14.500 40.500h5.500q4.300.9 5 5.500l.8 4 4.700 1.200-.7 2.400-6.600-1.200-1-3 .6 11.600-1 16.500q2.400.4 2.700 2H9.200l.8-17-1.300-14q.4-6.800 5.800-8z"
      />
      <path className={PAGE} d="m28.200 45.800 5.200 1.300-1.900 7.700-5.200-1.300z" />
    </>
  )
}

/** A small child sitting on the floor before a framed picture that was never hung. */
function PictureOnTheFloor() {
  return (
    <>
      <path className={PERSON} d="M29.500 0h1v19h-1z" />
      <path className="fill-moon" d="M27.200 19h5.600l.6 2.500a3.400 3.400 0 1 1-6.800 0z" />
      <path className={PERSON} fillRule="evenodd" d="m33.500 43.500 21-2L57 75l-20.500 1zM36.700 46.500l2.500 26.600 14.300-.7-1.900-27.300z" />
      <path className={PAGE} d="m36.700 46.500 14.900-1.400 1.900 27.300-14.300.7z" />
      <path className={PERSON} d="m38.300 63.800 5.200-6.800 3.700 4 2.600-3.200 3 3.700.7 10.900-14.300.7z" opacity=".55" />
      <path className={PERSON} d="M46.600 49.700a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z" opacity=".55" />
      <path className={PERSON} d="M0 76h60v4H0z" />
      <path className={PERSON} d="M16.500 49.500q5.200.2 5.300 5.400 0 5-4.900 5.200-3.300 0-4.700-2.700-1.600.6-2.900-.4 1.500-.5 1.900-2.200.2-5 5.300-5.300z" />
      <path className={PERSON} d="M14.500 59h4v3.500h-4z" />
      <path className={PERSON} d="M13.800 61.200h4.800q3 .5 3.600 3.400l.8 3.600 5.200 1.200-.5 2-6.300-1 .4 2.200 9.200.7q1.500.4 1.500 2.900H10.300q-1.300-8 .3-12.500.9-2.200 3.200-2.500z" />
    </>
  )
}

/** Somebody sitting with a bowed head, and a friend standing behind with a hand on their shoulder. */
function HandOnTheShoulder() {
  return (
    <>
      <path className={PERSON} d="M14.500 0h1v19h-1z" />
      <path className="fill-moon" d="M8 27q1-8 7-8t7 8z" />
      <path className={PERSON} d="M30.500 49.500H33V80h-2.500zM15 66h18v3H15zM15.500 69H18v11h-2.500z" opacity=".55" />
      <circle className={PERSON} cx="17.600" cy="46.200" r="5.300" />
      <path className={PERSON} d="m20.300 50.600 2-3.200q3.300 1 5.200 3.600l-3.500 3z" />
      <path className={PERSON} d="M22.500 49.500q5.800-.6 7 5.500L30 63q0 4-4 4H14.500l-.6 13H9.300l.5-14q.2-4 4.200-4h7z" />
      <path className={PERSON} d="m23.500 53-7.200 6.800-4.300 1 .5 2.400 5.300-.8 8-6.400z" />
      <circle className={PERSON} cx="42" cy="31" r="5.500" />
      <path className={PERSON} d="M39.700 35h4.800v5h-4.800z" />
      <path
        className={PERSON}
        d="M40 38.500h5q5.200.6 5.600 6.500L51.500 62l-1.600.4L50.500 80h-4.700l-1.500-16h-1L42.500 80h-4.700l-.8-23 .3-9.500-9 4.300-1.300-2.600 8.600-7.600q2-2.600 4.400-3.100z"
      />
    </>
  )
}

/** A doorframe with a child's heights marked on it in pencil, and a ball nobody takes out any more. */
function BallByTheDoor() {
  return (
    <>
      <path className={PERSON} d="M39 0h21v80H39z" opacity=".55" />
      <path className={PERSON} d="M34.500 0H39v80h-4.500z" />
      <circle className="fill-moon" cx="44.500" cy="44" r="1.700" />
      <path className={PERSON} d="M24.500 24h10v1.100h-10zM27 29.500h7.500v1.100H27zM24.500 35.500h10v1.100h-10zM27 42h7.500v1.100H27zM24.500 49.500h10v1.100h-10z" />
      <path className={PERSON} d="M0 77h34.500v3H0z" />
      <circle className={PERSON} cx="14.500" cy="68" r="9" />
      <path className="fill-moon" d="M7.200 63.200q7.300 5.300 14.600 0l.8 1.500q-8.100 5.700-16.200 0zM7 72.600q7.500-4.700 15 0l-1 1.300q-6.500-3.900-13 0z" />
    </>
  )
}

const SCENES = [Reader, Standing, AtTable, EmptyRoom, Supper, HomeFromTheRoad, EmptyCupboard, AwakeAtThree, InTheDoorway, AtTheStove, PictureOnTheFloor, HandOnTheShoulder, BallByTheDoor, Cat]

export function LitWindow({ scene, active }: { scene: number; active: boolean }) {
  const Scene = SCENES[scene % SCENES.length]
  return (
    <svg viewBox="0 0 60 80" className="block h-full w-full" aria-hidden="true">
      <rect
        width="60"
        height="80"
        className={`transition-[fill] duration-200 ${active ? 'fill-lamp' : 'fill-lamp-low'}`}
      />
      <Scene />
      <path className="fill-night-deep" d="M0 15h60v1.6H0z" />
    </svg>
  )
}

/** Four ways for a window to be dark, so the wall does not look tiled. */
export function DarkWindow({ kind }: { kind: number }) {
  return (
    <svg viewBox="0 0 60 80" className="block h-full w-full" aria-hidden="true">
      <rect width="60" height="80" className="fill-night-pane" />
      <g className="fill-night-line" opacity=".6">
        {kind === 1 && <path d="M0 0h17q3 40-3 80H0zM60 0H43q-3 40 3 80h14z" />}
        {kind === 2 && <path d="M0 0h60v38H0z" />}
        {kind === 3 && (
          <path d="M23 80l-2-11h14l-2 11zM27 69q-1-12-9-16 9 1 10.5 9 0-11 6-17-2 9-3 15 3-7 9-8-7 6-9.5 17z" />
        )}
      </g>
      <path className="fill-night-deep" d="M0 15h60v1.6H0z" />
    </svg>
  )
}
