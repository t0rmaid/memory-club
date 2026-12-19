const svg = (body: string, viewBox = '0 0 120 120') =>
  `<svg viewBox="${viewBox}" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true" focusable="false">${body}</svg>`;

const O = 'stroke="rgb(51 36 77 / 0.22)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

/** Original flat artwork for the mixed familiar-world figure set. */
export const FIGURE_ART: Record<string, string> = {
  elefante: svg(`
    <path d="M94 54c9 4 12 13 7 22" fill="none" stroke="#8fb8dd" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
    <rect x="36" y="80" width="11" height="22" rx="5" fill="#7aa7cf" ${O}/>
    <rect x="74" y="80" width="11" height="22" rx="5" fill="#7aa7cf" ${O}/>
    <ellipse cx="62" cy="66" rx="35" ry="24" fill="#9cc4e8" ${O}/>
    <circle cx="29" cy="59" r="21" fill="#9cc4e8" ${O}/>
    <ellipse cx="40" cy="61" rx="10" ry="14" fill="#f7c8d8" ${O}/>
    <path d="M15 62c-7 11-5 24 4 30 5 4 13 2 13-5 0-7-8-6-8-13" fill="none" stroke="#9cc4e8" stroke-width="10"/>
    <path d="M24 72c5 5 6 10 5 15" fill="none" stroke="#ffffff" stroke-width="5"/>
    <circle cx="28" cy="55" r="3.2" fill="#33244d"/>
    <circle cx="44" cy="102" r="3" fill="#fff"/><circle cx="52" cy="102" r="3" fill="#fff"/>
    <circle cx="80" cy="102" r="3" fill="#fff"/><circle cx="88" cy="102" r="3" fill="#fff"/>`, '-0.2 14.4 112.7 112.7'),
  giraffa: svg(`
    <rect x="46" y="90" width="9" height="22" rx="4" fill="#f59e0b" ${O}/>
    <rect x="76" y="90" width="9" height="22" rx="4" fill="#f59e0b" ${O}/>
    <path d="M78 78 92 32l13 5-9 44z" fill="#ffb703" ${O}/>
    <ellipse cx="66" cy="82" rx="29" ry="17" fill="#ffb703" ${O}/>
    <path d="M90 38c10-7 24-6 30 2 5 7 1 16-8 18-11 3-24-4-27-12-1-4 1-6 5-8z" fill="#ffb703" ${O}/>
    <path d="M98 24l-3-11M112 26l2-11" stroke="#b45309" stroke-width="5" fill="none"/>
    <circle cx="95" cy="12" r="4" fill="#92400e"/><circle cx="114" cy="14" r="4" fill="#92400e"/>
    <circle cx="104" cy="44" r="3" fill="#33244d"/><circle cx="113" cy="50" r="2" fill="#92400e"/>
    <circle cx="58" cy="76" r="6" fill="#d97706" opacity="0.55"/><circle cx="74" cy="86" r="5" fill="#d97706" opacity="0.55"/>
    <circle cx="96" cy="58" r="4" fill="#d97706" opacity="0.55"/><circle cx="88" cy="70" r="3.4" fill="#d97706" opacity="0.55"/>
    <path d="M38 74c-8 3-12 10-11 19" fill="none" stroke="#f59e0b" stroke-width="6"/>`, '14.7 1.7 118.2 118.2'),
  tartaruga: svg(`
    <path d="M20 84a40 32 0 0 1 80 0z" fill="#58b368" ${O}/>
    <path d="M38 62a26 20 0 0 1 34-12M34 78h52" fill="none" stroke="#2f6b3a" stroke-width="4" opacity="0.65"/>
    <circle cx="56" cy="64" r="8" fill="#8fd19a" opacity="0.8"/>
    <ellipse cx="60" cy="86" rx="42" ry="8" fill="#cdeac0" ${O}/>
    <circle cx="104" cy="72" r="13" fill="#8fd19a" ${O}/>
    <circle cx="108" cy="69" r="2.8" fill="#33244d"/>
    <path d="M100 80c4 3 8 3 11 0" fill="none" stroke="#2f6b3a" stroke-width="3"/>
    <ellipse cx="40" cy="94" rx="10" ry="6" fill="#8fd19a" ${O}/>
    <ellipse cx="80" cy="94" rx="10" ry="6" fill="#8fd19a" ${O}/>
    <path d="M18 82l-10 7 11 4z" fill="#8fd19a" ${O}/>`, '-0.2 7.0 125.4 125.4'),
  pinguino: svg(`
    <ellipse cx="60" cy="68" rx="29" ry="40" fill="#29477d" ${O}/>
    <ellipse cx="34" cy="72" rx="9" ry="22" fill="#29477d" transform="rotate(18 34 72)" ${O}/>
    <ellipse cx="86" cy="72" rx="9" ry="22" fill="#29477d" transform="rotate(-18 86 72)" ${O}/>
    <ellipse cx="60" cy="78" rx="18" ry="27" fill="#ffffff"/>
    <path d="M38 40c14 7 30 7 44 0l-3 12c-12 5-24 5-36 0z" fill="#ef476f"/>
    <ellipse cx="51" cy="50" rx="6.5" ry="8.5" fill="#fff"/><ellipse cx="69" cy="50" rx="6.5" ry="8.5" fill="#fff"/>
    <circle cx="51" cy="51" r="3" fill="#33244d"/><circle cx="69" cy="51" r="3" fill="#33244d"/>
    <polygon points="53,59 67,59 60,69" fill="#ff9f1a" ${O}/>
    <ellipse cx="48" cy="108" rx="11" ry="6" fill="#ff9f1a" ${O}/>
    <ellipse cx="73" cy="108" rx="11" ry="6" fill="#ff9f1a" ${O}/>`, '10.2 21.2 99.7 99.7'),
  farfalla: svg(`
    <ellipse cx="37" cy="47" rx="25" ry="17" fill="#ff6bcb" transform="rotate(-24 37 47)" ${O}/>
    <ellipse cx="83" cy="47" rx="25" ry="17" fill="#ff6bcb" transform="rotate(24 83 47)" ${O}/>
    <ellipse cx="41" cy="81" rx="19" ry="13" fill="#8b5cf6" transform="rotate(24 41 81)" ${O}/>
    <ellipse cx="79" cy="81" rx="19" ry="13" fill="#8b5cf6" transform="rotate(-24 79 81)" ${O}/>
    <circle cx="34" cy="44" r="6" fill="#fff" opacity="0.85"/><circle cx="86" cy="44" r="6" fill="#fff" opacity="0.85"/>
    <circle cx="42" cy="82" r="4.5" fill="#fff" opacity="0.85"/><circle cx="78" cy="82" r="4.5" fill="#fff" opacity="0.85"/>
    <ellipse cx="60" cy="65" rx="7" ry="25" fill="#33244d"/>
    <circle cx="60" cy="37" r="9" fill="#33244d"/>
    <path d="M55 31C48 20 40 16 32 16M65 31c7-11 15-15 23-15" fill="none" stroke="#33244d" stroke-width="4"/>
    <circle cx="31" cy="16" r="4" fill="#33244d"/><circle cx="89" cy="16" r="4" fill="#33244d"/>`, '6.0 0.2 108.1 108.1'),
  aereo: svg(`
    <path d="M26 60 14 32h15l12 22z" fill="#ff9f1a" ${O}/>
    <path d="M18 68c22-15 56-19 86-11l9 4c4 2 3 7-1 9l-14 6c-30 9-62 6-80-8z" fill="#4fc3f7" ${O}/>
    <path d="M56 72 76 96h17L82 68z" fill="#2973ff" ${O}/>
    <path d="M24 70c24 8 52 8 74-2" fill="none" stroke="#fff" stroke-width="5" opacity="0.75"/>
    <circle cx="48" cy="63" r="4" fill="#fff"/><circle cx="62" cy="61" r="4" fill="#fff"/><circle cx="76" cy="60" r="4" fill="#fff"/><circle cx="90" cy="60" r="4" fill="#fff"/>
    <path d="M98 68c6 1 10 5 10 9-7 2-14-1-17-7z" fill="#2973ff" ${O}/>`, '6.2 5.5 117.1 117.1'),
  autobus: svg(`
    <rect x="28" y="32" width="64" height="56" rx="13" fill="#ffc93c" ${O}/>
    <rect x="36" y="40" width="48" height="21" rx="7" fill="#bdefff" ${O}/>
    <rect x="52" y="24" width="16" height="10" rx="4" fill="#ef476f" ${O}/>
    <circle cx="40" cy="74" r="6" fill="#fff7d6" ${O}/><circle cx="80" cy="74" r="6" fill="#fff7d6" ${O}/>
    <rect x="52" y="71" width="16" height="7" rx="3.5" fill="#8a5200"/>
    <circle cx="42" cy="92" r="10" fill="#33244d"/><circle cx="78" cy="92" r="10" fill="#33244d"/>
    <circle cx="42" cy="92" r="4" fill="#fff"/><circle cx="78" cy="92" r="4" fill="#fff"/>
    <rect x="32" y="84" width="56" height="7" rx="3.5" fill="#ef476f"/>`, '15.5 17.7 89.0 89.0'),
  barca: svg(`
    <path d="M63 14v66" stroke="#8a5a33" stroke-width="6" stroke-linecap="round"/>
    <polygon points="66,20 66,76 100,76" fill="#ffffff" ${O}/>
    <polygon points="59,30 59,76 31,76" fill="#ffb703" ${O}/>
    <polygon points="63,14 78,20 63,27" fill="#ef476f"/>
    <path d="M22 78h78l-11 20H34z" fill="#ef476f" ${O}/>
    <circle cx="48" cy="87" r="4" fill="#fff"/><circle cx="65" cy="87" r="4" fill="#fff"/><circle cx="82" cy="87" r="4" fill="#fff"/>
    <path d="M18 106c8-7 16-7 24 0s16 7 24 0 16-7 24 0 10 5 14 2" fill="none" stroke="#2973ff" stroke-width="5" stroke-linecap="round"/>`, '3.9 5.1 109.2 109.2'),
  banana: svg(`
    <path d="M28 22c3 34 22 59 52 70 14 5 27 2 31-7 3-8-3-14-13-17C67 59 45 43 35 20c-2-5-8-4-7 2z" fill="#ffd23e" ${O}/>
    <path d="M38 30c7 27 24 46 50 55" fill="none" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
    <path d="M31 24c8-7 16-9 22-7-3 7-9 12-17 14" fill="#8a5a33" ${O}/>`, '21.2 6.7 97.3 97.3'),
  fragola: svg(`
    <path d="M60 106C37 86 26 66 32 51c5-12 18-16 28-12 10-4 23 0 28 12 6 15-4 35-28 55z" fill="#ef476f" ${O}/>
    <path d="M32 42 46 28l14 11 14-12 14 15-15 7H45z" fill="#58b368" ${O}/>
    <path d="M60 34c1-6 4-10 9-13" fill="none" stroke="#2f6b3a" stroke-width="5" stroke-linecap="round"/>
    <g fill="#fff7d6"><ellipse cx="47" cy="62" rx="2.4" ry="3.4"/><ellipse cx="62" cy="58" rx="2.4" ry="3.4"/><ellipse cx="75" cy="66" rx="2.4" ry="3.4"/><ellipse cx="54" cy="78" rx="2.4" ry="3.4"/><ellipse cx="68" cy="82" rx="2.4" ry="3.4"/><ellipse cx="60" cy="93" rx="2.4" ry="3.4"/></g>
    <ellipse cx="43" cy="56" rx="5" ry="9" fill="#fff" opacity="0.35" transform="rotate(-14 43 56)"/>`, '10.2 13.2 99.7 99.7'),
  casa: svg(`
    <rect x="72" y="28" width="13" height="24" rx="3" fill="#b08968" ${O}/>
    <rect x="33" y="57" width="54" height="42" rx="6" fill="#ffe3b3" ${O}/>
    <polygon points="22,60 60,26 98,60" fill="#ef476f" ${O}/>
    <rect x="53" y="73" width="15" height="26" rx="7" fill="#8a5a33" ${O}/>
    <circle cx="64" cy="86" r="2.4" fill="#ffd23e"/>
    <rect x="38" y="66" width="12" height="12" rx="3" fill="#bdefff" ${O}/>
    <rect x="71" y="66" width="12" height="12" rx="3" fill="#bdefff" ${O}/>
    <circle cx="30" cy="100" r="8" fill="#58b368"/><circle cx="91" cy="100" r="8" fill="#58b368"/>
    <ellipse cx="46" cy="106" rx="8" ry="4" fill="#d9c7a7"/><ellipse cx="62" cy="107" rx="8" ry="4" fill="#d9c7a7"/><ellipse cx="78" cy="106" rx="8" ry="4" fill="#d9c7a7"/>`, '11.6 19.3 96.9 96.9'),
  albero: svg(`
    <path d="M54 70h12l4 36H50z" fill="#8a5a33" ${O}/>
    <path d="M58 74 42 58M62 72l16-15" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/>
    <circle cx="60" cy="42" r="27" fill="#58b368" ${O}/>
    <circle cx="38" cy="58" r="18" fill="#58b368" ${O}/>
    <circle cx="82" cy="58" r="18" fill="#58b368" ${O}/>
    <circle cx="60" cy="63" r="20" fill="#58b368"/>
    <g fill="#ef476f"><circle cx="48" cy="38" r="4"/><circle cx="70" cy="30" r="4"/><circle cx="80" cy="56" r="4"/><circle cx="42" cy="62" r="4"/><circle cx="62" cy="68" r="4"/></g>
    <path d="M28 108c4-8 8-10 12-7M84 106c3-7 8-9 12-6" fill="none" stroke="#2f9e44" stroke-width="4" stroke-linecap="round"/>`, '6.0 7.7 108.1 108.1'),
  fiore: svg(`
    <path d="M60 62v44" stroke="#2f9e44" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 88c-12 2-20-4-24-14 12-2 21 4 24 14z" fill="#58b368" ${O}/>
    <path d="M60 96c12 2 20-4 24-14-12-2-21 4-24 14z" fill="#58b368" ${O}/>
    <g fill="#ff8fab" stroke="#c9184a" stroke-width="3">
      <circle cx="60" cy="22" r="13"/><circle cx="60" cy="60" r="13"/><circle cx="41" cy="41" r="13"/><circle cx="79" cy="41" r="13"/>
      <circle cx="47" cy="28" r="12"/><circle cx="73" cy="28" r="12"/><circle cx="47" cy="54" r="12"/><circle cx="73" cy="54" r="12"/>
    </g>
    <circle cx="60" cy="41" r="14" fill="#ffd23e" ${O}/>
    <circle cx="55" cy="39" r="2.2" fill="#33244d"/><circle cx="65" cy="39" r="2.2" fill="#33244d"/>
    <path d="M54 46c4 4 8 4 12 0" fill="none" stroke="#33244d" stroke-width="2.6" stroke-linecap="round"/>`, '3.7 3.0 112.6 112.6'),
  sole: svg(`
    <g stroke="#ffb703" stroke-width="9" stroke-linecap="round">
      <path d="M60 14v12M60 94v12M14 60h12M94 60h12M28 28l8 8M84 84l8 8M92 28l-8 8M36 84l-8 8"/>
    </g>
    <circle cx="60" cy="60" r="26" fill="#ffd23e" ${O}/>
    <circle cx="51" cy="56" r="3" fill="#33244d"/><circle cx="69" cy="56" r="3" fill="#33244d"/>
    <path d="M50 66c6 6 14 6 20 0" fill="none" stroke="#33244d" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="44" cy="64" r="4" fill="#ff8fab" opacity="0.8"/><circle cx="76" cy="64" r="4" fill="#ff8fab" opacity="0.8"/>`, '8.5 8.5 103.0 103.0'),
  arcobaleno: svg(`
    <path d="M22 94a38 38 0 0 1 76 0" fill="none" stroke="#ef476f" stroke-width="10" stroke-linecap="round"/>
    <path d="M32 94a28 28 0 0 1 56 0" fill="none" stroke="#ff9f1a" stroke-width="10" stroke-linecap="round"/>
    <path d="M42 94a18 18 0 0 1 36 0" fill="none" stroke="#ffd23e" stroke-width="10" stroke-linecap="round"/>
    <g fill="#ffffff" stroke="#b8d4ea" stroke-width="3">
      <circle cx="22" cy="94" r="11"/><circle cx="34" cy="98" r="12"/><circle cx="98" cy="94" r="11"/><circle cx="86" cy="98" r="12"/>
    </g>
    <path d="M94 28l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" fill="#ffb703"/>`, '5.1 14.1 109.8 109.8'),
  ombrello: svg(`
    <path d="M60 62v30a10 10 0 0 1-20 0" fill="none" stroke="#33244d" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 18v10" stroke="#33244d" stroke-width="6" stroke-linecap="round"/>
    <path d="M18 64a42 38 0 0 1 84 0c-7-7-14-7-21 0-7-7-14-7-21 0-7-7-14-7-21 0-7-7-14-7-21 0z" fill="#ef476f" ${O}/>
    <path d="M60 26c-8 10-12 22-13 36 8 4 16 4 26 0-1-14-5-26-13-36z" fill="#14b8a6" opacity="0.9"/>`, '11.3 6.5 97.4 97.4'),
  chiave: svg(`
    <circle cx="39" cy="76" r="21" fill="none" stroke="#9c6200" stroke-width="14"/>
    <circle cx="39" cy="76" r="21" fill="none" stroke="#ffcf3f" stroke-width="9"/>
    <path d="M53 62 94 21" stroke="#9c6200" stroke-width="13" stroke-linecap="round"/>
    <path d="M53 62 94 21" stroke="#ffcf3f" stroke-width="8" stroke-linecap="round"/>
    <path d="M79 36l13 4M87 28l11 5" stroke="#9c6200" stroke-width="10" stroke-linecap="round"/>
    <path d="M79 36l13 4M87 28l11 5" stroke="#ffcf3f" stroke-width="6" stroke-linecap="round"/>
    <path d="M92 70l3 6 6 1-5 4 1 7-6-3-6 3 1-7-5-4 6-1z" fill="#ffb703"/>`, '5.5 7.7 103.0 103.0'),
  libro: svg(`
    <rect x="29" y="26" width="62" height="68" rx="9" fill="#14b8a6" ${O}/>
    <rect x="37" y="34" width="46" height="52" rx="6" fill="#fff8e7" ${O}/>
    <path d="M37 34v52" stroke="#0b7285" stroke-width="5"/>
    <path d="M60 48l3.2 6.5 7.2 1-5.2 5.1 1.2 7.1L60 64.4l-6.4 3.3 1.2-7.1-5.2-5.1 7.2-1z" fill="#ffb703" ${O}/>
    <path d="M46 76h28M46 82h18" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
    <path d="M76 26v18l-6-5-6 5V26z" fill="#ef476f" ${O}/>`, '20.2 20.2 79.5 79.5'),
  treno: svg(`
    <circle cx="34" cy="28" r="8" fill="#fff" ${O}/><circle cx="48" cy="18" r="10" fill="#fff" ${O}/><circle cx="64" cy="24" r="7" fill="#fff" ${O}/>
    <rect x="30" y="42" width="13" height="20" rx="3" fill="#33244d" ${O}/>
    <rect x="24" y="58" width="56" height="30" rx="9" fill="#ef476f" ${O}/>
    <rect x="68" y="36" width="30" height="52" rx="9" fill="#2973ff" ${O}/>
    <rect x="75" y="44" width="16" height="15" rx="4" fill="#bdefff" ${O}/>
    <circle cx="48" cy="58" r="10" fill="#ffb703" ${O}/>
    <path d="M24 74h74" stroke="#fff" stroke-width="5" opacity="0.7"/>
    <circle cx="40" cy="94" r="11" fill="#33244d"/><circle cx="72" cy="94" r="13" fill="#33244d"/><circle cx="95" cy="96" r="8" fill="#33244d"/>
    <circle cx="40" cy="94" r="4.5" fill="#fff"/><circle cx="72" cy="94" r="5" fill="#fff"/>
    <polygon points="98,76 112,94 98,94" fill="#ffb703" ${O}/>`, '11.2 0.5 112.6 112.6'),
  pesce: svg(`
    <polygon points="82,48 105,32 105,90 82,74" fill="#ef476f" ${O}/>
    <path d="M20 61c14-19 35-25 54-15 9 5 13 10 13 15s-4 10-13 15c-19 10-40 4-54-15z" fill="#ff9f1a" ${O}/>
    <path d="M48 44c6 10 6 24 0 34M63 45c5 9 5 23 0 32" fill="none" stroke="#14b8a6" stroke-width="5" stroke-linecap="round"/>
    <circle cx="34" cy="57" r="3.4" fill="#33244d"/>
    <path d="M24 66c4 3 8 3 11 0" fill="none" stroke="#9c4400" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="58" cy="42" rx="10" ry="6" fill="#ef476f" transform="rotate(-24 58 42)" ${O}/>
    <circle cx="22" cy="34" r="5" fill="none" stroke="#2973ff" stroke-width="3"/>
    <circle cx="32" cy="22" r="3.6" fill="none" stroke="#2973ff" stroke-width="3"/>`, '10.0 3.2 101.9 101.9'),
  gelato: svg(`
    <path d="M38 62h44l-22 44z" fill="#e8a75c" ${O}/>
    <path d="M45 72l24 22M75 72 51 94M60 66v34" stroke="#b97a35" stroke-width="4" stroke-linecap="round"/>
    <circle cx="46" cy="50" r="17" fill="#ff8fab" ${O}/>
    <circle cx="74" cy="50" r="17" fill="#fff3dc" ${O}/>
    <circle cx="60" cy="34" r="8" fill="#ef476f" ${O}/>
    <path d="M62 27c2-6 6-9 10-11" fill="none" stroke="#2f6b3a" stroke-width="4" stroke-linecap="round"/>
    <g stroke-linecap="round" stroke-width="4"><path d="M42 44l6 6" stroke="#2973ff"/><path d="M70 40l6 6" stroke="#ef476f"/><path d="M58 52l6 5" stroke="#2fbf71"/></g>`, '7.6 8.4 104.7 104.7'),
  carota: svg(`
    <path d="M78 28c13 11 15 27 5 42C69 89 43 101 18 105c4-25 13-49 29-66 9-10 22-16 31-11z" fill="#ff7a1a" ${O}/>
    <path d="M52 62c8 3 16 2 22-3M40 82c7 3 14 2 20-3M62 44c7 2 13 0 18-5" fill="none" stroke="#c65a00" stroke-width="4" stroke-linecap="round"/>
    <g fill="none" stroke="#2fbf71" stroke-width="8" stroke-linecap="round">
      <path d="M76 30C70 18 60 12 48 12"/><path d="M80 28c2-12 8-20 17-25"/><path d="M72 34c-10-4-20-3-28 2"/>
    </g>`, '-1.2 -3.2 115.9 115.9'),
  fungo: svg(`
    <path d="M20 64a40 33 0 0 1 80 0c-13 9-67 9-80 0z" fill="#ef476f" ${O}/>
    <g fill="#fff7d6"><circle cx="42" cy="46" r="7"/><circle cx="66" cy="36" r="9"/><circle cx="84" cy="54" r="6"/></g>
    <path d="M48 63h24l4 32a8 8 0 0 1-8 9H52a8 8 0 0 1-8-9z" fill="#fff3dc" ${O}/>
    <path d="M24 106c4-8 9-10 13-7M84 106c3-7 8-9 12-6" fill="none" stroke="#2f9e44" stroke-width="4" stroke-linecap="round"/>
    <circle cx="32" cy="100" r="3" fill="#ffb703"/><circle cx="92" cy="98" r="3" fill="#ff8fab"/>`, '13.5 21.0 93.0 93.0'),
  nuvola: svg(`
    <g fill="#bdefff" stroke="#5b8db8" stroke-width="3" stroke-linejoin="round">
      <circle cx="42" cy="58" r="17"/><circle cx="63" cy="45" r="21"/><circle cx="83" cy="58" r="15"/>
      <rect x="38" y="56" width="48" height="20" rx="10"/>
    </g>
    <g fill="none" stroke="#2973ff" stroke-width="5" stroke-linecap="round">
      <path d="M38 86l-4 12M60 88l-4 12M82 86l-4 12"/>
    </g>
    <circle cx="24" cy="34" r="4" fill="#ffb703"/><circle cx="98" cy="28" r="3.4" fill="#ffb703"/>`, '15.1 16.4 91.2 91.2'),
  luna: svg(`
    <path d="M80 16a44 44 0 1 0 26 66A35 35 0 0 1 80 16z" fill="#ffd23e" ${O}/>
    <path d="M92 30l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="#ff9f1a"/>
    <circle cx="84" cy="66" r="3" fill="#ffb703"/><circle cx="96" cy="84" r="2.4" fill="#ffb703"/>
    <g fill="#bdefff"><circle cx="28" cy="28" r="3"/><circle cx="38" cy="46" r="2.4"/></g>`, '19.0 10.0 95.0 95.0'),
  pallone: svg(`
    <circle cx="60" cy="62" r="36" fill="#ffffff" ${O}/>
    <polygon points="60,48 73,58 68,73 52,73 47,58" fill="#33244d"/>
    <path d="M60 48V27M73 58l19-7M68 73l12 17M52 73 40 90M47 58 28 51" stroke="#33244d" stroke-width="4" stroke-linecap="round"/>
    <path d="M40 34a36 36 0 0 1 24-8M78 88a36 36 0 0 1-18 8" fill="none" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="46" cy="40" rx="8" ry="5" fill="#e2e8f0" opacity="0.9" transform="rotate(-24 46 40)"/>`, '16.0 18.0 88.0 88.0'),
  cappello: svg(`
    <path d="M27 79a33 27 0 0 1 66 0z" fill="#2973ff" ${O}/>
    <path d="M60 52c-8 8-13 17-15 27M60 52c8 8 13 17 15 27" fill="none" stroke="#fff" stroke-width="4" opacity="0.75"/>
    <path d="M20 79h62c10 0 18 4 18 10s-8 10-18 10H38c-10 0-18-4-18-10s0-10 0-10z" fill="#ef476f" ${O}/>
    <circle cx="60" cy="49" r="6" fill="#ffb703" ${O}/>
    <rect x="34" y="72" width="52" height="9" rx="4.5" fill="#fff" opacity="0.85"/>`, '13.5 19.5 93.0 93.0'),
  mela: svg(`
    <path d="M60 42c3-8 9-13 17-14 1 8-4 15-12 17-3 1-6-1-5-3z" fill="#58b368" ${O}/>
    <path d="M60 44c-3-6-10-9-16-6C35 42 31 50 34 60c3 13 12 26 19 26 3 0 4-1 7-1s4 1 7 1c7 0 16-13 19-26 3-10-1-18-10-22-6-3-13 0-16 6z" fill="#ef476f" ${O}/>
    <path d="M60 42c0-7 2-12 6-16" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="46" cy="58" rx="5" ry="9" fill="#fff" opacity="0.4" transform="rotate(-16 46 58)"/>`, '20.7 19.7 71.7 71.7'),
  camion: svg(`
    <rect x="16" y="38" width="52" height="40" rx="8" fill="#4fc3f7" ${O}/>
    <path d="M68 50h18l14 16v12H68z" fill="#ff9f1a" ${O}/>
    <rect x="74" y="55" width="15" height="12" rx="3" fill="#bdefff" ${O}/>
    <rect x="24" y="47" width="30" height="10" rx="4" fill="#fff" opacity="0.75"/>
    <path d="M16 78h84" stroke="#33244d" stroke-width="5" stroke-linecap="round"/>
    <circle cx="34" cy="86" r="11" fill="#33244d"/><circle cx="82" cy="86" r="11" fill="#33244d"/>
    <circle cx="34" cy="86" r="4.5" fill="#fff"/><circle cx="82" cy="86" r="4.5" fill="#fff"/>
    <circle cx="94" cy="70" r="4" fill="#fff7d6" ${O}/>`, '8.2 16.9 99.7 99.7'),
  moto: svg(`
    <circle cx="32" cy="84" r="17" fill="none" stroke="#33244d" stroke-width="6"/>
    <circle cx="90" cy="84" r="17" fill="none" stroke="#33244d" stroke-width="6"/>
    <circle cx="32" cy="84" r="4" fill="#33244d"/><circle cx="90" cy="84" r="4" fill="#33244d"/>
    <path d="M32 84 52 58h18l20 26M52 58l8 26M70 58l-4-14h12" fill="none" stroke="#ef476f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 50h18l5 10H48z" fill="#2973ff" ${O}/>
    <path d="M78 44l10-6" stroke="#33244d" stroke-width="6" stroke-linecap="round"/>`, '6.1 14.6 109.8 109.8'),
  pizza: svg(`
    <circle cx="60" cy="62" r="38" fill="#ffb703" ${O}/>
    <circle cx="60" cy="62" r="30" fill="#ffd23e"/>
    <g fill="#ef476f" ${O}><circle cx="48" cy="50" r="7"/><circle cx="72" cy="56" r="7"/><circle cx="58" cy="78" r="7"/></g>
    <g fill="#58b368"><circle cx="66" cy="42" r="3.4"/><circle cx="42" cy="70" r="3.4"/><circle cx="76" cy="76" r="3.4"/></g>
    <path d="M34 44a34 34 0 0 1 18-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>`, '14.5 16.5 91.0 91.0'),
  bicicletta: svg(`
    <circle cx="32" cy="82" r="20" fill="none" stroke="#33244d" stroke-width="5"/>
    <circle cx="90" cy="82" r="20" fill="none" stroke="#33244d" stroke-width="5"/>
    <circle cx="58" cy="84" r="7" fill="none" stroke="#33244d" stroke-width="4"/>
    <path d="M32 82 52 54h24l14 28M52 54l6 30M76 54l-18 30M38 46h16l-2 8M82 44l8 10" fill="none" stroke="#ef476f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 44h14" stroke="#33244d" stroke-width="6" stroke-linecap="round"/>`, '3.3 15.1 115.4 115.4'),
  elicottero: svg(`
    <path d="M18 60h84" stroke="#33244d" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 60V44" stroke="#33244d" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="52" cy="68" rx="30" ry="20" fill="#ef476f" ${O}/>
    <ellipse cx="40" cy="64" rx="13" ry="10" fill="#bdefff" ${O}/>
    <path d="M80 62l24-8v14l-22 4z" fill="#2973ff" ${O}/>
    <path d="M96 54l10-8 4 12-8 6z" fill="#ffb703" ${O}/>
    <path d="M34 92h42M44 88v8M68 88v8" fill="none" stroke="#33244d" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="76" r="3.4" fill="#fff"/><circle cx="64" cy="76" r="3.4" fill="#fff"/>`, '9.2 15.7 108.1 108.1'),
  lampada: svg(`
    <path d="M42 24h36l10 34H32z" fill="#ffd23e" ${O}/>
    <path d="M48 24v34M60 24v34M72 24v34" stroke="#f59e0b" stroke-width="4"/>
    <rect x="56" y="58" width="8" height="28" rx="4" fill="#8a5a33" ${O}/>
    <ellipse cx="60" cy="92" rx="24" ry="9" fill="#8a5a33" ${O}/>
    <path d="M28 30l-8-8M92 30l8-8M60 14V6" stroke="#ffb703" stroke-width="5" stroke-linecap="round"/>`, '4.6 -2.4 110.9 110.9'),
  sedia: svg(`
    <path d="M38 18v62M78 18v34" stroke="#8a5a33" stroke-width="9" stroke-linecap="round"/>
    <path d="M38 34h40M38 50h40" stroke="#b08968" stroke-width="8" stroke-linecap="round"/>
    <rect x="30" y="58" width="60" height="12" rx="6" fill="#ef476f" ${O}/>
    <path d="M38 70v32M82 70v32" stroke="#8a5a33" stroke-width="9" stroke-linecap="round"/>
    <circle cx="58" cy="64" r="4" fill="#fff7d6"/>`, '7.9 7.9 104.2 104.2'),
  orologio: svg(`
    <path d="M38 28 30 16M82 28l8-12" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/>
    <circle cx="28" cy="14" r="6" fill="#ffb703" ${O}/><circle cx="92" cy="14" r="6" fill="#ffb703" ${O}/>
    <circle cx="60" cy="66" r="36" fill="#fff8e7" ${O}/>
    <circle cx="60" cy="66" r="29" fill="none" stroke="#ef476f" stroke-width="4"/>
    <path d="M60 66V50M60 66l12 8" stroke="#33244d" stroke-width="5" stroke-linecap="round"/>
    <circle cx="60" cy="66" r="4" fill="#ef476f"/>
    <path d="M36 100l-6 10M84 100l6 10" stroke="#8a5a33" stroke-width="7" stroke-linecap="round"/>`, '0.1 0.1 119.8 119.8'),
};
