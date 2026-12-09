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
