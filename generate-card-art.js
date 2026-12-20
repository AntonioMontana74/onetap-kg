// Generate the scalable ONETAP card artwork. Run: node generate-card-art.js
const fs = require('node:fs');
const path = require('node:path');
const folder = path.join(__dirname, 'cards');

const logo = `<g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
  <rect x="1.5" y="4.5" width="20" height="13" rx="6.5"/>
  <path d="M30 18V4l19 14V4 M59 4H77 M59 4v14h18 M59 11h15 M83 4h18 M92 4v14 M105 18l9-14 9 14 M133 18V4h13c7 0 7 8 0 8h-13"/>
</g>`;

function definitions() {
  return `<defs>
    <linearGradient id="black" x1="0" y1="0" x2=".9" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#303133"/><stop offset=".46" stop-color="#17181a"/><stop offset="1" stop-color="#0c0d0f"/>
    </linearGradient>
    <linearGradient id="white" x1="0" y1="0" x2=".9" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="#fff"/><stop offset=".55" stop-color="#e9e9e8"/><stop offset="1" stop-color="#c9caca"/>
    </linearGradient>
    <pattern id="grain" width="4" height="4" patternUnits="userSpaceOnUse">
      <path d="M0 1h1 M2 3h1" stroke="#fff" stroke-opacity=".075" stroke-width=".6"/>
    </pattern>
    <clipPath id="cut"><rect width="800" height="504" rx="32"/></clipPath>
    <filter id="shadow" x="-30%" y="-35%" width="160%" height="180%">
      <feGaussianBlur stdDeviation="12"/>
    </filter>
    <g id="mark">${logo}</g>
  </defs>`;
}

function card(light, reverse) {
  const ink = light ? '#333537' : '#e3e4e5';
  const line = light ? '#66686a' : '#a7a9ac';
  const edge = light ? '#a8a9aa' : '#4a4b4d';
  return `<rect x="2" y="5" width="796" height="500" rx="32" fill="${light ? '#9b9c9d' : '#060708'}"/>
    <rect width="800" height="504" rx="32" fill="url(#${light ? 'white' : 'black'})" stroke="${edge}" stroke-width="2"/>
    <g clip-path="url(#cut)">
      ${light ? '' : '<rect width="800" height="504" fill="url(#grain)"/>'}
      <rect x="3" y="3" width="794" height="498" rx="29" fill="none" stroke="${edge}" stroke-opacity=".5"/>
      ${reverse ? `<g fill="none" stroke="${line}" stroke-width="1.5" opacity=".48">
        <path d="M-60 260Q130 233 245 -35 M560 535Q650 350 855 335"/>
      </g>
      <g transform="translate(44 39) scale(.72)" color="${ink}" opacity=".8"><use href="#mark"/></g>
      <g fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".78" transform="translate(345 190)">
        <rect x="19" y="0" width="47" height="78" rx="8" transform="rotate(17 42 39)"/>
        <path d="M-9 70c17-1 19-15 29-22l17-10c5-3 9 2 5 6L27 58 M81 17q12 13 0 26 M91 8q21 22 0 44 M102 0q28 30 0 60"/>
      </g>
      <g transform="translate(723 42)" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round" opacity=".75">
        <path d="M0 7q7 7 0 14 M7 2q12 12 0 24 M14 -3q18 17 0 34"/>
      </g>
      <text x="45" y="458" fill="${ink}" opacity=".7" font-family="Arial,sans-serif" font-size="11" letter-spacing="3">ONE TAP. YOUR WORLD.</text>` :
      `<g transform="translate(207 222) scale(2.5)" color="${ink}"><use href="#mark"/></g>`}
    </g>`;
}

function svg(viewBox, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img">${definitions()}${content}</svg>\n`;
}

for (const light of [false, true]) {
  for (const reverse of [false, true]) {
    const name = `card-${light ? 'white' : 'black'}${reverse ? '-back' : ''}.svg`;
    fs.writeFileSync(path.join(folder, name), svg('-16 -16 832 540', card(light, reverse)));
  }
}

for (const reverse of [false, true]) {
  const bottom = card(false, !reverse);
  const top = card(false, reverse);
  const composition = `
    <g transform="translate(255 280) rotate(-8 285 180) scale(.72)">
      <ellipse cx="400" cy="525" rx="335" ry="24" fill="#000" opacity=".46" filter="url(#shadow)"/>
      ${bottom}
    </g>
    <g transform="translate(155 20) rotate(9 285 180) scale(.72)">
      <rect x="5" y="12" width="790" height="492" rx="32" fill="#000" opacity=".55" filter="url(#shadow)"/>
      ${top}
    </g>`;
  fs.writeFileSync(path.join(folder, `hero-stack${reverse ? '-reverse' : ''}.svg`), svg('90 -20 790 740', composition));
}
