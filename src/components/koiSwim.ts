/*
 * How a koi swims to food and home again, as Web Animations keyframes.
 *
 * Each fish is a full-canvas layer of the 526 x 330 koi art, turned about its
 * own body. It sets off by turning gradually onto a curved path toward the
 * food, so it never spins in place; its body sways a little with each stroke,
 * most in the middle of the swim and least as it slows; it stops with its nose
 * just beside the food and nibbles; then it turns away from the other fish in a
 * wide arc back to its spot, settling into the way it was resting.
 */

export const KOI_CANVAS = { width: 526, height: 330 }

export type Koi = {
  /** the body's centre on the canvas */
  home: [number, number]
  /** the way it faces at rest, in degrees (0 is to the right, positive is clockwise) */
  rest: number
}

/* the left fish faces up and to the right, the right fish faces left */
export const KOI: Koi[] = [
  { home: [139, 176], rest: -44 },
  { home: [386, 109], rest: 161 },
]

const APPROACH_MS = 1900
const NIBBLE_MS = 1300
const RETURN_MS = 2400
export const SWIM_MS = APPROACH_MS + NIBBLE_MS + RETURN_MS

type Point = [number, number]

const easeInOut = (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2)
const smooth = (u: number) => {
  const t = Math.min(1, Math.max(0, u))
  return t * t * (3 - 2 * t)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const bezier = (a: Point, c: Point, b: Point, t: number): Point => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
]
const heading = (a: Point, c: Point, b: Point, t: number) => {
  const dx = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0])
  const dy = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1])
  return (Math.atan2(dy, dx) * 180) / Math.PI
}
/* the same direction as `angle`, written as close to `near` as it goes, so turns take the short way */
const closeTo = (near: number, angle: number) => angle + Math.round((near - angle) / 360) * 360

/**
 * Where each fish eats. Each comes at the food from its own side, about half a
 * fish back, so its nose (not its middle) reaches the pellets; the two sides
 * are kept well apart, and each aims a little to its own side of the food, so
 * they meet in a loose V, heads close and bodies turned away from each other,
 * never one on top of the other.
 */
export type Seat = { stop: Point; aim: Point }

export function planSeats(food: Point): Seat[] {
  const RADIUS = 80 // body centre to the point it aims at: about nose length
  const MIN_APART = 130 // degrees between the two bodies, round the food
  const BESIDE = 30 // how far to its own side of the food each aims
  const sides = KOI.map((k) => (Math.atan2(k.home[1] - food[1], k.home[0] - food[0]) * 180) / Math.PI)
  const gap = closeTo(sides[0], sides[1]) - sides[0]
  const mid = sides[0] + gap / 2
  if (Math.abs(gap) < MIN_APART) {
    const dir = gap >= 0 ? 1 : -1
    sides[0] = mid - (dir * MIN_APART) / 2
    sides[1] = mid + (dir * MIN_APART) / 2
  }
  const midRad = (mid * Math.PI) / 180
  const bisector: Point = [Math.cos(midRad), Math.sin(midRad)]
  return sides.map((deg) => {
    const r = (deg * Math.PI) / 180
    const side: Point = [Math.cos(r), Math.sin(r)]
    // the part of its side that runs across the V, so the two aim apart
    const along = side[0] * bisector[0] + side[1] * bisector[1]
    let lx = side[0] - bisector[0] * along
    let ly = side[1] - bisector[1] * along
    const ll = Math.hypot(lx, ly) || 1
    lx /= ll
    ly /= ll
    const aim: Point = [food[0] + lx * BESIDE, food[1] + ly * BESIDE]
    return { aim, stop: [aim[0] + side[0] * RADIUS, aim[1] + side[1] * RADIUS] as Point }
  })
}

/**
 * Keyframes for one fish swimming to its seat, eating, and back (all in canvas px).
 * `other` is where the other fish eats, so this one turns for home away from it;
 * `scale` is rendered px per canvas px.
 */
export function swimKeyframes(koi: Koi, { stop, aim }: Seat, other: Point, scale: number): Keyframe[] {
  const frames: Keyframe[] = []
  const home = koi.home
  const push = (ms: number, p: Point, angle: number) =>
    frames.push({
      offset: Math.min(1, ms / SWIM_MS),
      transform: `translate(${((p[0] - home[0]) * scale).toFixed(2)}px, ${((p[1] - home[1]) * scale).toFixed(2)}px) rotate(${(angle - koi.rest).toFixed(2)}deg)`,
    })

  // the way to the food: curving so it arrives already facing the pellets
  const len = Math.hypot(stop[0] - home[0], stop[1] - home[1])
  const reach = Math.max(len, 60)
  const fdx = aim[0] - stop[0]
  const fdy = aim[1] - stop[1]
  const flen = Math.hypot(fdx, fdy) || 1
  const fx = fdx / flen
  const fy = fdy / flen
  const out: Point = [stop[0] - fx * reach * 0.5, stop[1] - fy * reach * 0.5]
  // the side away from the other fish, to turn for home on
  let perp: Point = [-fy, fx]
  if (perp[0] * (other[0] - stop[0]) + perp[1] * (other[1] - stop[1]) > 0) perp = [fy, -fx]

  const N = 28
  // there: turning onto the path over its first stretch, and swaying as it swims
  let angle = koi.rest
  let path = closeTo(koi.rest, heading(home, out, stop, 0))
  for (let i = 0; i <= N; i++) {
    const u = i / N
    const s = easeInOut(u)
    path = closeTo(path, heading(home, out, stop, s))
    const sway = Math.sin(u * Math.PI * 6) * 3 * Math.sin(u * Math.PI)
    angle = mix(koi.rest, path, smooth(u / 0.35)) + sway
    push(u * APPROACH_MS, bezier(home, out, stop, s), angle)
  }

  // at the food: small dips forward and back, the head turning a touch
  const facing = path
  for (let k = 1; k <= 8; k++) {
    const t = k / 8
    const dip = Math.sin(t * Math.PI * 3) * 2.5
    const turn = Math.sin(t * Math.PI * 2) * 3
    push(APPROACH_MS + t * NIBBLE_MS, [stop[0] + fx * dip, stop[1] + fy * dip], facing + turn)
  }

  // home: turning off to its own side in a wide arc, easing back into its resting pose
  const bend = 0.55 + Math.random() * 0.25
  const back: Point = [
    stop[0] + fx * reach * 0.2 + perp[0] * reach * bend,
    stop[1] + fy * reach * 0.2 + perp[1] * reach * bend,
  ]
  path = closeTo(facing, heading(stop, back, home, 0))
  for (let i = 1; i <= N; i++) {
    const u = i / N
    const s = easeInOut(u)
    path = closeTo(path, heading(stop, back, home, s))
    const settle = closeTo(path, koi.rest)
    const sway = Math.sin(u * Math.PI * 7) * 3 * Math.sin(u * Math.PI)
    angle = mix(mix(facing, path, smooth(u / 0.2)), settle, smooth((u - 0.65) / 0.35)) + sway
    push(APPROACH_MS + NIBBLE_MS + u * RETURN_MS, bezier(stop, back, home, s), angle)
  }
  // land exactly on the resting pose, whichever way round it came
  frames[frames.length - 1].transform = `translate(0px, 0px) rotate(${(closeTo(angle, koi.rest) - koi.rest).toFixed(2)}deg)`
  return frames
}
