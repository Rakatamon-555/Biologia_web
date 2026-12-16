// YAGUI: cachorro de jaguar explorador, ilustración vectorial con volumen
// (degradados, luces y sombras) y expresiones animables por estado.

const MOOD_LABELS = {
  feliz: 'Feliz',
  sorprendido: 'Sorprendido',
  pensativo: 'Pensativo',
  emocionado: 'Emocionado',
};

function rosette(cx, cy, rx, ry, rotation = 0, key) {
  return (
    <g key={key} transform={`rotate(${rotation} ${cx} ${cy})`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#3A2A1F" />
      <ellipse cx={cx} cy={cy} rx={rx * 0.46} ry={ry * 0.46} fill="#D9A04A" />
    </g>
  );
}

export default function YaguiMascot({ mood = 'feliz', blinking = false, className = '' }) {
  const closed = blinking;
  const look = { feliz: [0, 0], sorprendido: [0, -1], pensativo: [5, -5], emocionado: [0, -1] }[mood] || [0, 0];
  const irisR = { feliz: 14.5, sorprendido: 12.5, pensativo: 14, emocionado: 15.5 }[mood] || 14.5;
  const pupilR = { feliz: 8, sorprendido: 5.6, pensativo: 7.4, emocionado: 8.4 }[mood] || 8;
  const eyeScale = mood === 'sorprendido' ? 1.06 : 1;
  const browL = mood === 'sorprendido' ? -10 : mood === 'emocionado' ? -8 : 0;
  const browR = mood === 'sorprendido' ? -10 : mood === 'emocionado' ? -8 : mood === 'pensativo' ? -10 : 0;
  const thinking = mood === 'pensativo';

  const renderEye = (cx, cy) => {
    if (closed) {
      return (
        <g>
          <path
            d={`M${cx - 19} ${cy + 2} Q${cx} ${cy + 15} ${cx + 19} ${cy + 2}`}
            fill="none"
            stroke="#3B2A22"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          <path
            d={`M${cx - 23} ${cy - 16} Q${cx} ${cy - 27} ${cx + 23} ${cy - 16}`}
            fill="none"
            stroke="#3B2A22"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity=".35"
          />
        </g>
      );
    }
    const ix = cx + look[0];
    const iy = cy + look[1];
    return (
      <g transform={`translate(${cx} ${cy}) scale(${eyeScale}) translate(${-cx} ${-cy})`}>
        <ellipse cx={cx} cy={cy} rx="22.5" ry="24.5" fill="#FFFDF6" stroke="#3B2A22" strokeWidth="3" />
        <ellipse cx={cx} cy={cy + 15} rx="16" ry="7" fill="#E9D7B8" opacity=".55" />
        <circle cx={ix} cy={iy} r={irisR} fill="url(#yaguiIris)" />
        <circle cx={ix} cy={iy} r={irisR * 0.55 + 2} fill="none" stroke="#9E6B22" strokeWidth="1.3" opacity=".5" />
        <circle cx={ix} cy={iy} r={pupilR} fill="#1E1712" />
        <circle cx={ix - irisR * 0.36} cy={iy - irisR * 0.4} r={irisR * 0.3} fill="#FFFFFF" />
        <circle cx={ix + irisR * 0.38} cy={iy + irisR * 0.2} r={irisR * 0.14} fill="#FFFFFF" opacity=".85" />
        <path
          d={`M${cx - 21} ${cy - 15} Q${cx} ${cy - 27} ${cx + 21} ${cy - 15}`}
          fill="none"
          stroke="#3B2A22"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 320 372"
      className={`yagui-mascot yagui-mascot--${mood}${closed ? ' is-blinking' : ''}${className ? ` ${className}` : ''}`}
      role="img"
      aria-label={`Yagui, cachorro de jaguar explorador (${MOOD_LABELS[mood] || 'Feliz'})`}
    >
      <defs>
        <radialGradient id="yaguiHead" cx="36%" cy="24%" r="82%">
          <stop offset="0%" stopColor="#F8D28A" />
          <stop offset="48%" stopColor="#E3AC50" />
          <stop offset="100%" stopColor="#B87F31" />
        </radialGradient>
        <linearGradient id="yaguiBody" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#EDBB63" />
          <stop offset="55%" stopColor="#D29A45" />
          <stop offset="100%" stopColor="#A8742F" />
        </linearGradient>
        <radialGradient id="yaguiCream" cx="42%" cy="34%" r="76%">
          <stop offset="0%" stopColor="#FFF8EA" />
          <stop offset="62%" stopColor="#F4E4C6" />
          <stop offset="100%" stopColor="#E2C89B" />
        </radialGradient>
        <radialGradient id="yaguiIris" cx="40%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#F5C25E" />
          <stop offset="55%" stopColor="#D9942F" />
          <stop offset="100%" stopColor="#8E5A16" />
        </radialGradient>
        <linearGradient id="yaguiScarf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4F8F63" />
          <stop offset="55%" stopColor="#2F6A45" />
          <stop offset="100%" stopColor="#183D2B" />
        </linearGradient>
        <radialGradient id="yaguiStageGlow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#F8D28A" stopOpacity=".34" />
          <stop offset="100%" stopColor="#F8D28A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sombra de contacto */}
      <ellipse cx="160" cy="342" rx="98" ry="14" fill="#0D281C" opacity=".16" />

      {/* Cola */}
      <g className="yagui-mascot__tail">
        <path
          d="M214 300 C262 314 300 288 292 250 C288 232 272 226 264 240"
          fill="none"
          stroke="#8A5A24"
          strokeWidth="29"
          strokeLinecap="round"
          opacity=".5"
        />
        <path
          d="M214 300 C262 314 300 288 292 250 C288 232 272 226 264 240"
          fill="none"
          stroke="url(#yaguiBody)"
          strokeWidth="24"
          strokeLinecap="round"
        />
        <ellipse cx="262" cy="238" rx="12" ry="11" fill="url(#yaguiCream)" transform="rotate(-24 262 238)" />
        <ellipse cx="282" cy="276" rx="6" ry="7" fill="#3A2A1F" opacity=".9" />
        <ellipse cx="260" cy="304" rx="7" ry="5" fill="#3A2A1F" opacity=".88" transform="rotate(24 260 304)" />
        <ellipse cx="290" cy="256" rx="4" ry="5" fill="#3A2A1F" opacity=".8" />
      </g>

      {/* Patas traseras */}
      <ellipse cx="112" cy="328" rx="40" ry="22" fill="url(#yaguiBody)" stroke="#8A5A24" strokeWidth="2" strokeOpacity=".35" />
      <ellipse cx="208" cy="328" rx="40" ry="22" fill="url(#yaguiBody)" stroke="#8A5A24" strokeWidth="2" strokeOpacity=".35" />
      <ellipse cx="116" cy="330" rx="22" ry="13" fill="url(#yaguiCream)" />
      <ellipse cx="204" cy="330" rx="22" ry="13" fill="url(#yaguiCream)" />
      <path d="M110 333v8M122 333v8M198 333v8M210 333v8" stroke="#8A5A24" strokeWidth="2.4" strokeLinecap="round" opacity=".45" />

      {/* Cuerpo */}
      <path
        d="M112 196 C88 226 86 286 110 314 C134 340 206 338 226 306 C244 276 232 214 208 190 Z"
        fill="url(#yaguiBody)"
        stroke="#8A5A24"
        strokeWidth="2.4"
        strokeOpacity=".38"
      />
      <ellipse cx="163" cy="270" rx="46" ry="50" fill="url(#yaguiCream)" opacity=".95" />
      <ellipse cx="163" cy="254" rx="30" ry="22" fill="#FFF8EA" opacity=".65" />
      {rosette(104, 250, 7.5, 9, -16, 'b1')}
      {rosette(118, 288, 6.5, 8, -10, 'b2')}
      {rosette(214, 252, 7.5, 9, 16, 'b3')}
      {rosette(206, 290, 6.5, 8, 12, 'b4')}

      {/* Brazo izquierdo apoyado */}
      <path d="M114 220 C104 246 104 276 110 298" fill="none" stroke="#8A5A24" strokeWidth="35" strokeLinecap="round" opacity=".45" />
      <path d="M114 220 C104 246 104 276 110 298" fill="none" stroke="url(#yaguiBody)" strokeWidth="30" strokeLinecap="round" />
      <ellipse cx="112" cy="307" rx="22" ry="15" fill="url(#yaguiCream)" />
      <path d="M104 311v7M114 312v7M124 310v7" stroke="#8A5A24" strokeWidth="2.2" strokeLinecap="round" opacity=".45" />

      {/* Brazo derecho saludando (detrás de la cabeza) */}
      {!thinking && (
        <g className="yagui-mascot__arm-wave">
          <path d="M210 218 C230 198 246 168 254 140" fill="none" stroke="#8A5A24" strokeWidth="38" strokeLinecap="round" opacity=".45" />
          <path d="M210 218 C230 198 246 168 254 140" fill="none" stroke="url(#yaguiBody)" strokeWidth="32" strokeLinecap="round" />
          <ellipse cx="258" cy="130" rx="24" ry="22" fill="url(#yaguiBody)" stroke="#8A5A24" strokeWidth="2.2" strokeOpacity=".4" />
          <ellipse cx="259" cy="136" rx="13" ry="11" fill="url(#yaguiCream)" />
          <circle cx="247" cy="122" r="5.4" fill="url(#yaguiCream)" />
          <circle cx="259" cy="117" r="5.4" fill="url(#yaguiCream)" />
          <circle cx="271" cy="123" r="5.4" fill="url(#yaguiCream)" />
          {rosette(236, 182, 5.5, 4.5, -30, 'a1')}
          {rosette(246, 158, 4.5, 4, -30, 'a2')}
        </g>
      )}

      {/* Orejas */}
      <g>
        <path d="M86 92 C68 54 96 30 128 52 Z" fill="url(#yaguiHead)" stroke="#8A5A24" strokeWidth="2.4" strokeOpacity=".4" />
        <path d="M94 82 C84 58 102 46 118 58 Z" fill="url(#yaguiCream)" opacity=".95" />
        <path d="M234 92 C252 54 224 30 192 52 Z" fill="url(#yaguiHead)" stroke="#8A5A24" strokeWidth="2.4" strokeOpacity=".4" />
        <path d="M226 82 C236 58 218 46 202 58 Z" fill="url(#yaguiCream)" opacity=".95" />
        <ellipse cx="88" cy="66" rx="4" ry="6" fill="#3A2A1F" opacity=".8" transform="rotate(-30 88 66)" />
        <ellipse cx="232" cy="66" rx="4" ry="6" fill="#3A2A1F" opacity=".8" transform="rotate(30 232 66)" />
      </g>

      {/* Cabeza */}
      <path
        d="M160 46 C212 46 252 80 254 128 C256 160 242 188 214 201 C197 209 180 213 160 213 C140 213 123 209 106 201 C78 188 64 160 66 128 C68 80 108 46 160 46 Z"
        fill="url(#yaguiHead)"
        stroke="#8A5A24"
        strokeWidth="2.6"
        strokeOpacity=".42"
      />
      <ellipse cx="118" cy="78" rx="34" ry="15" fill="#FFF3D8" opacity=".22" transform="rotate(-22 118 78)" />

      {/* Rosetas de la frente y mejillas */}
      {rosette(132, 72, 7, 6, -18, 'h1')}
      {rosette(160, 62, 8, 6, 4, 'h2')}
      {rosette(189, 71, 7, 6, 20, 'h3')}
      {rosette(106, 90, 6, 5, -32, 'h4')}
      {rosette(214, 90, 6, 5, 32, 'h5')}
      {rosette(85, 146, 6, 8, -18, 'h6')}
      {rosette(94, 170, 5, 6.5, -12, 'h7')}
      {rosette(235, 146, 6, 8, 18, 'h8')}
      {rosette(226, 170, 5, 6.5, 12, 'h9')}
      <ellipse cx="98" cy="132" rx="4" ry="5" fill="#3A2A1F" opacity=".82" />
      <ellipse cx="222" cy="132" rx="4" ry="5" fill="#3A2A1F" opacity=".82" />

      {/* Mejillas sonrosadas */}
      <ellipse cx="100" cy="158" rx="13" ry="8" fill="#E28A5E" opacity=".26" />
      <ellipse cx="220" cy="158" rx="13" ry="8" fill="#E28A5E" opacity=".26" />

      {/* Cejas */}
      <path
        d="M104 100 Q124 88 146 97"
        fill="none"
        stroke="#3B2A22"
        strokeWidth="5.4"
        strokeLinecap="round"
        transform={`translate(0 ${browL})`}
      />
      <path
        d={`M174 ${97 + browR * 0.35} Q196 ${86 + browR * 0.7} 216 ${99 + browR * 0.2}`}
        fill="none"
        stroke="#3B2A22"
        strokeWidth="5.4"
        strokeLinecap="round"
        transform={`translate(0 ${browR * 0.4})`}
      />

      {/* Ojos grandes */}
      {renderEye(128, 130)}
      {renderEye(192, 130)}

      {/* Hocico */}
      <ellipse cx="160" cy="170" rx="46" ry="30" fill="url(#yaguiCream)" />
      <ellipse cx="140" cy="174" rx="21" ry="18" fill="url(#yaguiCream)" />
      <ellipse cx="180" cy="174" rx="21" ry="18" fill="url(#yaguiCream)" />
      <ellipse cx="160" cy="166" rx="40" ry="20" fill="#FFFBF2" opacity=".55" />

      {/* Bigotes */}
      <g stroke="#5B4030" strokeWidth="1.5" strokeLinecap="round" opacity=".5">
        <path d="M112 170 Q92 166 78 158" fill="none" />
        <path d="M112 176 Q90 178 76 180" fill="none" />
        <path d="M208 170 Q228 166 242 158" fill="none" />
        <path d="M208 176 Q230 178 244 180" fill="none" />
      </g>
      <g fill="#5B4030" opacity=".6">
        <circle cx="128" cy="172" r="1.7" /><circle cx="121" cy="178" r="1.7" /><circle cx="130" cy="181" r="1.7" />
        <circle cx="192" cy="172" r="1.7" /><circle cx="199" cy="178" r="1.7" /><circle cx="190" cy="181" r="1.7" />
      </g>

      {/* Nariz */}
      <path d="M148 153 Q160 146 172 153 Q172 162 160 167 Q148 162 148 153 Z" fill="#3B2A22" />
      <ellipse cx="155" cy="153" rx="3.6" ry="2.2" fill="#FFFFFF" opacity=".35" />

      {/* Boca según emoción */}
      {mood === 'sorprendido' && (
        <g>
          <ellipse cx="160" cy="181" rx="8" ry="10.5" fill="#4A241C" />
          <ellipse cx="160" cy="188" rx="5" ry="3.4" fill="#E98B8B" />
        </g>
      )}
      {mood === 'pensativo' && (
        <path d="M148 180 Q161 174 172 180" fill="none" stroke="#3B2A22" strokeWidth="4.4" strokeLinecap="round" />
      )}
      {mood === 'emocionado' && (
        <g>
          <path d="M135 175 Q160 204 185 175 Q160 181 135 175 Z" fill="#4A241C" />
          <ellipse cx="160" cy="192" rx="11" ry="6.4" fill="#EE8C8C" />
          <path d="M144 179 Q160 184 176 179" fill="none" stroke="#FFF8EA" strokeWidth="3.4" strokeLinecap="round" opacity=".9" />
        </g>
      )}
      {(mood === 'feliz' || closed) && (
        <g>
          <path d="M160 167 Q160 174 160 176" fill="none" stroke="#3B2A22" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M140 176 Q150 187 160 178 Q170 187 180 176" fill="none" stroke="#3B2A22" strokeWidth="4.4" strokeLinecap="round" />
        </g>
      )}

      {/* Pañuelo verde */}
      <g>
        <path
          d="M98 204 C126 228 194 228 222 204 L226 222 C196 246 124 246 94 222 Z"
          fill="url(#yaguiScarf)"
          stroke="#0F2B1D"
          strokeWidth="2"
          strokeOpacity=".35"
        />
        <path d="M104 214 C132 234 188 234 216 214" fill="none" stroke="#8FC49F" strokeWidth="2" strokeLinecap="round" opacity=".4" />
        <path d="M224 218 C240 232 246 250 240 264 C230 254 222 238 216 224 Z" fill="url(#yaguiScarf)" stroke="#0F2B1D" strokeWidth="1.8" strokeOpacity=".35" />
        <path d="M218 224 C226 240 228 254 222 266 C214 254 210 240 210 228 Z" fill="#234F36" stroke="#0F2B1D" strokeWidth="1.6" strokeOpacity=".3" />
        <ellipse cx="219" cy="219" rx="10.5" ry="9.5" fill="url(#yaguiScarf)" stroke="#0F2B1D" strokeWidth="1.8" strokeOpacity=".35" />
        <circle cx="219" cy="219" r="3.6" fill="#C99A45" />
        <circle cx="152" cy="230" r="2" fill="#E8DCC3" opacity=".6" />
        <circle cx="170" cy="233" r="2" fill="#E8DCC3" opacity=".6" />
        <circle cx="186" cy="230" r="2" fill="#E8DCC3" opacity=".6" />
      </g>

      {/* Brazo pensativo delante del mentón */}
      {thinking && (
        <g className="yagui-mascot__arm-think">
          <path d="M214 226 C244 238 250 212 220 196" fill="none" stroke="#8A5A24" strokeWidth="37" strokeLinecap="round" opacity=".45" />
          <path d="M214 226 C244 238 250 212 220 196" fill="none" stroke="url(#yaguiBody)" strokeWidth="31" strokeLinecap="round" />
          <ellipse cx="208" cy="194" rx="21" ry="18" fill="url(#yaguiBody)" stroke="#8A5A24" strokeWidth="2.2" strokeOpacity=".4" />
          <ellipse cx="203" cy="191" rx="11" ry="9" fill="url(#yaguiCream)" />
          <circle cx="213" cy="183" r="4.6" fill="url(#yaguiCream)" />
          <circle cx="200" cy="180" r="4.6" fill="url(#yaguiCream)" />
        </g>
      )}

      {/* Detalles de expresión */}
      {mood === 'emocionado' && (
        <g className="yagui-mascot__sparkles" fill="#C99A45">
          <path d="M58 58 l4.2 10.4L73 72l-10.8 3.6L58 86l-4.2-10.4L43 72l10.8-3.6Z" />
          <path d="M272 48 l3.2 7.8L283 59l-7.8 3.2L272 70l-3.2-7.8L261 59l7.8-3.2Z" />
          <path d="M284 116 l2.4 5.8 5.8 2.4-5.8 2.4-2.4 5.8-2.4-5.8-5.8-2.4 5.8-2.4Z" opacity=".85" />
        </g>
      )}
      {mood === 'sorprendido' && (
        <g className="yagui-mascot__surprise" fill="none" stroke="#C99A45" strokeWidth="5" strokeLinecap="round">
          <path d="M286 58 v18" />
          <path d="M286 88 v2" />
          <path d="M42 66 v14" />
          <path d="M42 90 v2" />
        </g>
      )}
      {mood === 'pensativo' && (
        <g className="yagui-mascot__thought" fill="#C99A45" opacity=".85">
          <circle cx="276" cy="86" r="4" />
          <circle cx="288" cy="72" r="6" />
          <circle cx="300" cy="52" r="9" opacity=".65" />
        </g>
      )}
    </svg>
  );
}
