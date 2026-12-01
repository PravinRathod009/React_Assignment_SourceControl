// Small flat illustrations for the "Why SourceControl" cards. Pure SVG, no assets to download.
const Frame = ({ children }) => (
  <svg viewBox="40 0 140 88" className="h-full w-full" aria-hidden="true">{children}</svg>
)

export const Roulette = () => (
  <Frame>
    <g stroke="#bcb6a8" strokeWidth="1" strokeDasharray="3 3" fill="none">
      <path d="M110 46 L70 26" /><path d="M110 46 L152 22" /><path d="M110 46 L156 62" /><path d="M110 46 L72 66" /><path d="M110 46 L110 14" />
    </g>
    <circle cx="110" cy="46" r="14" fill="#cfeedd" stroke="#4aa876" strokeWidth="1.5" />
    <g fill="#4aa876"><circle cx="105" cy="42" r="1.8" /><circle cx="114" cy="44" r="1.8" /><circle cx="109" cy="52" r="1.8" /></g>
    <circle cx="70" cy="26" r="7" fill="#d9f0df" stroke="#4aa876" /><circle cx="152" cy="22" r="6" fill="#fff" stroke="#4f8cff" />
    <circle cx="156" cy="62" r="7" fill="#e6e0fb" stroke="#8b7cf6" /><circle cx="72" cy="66" r="7" fill="#e6e0fb" stroke="#8b7cf6" />
    <circle cx="110" cy="14" r="5" fill="#fff" stroke="#4f8cff" strokeWidth="1.5" />
  </Frame>
)
export const Shadow = () => (
  <Frame>
    <circle cx="110" cy="46" r="34" fill="#ece6d6" />
    <path d="M82 84 C82 58 94 46 110 46 C126 46 138 58 138 84Z" fill="#0b1530" />
    <path d="M95 44 C95 32 102 26 110 26 C118 26 125 32 125 44 C125 52 118 56 110 56 C102 56 95 52 95 44Z" fill="#14224a" />
    <path d="M99 42 H121 V48 H99Z" fill="#050a1c" />
    <g stroke="#cfd5e6" strokeWidth="1.4" fill="none"><path d="M148 38 q10 -7 20 0 q-10 7 -20 0Z" /><circle cx="158" cy="38" r="2.4" fill="#cfd5e6" /></g>
    <rect x="62" y="54" width="12" height="10" rx="2" fill="#0b1530" /><path d="M65 54 v-4 a3 3 0 0 1 6 0 v4" stroke="#0b1530" strokeWidth="1.5" fill="none" />
    <circle cx="68" cy="30" r="2.5" fill="none" stroke="#8a93a8" /><path d="M64 38 q4 -4 8 0" stroke="#8a93a8" fill="none" />
  </Frame>
)
export const Blind = () => (
  <Frame>
    <circle cx="106" cy="50" r="30" fill="#e3e8df" />
    <path d="M80 84 C80 66 92 60 106 60 C120 60 132 66 132 84Z" fill="#8fcf9f" />
    <circle cx="106" cy="46" r="13" fill="#f4f1ea" stroke="#0b1530" strokeWidth="1.5" />
    <path d="M97 44 h18 M97 50 h12" stroke="#0b1530" strokeWidth="1.5" />
    <path d="M70 18 l9 16 h-18Z" fill="#fff4d6" stroke="#e0a02a" strokeWidth="1.5" /><path d="M70 23 v6" stroke="#e0a02a" strokeWidth="1.6" />
    <path d="M144 22 l9 3 v8 c0 6 -5 9 -9 11 c-4 -2 -9 -5 -9 -11 v-8Z" fill="#d9f0df" stroke="#4aa876" strokeWidth="1.5" />
  </Frame>
)
export const Audit = () => (
  <Frame>
    <rect x="82" y="10" width="52" height="68" rx="6" fill="#fff" stroke="#9aa3b8" strokeWidth="1.5" />
    <rect x="98" y="6" width="20" height="10" rx="3" fill="#cfd5e6" stroke="#9aa3b8" />
    <g fill="none" stroke="#0b1530" strokeWidth="1.4"><rect x="90" y="24" width="7" height="7" rx="1" /><rect x="90" y="38" width="7" height="7" rx="1" /><rect x="90" y="52" width="7" height="7" rx="1" /></g>
    <g stroke="#b3bacb" strokeWidth="2" strokeLinecap="round"><path d="M102 28 h26" /><path d="M102 42 h20" /><path d="M102 56 h24" /></g>
    <circle cx="132" cy="52" r="13" fill="rgba(255,255,255,.6)" stroke="#0b1530" strokeWidth="2.4" /><path d="M141 62 l12 12" stroke="#0b1530" strokeWidth="3.2" strokeLinecap="round" />
  </Frame>
)
export const ILLUSTRATIONS = { roulette: Roulette, shadow: Shadow, blind: Blind, audit: Audit }
