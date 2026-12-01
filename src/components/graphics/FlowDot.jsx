/**
 * A small dot that travels along an SVG path, like data flowing through a connection.
 * It is pure SVG (SMIL): <animateMotion> moves it along `d`, <animate> fades it in and out
 * so it appears to leave one node and arrive at the next. No JavaScript runs per frame.
 *   d     : the path to follow (same string as the line it sits on)
 *   begin : seconds to wait before the first run (use different values so dots don't move in lockstep)
 */
export default function FlowDot({ d, color, dur = 4, begin = 0, r = 2.8 }) {
  return (
    <g opacity="0">
      <circle r={r * 2.2} fill={color} opacity=".22" />
      <circle r={r} fill={color} />
      <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={d} />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </g>
  )
}
