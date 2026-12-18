import { useId } from 'react'

/*
 * A small, round bubble car in profile, nose to the right: one domed body,
 * big round windows, chunky wheels and a round headlight, in the study's
 * olive green with a soft shine across the roof.
 */
export default function Car({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const body = `car-body-${id}`
  const glass = `car-glass-${id}`

  return (
    <svg className={className} viewBox="0 0 64 36" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9CC14F" />
          <stop offset="0.6" stopColor="#6E9A1E" />
          <stop offset="1" stopColor="#577F0F" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7FAF1" />
          <stop offset="1" stopColor="#CFDDB8" />
        </linearGradient>
      </defs>

      {/* shadow on the road */}
      <ellipse cx="32" cy="34" rx="25" ry="1.5" fill="#000" opacity="0.12" />

      {/* the body: a high round dome over a short, soft-cornered base */}
      <path
        d="M9 29 C5.2 29 3.6 26.6 4 23.4 C4.5 19.6 7 17.6 11 17 C13.6 9.4 20.6 4.4 30 4.4
           C39.6 4.4 46.6 9.2 49.6 16.2 C55.2 16.6 59.4 18.8 59.9 23.2 C60.3 26.6 58.6 29 55 29 Z"
        fill={`url(#${body})`}
      />

      {/* a soft shine across the roof */}
      <path
        d="M17.5 11.5 C21 7.8 25.4 6.4 30 6.4"
        fill="none"
        stroke="#fff"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* two round-topped windows */}
      <path d="M15.4 16.4 C17.6 11.6 22 8.4 28.6 8.1 L28.6 16.4 Z" fill={`url(#${glass})`} />
      <path d="M31.4 8.1 C38.4 8.4 43.2 11.6 45.8 16.4 L31.4 16.4 Z" fill={`url(#${glass})`} />

      {/* door handle and a little bumper line */}
      <rect x="32.6" y="19.2" width="3.6" height="1.1" rx="0.55" fill="#45660B" opacity="0.55" />
      <path d="M5 25.6 L59 25.6" stroke="#45660B" strokeWidth="0.7" opacity="0.3" />

      {/* round headlight and a small tail light */}
      <circle cx="56.6" cy="21.2" r="1.9" fill="#FFF6D6" />
      <circle cx="56.6" cy="21.2" r="0.8" fill="#FFE08A" />
      <rect x="4.4" y="20.4" width="1.8" height="2.6" rx="0.9" fill="#F28B82" />

      {/* chunky wheels */}
      {[17, 47].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="28.5" r="5.5" fill="#2F312C" />
          <circle cx={cx} cy="28.5" r="2.7" fill="#E4E7DC" />
          <circle cx={cx} cy="28.5" r="1" fill="#8A8C84" />
        </g>
      ))}
    </svg>
  )
}
