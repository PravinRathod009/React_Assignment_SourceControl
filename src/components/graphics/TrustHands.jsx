import robotImg from '../../assets/trust-robot.webp'
import peopleImg from '../../assets/trust-people.webp'

/**
 * The robot and the three people from the reference picture, as transparent cut-outs (src/assets/*.webp).
 * They live INSIDE the diagram's SVG, so they scale with it and share its coordinates.
 *
 * Motion (SVG built-ins, no JavaScript per frame):
 *   - the robot and the woman's reaching hand glide toward each other and back (animateTransform, spline easing)
 *   - a spark where the fingertips meet swells and fades, with three sparkles floating up
 *
 *   art   : { robot:{x,y,w,h,dx}, people:{...} }  (from data/trustOrbit.js)
 *   x, y  : where the two hands meet
 *   k     : size multiplier for the spark
 */
const EASE = '0.45 0 0.55 1;0.45 0 0.55 1'

function Glide({ dx, dur = 3.6 }) {
  return (
    <animateTransform
      attributeName="transform" type="translate"
      values={`0 0; ${dx} 0; 0 0`} keyTimes="0;0.5;1" calcMode="spline" keySplines={EASE}
      dur={`${dur}s`} repeatCount="indefinite"
    />
  )
}

export default function TrustHands({ art, x, y, k = 1, uid = 'th' }) {
  return (
    <g>
      <defs>
        <radialGradient id={`th-spark-${uid}`}>
          <stop offset="0" stopColor="#fff7ee" />
          <stop offset=".35" stopColor="#ffb066" stopOpacity=".95" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g><image href={robotImg} x={art.robot.x} y={art.robot.y} width={art.robot.w} height={art.robot.h} /><Glide dx={art.robot.dx} /></g>
      <g><image href={peopleImg} x={art.people.x} y={art.people.y} width={art.people.w} height={art.people.h} /><Glide dx={art.people.dx} /></g>

      {/* spark where the fingertips meet */}
      <g transform={`translate(${x} ${y})`}>
        <circle r={22 * k} fill={`url(#th-spark-${uid})`} opacity=".7">
          <animate attributeName="r" values={`${14 * k};${30 * k};${14 * k}`} keyTimes="0;0.5;1" calcMode="spline" keySplines={EASE} dur="3.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".35;1;.35" keyTimes="0;0.5;1" calcMode="spline" keySplines={EASE} dur="3.6s" repeatCount="indefinite" />
        </circle>
        {[0, 1.2, 2.4].map((b, i) => (
          <circle key={i} r={2.4 * k} cx={(i - 1) * 9 * k} fill="#ffb066" opacity="0">
            <animate attributeName="cy" values={`0;${-36 * k}`} dur="3.6s" begin={`${b}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;0" keyTimes="0;0.3;1" dur="3.6s" begin={`${b}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </g>
  )
}
