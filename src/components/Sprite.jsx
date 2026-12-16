import { ECUADOR_PATH } from '../data/ecuadorPath.js';

const stroke = { fill: 'none', stroke: 'currentColor' };

export default function Sprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="svg-sprite" aria-hidden="true" focusable="false">
      <defs>
        <path id="ecuadorShape" d={ECUADOR_PATH} />
        <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></symbol>
        <symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></symbol>
        <symbol id="i-arrow-diag" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></symbol>
        <symbol id="i-paw" viewBox="0 0 24 24">
          <g style={{ fill: 'currentColor', stroke: 'none' }}>
            <path d="M12 20.2c-3.1 0-5.5-2.1-5.5-4.8 0-2.2 1.7-3.5 3.3-4.2.8-.3 1.4-.9 2.2-.9s1.4.6 2.2.9c1.6.7 3.3 2 3.3 4.2 0 2.7-2.4 4.8-5.5 4.8Z" />
            <ellipse cx="5.4" cy="11.9" rx="2.1" ry="2.9" transform="rotate(-28 5.4 11.9)" />
            <ellipse cx="9.4" cy="6.9" rx="2.2" ry="3" transform="rotate(-9 9.4 6.9)" />
            <ellipse cx="14.6" cy="6.9" rx="2.2" ry="3" transform="rotate(9 14.6 6.9)" />
            <ellipse cx="18.6" cy="11.9" rx="2.1" ry="2.9" transform="rotate(28 18.6 11.9)" />
          </g>
        </symbol>
        <symbol id="i-lock" viewBox="0 0 24 24">
          <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <circle cx="12" cy="15.5" r="1.2" style={{ fill: 'currentColor', stroke: 'none' }} />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></symbol>
        <symbol id="i-leaf" viewBox="0 0 24 24">
          <path d="M5 19c0-8 4.5-13 14-14 .5 9-4 14.5-11 14.5" />
          <path d="M5 19c2.5-4.5 5.5-7 10-9" />
        </symbol>
        <symbol id="i-route" viewBox="0 0 24 24">
          <circle cx="5.5" cy="18" r="2.2" /><circle cx="18.5" cy="6" r="2.2" />
          <path d="M7.5 17.5c4-1 1.5-4.5 5-5s1.5-4.5 4-5.5" />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path d="M12 21s6.5-5.7 6.5-11a6.5 6.5 0 1 0-13 0c0 5.3 6.5 11 6.5 11Z" />
          <circle cx="12" cy="10" r="2.3" />
        </symbol>
        <symbol id="i-wave" viewBox="0 0 24 24"><path d="M3 12h2l2-6 3 13 3-16 3 14 2-7 2 2h3" /></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" />
        </symbol>
        <symbol id="i-bell" viewBox="0 0 24 24">
          <path d="M18 9.5a6 6 0 0 0-12 0c0 6-2.5 7-2.5 7h17s-2.5-1-2.5-7Z" />
          <path d="M10 20a2.2 2.2 0 0 0 4 0" />
        </symbol>
        <symbol id="i-camera" viewBox="0 0 24 24">
          <path d="M4 8.5h3l1.5-2.5h7L17 8.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Z" />
          <circle cx="12" cy="13.5" r="3.4" />
        </symbol>
        <symbol id="i-satellite" viewBox="0 0 24 24">
          <path d="m9 9 6 6M5.5 10.5l4-4 2 2-4 4zM12.5 17.5l4-4 2 2-4 4z" />
          <path d="M15 5.5c1.8 0 3.5 1.5 3.5 3.5M15.5 2c3.3 0 6 2.7 6 6M4 20l4.5-4.5" />
        </symbol>
        <symbol id="i-shield" viewBox="0 0 24 24">
          <path d="M12 3 5 5.8v5.4c0 4.4 2.8 7.9 7 9.8 4.2-1.9 7-5.4 7-9.8V5.8L12 3Z" />
          <path d="m9 11.8 2.2 2.2 3.8-4.2" />
        </symbol>
        <symbol id="i-play" viewBox="0 0 24 24">
          <path d="M8 5.5v13l10.5-6.5L8 5.5Z" style={{ fill: 'currentColor', stroke: 'none' }} />
        </symbol>
        <symbol id="i-pause" viewBox="0 0 24 24"><path d="M8 5.5v13M16 5.5v13" style={{ strokeWidth: 3.2 }} /></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></symbol>
        <symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" /></symbol>
        <symbol id="i-reset" viewBox="0 0 24 24"><path d="M4 10a8 8 0 1 1 2 8.5M4 5v5h5" /></symbol>
        <symbol id="i-tree" viewBox="0 0 24 24">
          <path d="M12 3 6 10h3l-4 5h5v5h4v-5h5l-4-5h3L12 3Z" /><path d="M4 21h16" />
        </symbol>
        <symbol id="i-target" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2.2" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </symbol>
        <symbol id="i-people" viewBox="0 0 24 24">
          <circle cx="8.5" cy="8" r="3" />
          <path d="M3 19.5c0-3 2.3-5 5.5-5s5.5 2 5.5 5" />
          <circle cx="16.5" cy="9.5" r="2.4" />
          <path d="M15.8 14.8c2.8-.4 5.2 1.3 5.2 4.7" />
        </symbol>
        <symbol id="i-fragment" viewBox="0 0 24 24">
          <path d="M3 20V9l5-3v14M10 20V4l4 2v14M17 20V8l4 3v9" />
          <path d="M7 8.5v0M7 13v0M14 10v0M14 15v0M19 12.5v0" />
        </symbol>
        <symbol id="i-deer" viewBox="0 0 24 24">
          <path d="M8 9.5 5.5 5l2.2.8L9 3M11 8l1.5-4 1 2.5L16 5" />
          <path d="M7.5 9.5c2.5 1.5 5.5 1 7.5-1l2.5 2-1.5 2.5-1.5-.5V19h-2v-4h-2v4h-2v-7l-1.5 1.5L6 11l1.5-1.5Z" />
        </symbol>
        <symbol id="i-fire" viewBox="0 0 24 24">
          <path d="M12.5 3c1 4-2 5.5-2 8.5 0 1.3.8 2.3 2 2.3 1.8 0 2.8-1.8 2.2-3.8 3 1.8 4.8 4.3 4.8 7 0 3.2-3 5.5-7.5 5.5S4.5 20.2 4.5 17c0-4 3-6.5 5-9.5.8 1 1.6 1.5 3-4.5Z" />
        </symbol>
        <symbol id="i-quote" viewBox="0 0 24 24">
          <path d="M10 11H5.5c0-3 1.5-5 4.5-6v2.5c-1.2.5-1.8 1.5-2 3.5H10v5H5v-5M20 11h-4.5c0-3 1.5-5 4.5-6v2.5c-1.2.5-1.8 1.5-2 3.5H20v5h-5v-5" style={{ fill: 'currentColor', stroke: 'none' }} />
        </symbol>
        <symbol id="i-copy" viewBox="0 0 24 24">
          <rect x="8" y="8" width="11" height="11" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </symbol>
        <symbol id="i-info" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.8v.2" />
        </symbol>
        <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></symbol>
        <symbol id="i-grid" viewBox="0 0 24 24">
          <rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" />
        </symbol>

        {/* Iconos adicionales para juegos, recompensas y YAGUI */}
        <symbol id="i-star" viewBox="0 0 24 24">
          <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
        </symbol>
        <symbol id="i-trophy" viewBox="0 0 24 24">
          <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" />
          <path d="M8 5.5H4.5v1.2A3.3 3.3 0 0 0 7.8 10M16 5.5h3.5v1.2A3.3 3.3 0 0 1 16.2 10" />
          <path d="M12 12.5V17M8.5 20h7M9.5 17h5v3h-5z" />
        </symbol>
        <symbol id="i-medal" viewBox="0 0 24 24">
          <circle cx="12" cy="9" r="5.5" />
          <path d="m8.5 13.5-2 6 4.2-2 1.3-3M15.5 13.5l2 6-4.2-2-1.3-3" />
          <path d="m12 6.3.8 1.7 1.9.2-1.4 1.3.4 1.9-1.7-1-1.7 1 .4-1.9-1.4-1.3 1.9-.2.8-1.7Z" />
        </symbol>
        <symbol id="i-sparkles" viewBox="0 0 24 24">
          <path d="m11 3 1.7 4.3L17 9l-4.3 1.7L11 15l-1.7-4.3L5 9l4.3-1.7L11 3ZM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9L18 14ZM5 15l.7 1.8L7.5 17.5l-1.8.7L5 20l-.7-1.8L2.5 17.5l1.8-.7L5 15Z" />
        </symbol>
        <symbol id="i-compass" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
        </symbol>
        <symbol id="i-bulb" viewBox="0 0 24 24">
          <path d="M9 18h6M10 21h4M8.5 14.5a6.5 6.5 0 1 1 7 0c-.8.6-1.2 1.4-1.2 2.5H9.7c0-1.1-.4-1.9-1.2-2.5Z" />
        </symbol>
        <symbol id="i-heart" viewBox="0 0 24 24">
          <path d="M12 20s-7.5-4.5-7.5-10A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10Z" />
        </symbol>
        <symbol id="i-puzzle" viewBox="0 0 24 24">
          <path d="M10 4h4v2.3a1.8 1.8 0 1 0 0 3.5V12h2.5a1.8 1.8 0 1 1 3 0V16h-2.3a1.8 1.8 0 1 0-3.5 0V20H8v-4a1.8 1.8 0 1 0-3.5 0H4v-4h2.3a1.8 1.8 0 1 0 0-3.5H4V4h6Z" />
        </symbol>
        <symbol id="i-rotate" viewBox="0 0 24 24">
          <path d="M20 11a8 8 0 1 0-2.3 6.4M20 5v6h-6" />
        </symbol>
        <symbol id="i-expand" viewBox="0 0 24 24">
          <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
        </symbol>
        {/* Iconos de navegación, naturaleza y monitoreo */}
        <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.6" /></symbol>
        <symbol id="i-gps" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /><circle cx="12" cy="12" r="8" /></symbol>
        <symbol id="i-sound" viewBox="0 0 24 24"><path d="M3.5 10v4M7.5 7v10M11.5 4v16M15.5 8v8M19.5 10.5v3" /></symbol>
        <symbol id="i-activity" viewBox="0 0 24 24"><path d="M2.5 12h4.2L9.5 4l4.2 16 2.8-8h5" /></symbol>
        <symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3 2.5 20h19L12 3Z" /><path d="M12 9v4.5M12 17.2h.01" /></symbol>
        <symbol id="i-map" viewBox="0 0 24 24"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15M15 6v15" /></symbol>
        <symbol id="i-link-off" viewBox="0 0 24 24"><path d="m3 3 18 18" /><path d="m9.5 14.5-2 2A4 4 0 0 1 2 11l3-3M14.5 9.5l2-2A4 4 0 0 1 22 13l-3 3" /></symbol>
        <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 5a3 3 0 0 1 0 6M17.5 14c2.6.6 4.5 2.9 4.5 6" /></symbol>
        <symbol id="i-share" viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></symbol>
        <symbol id="i-external" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 13v6H5V6h6" /></symbol>
        <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20.5 11a8.5 8.5 0 1 0-2.2 5.6" /><path d="M20.5 5v6h-6" /></symbol>
        <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20.5 15.5A8.6 8.6 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z" /></symbol>
        <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" /></symbol>
        <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h5v18H6a2 2 0 0 1-2-2V5ZM20 5a2 2 0 0 0-2-2h-5v18h5a2 2 0 0 0 2-2V5Z" /></symbol>
        <symbol id="i-download" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></symbol>
        <symbol id="i-upload" viewBox="0 0 24 24"><path d="M12 16V5M7 9l5-5 5 5M5 20h14" /></symbol>
        <symbol id="i-grip" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1" /><circle cx="15" cy="6" r="1" /><circle cx="9" cy="12" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="9" cy="18" r="1" /><circle cx="15" cy="18" r="1" /></symbol>
      </defs>
    </svg>
  );
}
