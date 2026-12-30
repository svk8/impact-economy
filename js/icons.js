/* ==========================================================================
   Inline SVG Icon Library — Crisp 1.75px Stroke Institutional Icons
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  const PATHS = {
    crest: `<path d="M12 2L3 6.5v5.5c0 5.1 3.8 9.7 9 11 5.2-1.3 9-5.9 9-11V6.5L12 2z"/><path d="M12 7v10"/><path d="M8 10.5l4-3.5 4 3.5"/><path d="M8.5 14.5h7"/>`,
    arrowRight: `<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>`,
    book: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`,
    grad: `<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/>`,
    flask: `<path d="M9 3h6"/><path d="M10 3v5.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 8.5V3"/>`,
    video: `<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 9l5-3v12l-5-3z"/>`,
    play: `<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>`,
    pause: `<rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none"/>`,
    fileText: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>`,
    calendar: `<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`,
    ticket: `<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><line x1="13" y1="5" x2="13" y2="19" stroke-dasharray="2 2"/>`,
    gift: `<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>`,
    users: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
    globe: `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
    building: `<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><path d="M9 22v-4h6v4"/>`,
    shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>`,
    check: `<polyline points="20 6 9 17 4 12"/>`,
    checkCircle: `<circle cx="12" cy="12" r="10"/><polyline points="9 12 11.2 14.2 15.5 9.5"/>`,
    copy: `<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,
    close: `<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`,
    menu: `<line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/>`,
    upload: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>`,
    download: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>`,
    external: `<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>`,
    settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>`,
    award: `<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>`,
    chart: `<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>`,
    plus: `<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`,
    lock: `<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
    clipboard: `<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>`
  };

  window.IPV.icon = function (name, size = 18, cls = '') {
    const d = PATHS[name] || PATHS.crest;
    return `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  };

  /* Signature Monogram Logo «ЭВ» with ribbed crimson ribbon */
  window.IPV.brandLogo = function (dark = false, size = 38) {
    const letter = dark ? '#F7F1E8' : '#141416';
    const ribbon = dark ? '#DE281B' : '#C61D12';
    const line = dark ? '#161619' : '#F5EFE6';
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 11 H20.5 C28.2 11 32 18.2 32 32 C32 45.8 28.2 53 20.5 53 H10 V44.5 H19.2 C22.8 44.5 24.4 40.2 24.4 32 C24.4 23.8 22.8 19.5 19.2 19.5 H10 V11 Z" fill="${letter}"/>
      <path fill-rule="evenodd" clip-rule="evenodd" d="M35.5 11 H46.2 C52.2 11 55 15.2 55 21.8 C55 26.8 53 29.8 49.4 31.2 C53.8 32.6 56 36.2 56 42.2 C56 49.2 52.4 53 46 53 H35.5 V11 Z M42.8 18.6 V28 H45.4 C47.6 28 48.6 26.4 48.6 23.3 C48.6 20.2 47.6 18.6 45.4 18.6 H42.8 Z M42.8 35 V45.4 H45.8 C48.2 45.4 49.4 43.6 49.4 40.2 C49.4 36.8 48.2 35 45.8 35 H42.8 Z" fill="${letter}"/>
      <path d="M16 29.2 C21.5 26.6 26.5 26.8 31.8 28.2 C35.5 29.1 38.8 29.3 42.8 29.1 V35.7 C38.5 36.1 35 35.8 31 34.8 C26 33.6 21.2 33.4 16 36.1 V29.2 Z" fill="${ribbon}"/>
      <path d="M16.4 30.8 C21.5 28.4 26.4 28.6 31.5 29.9 C35.2 30.8 38.6 31 42.4 30.8" stroke="${line}" stroke-width="0.8" opacity="0.88"/>
      <path d="M16.4 32.4 C21.5 30 26.4 30.2 31.5 31.5 C35.2 32.4 38.6 32.6 42.4 32.4" stroke="${line}" stroke-width="0.8" opacity="0.72"/>
      <path d="M16.4 34 C21.5 31.6 26.4 31.8 31.5 33.1 C35.2 34 38.6 34.2 42.4 34" stroke="${line}" stroke-width="0.8" opacity="0.55"/>
    </svg>`;
  };
})();
