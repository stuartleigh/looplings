import {sounds} from './sounds.js';

const ink = '#202037';
const white = '#fffbee';
const path = (d, fill = 'none', width = 5) => `<path d="${d}" fill="${fill}" stroke-width="${width}"/>`;
const oval = (x,y,w,h,color,width = 0) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${color}" stroke-width="${width}"/>`;
const rect = (x,y,w,h,r,color,width = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke-width="${width}"/>`;
const pair = element => element + `<g transform="translate(220 0) scale(-1 1)">${element}</g>`;
const star = (x,y,scale) => `<g transform="translate(${x} ${y}) scale(${scale})">` +
  path('M0-23Q3-24 8-10L22-7Q26-5 14 6L15 21Q13 24 0 16L-14 21Q-18 19-14 6L-23-5Q-25-9-8-10Z','#ffdf50',4) + '</g>';
const shine = (x,y) => oval(x,y,4,4,'#fff');
const eye = (x,y) => oval(x,y,11,17,ink) + shine(x-3,y-7);
const blush = pair(oval(53,176,14,7,'#f37a72') + path('M49 173L46 178M58 173L55 178','#fff',2));
const smile = path('M98 165Q110 179 122 165');
const mouth = (closed, y = 166) => `<g class="rest">${closed}</g><g class="sing">` +
  oval(110,y+4,11,14,ink) + oval(110,y+11,7,5,'#ff8999') + '</g>';
const headShape = 'M110 79C168 79 196 111 196 160C196 199 164 216 110 216S24 199 24 160C24 111 52 79 110 79Z';
const shade = path('M27 162Q45 204 110 204T193 161Q193 213 110 213T27 162','#38123920',0);
const face = () => blush + `<g class="eyes">${pair(eye(75,150))}</g>` + mouth(smile);
const bodyColors = { flower:'#82d888', mushroom:'#ffefc9' };
const shadows = { cat:'#e2783e', bot:'#398bcf', bat:'#8c6dda', frog:'#66b657', bear:'#e46853', whale:'#37b8b3', bunny:'#9568df', chick:'#ffad39', mushroom:'#ffc884', flower:'#49b675', alien:'#55c8b7', dog:'#e7924c' };

function body(id, color, night = false) {
  const c = night ? (id === 'flower' ? '#4aa593' : color) : bodyColors[id] || color;
  const dark = night ? '#20133542' : shadows[id];
  let belly = oval(110,253,29,26,white);
  if (id === 'cat') belly += path('M108 235L97 256H109L107 271L125 248H113L119 235Z','#ffbf37',3);
  if (id === 'bunny') belly += star(110,251,.74);
  if (id === 'frog') belly = oval(110,252,35,29,'#edffb6');
  if (id === 'bot') belly = rect(75,225,70,44,10,ink,4) +
    [9,17,28,18,12].map((h,i) => rect(84+i*11,247-h/2,6,h,2,'#72f6ee',0)).join('');
  if (id === 'flower') belly = path('M110 276V228') +
    path('M110 261Q82 263 81 236Q108 235 110 261M110 271Q139 268 139 247Q113 245 110 271','#b9ee63',3);
  return (id === 'cat' ? path('M151 260Q186 271 181 245C172 216 204 219 204 250Q205 293 146 284Z',c) + path('M181 247L203 241M178 260L198 271') : '') +
    pair(path('M75 260Q72 281 59 290Q47 307 76 308Q103 310 101 281L101 260Z', c)) +
    pair(path('M68 207Q20 244 43 260Q61 275 82 221Z', c)) +
    path('M80 183Q56 220 56 253C56 302 164 302 164 253Q164 217 140 183Z',c) +
    path('M59 251Q66 276 110 278Q152 278 161 249Q165 287 110 287T59 251',dark,0) + (night ? '' : belly);
}

function head(id,c) {
  switch (id) {
    case 'cat':
      return path('M19 142C9 19 211 19 201 142',ink) +
        path('M25 128C34 27 189 27 195 128','#6883a3',4) +
        path('M28 127L36 65Q38 47 53 57L88 84Q110 79 132 84L167 57Q182 47 184 65L192 127Q215 216 110 216T28 127',c) +
        pair(path('M45 110L49 73 72 92Q53 102 45 110','#f5796b',0)) + shade +
        path('M92 86L97 103M110 85V106M128 86L123 103','none',5).replace('<path','<path stroke="#db723c"') +
        pair(rect(9,120,30,63,14,'#4d516e') + rect(21,116,20,71,9,'#353550') + path('M16 138V151','none',4).replace('<path','<path stroke="#a5a8c1"')) +
        pair(oval(58,176,12,7,'#f57764')) +
        `<g class="eyes">${pair(eye(76,146))}</g>` +
        mouth(path('M90 166Q99 182 110 167Q121 182 130 166')) +
        path('M105 159H115L110 164Z',ink,3);
    case 'frog':
      return path('M31 131C23 64 90 59 105 96H115C130 59 197 64 189 131Q209 146 201 176Q191 217 110 217T19 176Q11 146 31 131Z',c) +
        path('M23 172Q37 192 110 192T197 172Q189 214 110 214T23 172','#ccf788',0) +
        pair(oval(68,117,28,28,white,4)) +
        `<g class="eyes">${pair(eye(72,119))}</g>` +
        pair(oval(43,159,14,8,'#ff9688') + oval(103,148,2.6,3,ink)) +
        mouth(path('M74 163Q109 188 146 163M73 160L70 166M147 160L150 166')) +
        pair(oval(59,92,6,3,'#d8ff9e'));
    case 'bunny':
      return pair(path('M66 123C-6 8 63-42 88 60L97 117Z',c) +
        path('M67 100C25 21 59 9 73 64L81 96Z','#ffabcc',0)) +
        path(headShape,c) + shade + star(49,87,.94) +
        blush + `<g class="eyes">${pair(eye(75,147))}</g>` +
        mouth(path('M97 163Q110 190 123 163Z',ink,4) + oval(110,172,6,3,'#ff889e'));
    case 'bot':
      return path('M110 103V57','none',7) + oval(110,53,14,14,'#ffca46',5) + shine(106,49) +
        pair(rect(8,124,37,53,12,'#4b93dd')) +
        rect(22,83,176,132,37,c) +
        path('M25 171Q32 200 61 200H159Q186 200 195 171Q196 212 158 212H61Q25 212 25 171','#388bdc',0) +
        rect(38,105,144,87,25,'#252940') +
        pair(path('M48 96H61','none',4).replace('<path','<path stroke="#bbecff"')) +
        `<g class="eyes">${pair(rect(67,127,15,29,6,'#6af6ff',0))}</g>` +
        pair(rect(50,160,17,6,3,'#f58cad',0)) +
        '<g stroke="#6af6ff" class="rest">' + path('M97 160V166H104V171H116V166H123V160','none',5) +
        '</g><g class="sing">' + rect(98,157,24,19,5,'#6af6ff',0) + '</g>';
    case 'flower':
      return Array.from({length: 10}, (_, i) => `<g transform="rotate(${i*36} 110 144)">${oval(110,77,31,36,c,5)}</g>`).join('') +
        oval(110,144,84,84,c) + oval(110,144,67,67,'#ffe071',5) +
        pair(oval(67,161,12,7,'#ff9b75')) +
        `<g class="eyes">${pair(eye(81,139))}</g>` +
        mouth(path('M97 157Q110 178 123 157'),158);
    case 'bat':
      return pair(path('M86 102Q53 28 20 60Q14 111 46 146Z',c) + path('M58 100L35 70L40 119Z','#f595c4',0)) +
        path(headShape,c) + shade + face() + pair(path('M97 166L102 178L108 171',white,3));
    case 'bear':
      return pair(oval(49,92,33,33,c,5) + oval(49,92,20,20,'#ffceb0')) + path(headShape,c) + shade +
        oval(110,174,33,26,'#ffdbb7') + face() + oval(110,159,10,7,ink);
    case 'whale':
      return path('M110 95Q97 46 58 52Q89 28 110 65Q135 28 165 52Q126 48 110 95','#72d8ff') +
        path(headShape,c) + path('M28 173Q110 134 192 173Q180 214 110 213T28 173','#c0fff1',0) + face();
    case 'chick':
      return path('M112 116Q47 33 108 71Q129 28 125 92Z',c) + path(headShape,c) + shade + face() +
        path('M91 163L110 151L129 163L110 179Z','#ff973d',4);
    case 'mushroom':
      return oval(110,158,75,58,'#fff1cb',5) + face() +
        path('M110 50Q33 50 15 117Q7 153 53 133Q105 110 167 133Q213 153 205 117Q187 50 110 50Z',c) +
        pair(oval(52,105,14,13,white)) + oval(110,85,22,20,white);
    case 'alien':
      return pair(path('M85 98L68 62') + oval(66,58,11,11,'#ffdb4a',5)) +
        path(headShape,c) + shade + oval(110,134,40,40,white,5) +
        '<g class="eyes">' + oval(110,134,20,24,ink) + shine(105,124) + '</g>' +
        blush + mouth(path('M101 185Q110 194 119 185'),185);
    case 'dog':
      return path(headShape,c) + shade +
        pair(path('M62 90C38 59-9 136 15 170Q51 198 62 90Z','#a96448')) +
        oval(110,168,31,29,'#ffe2ab') + face() + oval(110,158,12,8,ink);
  }
}

export function character(id, icon = false, night = false) {
  const sound = sounds.find(s => s.id === id);
  if (!night && sound.art) return `<img alt="" draggable="false" src="${icon && sound.icon || sound.art}">`;
  const color = night ? nightColors[id] : sound.color;
  const box = !icon ? '0 0 220 320' : id === 'bunny' ? '-17 -7 254 254' : '0 31 220 220';
  return `<svg viewBox="${box}" aria-hidden="true" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">
    ${icon ? '' : night ? costume(id,color) : body(id,color)}
    <g class="head">${night ? nightHead(id,color) : head(id,color)}</g>
  </svg>`;
}

// The night costumes share the same silhouettes and animation hooks as the day band.
const nightColors = {
  cat:'#50426c', bot:'#f48b45', bat:'#8154bd', frog:'#80c688',
  bear:'#b28a85', whale:'#4789c3', bunny:'#a585d7', chick:'#ffba53',
  mushroom:'#8753b7', flower:'#e45593', alien:'#65d5b9', dog:'#9086a5'
};
const mint = '#9cffe0';
const honey = '#ffdf70';
const lilac = '#e4cdff';
const blink = eyes => `<g class="eyes">${eyes}</g>`;
const litEye = (x,y,light=honey) => oval(x,y,19,21,ink) + oval(x,y,13,15,light) +
  oval(x,y,4,11,ink) + shine(x-5,y-6);
const fangSmile = (y=168) => mouth(path(`M86 ${y}q24 30 48 0q-24 9-48 0`,ink,4) +
  pair(path(`M91 ${y+2}l6 13 5-10Z`,white,1)),y+4);
const wink = (x,y) => path(`M${x-12} ${y+3}q12-18 24 0`,'none',7);
const spiral = (x,y) => `<g transform="translate(${x} ${y})" stroke="${ink}">` +
  path('M0 0Q-6 2-4-4C-1-11 13-7 10 4C6 19-17 14-16-2Q-16-17 0-19','none',4) + '</g>';
const skull = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">` +
  path('M-14 9C-39 4-26-26 0-25C26-26 39 4 14 9V20H-14Z',white,4) +
  oval(-11,-3,7,8,ink) + oval(11,-3,7,8,ink) + path('M-4 12V20M4 12V20','none',3) + '</g>';

function costume(id,c) {
  const cape = pair(path('M103 213L29 186Q60 246 23 292L87 280Z','#9f3872') +
    path('M109 216L49 204L84 246Z','#fa598f',3));
  const emblems = {
    cat: oval(110,229,12,12,honey,4) + path('M94 252L110 271L126 252Z','#ff677b',3),
    frog: rect(83,233,54,33,6,'#35536b',4) + path('M110 237L99 251H108L105 263L122 246H112L117 237Z',mint,1),
    bunny: path('M110 270C64 242 102 224 110 241C120 224 156 245 110 270Z','#fc80a5',4) + path('M103 246L117 258M117 246L103 258','none',3),
    bot: rect(77,229,66,41,12,ink) + [0,1,2].map(i => rect(88+i*17,238,11,22,3,honey,0)).join(''),
    flower: skull(110,259,.68),
    bear: path('M62 242L154 227M65 262L158 248M78 277L154 265', 'none',12).replace('<path','<path stroke="#ffe8c4"'),
    alien: oval(110,253,23,23,mint,4) + spiral(110,253),
    mushroom: star(110,253,.82),
    bat: skull(110,250,.85),
    dog: path('M67 218L84 254L93 244L110 272L127 244L136 254L153 218Z',lilac),
    whale: pair(oval(85,250,7,7,mint)) + oval(110,267,6,6,mint),
    chick: path('M75 213Q86 257 110 226Q135 257 145 213Z','#bd58e0') + star(110,253,.7)
  };
  const wings = pair(path('M66 222Q45 180 5 197Q25 209 16 243Q35 226 49 262Z','#684295'));
  return (['cat','dog'].includes(id) ? cape : id === 'bat' ? wings : '') +
    body(id,c,true) + emblems[id];
}

function nightHead(id,c) {
  const round = path(headShape,c) + shade;
  const cheeks = pair(oval(54,174,12,6,'#ff80ac'));
  switch (id) {
    case 'cat':
      return path('M18 142C15 17 205 17 202 142',ink) +
        path('M25 128C34 27 189 27 195 128','#9f5683',4) +
        path('M28 127L36 65Q38 47 53 57L88 84Q110 79 132 84L167 57Q182 47 184 65L192 127Q215 216 110 216T28 127',c) +
        pair(path('M45 110L49 73 72 92Q53 102 45 110','#fa79a1',0) +
          rect(9,120,30,63,14,'#cd4275') + rect(21,116,20,71,9,'#773b72') +
          oval(17,150,4,15,honey)) + shade +
        path('M117 89A15 15 0 1 0 125 110Q101 112 117 89',honey,0) +
        blink(pair(litEye(76,144))) + fangSmile() +
        path('M105 159H115L110 164Z','#ffacc9',3) +
        pair(path('M67 170L49 166M66 177L49 181','none',3));
    case 'frog':
      return pair(rect(7,144,31,17,3,'#94aec7',4)+rect(4,137,12,30,3,'#c9e7ff',4)) +
        path('M28 144L32 102Q36 73 63 73H157Q184 73 188 102L192 144Q217 208 110 217Q3 208 28 144Z',c) +
        path('M23 172Q37 192 110 192T197 172Q189 214 110 214T23 172','#b5e993',0) +
        path('M32 110Q17 57 62 64Q86 52 113 63L146 49L140 61Q201 47 188 111L164 91L147 102L121 88L93 102L77 91L55 100L47 90Z','#363650') +
        pair(oval(69,129,25,25,'#f5ffbb',4)) + blink(pair(eye(72,131))) +
        pair(oval(103,151,3,3,ink)) + mouth(path('M71 169Q110 189 149 169M81 166L76 178M91 170L87 182M137 170L141 182','none',4));
    case 'bunny':
      return pair(path('M66 123C-6 8 63-42 88 60L97 117Z',c) +
        path('M67 100C25 21 59 9 73 64L81 96Z','#ff96c4',0)) +
        path('M46 46L80 32L87 49L51 64Z',lilac,4) + path('M49 56L83 41','none',3) +
        round + star(47,92,.84) + path('M77 85Q119 114 160 94M101 89L97 103M117 94L116 107M133 95L134 108','none',3) +
        oval(74,148,24,24,'#604675',5) + oval(74,148,18,18,ink) +
        '<g stroke="#ffa3d3">' + path('M65 139L83 157M83 139L65 157') + '</g>' +
        blink(litEye(146,148,mint)) + cheeks + mouth(path('M90 172Q110 186 130 172M98 172L95 182M110 174V185M122 172L125 182','none',4));
    case 'bot':
      return path('M95 94Q105 74 87 54L112 46Q128 62 122 94Z','#89c979') +
        path('M116 78Q132 41 159 65Q148 91 116 78Z','#ade175',4) +
        pair(rect(8,124,37,53,12,'#ba552f')) + rect(22,83,176,132,37,c) +
        path('M46 98Q110 85 174 98M62 199Q110 210 158 199','none',4).replace('<path','<path stroke="#c85339"') +
        rect(38,105,144,87,25,'#271d37') +
        blink(pair(path('M55 148L75 118L92 148Z',honey,0))) +
        '<g class="rest">' + path('M66 158L86 166L95 158L110 168L125 158L134 166L154 158L136 180L122 173L110 181L98 173L84 180Z',honey,0) +
        '</g><g class="sing">' + rect(92,155,36,27,6,honey,0) + '</g>';
    case 'flower':
      return Array.from({length:10},(_,i) => `<g transform="rotate(${i*36} 110 144)">${oval(110,77,31,36,i%2 ? c : '#aa3e8c',5)}</g>`).join('') +
        oval(110,144,84,84,c) + oval(110,144,69,69,'#542f64',5) +
        path('M75 166C30 138 69 86 110 88C151 86 190 138 145 166L143 184Q110 204 77 184Z','#fff1d6') +
        blink(pair(oval(84,138,18,20,ink)+oval(84,138,7,10,'#ff78b4')+shine(81,134))) +
        path('M105 155L110 148L115 155Z',ink,2) +
        mouth(path('M90 169Q110 180 130 169M100 169V178M120 169V178','none',4),171);
    case 'bat':
      return pair(path('M86 102Q53 28 20 60Q14 111 46 146Z',c) + path('M58 100L35 70L40 119Z','#f595c4',0)) +
        round + pair(path('M112 114Q75 70 38 125Q69 116 80 146L110 163Z','#423158',0)) +
        blink(pair(litEye(75,146,'#ff89bf'))) + fangSmile(172);
    case 'bear':
      return pair(oval(49,92,33,33,c,5) + oval(49,92,20,20,'#ffceb0')) + round +
        path('M25 154Q22 75 121 79L184 122Z',ink) +
        path('M29 132Q56 51 166 90L188 120Q105 89 29 132Z','#ffefce',4) +
        path('M25 162L178 103L192 132L35 191Z','#e2c9a7',4) + blink(litEye(69,139)) +
        path('M31 186L196 148Q202 167 186 185L61 211Z','#fff0ca',4) +
        oval(110,175,27,21,'#ffdab9',3) + oval(110,168,11,7,ink) + mouth(path('M101 181Q110 188 119 181','none',3),180);
    case 'whale':
      return path('M110 94Q108 20 168 54Q178 59 171 76','none',7) +
        oval(171,75,19,19,mint,5) + shine(166,68) + round +
        path('M28 173Q110 134 192 173Q180 214 110 213T28 173','#ace9ee',0) +
        blink(pair(litEye(74,142,mint))) + fangSmile() + pair(oval(49,165,5,5,mint));
    case 'chick':
      return round + blink(wink(73,149) + litEye(147,149,'#ff974e')) +
        cheeks + mouth(path('M91 163L110 151L129 163L110 179Z','#ff973d',4)) +
        path('M42 106L81 39L147 32L118 57L153 89Z','#47346f') +
        path('M50 91L142 74L151 90L44 106Z','#e06199',3) +
        path('M19 115Q53 75 177 81Q220 84 175 98L42 121Q10 125 19 115Z','#62438c') + star(97,86,.65);
    case 'mushroom':
      return path('M39 129Q110 57 181 129L190 212L162 198L141 216L111 202L87 216L61 198L31 212Z','#c9f4e6') +
        blink(pair(oval(76,155,12,19,ink))) + mouth(oval(110,177,8,12,ink),176) +
        path('M110 50Q33 50 15 117Q7 153 53 133Q105 110 167 133Q213 153 205 117Q187 50 110 50Z',c) +
        pair(oval(52,105,14,13,mint)) + skull(110,87,1);
    case 'alien':
      return pair(path('M85 98L68 62') + oval(66,58,12,12,'#fb76bd',5)) +
        round + oval(110,134,41,41,lilac,5) +
        blink('<g transform="translate(-110 -131) scale(2)">' + spiral(110,134) + '</g>') +
        cheeks + fangSmile(184);
    case 'dog':
      return pair(path('M32 134L30 52L89 94Z',c) + path('M43 98L44 73L70 95Z','#f18aaa',0)) +
        round + path('M75 88L64 57L102 74L117 43L133 74L161 59L149 88',c) +
        pair(path('M54 153L13 145L33 176L16 182L69 206Z',lilac,4)) +
        oval(110,173,43,32,lilac) + blink(pair(litEye(75,139))) + oval(110,161,12,8,ink) + fangSmile(178);
  }
}
