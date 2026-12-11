export type SvgIllustrationId =
  | '3d-fashion-apparel'
  | '3d-electronics'
  | '3d-perfume-luxury'
  | '3d-food-beverage'
  | '3d-home-furniture'
  | '3d-beauty-models'
  | '3d-campaign-grid'
  | '3d-personal-portraits'
  | '3d-creative-art'
  | '3d-image-restoration'
  | '3d-insights-editorial';

interface CommercialSvgIllustrationProps {
  id: SvgIllustrationId;
  className?: string;
}

export function CommercialSvgIllustration({
  id,
  className = '',
}: CommercialSvgIllustrationProps) {
  switch (id) {
    case '3d-fashion-apparel':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of sculpted fashion apparel drape and frosted glass studio frame"
        >
          <defs>
            <linearGradient id="fa-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F5F8FC" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <radialGradient id="fa-light" cx="310" cy="180" r="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C8F0" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="fa-cyan" x1="280" y1="160" x2="480" y2="470" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#39D9FF" />
              <stop offset="55%" stopColor="#00C8F0" />
              <stop offset="100%" stopColor="#008FB8" />
            </linearGradient>
            <linearGradient id="fa-navy" x1="340" y1="140" x2="490" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#24517D" />
              <stop offset="55%" stopColor="#172B49" />
              <stop offset="100%" stopColor="#101E35" />
            </linearGradient>
            <linearGradient id="fa-plinth" x1="200" y1="450" x2="600" y2="540" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DDEBF5" />
            </linearGradient>
            <filter id="fa-shadow" x="140" y="90" width="520" height="470" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#fa-bg)" />
          <rect width="800" height="600" fill="url(#fa-light)" />
          <ellipse cx="400" cy="505" rx="220" ry="38" fill="#A9C4D9" opacity="0.45" />
          <rect x="210" y="458" width="380" height="44" rx="22" fill="url(#fa-plinth)" />
          <ellipse cx="400" cy="458" rx="190" ry="28" fill="#FFFFFF" />
          <g filter="url(#fa-shadow)">
            <ellipse cx="400" cy="118" rx="24" ry="26" fill="#FFFFFF" />
            <path
              d="M368 156C368 144 432 144 432 156L458 260C476 335 492 405 462 454H338C308 405 324 335 342 260L368 156Z"
              fill="url(#fa-navy)"
            />
            <path
              d="M418 152C382 195 340 250 318 335C308 375 316 426 355 454H430C382 412 372 352 388 292C404 232 436 188 450 162C442 153 430 148 418 152Z"
              fill="url(#fa-cyan)"
            />
            <path
              d="M376 164C412 204 454 270 470 356C478 398 462 434 436 454H388C418 416 422 355 406 296C392 244 374 198 358 172C362 167 369 162 376 164Z"
              fill="#FFFFFF"
              opacity="0.9"
            />
          </g>
          <rect x="506" y="185" width="150" height="190" rx="22" fill="#FFFFFF" fillOpacity="0.65" stroke="#00C8F0" strokeOpacity="0.55" strokeWidth="2.5" />
          <path d="M532 222V208H546M630 222V208H616M532 338V352H546M630 338V352H616" stroke="#00C8F0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="581" cy="280" r="24" fill="#00C8F0" fillOpacity="0.16" />
          <circle cx="581" cy="280" r="9" fill="#00C8F0" />
        </svg>
      );

    case '3d-electronics':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of Midnight Blue wireless headphones and glass smartphone on Ice Blue plinth"
        >
          <defs>
            <linearGradient id="el-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#F5F8FC" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <linearGradient id="el-metal" x1="200" y1="150" x2="460" y2="410" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#24517D" />
              <stop offset="55%" stopColor="#172B49" />
              <stop offset="100%" stopColor="#101E35" />
            </linearGradient>
            <linearGradient id="el-phone" x1="470" y1="150" x2="640" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#24517D" />
              <stop offset="100%" stopColor="#101E35" />
            </linearGradient>
            <linearGradient id="el-screen" x1="485" y1="170" x2="625" y2="430" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EAF4FA" />
              <stop offset="55%" stopColor="#70E5FA" />
              <stop offset="100%" stopColor="#00C8F0" />
            </linearGradient>
            <filter id="el-shadow" x="110" y="100" width="580" height="460" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor="#101E35" floodOpacity="0.16" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#el-bg)" />
          <ellipse cx="400" cy="492" rx="250" ry="36" fill="#A9C4D9" opacity="0.45" />
          <rect x="135" y="428" width="530" height="58" rx="28" fill="#FFFFFF" />
          <g filter="url(#el-shadow)">
            <path
              d="M196 344C196 220 260 144 334 144C408 144 456 220 450 320"
              stroke="url(#el-metal)"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <rect x="164" y="294" width="74" height="118" rx="37" transform="rotate(-12 164 294)" fill="url(#el-metal)" />
            <rect x="178" y="312" width="46" height="82" rx="23" transform="rotate(-12 178 312)" fill="#F5F8FC" />
            <circle cx="204" cy="353" r="14" fill="#00C8F0" />

            <rect x="382" y="296" width="80" height="124" rx="40" transform="rotate(18 382 296)" fill="#FFFFFF" />
            <rect x="396" y="314" width="52" height="88" rx="26" transform="rotate(18 396 314)" fill="#101E35" />

            <g transform="rotate(-8 545 300)">
              <rect x="466" y="152" width="158" height="296" rx="30" fill="url(#el-phone)" />
              <rect x="475" y="161" width="140" height="278" rx="22" fill="url(#el-screen)" />
              <rect x="522" y="173" width="46" height="10" rx="5" fill="#101E35" />
              <circle cx="545" cy="278" r="40" fill="#FFFFFF" fillOpacity="0.88" />
              <circle cx="545" cy="278" r="20" fill="#00C8F0" />
              <rect x="505" y="346" width="80" height="10" rx="5" fill="#FFFFFF" />
              <rect x="518" y="368" width="54" height="8" rx="4" fill="#101E35" fillOpacity="0.24" />
            </g>
          </g>
        </svg>
      );

    case '3d-perfume-luxury':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of faceted cyan crystal perfume bottle on brushed pedestal"
        >
          <defs>
            <linearGradient id="pf-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F5F8FC" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <linearGradient id="pf-cap" x1="340" y1="120" x2="460" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#24517D" />
              <stop offset="50%" stopColor="#172B49" />
              <stop offset="100%" stopColor="#101E35" />
            </linearGradient>
            <linearGradient id="pf-glass" x1="290" y1="240" x2="510" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#EAF4FA" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="pf-liquid" x1="310" y1="270" x2="490" y2="430" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#70E5FA" />
              <stop offset="50%" stopColor="#00C8F0" />
              <stop offset="100%" stopColor="#008FB8" />
            </linearGradient>
            <filter id="pf-shadow" x="220" y="95" width="360" height="420" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor="#101E35" floodOpacity="0.16" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#pf-bg)" />
          <ellipse cx="485" cy="465" rx="160" ry="34" fill="#70E5FA" opacity="0.45" />
          <ellipse cx="400" cy="495" rx="205" ry="34" fill="#A9C4D9" opacity="0.5" />
          <rect x="208" y="446" width="384" height="46" rx="23" fill="#FFFFFF" />
          <g filter="url(#pf-shadow)">
            <rect x="346" y="128" width="108" height="84" rx="16" fill="url(#pf-cap)" />
            <rect x="364" y="136" width="16" height="68" rx="8" fill="#70E5FA" fillOpacity="0.35" />
            <rect x="372" y="212" width="56" height="22" rx="4" fill="#101E35" />
            <rect x="278" y="234" width="244" height="218" rx="44" fill="url(#pf-glass)" />
            <rect x="302" y="266" width="196" height="162" rx="30" fill="url(#pf-liquid)" fillOpacity="0.9" />
            <path d="M312 248H364L340 436H298L312 248Z" fill="#FFFFFF" fillOpacity="0.32" />
            <rect x="352" y="324" width="96" height="48" rx="12" fill="#FFFFFF" fillOpacity="0.95" />
            <circle cx="400" cy="348" r="10" fill="#101E35" />
          </g>
        </svg>
      );

    case '3d-food-beverage':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of frosted artisan beverage bottle and crystal ice cubes"
        >
          <defs>
            <linearGradient id="fb-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <linearGradient id="fb-bottle" x1="310" y1="120" x2="450" y2="460" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EAF4FA" />
              <stop offset="55%" stopColor="#70E5FA" />
              <stop offset="100%" stopColor="#008FB8" />
            </linearGradient>
            <radialGradient id="fb-orb" cx="530" cy="370" r="85" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#39D9FF" />
              <stop offset="100%" stopColor="#008FB8" />
            </radialGradient>
            <filter id="fb-shadow" x="220" y="75" width="420" height="430" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#fb-bg)" />
          <ellipse cx="415" cy="490" rx="230" ry="34" fill="#A9C4D9" opacity="0.45" />
          <rect x="175" y="440" width="450" height="48" rx="24" fill="#FFFFFF" />
          <g filter="url(#fb-shadow)">
            <path
              d="M352 108H396L410 198C430 226 442 256 442 292V430C442 448 428 460 410 460H338C320 460 306 448 306 430V292C306 256 318 226 338 198L352 108Z"
              fill="url(#fb-bottle)"
            />
            <rect x="346" y="88" width="56" height="24" rx="8" fill="#101E35" />
            <rect x="322" y="274" width="104" height="120" rx="18" fill="#FFFFFF" fillOpacity="0.95" />
            <circle cx="374" cy="322" r="22" fill="#00C8F0" />
            <rect x="342" y="358" width="64" height="8" rx="4" fill="#101E35" fillOpacity="0.2" />
            <circle cx="540" cy="402" r="58" fill="url(#fb-orb)" />
            <circle cx="540" cy="402" r="44" fill="#F5F8FC" />
            <path d="M540 366V438M504 402H576M515 377L565 427M565 377L515 427" stroke="#00C8F0" strokeWidth="6" strokeLinecap="round" />
            <rect x="230" y="388" width="58" height="58" rx="16" transform="rotate(-14 230 388)" fill="#70E5FA" fillOpacity="0.65" />
          </g>
        </svg>
      );

    case '3d-home-furniture':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of sculptural architectural chair and glowing cyan dome lamp"
        >
          <defs>
            <linearGradient id="hf-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <linearGradient id="hf-chair" x1="170" y1="210" x2="400" y2="430" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5F8FC" />
              <stop offset="100%" stopColor="#A9C4D9" />
            </linearGradient>
            <linearGradient id="hf-frame" x1="170" y1="280" x2="420" y2="490" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#24517D" />
              <stop offset="100%" stopColor="#101E35" />
            </linearGradient>
            <filter id="hf-shadow" x="120" y="170" width="540" height="360" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#hf-bg)" />
          <polygon points="80,0 440,0 260,600 0,600" fill="#70E5FA" opacity="0.18" />
          <ellipse cx="400" cy="492" rx="270" ry="32" fill="#A9C4D9" opacity="0.45" />
          <g filter="url(#hf-shadow)">
            <rect x="200" y="218" width="184" height="142" rx="44" fill="url(#hf-chair)" />
            <rect x="176" y="336" width="232" height="72" rx="34" fill="#FFFFFF" />
            <path
              d="M178 476V336C178 308 198 290 226 290H242M406 476V336C406 308 386 290 358 290H342"
              stroke="url(#hf-frame)"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <rect x="468" y="346" width="168" height="22" rx="11" fill="#FFFFFF" />
            <rect x="530" y="368" width="44" height="110" rx="12" fill="#172B49" />
            <path d="M510 248C510 222 594 222 594 248L614 300H490L510 248Z" fill="#EAF4FA" />
            <ellipse cx="552" cy="322" rx="28" ry="24" fill="#00C8F0" />
          </g>
        </svg>
      );

    case '3d-beauty-models':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of sculptural porcelain beauty profile and frosted cyan serum dropper"
        >
          <defs>
            <linearGradient id="bm-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <radialGradient id="bm-head" cx="345" cy="215" r="145" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#EAF4FA" />
              <stop offset="100%" stopColor="#A9C4D9" />
            </radialGradient>
            <linearGradient id="bm-serum" x1="470" y1="220" x2="585" y2="440" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#39D9FF" />
              <stop offset="50%" stopColor="#00C8F0" />
              <stop offset="100%" stopColor="#008FB8" />
            </linearGradient>
            <filter id="bm-shadow" x="170" y="85" width="460" height="440" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#bm-bg)" />
          <circle cx="400" cy="300" r="210" fill="#FFFFFF" opacity="0.7" />
          <g filter="url(#bm-shadow)">
            <circle cx="340" cy="215" r="76" fill="url(#bm-head)" />
            <path d="M236 458C236 376 280 326 340 326C400 326 444 376 444 458H236Z" fill="url(#bm-head)" />
            <rect x="424" y="168" width="186" height="278" rx="34" fill="#FFFFFF" fillOpacity="0.75" stroke="#00C8F0" strokeOpacity="0.45" strokeWidth="2.5" />
            <rect x="480" y="256" width="74" height="148" rx="22" fill="url(#bm-serum)" />
            <rect x="502" y="220" width="30" height="36" rx="6" fill="#101E35" />
            <rect x="508" y="198" width="18" height="24" rx="9" fill="#00C8F0" />
          </g>
        </svg>
      );

    case '3d-campaign-grid':
      return (
        <svg
          viewBox="0 0 1280 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of layered frosted glass advertising campaign boards"
        >
          <defs>
            <linearGradient id="cg-bg" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#F5F8FC" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <linearGradient id="cg-accent" x1="420" y1="160" x2="860" y2="540" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#172B49" />
              <stop offset="55%" stopColor="#24517D" />
              <stop offset="100%" stopColor="#00C8F0" />
            </linearGradient>
            <filter id="cg-shadow" x="140" y="75" width="1000" height="570" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="28" stdDeviation="28" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="1280" height="720" fill="url(#cg-bg)" />
          <g filter="url(#cg-shadow)">
            <rect x="200" y="140" width="260" height="420" rx="34" fill="#FFFFFF" />
            <rect x="228" y="168" width="204" height="240" rx="22" fill="#EAF4FA" />
            <circle cx="330" cy="288" r="46" fill="#00C8F0" opacity="0.85" />
            <rect x="242" y="440" width="140" height="16" rx="8" fill="#101E35" opacity="0.2" />
            <rect x="242" y="472" width="100" height="12" rx="6" fill="#A9C4D9" opacity="0.4" />

            <rect x="810" y="170" width="290" height="370" rx="34" fill="#FFFFFF" />
            <rect x="838" y="198" width="234" height="234" rx="24" fill="#101E35" />
            <circle cx="955" cy="315" r="56" fill="#00C8F0" opacity="0.92" />
            <rect x="850" y="460" width="160" height="16" rx="8" fill="#A9C4D9" opacity="0.5" />

            <rect x="380" y="110" width="520" height="495" rx="40" fill="#FFFFFF" fillOpacity="0.92" stroke="#00C8F0" strokeOpacity="0.3" strokeWidth="3" />
            <rect x="416" y="146" width="448" height="288" rx="28" fill="url(#cg-accent)" />
            <circle cx="640" cy="290" r="68" fill="#70E5FA" fillOpacity="0.28" />
            <circle cx="640" cy="290" r="34" fill="#00C8F0" />
            <rect x="432" y="468" width="240" height="22" rx="11" fill="#101E35" />
            <rect x="432" y="510" width="180" height="16" rx="8" fill="#24517D" fillOpacity="0.35" />
            <rect x="742" y="470" width="110" height="44" rx="14" fill="#00C8F0" />
          </g>
        </svg>
      );

    case '3d-personal-portraits':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of frosted glass portrait, family, and couple keepsake frames"
        >
          <defs>
            <linearGradient id="pp-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <filter id="pp-shadow" x="100" y="80" width="600" height="440" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor="#101E35" floodOpacity="0.13" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#pp-bg)" />
          <g filter="url(#pp-shadow)">
            <rect x="130" y="145" width="210" height="280" rx="30" transform="rotate(-6 130 145)" fill="#FFFFFF" />
            <circle cx="242" cy="235" r="36" fill="#EAF4FA" />
            <path d="M192 360C192 318 214 295 246 295C278 295 300 318 300 360H192Z" fill="#24517D" />

            <rect x="460" y="155" width="210" height="280" rx="30" transform="rotate(6 460 155)" fill="#FFFFFF" />
            <circle cx="536" cy="260" r="34" fill="#70E5FA" />
            <circle cx="574" cy="260" r="34" fill="#00C8F0" fillOpacity="0.85" />

            <rect x="275" y="110" width="250" height="360" rx="36" fill="#FFFFFF" fillOpacity="0.94" stroke="#00C8F0" strokeOpacity="0.4" strokeWidth="3" />
            <rect x="302" y="138" width="196" height="220" rx="24" fill="#101E35" />
            <circle cx="400" cy="212" r="34" fill="#FFFFFF" />
            <path d="M342 332C342 292 368 266 400 266C432 266 458 292 458 332H342Z" fill="#00C8F0" />
            <rect x="348" y="388" width="104" height="12" rx="6" fill="#101E35" fillOpacity="0.2" />
            <rect x="366" y="414" width="68" height="10" rx="5" fill="#00C8F0" />
          </g>
        </svg>
      );

    case '3d-creative-art':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of sculptural spheres, cyan torus ring, and frosted prism"
        >
          <defs>
            <linearGradient id="ca-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <radialGradient id="ca-orb" cx="385" cy="255" r="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#39D9FF" />
              <stop offset="50%" stopColor="#00C8F0" />
              <stop offset="100%" stopColor="#101E35" />
            </radialGradient>
            <filter id="ca-shadow" x="150" y="90" width="500" height="430" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor="#101E35" floodOpacity="0.16" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#ca-bg)" />
          <g filter="url(#ca-shadow)">
            <rect x="215" y="135" width="370" height="320" rx="54" fill="#FFFFFF" fillOpacity="0.78" stroke="#00C8F0" strokeOpacity="0.35" strokeWidth="3" />
            <circle cx="400" cy="295" r="118" stroke="#172B49" strokeWidth="34" />
            <circle cx="400" cy="295" r="78" fill="url(#ca-orb)" />
            <ellipse cx="372" cy="262" rx="22" ry="12" transform="rotate(-24 372 262)" fill="#FFFFFF" fillOpacity="0.45" />
            <circle cx="545" cy="205" r="32" fill="#00C8F0" />
          </g>
        </svg>
      );

    case '3d-image-restoration':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D illustration of frosted cyan restoration lens sharpening studio planes"
        >
          <defs>
            <linearGradient id="ir-bg" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <filter id="ir-shadow" x="130" y="90" width="540" height="420" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="800" height="600" fill="url(#ir-bg)" />
          <g filter="url(#ir-shadow)">
            <rect x="165" y="125" width="470" height="340" rx="36" fill="#FFFFFF" />
            <rect x="195" y="155" width="200" height="280" rx="22" fill="#EAF4FA" />
            <circle cx="295" cy="265" r="46" fill="#A9C4D9" />
            <rect x="405" y="155" width="200" height="280" rx="22" fill="#101E35" />
            <circle cx="505" cy="265" r="46" fill="#00C8F0" />
            <rect x="386" y="112" width="28" height="366" rx="14" fill="#FFFFFF" stroke="#00C8F0" strokeWidth="3" />
          </g>
        </svg>
      );

    case '3d-insights-editorial':
    default:
      return (
        <svg
          viewBox="0 0 1280 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Minimalist 3D editorial illustration of frosted glass reading sheets and cyan light"
        >
          <defs>
            <linearGradient id="in-bg" x1="0" y1="0" x2="1280" y2="720" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#F5F8FC" />
              <stop offset="100%" stopColor="#EAF4FA" />
            </linearGradient>
            <filter id="in-shadow" x="220" y="70" width="840" height="580" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="26" stdDeviation="26" floodColor="#101E35" floodOpacity="0.14" />
            </filter>
          </defs>
          <rect width="1280" height="720" fill="url(#in-bg)" />
          <g filter="url(#in-shadow)">
            <rect x="275" y="120" width="520" height="470" rx="38" fill="#FFFFFF" />
            <rect x="325" y="168" width="420" height="195" rx="24" fill="#101E35" />
            <circle cx="420" cy="265" r="48" fill="#70E5FA" opacity="0.3" />
            <circle cx="420" cy="265" r="20" fill="#00C8F0" />
            <rect x="325" y="400" width="320" height="22" rx="11" fill="#101E35" />
            <rect x="325" y="442" width="380" height="14" rx="7" fill="#24517D" opacity="0.28" />
            <rect x="325" y="472" width="290" height="14" rx="7" fill="#A9C4D9" opacity="0.45" />

            <rect x="650" y="210" width="355" height="330" rx="34" fill="#FFFFFF" fillOpacity="0.9" stroke="#00C8F0" strokeOpacity="0.35" strokeWidth="3" />
            <rect x="692" y="255" width="90" height="90" rx="22" fill="#00C8F0" />
            <rect x="692" y="378" width="240" height="18" rx="9" fill="#101E35" />
            <rect x="692" y="416" width="200" height="12" rx="6" fill="#24517D" opacity="0.3" />
            <rect x="692" y="446" width="160" height="12" rx="6" fill="#A9C4D9" opacity="0.45" />
          </g>
        </svg>
      );
  }
}
