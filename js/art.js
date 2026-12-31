// Flat SVG scenes, one per illustrated story. Light always comes from the right.
let uid = 0;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const rect = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const circ = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
const path = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const line = (d, s, w, extra = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${extra}/>`;

const crane = (x, s) => `<g transform="translate(${x} 215) scale(${s})">
  ${line('M0 330V60M110 330V60M0 200H110M0 60L110 200M0 200L110 330', '#a81f10', 13)}
  ${rect(-190, 44, 400, 20, '#d42a14')}${rect(-190, 44, 400, 7, '#ff7a55')}
  ${line('M55 -30L-185 46M55 -30L205 46M55 -30V46', '#a81f10', 7)}${rect(40, 64, 46, 34, '#5e1510')}
  ${line('M-120 64V150', '#5e1510', 4)}${rect(-155, 150, 70, 34, '#ffd23f')}</g>`;

const scenes = {
  harbour: { sky: ['#ff9d76', '#ffe0a8'], draw: () => circ(860, 330, 95, '#fff3cf') +
    path('M0 400Q180 300 380 370T760 350T1200 380V520H0Z', '#e98a78') + path('M0 440Q260 370 520 425T1200 410V520H0Z', '#b8607a') +
    rect(0, 480, 1200, 270, '#28628f') + rect(0, 480, 1200, 60, '#3f86ad') +
    range(9, i => rect(790 - i * 6 + (i % 3) * 20, 494 + i * 26, 130 + i * 9, 7, '#ffe0a8', 'rx="3.5" opacity=".75"')) +
    crane(270, 1.05) + crane(560, .8) +
    range(3, r => range(9, i => (r === 2 && i > 5) ? '' : rect(480 + i * 58, 498 - r * 38, 54, 35, ['#ffd23f', '#d42a14', '#f4efe6', '#2c9bb0'][(i * 3 + r) % 4]))) +
    rect(1010, 400, 84, 133, '#f4efe6') + rect(1010, 400, 28, 133, '#cfc4b8') + rect(1002, 386, 100, 18, '#173a57') + range(3, i => rect(1046 + i * 15, 418, 9, 12, '#173a57')) +
    path('M420 533H1150L1105 640H490Z', '#173a57') + path('M455 590H1126L1105 640H490Z', '#d42a14') +
    rect(0, 660, 1200, 90, '#122c43') + rect(0, 650, 1200, 14, '#ffb37e') + range(8, i => rect(50 + i * 155, 626, 24, 26, '#0c1f30', 'rx="5"')) },
  bridge: { sky: ['#2b2a6b', '#f08a7b'], draw: () => circ(930, 210, 55, '#ffeccc') + path('M0 470Q300 380 600 450T1200 420V560H0Z', '#7b4a83') +
    rect(0, 540, 1200, 210, '#33306f') + range(10, i => rect(860 - i * 5, 555 + i * 19, 140 + i * 10, 5, '#ffc9a8', 'opacity=".6"')) +
    line('M-60 180Q130 470 320 130Q600 640 880 130Q1070 470 1260 180', '#ffd9b8', 9) +
    range(23, i => { const x = 350 + i * 23, t = (x - 320) / 560; return line(`M${x} ${130 + 1020 * t * (1 - t)}V430`, '#ffd9b8', 3); }) +
    [320, 880].map(x => rect(x - 34, 110, 22, 520, '#d8483a') + rect(x + 12, 110, 22, 520, '#ff8064') + rect(x - 34, 190, 68, 20, '#b93329') + rect(x - 34, 310, 68, 20, '#b93329') + rect(x - 60, 610, 120, 40, '#1d1b4b')).join('') +
    rect(0, 430, 1200, 28, '#1d1b4b') + rect(130, 366, 800, 64, '#f4efe6', 'rx="8"') + path('M930 366h40q56 8 70 64H930Z', '#f4efe6') + rect(130, 410, 905, 10, '#d42a14') +
    range(17, i => rect(155 + i * 46, 379, 30, 22, i % 4 === 2 ? '#514a86' : '#ffd23f', 'rx="4"')) },
  market: { sky: ['#8fd0e0', '#d9f0ee'], draw: () => rect(120, 60, 960, 610, '#e8694a') + rect(120, 60, 960, 26, '#a93c29') +
    range(4, i => rect(190 + i * 220, 120, 130, 140, '#f9e6cf') + rect(200 + i * 220, 130, 110, 120, '#29556b') + path(`M${200 + i * 220} 130h110L${200 + i * 220} 230Z`, '#4f8a9c')) +
    rect(170, 380, 860, 290, '#29404f') + rect(200, 400, 480, 180, '#ffe39b') + rect(760, 400, 200, 270, '#f9e6cf') + rect(785, 425, 150, 245, '#4f8a9c') + circ(918, 550, 8, '#ffd23f') +
    range(2, r => rect(200, 470 + r * 60, 480, 8, '#a5633a') + range(12, i => rect(214 + i * 39, 434 + r * 60, 24, 36, ['#d42a14', '#2c9bb0', '#fff', '#ef8d32'][(i + r) % 4], 'rx="5"'))) +
    range(12, i => path(`M${130 + i * 78} 310h78l${(i - 5) * 3} 90h-78Z`, i % 2 ? '#fff' : '#d42a14') + circ(169 + i * 78, 398, 38, i % 2 ? '#e6ddd2' : '#a81f10', `clip-path="inset(50% 0 0 0)"`)) +
    rect(0, 670, 1200, 80, '#c7b8a6') +
    range(4, i => rect(195 + i * 125, 610, 112, 66, '#b87541') + rect(195 + i * 125, 630, 112, 6, '#8a5128') + range(4, j => circ(213 + i * 125 + j * 25, 606, 16, ['#ef8d32', '#7fae3a', '#d42a14', '#ffd23f'][i]))) },
  skyline: { sky: ['#1b2150', '#6a4c93'], draw: () => circ(960, 150, 58, '#f8ecd0') + circ(935, 138, 50, '#34305f') +
    range(11, i => rect(i * 112 - 10, 290 + (i * 73 % 150), 98, 500, '#3b3572')) +
    [[60, 330, 170], [270, 190, 200], [520, 290, 170], [740, 130, 220], [1000, 270, 160]].map(([x, y, w], b) => rect(x, y, w, 620, '#141838') + rect(x + w - 26, y, 26, 620, '#272c5e') +
      range(9, r => range(Math.floor((w - 50) / 36), c => rect(x + 16 + c * 36, y + 26 + r * 58, 22, 32, b === 3 && r === 2 ? '#141838' : (r * 5 + c * 3 + b) % 4 < 2 ? '#ffd23f' : '#30366f', 'rx="2"')))).join('') +
    rect(0, 700, 1200, 50, '#0b0e24') },
  chip: { sky: ['#0b6e75', '#0f8f8c'], draw: () => range(9, i => line(`M${380 + i * 55} 0V${90 + i % 3 * 30}L${400 + i * 50} 200M${380 + i * 55} 750V${650 - i % 3 * 30}L${400 + i * 50} 550`, '#7fe0cf', 7)) +
    range(7, i => line(`M0 ${150 + i * 75}H${170 + i % 3 * 40}L350 ${225 + i * 50}M1200 ${150 + i * 75}H${1030 - i % 3 * 40}L850 ${225 + i * 50}`, '#7fe0cf', 7) + circ(170 + i % 3 * 40, 150 + i * 75, 13, '#ffd23f') + circ(1030 - i % 3 * 40, 150 + i * 75, 13, '#ffd23f')) +
    rect(365, 195, 500, 390, '#073f47', 'rx="24" opacity=".6"') + rect(345, 170, 510, 400, '#152329', 'rx="24"') + rect(345, 170, 510, 14, '#3a4d55', 'rx="7"') + rect(430, 240, 340, 260, '#e9b949', 'rx="12"') + rect(430, 240, 340, 130, '#ffd97a', 'rx="12"') +
    path('M525 430Q520 330 610 320Q640 285 675 318L712 330L680 345Q685 430 590 440L500 465Z', '#152329') + circ(652, 325, 6, '#ffd97a') + circ(385, 210, 11, '#5f757e') },
  satellite: { sky: ['#0c1033', '#273a86'], draw: () => range(60, i => circ(i * 197 % 1200, i * 113 % 560, 1.5 + i % 3, '#fff', 'opacity=".8"')) +
    circ(420, 1130, 720, '#2c9bb0') + circ(450, 1160, 715, '#1c5f95') + path('M80 640Q220 520 380 560T620 640Q500 700 330 690T80 640Z', '#8fd0a8') + path('M690 620Q800 590 880 680L800 750H700Z', '#8fd0a8') +
    `<g transform="translate(690 270) rotate(-18)">` + [-1, 1].map(s => rect(s > 0 ? 75 : -345, -52, 270, 104, '#3567c9') + range(5, i => rect((s > 0 ? 75 : -345) + i * 54, -52, 5, 104, '#a7c8ff')) + rect(s > 0 ? 75 : -345, -4, 270, 6, '#a7c8ff')).join('') +
    rect(-75, -85, 150, 170, '#d9a53a') + rect(15, -85, 60, 170, '#ffd97a') + path('M-60 -85L-190 -250L100 -270L60 -85Z', '#f4efe6') + path('M0 -85L100 -270L60 -85Z', '#fff') + line('M0 -85L-190 -250M0 -85L100 -270', '#8b93b8', 4) + path('M-45 85Q0 165 45 85Z', '#c9cfe6') + line('M0 120V160', '#fff', 6) + circ(0, 165, 9, '#ff5a3c') + '</g>' },
  wind: { sky: ['#57b5d9', '#d8f1f4'], draw: () => circ(980, 150, 62, '#fff6d0') + path('M80 190q40-60 100-30q60-50 110 10q60 0 60 40H70Z', '#fff') + path('M560 130q30-40 80-20q50-30 80 20q30 0 40 25H540Z', '#fff', 'opacity=".8"') +
    rect(0, 470, 1200, 280, '#1d7fa6') + rect(0, 470, 1200, 50, '#4aa8c4') +
    [[140, 470, .5], [390, 490, .7], [1080, 480, .55], [730, 540, 1.15]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})">` + path('M-9 0L-4 -330H4L11 0Z', '#e3eaee') + rect(-24, -12, 48, 26, '#ffd23f') + `<g transform="translate(0 -332) rotate(${i * 34 + 12})">` + [0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-5 0Q-17 -60 0 -205Q8 -60 6 0Z" fill="#fff" stroke="#c4d3da" stroke-width="2"/>`).join('') + circ(0, 0, 13, '#c4d3da') + '</g></g>').join('') +
    path('M0 750V600Q180 540 360 620T640 750Z', '#4c8a3f') + path('M0 750V650Q150 610 300 680L380 750Z', '#366b31') + rect(150, 520, 90, 78, '#fff') + rect(210, 520, 30, 78, '#e0e6e4') + path('M138 522L195 470L252 522Z', '#d42a14') + rect(168, 552, 24, 46, '#1d4f6b') +
    range(7, i => rect(520 + i * 97 % 600, 570 + i * 24, 90, 6, '#8ad0de', 'rx="3"')) },
  reef: { sky: ['#0a93b5', '#0b3f7a'], draw: () => path('M700 0H860L640 750H300Z', '#fff', 'opacity=".09"') + path('M930 0H1010L960 750H740Z', '#fff', 'opacity=".09"') +
    path('M0 750V560Q200 480 420 580T860 560T1200 520V750Z', '#0a2f5c') +
    [[170, 640, '#ff6b5e', 1], [430, 690, '#ffb03a', .75], [1020, 640, '#f26aa0', 1.1]].map(([x, y, c, s]) => `<g transform="translate(${x} ${y}) scale(${s})">` + line('M0 60V-90M0 0Q-70 -20 -75 -120M0 -30Q70 -40 75 -160M-60 -50Q-110 -60 -115 -110M64 -80Q115 -80 118 -130M0 -90Q-10 -140 -25 -170M0 -90Q20 -120 25 -150', c, 26, 'stroke-linecap="round"') + '</g>').join('') +
    range(6, i => `<ellipse cx="${640 + i * 42}" cy="${660 - i % 2 * 24}" rx="26" ry="60" fill="${i % 2 ? '#a77be0' : '#8557c4'}"/><ellipse cx="${640 + i * 42}" cy="${612 - i % 2 * 24}" rx="17" ry="8" fill="#3d2470"/>`) +
    [[560, 270, 1.5, '#ffd23f'], [330, 190, .7, '#ff8a4c'], [250, 280, .6, '#ff8a4c'], [830, 390, .8, '#ffd23f'], [900, 200, .6, '#ff8a4c']].map(([x, y, s, c]) => `<g transform="translate(${x} ${y}) scale(${s})">` + path('M-75 0L-125 -42V42Z', c) + `<ellipse rx="85" ry="48" fill="${c}"/>` + path('M10 -47Q26 0 10 47H-12Q6 0 -12 -47Z', '#fff') + circ(52, -10, 8, '#0a2f5c') + '</g>').join('') +
    path('M0 750V710Q300 670 600 715T1200 690V750Z', '#e8cf9a') + range(8, i => circ(720 + i * 23 % 60, 420 - i * 48, 5 + i % 3 * 4, '#fff', 'opacity=".4"')) },
  theatre: { sky: ['#2a0b1c', '#4c1230'], draw: () => path('M600 -40L330 660H870Z', '#ffe9b0', 'opacity=".32"') + rect(0, 620, 1200, 130, '#7a3d22') + range(9, i => rect(i * 140, 620, 4, 130, '#59290f')) + '<ellipse cx="600" cy="655" rx="270" ry="36" fill="#ffdf96"/><ellipse cx="560" cy="660" rx="110" ry="13" fill="#7a3d22"/>' +
    path('M540 655Q555 440 560 400Q560 365 600 360Q640 365 640 400Q650 440 675 655Q640 640 610 656Q575 642 540 655Z', '#f7f2ea') + path('M540 655Q555 440 560 400Q560 365 600 360Q575 480 590 650Q565 645 540 655Z', '#c9bcc4') + circ(600, 325, 36, '#e6b593') + path('M560 335Q556 278 602 276Q646 280 640 335Q630 298 600 300Q570 302 560 335Z', '#f1ece6') +
    [0, 1].map(s => `<g ${s ? 'transform="translate(1200 0) scale(-1 1)"' : ''}>` + range(6, i => path(`M${i * 62} 0H${i * 62 + 62}Q${i * 50 + 40} 380 ${i * 40 + 50} 690H${i * 40}Q${i * 50} 380 ${i * 62} 0Z`, i % 2 ? '#a81428' : '#d42a3a')) + rect(0, 460, 275, 20, '#ffd23f', 'rx="10"') + '</g>').join('') +
    range(9, i => path(`M${i * 134} 0h134q-5 130 -67 130T${i * 134} 0Z`, i % 2 ? '#b8182d' : '#e23a48')) + range(10, i => path(`M${20 + i * 125} 750v-30q0-42 40-42t40 42v30Z`, '#16050e')) },
  vinyl: { sky: ['#ffc233', '#ff9b42'], draw: () => rect(150, 95, 560, 560, '#c25a1e', 'opacity=".45"') + rect(120, 70, 560, 560, '#1f6f8b') + path('M120 70H680L120 630Z', '#2c8dab') + circ(400, 350, 175, '#ffd9b0') + path('M225 350a175 175 0 0 0 350 0Z', '#ef6a4a') + range(4, i => rect(225 + i * 14, 385 + i * 34, 350 - i * 28, 9, '#1f6f8b')) +
    circ(800, 390, 285, '#c25a1e', 'opacity=".45"') + circ(775, 365, 285, '#17151a') + range(7, i => circ(775, 365, 265 - i * 22, 'none', 'stroke="#3a363f" stroke-width="3"')) + path('M775 365L960 150A285 285 0 0 1 1035 255Z', '#fff', 'opacity=".13"') + path('M775 365L590 580A285 285 0 0 1 515 475Z', '#fff', 'opacity=".09"') + circ(775, 365, 95, '#d42a14') + circ(775, 365, 62, '#ff6a48') + circ(775, 365, 11, '#ffc233') +
    line('M1120 90V330L960 500', '#f4efe6', 17, 'stroke-linejoin="round"') + circ(1120, 90, 42, '#e0d5c6') + circ(1120, 90, 20, '#8b7f73') + `<rect x="925" y="482" width="62" height="34" rx="6" fill="#4a3c36" transform="rotate(-46 955 500)"/>` },
  stadium: { sky: ['#13204f', '#3d5fae'], draw: () => path('M0 260Q600 120 1200 260V470H0Z', '#24346f') + range(7, r => range(48, i => circ(12 + i * 25 + r % 2 * 12, 285 + r * 25 - Math.sin((i + .5) / 48 * Math.PI) * 45, 8, ['#d42a14', '#f4efe6', '#ffd23f', '#d42a14', '#7e96d8'][(i * 7 + r * 3) % 5]))) +
    [130, 1070].map(x => rect(x - 6, 80, 12, 230, '#0b1433') + rect(x - 70, 40, 140, 66, '#0b1433', 'rx="6"') + range(8, i => circ(x - 48 + i % 4 * 32, 57 + (i > 3 ? 32 : 0), 11, '#fff7d6'))).join('') +
    rect(0, 450, 1200, 300, '#3c9a4b') + range(4, i => path(`M${i * 300 + 60} 450h150l${(i - 1.5) * 90} 300h-190Z`, '#4bb05b')) +
    range(23, i => line(`M${370 + i * 21} 250V560`, '#fff', 2, 'opacity=".55"')) + range(14, i => line(`M360 ${262 + i * 22}H840`, '#fff', 2, 'opacity=".55"')) + line('M355 570V240H845V570', '#fff', 15) + line('M0 570H1200', '#fff', 9) +
    '<ellipse cx="800" cy="705" rx="85" ry="13" fill="#24702f"/>' + circ(780, 625, 78, '#fff') + path('M780 703a78 78 0 0 1-70-112q20 72 100 106q-14 6-30 6Z', '#cbd3dc') + path('M780 592l32 23-12 38h-40l-12-38Z', '#17151a') + path('M765 549h30l-15 16ZM705 600l22 8-16 24ZM855 600l-22 8 16 24ZM728 683l14-18 14 26ZM832 683l-14-18-14 26Z', '#17151a') },
  pool: { sky: ['#25b8d6', '#1492bd'], draw: () => range(6, l => range(9, i => line(`M${i * 145 + l * 31 % 90} ${58 + l * 125}q30-15 60 0t60 0`, '#8fe6ef', 5, 'opacity=".55" stroke-linecap="round"'))) +
    range(5, l => range(41, i => rect(i * 30, 118 + l * 125, 26, 14, Math.floor(i / 4) % 2 ? '#fff' : '#d42a14', 'rx="7"'))) +
    [[760, 312, '#ffd23f', '#c98058'], [430, 187, '#fff', '#8a5238'], [350, 437, '#d42a14', '#e6ac85'], [250, 562, '#17151a', '#c98058']].map(([x, y, cap, skin], k) => `<g transform="translate(${x} ${y})">` + path('M-330 -7Q-210 -34 -130 0Q-210 34 -330 7Z', '#d9fafa', 'opacity=".85"') + line('M-50 8L-190 20M-50 -8L-180 -20', skin, 20, 'stroke-linecap="round"') + `<ellipse cx="-20" rx="82" ry="29" fill="${['#173a57', '#d42a14', '#173a57', '#ffd23f'][k]}"/>` + line('M35 -18Q90 -56 165 -30', skin, 18, 'stroke-linecap="round"') + line('M20 20Q-10 52 -60 46', skin, 18, 'stroke-linecap="round"') + circ(80, 0, 28, cap) + path('M80 28a28 28 0 0 1-26-38q14 26 40 34q-6 4-14 4Z', '#000', 'opacity=".16"') + '</g>').join('') },
};

export function art(name) {
  const s = scenes[name];
  if (!s) return '';
  const id = `sky${++uid}`;
  return `<svg class="art" viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient></defs><rect width="1200" height="750" fill="url(#${id})"/>${s.draw()}</svg>`;
}
