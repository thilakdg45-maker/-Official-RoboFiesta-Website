/* Original SVG illustrations for event cards and highlight icons. */
window.RF_ART = {
  events: {
    tank:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="tk-g"><stop offset="0" stop-color="#FF2438" stop-opacity=".55"/><stop offset="1" stop-color="#FF2438" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="tk-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A5E66"/><stop offset="1" stop-color="#1C1D21"/></linearGradient></defs>' +
      '<ellipse cx="170" cy="150" rx="140" ry="18" fill="url(#tk-g)"/>' +
      '<g class="art-float">' +
      '<rect x="70" y="112" width="200" height="34" rx="17" fill="#111"/>' +
      '<g fill="#2A2B30"><circle cx="92" cy="129" r="12"/><circle cx="128" cy="129" r="12"/><circle cx="164" cy="129" r="12"/><circle cx="200" cy="129" r="12"/><circle cx="236" cy="129" r="12"/></g>' +
      '<path d="M74 118h192" stroke="#3A3B40" stroke-width="3" stroke-dasharray="6 6" class="art-tread"/>' +
      '<path d="M84 112l20-34h132l24 34z" fill="url(#tk-m)"/>' +
      '<path d="M104 78h132" stroke="#FF2438" stroke-width="3" class="art-glow"/>' +
      '<rect x="128" y="50" width="78" height="30" rx="8" fill="#2A2B30"/>' +
      '<rect x="140" y="58" width="26" height="9" rx="4.5" fill="#FF6B00" class="art-glow"/>' +
      '<rect x="206" y="60" width="62" height="10" rx="5" fill="#3A3B40"/>' +
      '<path d="M268 56l14 9-14 9" fill="#FF2438" class="art-glow"/>' +
      '<path d="M60 112l-14 8 14 6" fill="#8A8E97"/>' +
      '</g></svg>',

    car:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><linearGradient id="cr-t" x1="0" x2="1"><stop offset="0" stop-color="#8B5CF6" stop-opacity="0"/><stop offset=".5" stop-color="#B794FF"/><stop offset="1" stop-color="#FF2DAA" stop-opacity=".2"/></linearGradient></defs>' +
      '<path d="M-10 150C70 150 80 70 160 70S260 30 330 40" stroke="url(#cr-t)" stroke-width="16" fill="none" opacity=".35"/>' +
      '<path d="M-10 150C70 150 80 70 160 70S260 30 330 40" stroke="url(#cr-t)" stroke-width="4" fill="none" class="art-track"/>' +
      '<path d="M-10 165C60 165 90 110 170 110S270 80 330 85" stroke="#8B5CF6" stroke-width="2" fill="none" opacity=".4"/>' +
      '<g class="art-drive">' +
      '<path d="M120 128l14-22h58l20 22z" fill="#1E2030"/>' +
      '<rect x="110" y="126" width="112" height="22" rx="9" fill="#2A2D45"/>' +
      '<path d="M140 108h46l10 18h-66z" fill="#0E0F18"/>' +
      '<circle cx="134" cy="150" r="11" fill="#0B0B10"/><circle cx="134" cy="150" r="5" fill="#FFB000" class="art-glow"/>' +
      '<circle cx="200" cy="150" r="11" fill="#0B0B10"/><circle cx="200" cy="150" r="5" fill="#FFB000" class="art-glow"/>' +
      '<rect x="214" y="130" width="10" height="6" rx="3" fill="#FFE7A3" class="art-glow"/>' +
      '<path d="M224 133l40-6v12z" fill="#FFB000" opacity=".25"/>' +
      '</g></svg>',

    arm:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><linearGradient id="am-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#9A9EA7"/></linearGradient>' +
      '<radialGradient id="am-g"><stop offset="0" stop-color="#FF6B00" stop-opacity=".5"/><stop offset="1" stop-color="#FF6B00" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="190" cy="152" rx="130" ry="16" fill="url(#am-g)"/>' +
      '<rect x="206" y="134" width="78" height="18" rx="6" fill="#2A2B30"/>' +
      '<rect x="224" y="112" width="42" height="26" rx="7" fill="url(#am-m)"/>' +
      '<g class="art-arm" style="transform-origin:245px 108px;transform-box:view-box">' +
      '<path d="M245 108L186 60" stroke="url(#am-m)" stroke-width="20" stroke-linecap="round"/>' +
      '<path d="M186 60L124 82" stroke="url(#am-m)" stroke-width="15" stroke-linecap="round"/>' +
      '<circle cx="245" cy="108" r="13" fill="#1C1D21"/><circle cx="245" cy="108" r="5" fill="#FF6B00" class="art-glow"/>' +
      '<circle cx="186" cy="60" r="11" fill="#1C1D21"/><circle cx="186" cy="60" r="4" fill="#FF6B00" class="art-glow"/>' +
      '<circle cx="124" cy="82" r="9" fill="#1C1D21"/>' +
      '<path d="M116 90l-6 14M132 90l4 14" stroke="#C9CCD2" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="104" y="104" width="36" height="30" rx="4" fill="#FFB000"/>' +
      '<path d="M104 114h36M122 104v30" stroke="#C27A00" stroke-width="2"/>' +
      '</g></svg>',

    quiz:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="qz-g"><stop offset="0" stop-color="#00D9FF" stop-opacity=".6"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="qz-b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#00D9FF" stop-opacity=".45"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="M110 146L130 40h60l20 106z" fill="url(#qz-b)" opacity=".5"/>' +
      '<ellipse cx="160" cy="146" rx="90" ry="16" fill="url(#qz-g)"/>' +
      '<ellipse cx="160" cy="146" rx="70" ry="11" fill="none" stroke="#00D9FF" stroke-width="2" class="art-ring"/>' +
      '<ellipse cx="160" cy="146" rx="46" ry="7" fill="none" stroke="#7BEFFF" stroke-width="2"/>' +
      '<g class="art-float">' +
      '<rect x="122" y="26" width="76" height="84" rx="8" fill="rgba(0,217,255,.12)" stroke="#00D9FF" stroke-width="2.5"/>' +
      '<text x="160" y="94" text-anchor="middle" font-family="Exo 2, sans-serif" font-weight="800" font-size="72" fill="#E6FBFF" class="art-glow">?</text>' +
      '</g>' +
      '<g fill="#FFB000" class="art-sparks"><circle cx="96" cy="60" r="3"/><circle cx="228" cy="44" r="2.5"/><circle cx="238" cy="98" r="3"/><circle cx="86" cy="110" r="2"/></g>' +
      '</svg>',
    sumo:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="su-g"><stop offset="0" stop-color="#FF2438" stop-opacity=".5"/><stop offset="1" stop-color="#FF2438" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="128" rx="140" ry="34" fill="url(#su-g)"/>' +
      '<ellipse cx="160" cy="124" rx="118" ry="28" fill="#141414" stroke="#FF2438" stroke-width="3"/>' +
      '<ellipse cx="160" cy="124" rx="96" ry="21" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 8" opacity=".5"/>' +
      '<path d="M150 112v24M170 112v24" stroke="#FFFFFF" stroke-width="3" opacity=".6"/>' +
      '<g class="a-push-l"><rect x="86" y="82" width="56" height="36" rx="8" fill="#3A3B40"/><path d="M142 90l12 4v16l-12 4z" fill="#C9CCD2"/><rect x="98" y="90" width="16" height="8" rx="4" fill="#FF6B00" class="art-glow"/><circle cx="98" cy="120" r="7" fill="#111"/><circle cx="130" cy="120" r="7" fill="#111"/></g>' +
      '<g class="a-push-r"><rect x="178" y="82" width="56" height="36" rx="8" fill="#5A1E26"/><path d="M178 90l-12 4v16l12 4z" fill="#C9CCD2"/><rect x="206" y="90" width="16" height="8" rx="4" fill="#FF2438" class="art-glow"/><circle cx="190" cy="120" r="7" fill="#111"/><circle cx="222" cy="120" r="7" fill="#111"/></g>' +
      '<g fill="#FFB000" class="art-sparks"><path d="M160 66l4 10-4-2-4 2z"/><circle cx="150" cy="74" r="2"/><circle cx="171" cy="72" r="2.5"/></g>' +
      '</svg>',

    versus:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="vs-g"><stop offset="0" stop-color="#00D9FF" stop-opacity=".45"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="140" ry="16" fill="url(#vs-g)"/>' +
      '<g class="a-push-l"><rect x="30" y="34" width="104" height="84" rx="8" fill="#0B1418" stroke="#00D9FF" stroke-width="2"/>' +
      '<text x="46" y="70" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#00D9FF">{ }</text>' +
      '<rect x="46" y="82" width="70" height="5" rx="2.5" fill="#2E5A66"/><rect x="46" y="94" width="50" height="5" rx="2.5" fill="#00E676"/><rect x="46" y="106" width="60" height="5" rx="2.5" fill="#2E5A66"/></g>' +
      '<g class="a-push-r"><rect x="186" y="34" width="104" height="84" rx="8" fill="#1A0D10" stroke="#FF6B00" stroke-width="2"/>' +
      '<text x="202" y="70" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700" fill="#FF6B00">&gt;_</text>' +
      '<rect x="202" y="82" width="70" height="5" rx="2.5" fill="#5A3A26"/><rect x="202" y="94" width="40" height="5" rx="2.5" fill="#FFB000"/><rect x="202" y="106" width="64" height="5" rx="2.5" fill="#5A3A26"/></g>' +
      '<g class="a-pulse"><path d="M166 40l-22 42h16l-10 40 30-50h-17l12-32z" fill="#FFE7A3" stroke="#FFB000" stroke-width="2" class="art-glow"/></g>' +
      '<text x="160" y="150" text-anchor="middle" font-family="Exo 2, sans-serif" font-style="italic" font-weight="800" font-size="20" fill="#FFFFFF">VS</text>' +
      '</svg>',

    bug:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="bg-g"><stop offset="0" stop-color="#00E676" stop-opacity=".4"/><stop offset="1" stop-color="#00E676" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#bg-g)"/>' +
      '<g font-family="JetBrains Mono, monospace" font-size="12" fill="#2E5A66"><text x="30" y="40">if (x = 1) {</text><text x="40" y="58">retrun y;</text><text x="30" y="76">}</text><text x="210" y="130">;; fixed</text></g>' +
      '<g class="a-crawl">' +
      '<ellipse cx="160" cy="98" rx="26" ry="32" fill="#1C1D21" stroke="#00E676" stroke-width="2.5"/>' +
      '<path d="M160 66v64" stroke="#00E676" stroke-width="2"/><circle cx="160" cy="62" r="12" fill="#1C1D21" stroke="#00E676" stroke-width="2.5"/>' +
      '<circle cx="155" cy="60" r="2.5" fill="#FF2438" class="art-glow"/><circle cx="165" cy="60" r="2.5" fill="#FF2438" class="art-glow"/>' +
      '<path d="M134 84l-18-8M134 98h-20M136 112l-18 10M186 84l18-8M186 98h20M184 112l18 10M154 52l-8-12M166 52l8-12" stroke="#00E676" stroke-width="3" stroke-linecap="round"/>' +
      '</g>' +
      '<g class="a-squash"><circle cx="240" cy="54" r="22" fill="rgba(0,217,255,.12)" stroke="#00D9FF" stroke-width="4"/><path d="M224 70l-20 22" stroke="#00D9FF" stroke-width="8" stroke-linecap="round"/></g>' +
      '</svg>',

    flag:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="fl-g"><stop offset="0" stop-color="#00D9FF" stop-opacity=".45"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#fl-g)"/>' +
      '<g font-family="JetBrains Mono, monospace" font-size="11" fill="#1D4652" class="a-rain"><text x="24" y="30">01101</text><text x="60" y="60">10010</text><text x="236" y="40">11001</text><text x="262" y="96">00111</text><text x="34" y="118">10101</text></g>' +
      '<path d="M120 140h80" stroke="#3A3B40" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M140 140V24" stroke="#C9CCD2" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="a-wave"><path d="M143 28c20-8 34 8 54 0s30-4 40 2v40c-10-6-20-10-40-2s-34-8-54 0z" fill="#FF2438"/>' +
      '<text x="188" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700" fill="#FFFFFF">{ }</text></g>' +
      '<g class="a-pulse"><rect x="78" y="90" width="38" height="32" rx="6" fill="#141414" stroke="#00D9FF" stroke-width="2.5"/><path d="M86 90v-10a11 11 0 0 1 22 0v10" fill="none" stroke="#00D9FF" stroke-width="2.5"/><circle cx="97" cy="104" r="4" fill="#00D9FF" class="art-glow"/></g>' +
      '</svg>',

    football:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="fb-g"><stop offset="0" stop-color="#FFB000" stop-opacity=".5"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#fb-g)"/>' +
      '<path d="M40 130L90 100L130 112L180 70L230 80L280 34" stroke="#00E676" stroke-width="3" fill="none" stroke-dasharray="300" class="a-draw"/>' +
      '<path d="M268 34h12v12" stroke="#00E676" stroke-width="3" fill="none"/>' +
      '<g class="a-spin" style="transform-origin:160px 92px;transform-box:view-box"><circle cx="160" cy="92" r="36" fill="#F4F4F6"/>' +
      '<path d="M160 74l14 10-5 16h-18l-5-16z" fill="#1C1D21"/><path d="M160 56v18M174 84l18-6M169 100l10 16M151 100l-10 16M146 84l-18-6" stroke="#1C1D21" stroke-width="3"/></g>' +
      '<g class="art-sparks"><circle cx="96" cy="50" r="10" fill="#FFB000"/><text x="96" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#4A2E00">₹</text>' +
      '<circle cx="230" cy="126" r="8" fill="#FFC94D"/><circle cx="70" cy="84" r="6" fill="#FFC94D"/></g>' +
      '</svg>',

    cricket:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="ck-g"><stop offset="0" stop-color="#FFB000" stop-opacity=".5"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="ck-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9C98F"/><stop offset="1" stop-color="#B8925A"/></linearGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#ck-g)"/>' +
      '<g class="a-swing" style="transform-origin:96px 140px;transform-box:view-box"><path d="M90 140l4-60h6l4 60z" fill="#6E4423"/><path d="M86 82l-8-62a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6l-8 62z" fill="url(#ck-b)"/></g>' +
      '<circle cx="150" cy="58" r="11" fill="#D9262C" class="a-pulse"/><path d="M142 52c6 4 10 8 16 12" stroke="#FFFFFF" stroke-width="1.5" fill="none"/>' +
      '<g class="art-float"><rect x="196" y="40" width="68" height="64" rx="10" fill="#141414" stroke="#FFB000" stroke-width="2.5"/>' +
      '<text x="230" y="70" text-anchor="middle" font-family="Exo 2, sans-serif" font-weight="800" font-size="20" fill="#FFB000">BID</text>' +
      '<text x="230" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" fill="#FFFFFF">₹2.5Cr</text>' +
      '<path d="M230 104v34" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/></g>' +
      '</svg>',

    treasure:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="tr-g"><stop offset="0" stop-color="#FFB000" stop-opacity=".6"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#tr-g)"/>' +
      '<path d="M30 140C60 100 40 60 90 70S120 30 150 50" stroke="#FF6B00" stroke-width="3" fill="none" stroke-dasharray="6 7" class="a-dash"/>' +
      '<path d="M40 46l12 12M52 46L40 58" stroke="#FF2438" stroke-width="4" stroke-linecap="round"/>' +
      '<g class="a-spin" style="transform-origin:270px 50px;transform-box:view-box"><circle cx="270" cy="50" r="22" fill="#141414" stroke="#FFB000" stroke-width="2.5"/><path d="M270 32l5 18-5 18-5-18z" fill="#FF2438"/></g>' +
      '<rect x="156" y="96" width="96" height="46" rx="6" fill="#6E4423"/>' +
      '<rect x="156" y="96" width="96" height="10" fill="#8B5A2B"/><rect x="198" y="100" width="12" height="16" rx="2" fill="#FFB000"/>' +
      '<g class="a-lid" style="transform-origin:156px 96px;transform-box:view-box"><path d="M156 96c0-22 96-22 96 0z" fill="#8B5A2B" stroke="#FFB000" stroke-width="2"/></g>' +
      '<g class="art-sparks" fill="#FFE7A3"><circle cx="190" cy="80" r="3"/><circle cx="214" cy="72" r="2.5"/><circle cx="230" cy="84" r="2"/></g>' +
      '</svg>',

    chess:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="ch-g"><stop offset="0" stop-color="#8B5CF6" stop-opacity=".5"/><stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="ch-p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE7A3"/><stop offset="1" stop-color="#B07A1C"/></linearGradient></defs>' +
      '<g transform="translate(70 112) skewX(-30) scale(1 .5)" opacity=".8"><rect width="200" height="60" fill="#1C1D21"/>' +
      '<g fill="#3A3550"><rect x="0" width="25" height="15"/><rect x="50" width="25" height="15"/><rect x="100" width="25" height="15"/><rect x="150" width="25" height="15"/><rect x="25" y="15" width="25" height="15"/><rect x="75" y="15" width="25" height="15"/><rect x="125" y="15" width="25" height="15"/><rect x="175" y="15" width="25" height="15"/><rect x="0" y="30" width="25" height="15"/><rect x="50" y="30" width="25" height="15"/><rect x="100" y="30" width="25" height="15"/><rect x="150" y="30" width="25" height="15"/><rect x="25" y="45" width="25" height="15"/><rect x="75" y="45" width="25" height="15"/><rect x="125" y="45" width="25" height="15"/><rect x="175" y="45" width="25" height="15"/></g></g>' +
      '<ellipse cx="160" cy="138" rx="120" ry="14" fill="url(#ch-g)"/>' +
      '<g class="art-float"><path d="M146 128h28l-4-10h-20z" fill="url(#ch-p)"/><path d="M150 118l2-40h16l2 40z" fill="url(#ch-p)"/><circle cx="160" cy="72" r="10" fill="url(#ch-p)"/><path d="M156 54h8M160 50v14" stroke="#FFE7A3" stroke-width="3"/></g>' +
      '<g class="a-hop"><path d="M204 132h26l-3-8h-20z" fill="#2A2B30"/><path d="M208 124c-4-18 0-30 10-38 6-4 12 0 12 6l-6 4 6 8c-4 6-10 6-14 4l2 16z" fill="#2A2B30" stroke="#8B5CF6" stroke-width="2"/></g>' +
      '<path d="M92 132h20l-3-8h-14z M96 124l1-20h10l1 20z M102 92a7 7 0 1 1 0 .1z" fill="#2A2B30" stroke="#8B5CF6" stroke-width="2"/>' +
      '</svg>',

    zone:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="zn-g"><stop offset="0" stop-color="#00E676" stop-opacity=".15"/><stop offset="1" stop-color="#00E676" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="110" rx="140" ry="50" fill="#1A2A1C" opacity=".6"/>' +
      '<ellipse cx="160" cy="110" rx="120" ry="42" fill="none" stroke="#3A6A40" stroke-width="2" stroke-dasharray="4 6"/>' +
      '<ellipse cx="170" cy="112" rx="70" ry="24" fill="url(#zn-g)" stroke="#00E676" stroke-width="2.5" class="a-zone" style="transform-origin:170px 112px;transform-box:view-box"/>' +
      '<g class="a-chute"><path d="M120 46c0-26 60-26 60 0" fill="#FF6B00"/><path d="M120 46c10-6 20-6 30 0 10-6 20-6 30 0" fill="#C94F00"/>' +
      '<path d="M122 46l26 34M178 46l-26 34M150 46v34" stroke="#C9CCD2" stroke-width="1.5"/>' +
      '<circle cx="150" cy="84" r="6" fill="#2A2B30"/><rect x="144" y="90" width="12" height="16" rx="4" fill="#3A3B40"/></g>' +
      '<g class="a-blip"><circle cx="210" cy="118" r="4" fill="#FF2438"/><circle cx="118" cy="104" r="4" fill="#FF2438"/><circle cx="196" cy="98" r="4" fill="#FF2438"/></g>' +
      '</svg>',

    crosshair:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="cr-g"><stop offset="0" stop-color="#FF2D55" stop-opacity=".5"/><stop offset="1" stop-color="#FF2D55" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="88" rx="120" ry="70" fill="url(#cr-g)"/>' +
      '<path d="M20 150L110 60M300 150L210 60M20 20h60M240 20h60" stroke="#5A1E2A" stroke-width="2"/>' +
      '<g class="a-scan" style="transform-origin:160px 86px;transform-box:view-box"><circle cx="160" cy="86" r="46" fill="none" stroke="#FF2D55" stroke-width="2" stroke-dasharray="20 10"/></g>' +
      '<circle cx="160" cy="86" r="28" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>' +
      '<path d="M160 46v24M160 102v24M120 86h24M176 86h24" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="160" cy="86" r="3.5" fill="#FF2D55" class="a-pulse"/>' +
      '<g font-family="Exo 2, sans-serif" font-style="italic" font-weight="800" font-size="18"><text x="40" y="140" fill="#00D9FF">5</text><text x="54" y="140" fill="#FFFFFF">v</text><text x="66" y="140" fill="#FF2D55">5</text></g>' +
      '<g font-family="JetBrains Mono, monospace" font-size="10" fill="#FF8AA0"><text x="236" y="136">ROUND 13</text></g>' +
      '</svg>',

    cards:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="cd2-g"><stop offset="0" stop-color="#8B5CF6" stop-opacity=".5"/><stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#cd2-g)"/>' +
      '<g class="a-fan-l" style="transform-origin:160px 150px;transform-box:view-box"><rect x="110" y="40" width="56" height="80" rx="8" fill="#1E2A5A" stroke="#00D9FF" stroke-width="2"/><path d="M124 92l14-30 14 30zM138 98v10" stroke="#00D9FF" stroke-width="2.5" fill="none"/></g>' +
      '<g class="a-fan-r" style="transform-origin:160px 150px;transform-box:view-box"><rect x="154" y="40" width="56" height="80" rx="8" fill="#4A1E3A" stroke="#FF2DAA" stroke-width="2"/><path d="M182 60v40M172 92l10 10 10-10M174 68h16" stroke="#FF2DAA" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      '<g class="art-float"><rect x="132" y="30" width="56" height="80" rx="8" fill="#2A1F4A" stroke="#C4A5FF" stroke-width="2.5"/>' +
      '<path d="M144 76l6-20 10 12 10-12 6 20z" fill="#FFB000" class="art-glow"/><rect x="144" y="80" width="32" height="6" rx="2" fill="#FFB000"/>' +
      '<circle cx="146" cy="42" r="7" fill="#8B5CF6"/><text x="146" y="46" text-anchor="middle" font-size="10" font-weight="800" fill="#FFF">4</text></g>' +
      '</svg>',

    squad:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="sq-g"><stop offset="0" stop-color="#FF6B00" stop-opacity=".55"/><stop offset="1" stop-color="#FF6B00" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sq-f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF2438"/><stop offset=".6" stop-color="#FF6B00"/><stop offset="1" stop-color="#FFE7A3"/></linearGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="140" ry="18" fill="url(#sq-g)"/>' +
      '<g class="a-flame" style="transform-origin:160px 140px;transform-box:view-box"><path d="M160 20c22 26 44 42 44 76a44 44 0 0 1-88 0c0-18 10-28 18-38 2 12 8 18 14 20-4-22 2-40 12-58z" fill="url(#sq-f)" opacity=".85"/></g>' +
      '<g fill="#1C1D21" stroke="#FFB000" stroke-width="2">' +
      '<path d="M62 140v-22a18 18 0 0 1 36 0v22z"/><path d="M106 140v-28a20 20 0 0 1 40 0v28z"/><path d="M174 140v-28a20 20 0 0 1 40 0v28z"/><path d="M222 140v-22a18 18 0 0 1 36 0v22z"/></g>' +
      '<g fill="#FF6B00" class="art-glow"><rect x="70" y="118" width="20" height="5" rx="2.5"/><rect x="114" y="110" width="24" height="5" rx="2.5"/><rect x="182" y="110" width="24" height="5" rx="2.5"/><rect x="230" y="118" width="20" height="5" rx="2.5"/></g>' +
      '</svg>',

    pitch:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="pt-g"><stop offset="0" stop-color="#00E676" stop-opacity=".35"/><stop offset="1" stop-color="#00E676" stop-opacity="0"/></radialGradient></defs>' +
      '<g transform="translate(40 96)"><path d="M20 0h200l20 60H0z" fill="#0E3A22" stroke="#00E676" stroke-width="2"/><path d="M120 0v60M98 30a22 8 0 1 0 44 0a22 8 0 1 0-44 0M8 18h30v24H2M232 18h-30v24h36" stroke="#00E676" stroke-width="1.5" fill="none" opacity=".7"/></g>' +
      '<ellipse cx="160" cy="126" rx="120" ry="30" fill="url(#pt-g)"/>' +
      '<g class="a-bounce"><circle cx="160" cy="70" r="16" fill="#F4F4F6"/><path d="M160 62l7 5-3 8h-8l-3-8z" fill="#1C1D21"/></g>' +
      '<g class="art-float"><path d="M58 36h44c10 0 16 8 18 18l2 12c1 8-8 12-14 6l-8-8H60l-8 8c-6 6-15 2-14-6l2-12c2-10 8-18 18-18z" fill="#1C1D21" stroke="#8B5CF6" stroke-width="2"/>' +
      '<path d="M62 50h12M68 44v12" stroke="#C4A5FF" stroke-width="3" stroke-linecap="round"/><circle cx="98" cy="46" r="3.5" fill="#00E676"/><circle cx="106" cy="54" r="3.5" fill="#FF2438"/></g>' +
      '<text x="250" y="56" text-anchor="middle" font-family="Exo 2, sans-serif" font-style="italic" font-weight="800" font-size="22" fill="#FFFFFF">1v1</text>' +
      '</svg>',

    pixel:
      '<svg viewBox="0 0 320 170" aria-hidden="true" shape-rendering="crispEdges">' +
      '<defs><radialGradient id="px-g"><stop offset="0" stop-color="#00D9FF" stop-opacity=".4"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#px-g)"/>' +
      '<g class="a-swing-l" style="transform-origin:150px 120px;transform-box:view-box" fill="#9FE8FF">' +
      '<rect x="182" y="32" width="12" height="12"/><rect x="170" y="44" width="12" height="12"/><rect x="158" y="56" width="12" height="12"/><rect x="146" y="68" width="12" height="12"/>' +
      '<rect x="194" y="20" width="12" height="12" fill="#E6FBFF"/><rect x="122" y="80" width="36" height="12" fill="#8B5A2B"/><rect x="134" y="68" width="12" height="36" fill="#8B5A2B"/><rect x="110" y="104" width="24" height="12" fill="#6E4423"/></g>' +
      '<g class="a-swing-r" style="transform-origin:170px 120px;transform-box:view-box">' +
      '<rect x="92" y="32" width="12" height="12" fill="#C98A4B"/><rect x="104" y="44" width="12" height="12" fill="#C98A4B"/><rect x="116" y="56" width="12" height="12" fill="#C98A4B"/><rect x="80" y="20" width="12" height="12" fill="#C98A4B"/>' +
      '<rect x="92" y="44" width="2" height="60" fill="#E6E6E6"/></g>' +
      '<g class="a-hop"><rect x="234" y="88" width="24" height="12" fill="#C4A5FF"/><rect x="228" y="100" width="36" height="30" fill="#8B5CF6"/><rect x="234" y="106" width="12" height="12" fill="#E6D9FF"/><rect x="240" y="76" width="12" height="12" fill="#6E4423"/></g>' +
      '<g class="art-sparks" fill="#FFE7A3"><rect x="60" y="60" width="6" height="6"/><rect x="270" y="50" width="6" height="6"/><rect x="214" y="132" width="6" height="6"/></g>' +
      '</svg>',

    race:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="rc-g"><stop offset="0" stop-color="#FF6B00" stop-opacity=".5"/><stop offset="1" stop-color="#FF6B00" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="140" ry="16" fill="url(#rc-g)"/>' +
      '<path d="M0 140h320" stroke="#3A3B40" stroke-width="18"/><path d="M0 140h320" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="18 14" class="a-dash"/>' +
      '<g transform="translate(262 34)"><path d="M0 0v100" stroke="#C9CCD2" stroke-width="4"/>' +
      '<g class="a-wave"><rect x="2" y="2" width="40" height="28" fill="#FFFFFF"/><g fill="#111"><rect x="2" y="2" width="10" height="7"/><rect x="22" y="2" width="10" height="7"/><rect x="12" y="9" width="10" height="7"/><rect x="32" y="9" width="10" height="7"/><rect x="2" y="16" width="10" height="7"/><rect x="22" y="16" width="10" height="7"/><rect x="12" y="23" width="10" height="7"/><rect x="32" y="23" width="10" height="7"/></g></g></g>' +
      '<g class="art-drive"><path d="M70 126l14-18h70l16 18z" fill="#FF6B00"/><rect x="62" y="122" width="116" height="14" rx="6" fill="#C94F00"/>' +
      '<rect x="96" y="112" width="40" height="10" rx="3" fill="#141414"/><rect x="150" y="116" width="10" height="5" rx="2" fill="#FFE7A3" class="art-glow"/>' +
      '<circle cx="84" cy="138" r="10" fill="#111" stroke="#C9CCD2" stroke-width="3"/><circle cx="156" cy="138" r="10" fill="#111" stroke="#C9CCD2" stroke-width="3"/>' +
      '<path d="M40 118h16M30 128h24M44 108h10" stroke="#FFB000" stroke-width="3" stroke-linecap="round" class="art-sparks"/></g>' +
      '</svg>',

    web:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="wb-g"><stop offset="0" stop-color="#00D9FF" stop-opacity=".45"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="wb-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#9A9EA7"/></linearGradient></defs>' +
      '<ellipse cx="160" cy="152" rx="140" ry="16" fill="url(#wb-g)"/>' +
      '<g class="art-float">' +
      '<rect x="40" y="18" width="170" height="124" rx="10" fill="#0B1418" stroke="#00D9FF" stroke-width="2"/>' +
      '<rect x="40" y="18" width="170" height="18" rx="9" fill="#0F2A33"/>' +
      '<rect x="62" y="23" width="110" height="8" rx="4" fill="#1D4652"/>' +
      '<rect x="54" y="46" width="142" height="30" rx="5" fill="#FF6B00" opacity=".85"/>' +
      '<rect x="62" y="54" width="70" height="6" rx="3" fill="#FFFFFF"/><rect x="62" y="64" width="44" height="5" rx="2.5" fill="#FFE0C2"/>' +
      '<rect x="54" y="84" width="44" height="44" rx="5" fill="#123039"/><rect x="104" y="84" width="44" height="44" rx="5" fill="#123039"/><rect x="154" y="84" width="42" height="44" rx="5" fill="#123039" stroke="#00D9FF" stroke-dasharray="4 3"/>' +
      '</g>' +
      '<g class="art-arm" style="transform-origin:262px 120px;transform-box:view-box">' +
      '<rect x="236" y="70" width="52" height="44" rx="16" fill="url(#wb-m)"/>' +
      '<rect x="244" y="80" width="36" height="18" rx="8" fill="#07070A"/>' +
      '<rect x="250" y="86" width="9" height="6" rx="3" fill="#00D9FF" class="art-glow"/><rect x="265" y="86" width="9" height="6" rx="3" fill="#00D9FF" class="art-glow"/>' +
      '<path d="M240 104L204 108" stroke="#C9CCD2" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="190" y="100" width="16" height="16" rx="3" fill="#FF6B00" class="art-glow"/>' +
      '<rect x="244" y="114" width="36" height="28" rx="8" fill="url(#wb-m)"/>' +
      '</g></svg>',

    auction:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="au-g"><stop offset="0" stop-color="#FFB000" stop-opacity=".5"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="au-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C98A4B"/><stop offset="1" stop-color="#6E4423"/></linearGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#au-g)"/>' +
      '<rect x="88" y="128" width="110" height="16" rx="5" fill="url(#au-w)"/>' +
      '<g class="art-gavel" style="transform-origin:206px 118px;transform-box:view-box">' +
      '<rect x="168" y="36" width="70" height="34" rx="8" fill="url(#au-w)" transform="rotate(-28 203 53)"/>' +
      '<path d="M210 66L262 130" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/>' +
      '</g>' +
      '<g class="art-float">' +
      '<rect x="42" y="44" width="58" height="58" rx="8" fill="#141414" stroke="#FFB000" stroke-width="2"/>' +
      '<rect x="56" y="58" width="30" height="30" rx="4" fill="#2A2B30"/>' +
      '<path d="M50 52v-14M64 52v-14M78 52v-14M92 52v-14M50 108v14M64 108v14M78 108v14M92 108v14" stroke="#FFB000" stroke-width="3"/>' +
      '<text x="71" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#FFB000">AI</text>' +
      '</g>' +
      '<g class="art-sparks"><text x="120" y="54" font-family="Exo 2, sans-serif" font-weight="800" font-size="22" fill="#FFB000" class="art-glow">SOLD!</text>' +
      '<circle cx="118" cy="96" r="9" fill="#FFB000"/><text x="118" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#4A2E00">₹</text>' +
      '<circle cx="140" cy="108" r="7" fill="#FFC94D"/></g>' +
      '</svg>',

    code:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="cd-g"><stop offset="0" stop-color="#00D9FF" stop-opacity=".45"/><stop offset="1" stop-color="#00D9FF" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#cd-g)"/>' +
      '<g class="art-float">' +
      '<rect x="70" y="22" width="180" height="116" rx="10" fill="#0B1418" stroke="#00D9FF" stroke-width="2"/>' +
      '<rect x="70" y="22" width="180" height="20" rx="10" fill="#0F2A33"/>' +
      '<circle cx="84" cy="32" r="3.5" fill="#FF2438"/><circle cx="96" cy="32" r="3.5" fill="#FFB000"/><circle cx="108" cy="32" r="3.5" fill="#00E676"/>' +
      '<text x="88" y="78" font-family="JetBrains Mono, monospace" font-size="26" font-weight="700" fill="#00D9FF" class="art-glow">&lt;/&gt;</text>' +
      '<rect x="150" y="60" width="80" height="6" rx="3" fill="#2E5A66"/><rect x="150" y="74" width="56" height="6" rx="3" fill="#FF6B00"/>' +
      '<rect x="88" y="96" width="120" height="6" rx="3" fill="#2E5A66"/><rect x="88" y="110" width="80" height="6" rx="3" fill="#2E5A66"/>' +
      '<rect x="172" y="108" width="8" height="12" fill="#E6FBFF" class="art-sparks"/>' +
      '</g></svg>',

    game:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="gm-g"><stop offset="0" stop-color="#8B5CF6" stop-opacity=".55"/><stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="gm-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3550"/><stop offset="1" stop-color="#15121F"/></linearGradient></defs>' +
      '<ellipse cx="160" cy="150" rx="130" ry="16" fill="url(#gm-g)"/>' +
      '<g class="art-float">' +
      '<path d="M98 62h124c22 0 34 18 38 40l6 30c3 16-14 24-26 12l-22-22H118l-22 22c-12 12-29 4-26-12l6-30c4-22 16-40 38-40z" fill="url(#gm-b)" stroke="#8B5CF6" stroke-width="2"/>' +
      '<path d="M112 92h24M124 80v24" stroke="#C4A5FF" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="200" cy="84" r="6" fill="#FF2DAA" class="art-glow"/><circle cx="214" cy="98" r="6" fill="#00D9FF" class="art-glow"/>' +
      '<circle cx="186" cy="98" r="6" fill="#FFB000" class="art-glow"/><circle cx="200" cy="112" r="6" fill="#00E676" class="art-glow"/>' +
      '<rect x="150" y="76" width="20" height="6" rx="3" fill="#6B5F8F"/>' +
      '</g>' +
      '<g fill="#C4A5FF" class="art-sparks"><circle cx="70" cy="40" r="2.5"/><circle cx="252" cy="36" r="3"/><circle cx="276" cy="80" r="2"/></g>' +
      '</svg>',

    balloon:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="bl-g"><stop offset="0" stop-color="#FF6B00" stop-opacity=".5"/><stop offset="1" stop-color="#FF6B00" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="152" rx="130" ry="15" fill="url(#bl-g)"/>' +
      '<path d="M20 146h60M30 136h34" stroke="#FF6B00" stroke-width="3" stroke-linecap="round" opacity=".6" class="art-sparks"/>' +
      '<g class="art-drive">' +
      '<rect x="110" y="112" width="110" height="18" rx="4" fill="#8B6B4A"/>' +
      '<path d="M110 118h110M110 124h110" stroke="#6E5238" stroke-width="1.5"/>' +
      '<circle cx="128" cy="138" r="12" fill="#1C1D21" stroke="#C9CCD2" stroke-width="3"/><circle cx="202" cy="138" r="12" fill="#1C1D21" stroke="#C9CCD2" stroke-width="3"/>' +
      '<path d="M200 112l10-10" stroke="#C9CCD2" stroke-width="4"/>' +
      '<ellipse cx="232" cy="78" rx="34" ry="28" fill="#FF2438" opacity=".9"/>' +
      '<ellipse cx="222" cy="70" rx="8" ry="6" fill="#FFFFFF" opacity=".35"/>' +
      '<path d="M108 120c-10 0-16-6-22-6" stroke="#FFB000" stroke-width="3" stroke-dasharray="4 5" class="art-tread"/>' +
      '</g></svg>',

    egg:
      '<svg viewBox="0 0 320 170" aria-hidden="true">' +
      '<defs><radialGradient id="eg-g"><stop offset="0" stop-color="#FFB000" stop-opacity=".45"/><stop offset="1" stop-color="#FFB000" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="160" cy="152" rx="120" ry="15" fill="url(#eg-g)"/>' +
      '<path d="M160 6v20M152 18l8 8 8-8" stroke="#FFB000" stroke-width="3" fill="none" class="art-sparks"/>' +
      '<g class="art-float">' +
      '<path d="M120 60l40-24 40 24v56l-40 24-40-24z" fill="rgba(255,107,0,.08)" stroke="#FF6B00" stroke-width="2.5"/>' +
      '<path d="M120 60l40 24 40-24M160 84v56" stroke="#FF6B00" stroke-width="2" opacity=".6"/>' +
      '<ellipse cx="160" cy="92" rx="18" ry="24" fill="#FFF4E0"/>' +
      '<ellipse cx="154" cy="84" rx="5" ry="7" fill="#FFFFFF"/>' +
      '<path d="M138 70l-10-8M182 70l10-8M140 118l-10 8M180 118l10 8" stroke="#C9CCD2" stroke-width="2"/>' +
      '</g></svg>'
  },

  icons: {
    bot: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="9" width="20" height="16" rx="5"/><circle cx="12" cy="17" r="2.2"/><circle cx="20" cy="17" r="2.2"/><path d="M16 9V5M13 4h6M3 15v5M29 15v5M12 22h8"/></svg>',
    people: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="10" r="4"/><path d="M9 25c0-4 3-7 7-7s7 3 7 7"/><circle cx="7" cy="13" r="3"/><circle cx="25" cy="13" r="3"/><path d="M2 24c0-3 2-5 5-5M30 24c0-3-2-5-5-5"/></svg>',
    chip: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="8" width="16" height="16" rx="3"/><rect x="12.5" y="12.5" width="7" height="7" rx="1.5"/><path d="M12 4v4M16 4v4M20 4v4M12 24v4M16 24v4M20 24v4M4 12h4M4 16h4M4 20h4M24 12h4M24 16h4M24 20h4"/></svg>',
    trophy: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M10 5h12v7a6 6 0 0 1-12 0z"/><path d="M10 7H5v2a5 5 0 0 0 5 5M22 7h5v2a5 5 0 0 1-5 5M16 18v5M11 27h10M13 23h6v4h-6z"/></svg>',
    game: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 10h14c3 0 5 2 5.5 5l1 6c.5 3-2.5 4.5-4.5 2.5L22 20H10l-3 3.5C5 25.5 2 24 2.5 21l1-6C4 12 6 10 9 10z"/><path d="M9 15v4M7 17h4M21 15.5h.01M24 18h.01"/></svg>',
    mic: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="11" y="3" width="10" height="16" rx="5"/><path d="M7 15a9 9 0 0 0 18 0M16 24v5M11 29h10M11 9h3M11 13h3"/></svg>'
  }
};
