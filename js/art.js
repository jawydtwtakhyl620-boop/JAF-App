// تصویر پیش‌فرض لباس (وقتی عکس واقعی نگذاشته‌اید) — به رنگ انتخاب شده
function clothingSVG(type, color) {
  const c = color || "#888";
  const s = 'stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-linejoin="round"';
  const shapes = {
    shirt: `<path d="M70 40 L95 28 Q100 40 100 40 Q100 40 105 28 L130 40 L160 62 L148 86 L132 76 L132 170 L68 170 L68 76 L52 86 L40 62 Z" fill="${c}" ${s}/>
            <path d="M95 28 L100 48 L105 28" fill="none" ${s}/><line x1="100" y1="48" x2="100" y2="170" ${s}/>
            <circle cx="100" cy="70" r="2.5" fill="rgba(0,0,0,.35)"/><circle cx="100" cy="95" r="2.5" fill="rgba(0,0,0,.35)"/><circle cx="100" cy="120" r="2.5" fill="rgba(0,0,0,.35)"/>`,
    tshirt: `<path d="M72 38 Q100 56 128 38 L162 58 L148 88 L132 80 L132 170 L68 170 L68 80 L52 88 L38 58 Z" fill="${c}" ${s}/>
             <path d="M84 40 Q100 52 116 40" fill="none" ${s}/>`,
    hoodie: `<path d="M70 44 Q76 18 100 18 Q124 18 130 44 L162 62 L150 150 L134 148 L132 172 L68 172 L66 148 L50 150 L38 62 Z" fill="${c}" ${s}/>
             <path d="M80 44 Q100 70 120 44" fill="rgba(0,0,0,.12)" ${s}/><rect x="80" y="118" width="40" height="26" rx="6" fill="rgba(0,0,0,.1)" ${s}/>`,
    pants: `<path d="M66 28 L134 28 L140 172 L108 172 L100 76 L92 172 L60 172 Z" fill="${c}" ${s}/>
            <line x1="66" y1="40" x2="134" y2="40" ${s}/>`,
    dress: `<path d="M82 26 L92 26 Q100 40 108 26 L118 26 L120 60 L112 76 L150 172 L50 172 L88 76 L80 60 Z" fill="${c}" ${s}/>
            <path d="M86 76 Q100 84 114 76" fill="none" ${s}/>`,
    jacket: `<path d="M70 36 L92 26 L100 60 L108 26 L130 36 L162 60 L152 162 L136 160 L134 174 L66 174 L64 160 L48 162 L38 60 Z" fill="${c}" ${s}/>
             <line x1="100" y1="60" x2="100" y2="174" ${s}/><path d="M92 26 L84 70 L100 60 L116 70 L108 26" fill="rgba(0,0,0,.1)" ${s}/>`,
    shoes: `<path d="M30 120 Q34 92 58 92 L84 92 Q96 110 120 112 L160 118 Q174 122 172 140 L172 150 L30 150 Z" fill="${c}" ${s}/>
            <rect x="28" y="148" width="146" height="12" rx="5" fill="rgba(0,0,0,.25)"/>
            <path d="M70 96 L78 112 M82 96 L90 114" ${s}/>`,
    hat: `<path d="M50 140 Q50 56 100 56 Q150 56 150 140 Z" fill="${c}" ${s}/>
          <rect x="44" y="132" width="112" height="24" rx="8" fill="${c}" ${s}/><circle cx="100" cy="50" r="12" fill="${c}" ${s}/>`,
    bag: `<path d="M74 72 Q74 38 100 38 Q126 38 126 72" fill="none" stroke="${c}" stroke-width="8"/>
          <rect x="46" y="70" width="108" height="96" rx="12" fill="${c}" ${s}/><rect x="90" y="96" width="20" height="12" rx="3" fill="rgba(0,0,0,.25)"/>`,
    scarf: `<path d="M60 40 Q100 70 140 40 L140 60 Q100 96 60 60 Z" fill="${c}" ${s}/>
            <path d="M110 70 L132 170 L108 172 L94 78 Z" fill="${c}" ${s}/>
            <path d="M110 166 L112 180 M118 166 L120 180 M126 166 L128 180" ${s}/>`
  };
  const body = shapes[type] || shapes.tshirt;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}
