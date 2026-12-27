// Handcrafted SVG scenery & board-frame ornaments for every board theme.
// All elements are pointer-events:none and clipped cleanly inside fixed/relative wrappers.

const STAGE_SVGS = {
  noel: `
    <div class="stage-garland">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none">
        <path d="M-20 12 Q 150 68, 300 22 T 600 26 T 900 22 T 1220 14" stroke="#164e3f" stroke-width="4" stroke-linecap="round"/>
        <path d="M-20 12 Q 150 68, 300 22 T 600 26 T 900 22 T 1220 14" stroke="#2d7a62" stroke-width="1.6" stroke-dasharray="6 8"/>
        <g class="bulbs-a">
          <circle cx="95" cy="40" r="16" fill="#ff4d5a" opacity=".24"/><ellipse cx="95" cy="40" rx="5.5" ry="8" fill="#ff5e6c" stroke="#fff3c4" stroke-width="1"/>
          <circle cx="290" cy="28" r="16" fill="#38bdf8" opacity=".24"/><ellipse cx="290" cy="28" rx="5.5" ry="8" fill="#7dd3fc" stroke="#ffffff" stroke-width="1"/>
          <circle cx="505" cy="44" r="16" fill="#facc15" opacity=".28"/><ellipse cx="505" cy="44" rx="5.5" ry="8" fill="#fef08a" stroke="#ffffff" stroke-width="1"/>
          <circle cx="715" cy="40" r="16" fill="#ff4d5a" opacity=".24"/><ellipse cx="715" cy="40" rx="5.5" ry="8" fill="#ff5e6c" stroke="#fff3c4" stroke-width="1"/>
          <circle cx="920" cy="28" r="16" fill="#34d399" opacity=".24"/><ellipse cx="920" cy="28" rx="5.5" ry="8" fill="#6ee7b7" stroke="#ffffff" stroke-width="1"/>
          <circle cx="1115" cy="36" r="16" fill="#facc15" opacity=".28"/><ellipse cx="1115" cy="36" rx="5.5" ry="8" fill="#fef08a" stroke="#ffffff" stroke-width="1"/>
        </g>
        <g class="bulbs-b">
          <circle cx="195" cy="46" r="16" fill="#facc15" opacity=".28"/><ellipse cx="195" cy="46" rx="5.5" ry="8" fill="#fde047" stroke="#ffffff" stroke-width="1"/>
          <circle cx="400" cy="42" r="16" fill="#34d399" opacity=".24"/><ellipse cx="400" cy="42" rx="5.5" ry="8" fill="#6ee7b7" stroke="#ffffff" stroke-width="1"/>
          <circle cx="605" cy="32" r="16" fill="#ff4d5a" opacity=".24"/><ellipse cx="605" cy="32" rx="5.5" ry="8" fill="#ff6b78" stroke="#fff3c4" stroke-width="1"/>
          <circle cx="815" cy="44" r="16" fill="#38bdf8" opacity=".24"/><ellipse cx="815" cy="44" rx="5.5" ry="8" fill="#7dd3fc" stroke="#ffffff" stroke-width="1"/>
          <circle cx="1020" cy="42" r="16" fill="#ff4d5a" opacity=".24"/><ellipse cx="1020" cy="42" rx="5.5" ry="8" fill="#ff5e6c" stroke="#fff3c4" stroke-width="1"/>
        </g>
      </svg>
    </div>
    <svg class="stage-corner tl noel-pine" viewBox="0 0 180 180" fill="none">
      <path d="M0 0 L150 0 Q95 32 45 78 Q18 110 0 155Z" fill="#0d3b2e" opacity=".75"/>
      <path d="M8 10 Q55 18 98 4M4 34 Q42 42 78 24M6 62 Q34 64 58 46" stroke="#2c7a60" stroke-width="6" stroke-linecap="round"/>
      <path d="M12 10 Q50 18 88 8" stroke="#e6f7ff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
      <circle cx="38" cy="36" r="6" fill="#ef4444"/><circle cx="49" cy="42" r="5" fill="#dc2626"/><circle cx="32" cy="47" r="5" fill="#f87171"/>
      <circle cx="36" cy="34" r="1.8" fill="#fff" opacity=".8"/>
      <circle cx="72" cy="24" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="69" cy="21" r="2.2" fill="#fffbe6"/>
    </svg>
    <svg class="stage-corner tr noel-pine flip" viewBox="0 0 180 180" fill="none">
      <path d="M0 0 L150 0 Q95 32 45 78 Q18 110 0 155Z" fill="#0d3b2e" opacity=".75"/>
      <path d="M8 10 Q55 18 98 4M4 34 Q42 42 78 24M6 62 Q34 64 58 46" stroke="#2c7a60" stroke-width="6" stroke-linecap="round"/>
      <path d="M12 10 Q50 18 88 8" stroke="#e6f7ff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
      <circle cx="38" cy="36" r="6" fill="#ef4444"/><circle cx="49" cy="42" r="5" fill="#dc2626"/><circle cx="32" cy="47" r="5" fill="#f87171"/>
      <circle cx="36" cy="34" r="1.8" fill="#fff" opacity=".8"/>
      <circle cx="72" cy="24" r="8" fill="#facc15" stroke="#b45309" stroke-width="1.5"/>
      <circle cx="69" cy="21" r="2.2" fill="#fffbe6"/>
    </svg>
    <div class="stage-floor noel-snowbank">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
        <path d="M0 78 Q220 26 480 68 T980 56 T1440 72 L1440 120 L0 120Z" fill="#d9f2ff" opacity=".22"/>
        <path d="M0 95 Q320 48 660 84 T1220 74 L1440 88 L1440 120 L0 120Z" fill="#ffffff" opacity=".28"/>
      </svg>
    </div>`,

  tet: `
    <div class="tet-lantern left">
      <svg viewBox="0 0 90 190" fill="none">
        <line x1="45" y1="0" x2="45" y2="28" stroke="#facc15" stroke-width="2.5"/>
        <rect x="31" y="26" width="28" height="9" rx="3" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
        <ellipse cx="45" cy="70" rx="34" ry="37" fill="#dc2626" stroke="#facc15" stroke-width="2.4"/>
        <ellipse cx="45" cy="70" rx="22" ry="36" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/>
        <ellipse cx="45" cy="70" rx="10" ry="36" stroke="#fde047" stroke-width="1.2" opacity=".65"/>
        <circle cx="45" cy="70" r="14" fill="#fef08a" opacity=".2"/>
        <rect x="33" y="59" width="24" height="22" rx="4" transform="rotate(45 45 70)" fill="#facc15" stroke="#991b1b" stroke-width="1.5"/>
        <circle cx="45" cy="70" r="4" fill="#b91c1c"/>
        <rect x="31" y="105" width="28" height="9" rx="3" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
        <path d="M45 114 L45 142 M39 124 L35 162 M45 124 L45 168 M51 124 L55 162" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="45" cy="122" r="5" fill="#ef4444" stroke="#facc15" stroke-width="1.5"/>
      </svg>
    </div>
    <div class="tet-lantern right">
      <svg viewBox="0 0 90 190" fill="none">
        <line x1="45" y1="0" x2="45" y2="24" stroke="#facc15" stroke-width="2.5"/>
        <rect x="31" y="22" width="28" height="9" rx="3" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
        <ellipse cx="45" cy="66" rx="34" ry="37" fill="#dc2626" stroke="#facc15" stroke-width="2.4"/>
        <ellipse cx="45" cy="66" rx="22" ry="36" stroke="#fbbf24" stroke-width="1.4" opacity=".75"/>
        <ellipse cx="45" cy="66" rx="10" ry="36" stroke="#fde047" stroke-width="1.2" opacity=".65"/>
        <circle cx="45" cy="66" r="14" fill="#fef08a" opacity=".2"/>
        <rect x="33" y="55" width="24" height="22" rx="4" transform="rotate(45 45 66)" fill="#facc15" stroke="#991b1b" stroke-width="1.5"/>
        <circle cx="45" cy="66" r="4" fill="#b91c1c"/>
        <rect x="31" y="101" width="28" height="9" rx="3" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>
        <path d="M45 110 L45 138 M39 120 L35 158 M45 120 L45 164 M51 120 L55 158" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="45" cy="118" r="5" fill="#ef4444" stroke="#facc15" stroke-width="1.5"/>
      </svg>
    </div>
    <svg class="stage-corner bl tet-branch" viewBox="0 0 220 160" fill="none">
      <path d="M-10 155 Q55 120 115 92 T205 64" stroke="#5c2814" stroke-width="7" stroke-linecap="round"/>
      <path d="M68 114 Q98 85 120 55" stroke="#5c2814" stroke-width="4.5" stroke-linecap="round"/>
      <g fill="#facc15" stroke="#b45309" stroke-width="1.1">
        <g transform="translate(118,56)"><circle cx="0" cy="-7" r="6"/><circle cx="7" cy="-2" r="6"/><circle cx="4" cy="6" r="6"/><circle cx="-4" cy="6" r="6"/><circle cx="-7" cy="-2" r="6"/><circle r="3.2" fill="#dc2626" stroke="none"/></g>
        <g transform="translate(166,76) scale(.9)"><circle cx="0" cy="-7" r="6"/><circle cx="7" cy="-2" r="6"/><circle cx="4" cy="6" r="6"/><circle cx="-4" cy="6" r="6"/><circle cx="-7" cy="-2" r="6"/><circle r="3.2" fill="#dc2626" stroke="none"/></g>
        <g transform="translate(86,105) scale(.78)"><circle cx="0" cy="-7" r="6"/><circle cx="7" cy="-2" r="6"/><circle cx="4" cy="6" r="6"/><circle cx="-4" cy="6" r="6"/><circle cx="-7" cy="-2" r="6"/><circle r="3.2" fill="#dc2626" stroke="none"/></g>
      </g>
    </svg>`,

  sakura: `
    <svg class="stage-corner tl sakura-branch" viewBox="0 0 280 200" fill="none">
      <path d="M-15 35 Q85 28 165 66 T265 92" stroke="#6b3446" stroke-width="8" stroke-linecap="round"/>
      <path d="M72 38 Q110 74 148 112" stroke="#6b3446" stroke-width="5" stroke-linecap="round"/>
      <path d="M135 55 Q176 34 214 26" stroke="#6b3446" stroke-width="4" stroke-linecap="round"/>
      <g class="blossom" transform="translate(88,42)">
        <ellipse rx="7" ry="12" transform="rotate(0) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(72) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(144) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(216) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(288) translate(0,-10)" fill="#ffc9df"/><circle r="4.5" fill="#fde047"/>
      </g>
      <g class="blossom" transform="translate(152,70) scale(1.15)">
        <ellipse rx="7" ry="12" transform="rotate(15) translate(0,-10)" fill="#ffd1e4"/><ellipse rx="7" ry="12" transform="rotate(87) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(159) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(231) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(303) translate(0,-10)" fill="#ffd1e4"/><circle r="4.5" fill="#f59e0b"/>
      </g>
      <g class="blossom" transform="translate(212,28) scale(.85)">
        <ellipse rx="7" ry="12" transform="rotate(0) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(72) translate(0,-10)" fill="#ffc9df"/><ellipse rx="7" ry="12" transform="rotate(144) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(216) translate(0,-10)" fill="#ffc9df"/><ellipse rx="7" ry="12" transform="rotate(288) translate(0,-10)" fill="#ffb3d1"/><circle r="4.2" fill="#fde047"/>
      </g>
      <g class="blossom" transform="translate(145,112) scale(.82)">
        <ellipse rx="7" ry="12" transform="rotate(25) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(97) translate(0,-10)" fill="#ffd6e7"/><ellipse rx="7" ry="12" transform="rotate(169) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(241) translate(0,-10)" fill="#ffd6e7"/><ellipse rx="7" ry="12" transform="rotate(313) translate(0,-10)" fill="#ffb3d1"/><circle r="4" fill="#fde047"/>
      </g>
    </svg>
    <svg class="stage-corner br sakura-branch flip-xy" viewBox="0 0 260 180" fill="none">
      <path d="M-15 35 Q85 28 165 66 T245 86" stroke="#6b3446" stroke-width="7" stroke-linecap="round" opacity=".75"/>
      <g transform="translate(120,52) scale(.9)">
        <ellipse rx="7" ry="12" transform="rotate(0) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(72) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(144) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(216) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(288) translate(0,-10)" fill="#ffc9df"/><circle r="4.2" fill="#fde047"/>
      </g>
      <g transform="translate(192,72) scale(.75)">
        <ellipse rx="7" ry="12" transform="rotate(20) translate(0,-10)" fill="#ffd1e4"/><ellipse rx="7" ry="12" transform="rotate(92) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(164) translate(0,-10)" fill="#ffb3d1"/><ellipse rx="7" ry="12" transform="rotate(236) translate(0,-10)" fill="#ff9ac2"/><ellipse rx="7" ry="12" transform="rotate(308) translate(0,-10)" fill="#ffd1e4"/><circle r="4" fill="#f59e0b"/>
      </g>
    </svg>`,

  autumn: `
    <div class="autumn-sunbeams"></div>
    <svg class="stage-corner tl autumn-bough" viewBox="0 0 240 180" fill="none">
      <path d="M-10 25 Q70 30 142 64 T225 78" stroke="#6c3214" stroke-width="7" stroke-linecap="round"/>
      <g fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3">
        <path d="M84 18 L92 34 L110 34 L98 46 L104 62 L84 52 L64 62 L70 46 L58 34 L76 34Z"/>
      </g>
      <g fill="#ea580c" stroke="#9a3412" stroke-width="1.3" transform="translate(62,24) rotate(22 84 42) scale(.86)">
        <path d="M84 18 L92 34 L110 34 L98 46 L104 62 L84 52 L64 62 L70 46 L58 34 L76 34Z"/>
      </g>
      <g fill="#f59e0b" stroke="#b45309" stroke-width="1.3" transform="translate(115,36) rotate(-18 84 42) scale(.76)">
        <path d="M84 18 L92 34 L110 34 L98 46 L104 62 L84 52 L64 62 L70 46 L58 34 L76 34Z"/>
      </g>
    </svg>
    <svg class="stage-corner br autumn-bough flip-xy" viewBox="0 0 220 160" fill="none">
      <path d="M-10 25 Q70 30 142 64" stroke="#6c3214" stroke-width="6" stroke-linecap="round" opacity=".8"/>
      <g fill="#ea580c" stroke="#9a3412" stroke-width="1.3" transform="translate(30,10) scale(.85)">
        <path d="M84 18 L92 34 L110 34 L98 46 L104 62 L84 52 L64 62 L70 46 L58 34 L76 34Z"/>
      </g>
      <g fill="#dc2626" stroke="#7f1d1d" stroke-width="1.3" transform="translate(82,28) rotate(18 84 42) scale(.72)">
        <path d="M84 18 L92 34 L110 34 L98 46 L104 62 L84 52 L64 62 L70 46 L58 34 L76 34Z"/>
      </g>
    </svg>`,

  rain: `
    <div class="rain-lightning"></div>
    <div class="rain-bokeh">
      <i style="left:8%;top:18%;width:74px;height:74px;--c:#38bdf8"></i>
      <i style="left:82%;top:24%;width:92px;height:92px;--c:#818cf8"></i>
      <i style="left:16%;top:74%;width:64px;height:64px;--c:#22d3ee"></i>
      <i style="left:86%;top:78%;width:80px;height:80px;--c:#38bdf8"></i>
    </div>`,

  sunset: `
    <div class="sunset-orb"></div>
    <svg class="stage-corner bl sunset-palm" viewBox="0 0 220 220" fill="none">
      <path d="M22 225 Q38 150 76 92" stroke="#692638" stroke-width="11" stroke-linecap="round" opacity=".55"/>
      <g fill="#7a2c40" opacity=".48">
        <path d="M74 94 Q25 68 2 92 Q36 88 74 94Z"/>
        <path d="M74 94 Q40 42 18 32 Q52 54 74 94Z"/>
        <path d="M74 94 Q88 38 122 26 Q98 58 74 94Z"/>
        <path d="M74 94 Q126 62 162 80 Q118 82 74 94Z"/>
        <path d="M74 94 Q118 98 144 134 Q106 112 74 94Z"/>
      </g>
    </svg>
    <div class="stage-floor sunset-waves">
      <svg viewBox="0 0 1440 130" preserveAspectRatio="none" fill="none">
        <path d="M0 72 Q240 34 480 68 T960 62 T1440 70 L1440 130 L0 130Z" fill="#fb7185" opacity=".2"/>
        <path d="M0 92 Q300 62 600 90 T1200 84 L1440 94 L1440 130 L0 130Z" fill="#f97316" opacity=".18"/>
      </svg>
    </div>`,

  arcane: `
    <div class="arcane-mandala">
      <svg viewBox="0 0 420 420" fill="none">
        <circle cx="210" cy="210" r="196" stroke="#c084fc" stroke-width="1.3" stroke-dasharray="7 7" opacity=".38"/>
        <circle cx="210" cy="210" r="172" stroke="#facc15" stroke-width="1.1" opacity=".32"/>
        <circle cx="210" cy="210" r="128" stroke="#a855f7" stroke-width="1.2" stroke-dasharray="14 6" opacity=".36"/>
        <polygon points="210,16 378,307 42,307" stroke="#fde047" stroke-width="1.1" opacity=".24"/>
        <polygon points="210,404 378,113 42,113" stroke="#c084fc" stroke-width="1.1" opacity=".24"/>
        <polygon points="210,44 352,210 210,376 68,210" stroke="#818cf8" stroke-width="1.1" opacity=".26"/>
        <g fill="#fde047" opacity=".55">
          <circle cx="210" cy="16" r="3.5"/><circle cx="210" cy="404" r="3.5"/>
          <circle cx="16" cy="210" r="3.5"/><circle cx="404" cy="210" r="3.5"/>
          <circle cx="72" cy="72" r="2.8"/><circle cx="348" cy="72" r="2.8"/>
          <circle cx="72" cy="348" r="2.8"/><circle cx="348" cy="348" r="2.8"/>
        </g>
      </svg>
    </div>`,
};

const FRAME_SVGS = {
  noel: `
    <svg class="frame-snow-top" viewBox="0 0 600 28" preserveAspectRatio="none" fill="none">
      <path d="M6 12 Q45 0 92 10 Q145 19 195 7 Q255 -2 315 11 Q375 20 435 8 Q495 -1 548 10 Q578 16 594 11 L594 20 Q562 24 535 17 Q500 28 468 18 Q425 25 385 16 Q335 28 292 17 Q242 26 196 17 Q148 27 104 16 Q56 26 18 18 L6 16Z" fill="#ffffff"/>
      <path d="M6 15 Q56 24 104 15 Q148 25 196 16 Q242 24 292 16 Q335 26 385 15 Q425 23 468 17 Q500 26 535 16 Q562 22 594 17" stroke="#bae6fd" stroke-width="2" fill="none"/>
    </svg>
    <svg class="frame-charm tr" viewBox="0 0 54 44" fill="none">
      <path d="M27 22 Q11 10 4 21 Q14 29 27 22Z" fill="#15803d" stroke="#064e3b" stroke-width="1.6"/>
      <path d="M27 22 Q43 10 50 21 Q40 29 27 22Z" fill="#16a34a" stroke="#064e3b" stroke-width="1.6"/>
      <path d="M27 22 Q20 38 30 41 Q35 32 27 22Z" fill="#15803d" stroke="#064e3b" stroke-width="1.4"/>
      <circle cx="24" cy="20" r="5" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/>
      <circle cx="31" cy="22" r="4.6" fill="#dc2626" stroke="#991b1b" stroke-width="1.2"/>
      <circle cx="27" cy="15" r="4.4" fill="#f87171" stroke="#991b1b" stroke-width="1.2"/>
      <circle cx="22.5" cy="18.5" r="1.4" fill="#fff"/>
    </svg>`,

  tet: `
    <span class="tet-corner tl"></span><span class="tet-corner tr"></span>
    <span class="tet-corner bl"></span><span class="tet-corner br"></span>
    <svg class="frame-charm tr" viewBox="0 0 48 48" fill="none">
      <g transform="translate(24,24)" fill="#facc15" stroke="#92400e" stroke-width="1.4">
        <circle cx="0" cy="-10" r="7.5"/><circle cx="9.5" cy="-3" r="7.5"/><circle cx="6" cy="8.5" r="7.5"/><circle cx="-6" cy="8.5" r="7.5"/><circle cx="-9.5" cy="-3" r="7.5"/>
        <circle r="4.5" fill="#dc2626" stroke="#fef08a" stroke-width="1.4"/>
      </g>
    </svg>`,

  sakura: `
    <svg class="frame-charm tl" viewBox="0 0 56 56" fill="none">
      <g transform="translate(24,24)">
        <ellipse rx="6.5" ry="11" transform="rotate(0) translate(0,-9)" fill="#ffb3d1" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(72) translate(0,-9)" fill="#ff8ab8" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(144) translate(0,-9)" fill="#ffb3d1" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(216) translate(0,-9)" fill="#ff8ab8" stroke="#d93b75" stroke-width="1"/>
        <ellipse rx="6.5" ry="11" transform="rotate(288) translate(0,-9)" fill="#ffd1e4" stroke="#d93b75" stroke-width="1"/>
        <circle r="4" fill="#fde047"/>
      </g>
      <g transform="translate(42,38) scale(.58)">
        <ellipse rx="6.5" ry="11" transform="rotate(15) translate(0,-9)" fill="#ffd1e4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(87) translate(0,-9)" fill="#ff9ec4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(159) translate(0,-9)" fill="#ffd1e4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(231) translate(0,-9)" fill="#ff9ec4"/>
        <ellipse rx="6.5" ry="11" transform="rotate(303) translate(0,-9)" fill="#ffb3d1"/>
        <circle r="3.8" fill="#f59e0b"/>
      </g>
    </svg>`,

  autumn: `
    <span class="brass-pin tl"></span><span class="brass-pin tr"></span>
    <span class="brass-pin bl"></span><span class="brass-pin br"></span>
    <svg class="frame-charm tr" viewBox="0 0 52 52" fill="none">
      <path d="M26 6 L31 19 L44 19 L35 28 L39 41 L26 33 L13 41 L17 28 L8 19 L21 19Z" fill="#ea580c" stroke="#7c2d12" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M26 14 L26 38 M26 24 L35 21 M26 24 L17 21" stroke="#fef3c7" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,

  rain: `
    <div class="rain-frame-drops">
      <i style="left:12%"></i><i style="left:29%;height:8px"></i><i style="left:48%"></i>
      <i style="left:67%;height:7px"></i><i style="left:85%"></i>
    </div>`,

  sunset: `
    <svg class="frame-charm tr" viewBox="0 0 48 48" fill="none">
      <path d="M24 5 L28.5 17 L41 18 L31.5 26 L34.5 39 L24 32 L13.5 39 L16.5 26 L7 18 L19.5 17Z" fill="#fb923c" stroke="#c2410c" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="24" cy="23" r="3" fill="#fef08a"/>
    </svg>`,

  arcane: `
    <span class="arcane-corner tl"></span><span class="arcane-corner tr"></span>
    <span class="arcane-corner bl"></span><span class="arcane-corner br"></span>
    <svg class="frame-charm tr" viewBox="0 0 46 46" fill="none">
      <path d="M23 3 L27 18 L42 23 L27 28 L23 43 L19 28 L4 23 L19 18Z" fill="#fde047" stroke="#a855f7" stroke-width="1.5"/>
      <circle cx="23" cy="23" r="3.5" fill="#ffffff"/>
    </svg>`,
};

export function applyThemeDecor(themeId) {
  let stage = document.getElementById("theme-stage");
  if (!stage) {
    stage = document.createElement("div");
    stage.id = "theme-stage";
    stage.setAttribute("aria-hidden", "true");
    document.body.prepend(stage);
  }
  stage.innerHTML = STAGE_SVGS[themeId] || "";

  const frame = document.getElementById("frame");
  if (frame) {
    let fd = document.getElementById("frame-decor");
    if (!fd) {
      fd = document.createElement("div");
      fd.id = "frame-decor";
      fd.setAttribute("aria-hidden", "true");
      frame.prepend(fd);
    }
    fd.innerHTML = FRAME_SVGS[themeId] || "";
  }
}
