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

function body(id, color) {
  const c = bodyColors[id] || color;
  const dark = shadows[id];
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
    path('M59 251Q66 276 110 278Q152 278 161 249Q165 287 110 287T59 251',dark,0) + belly;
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
  if (night) return costume(id,icon);
  const sound = sounds.find(s => s.id === id);
  if (sound.art) return `<img alt="" draggable="false" src="${icon && sound.icon || sound.art}">`;
  const color = sound.color;
  const box = !icon ? '0 0 220 320' : id === 'bunny' ? '-17 -7 254 254' : '0 31 220 220';
  return `<svg viewBox="${box}" aria-hidden="true" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round">
    ${icon ? '' : body(id,color)}
    <g class="head">${head(id,color)}</g>
  </svg>`;
}

// The same cutout supplies the stage figure and the portrait in the tray.
// Values are [sheet number, horizontal center, full width, portrait size] in pixels.
const costumes = {
  cat:      [1,245,470,373],
  bot:      [1,675,380,370],
  bat:      [1,1105,458,405],
  frog:     [1,1536,400,382],
  bear:     [2,239,406,390],
  whale:    [2,674,394,384],
  bunny:    [2,1105,394,380],
  chick:    [2,1547,394,390],
  mushroom: [3,221,420,410],
  flower:   [3,667,430,428],
  alien:    [3,1112,398,359],
  dog:      [3,1553,395,390]
};
const sheet = n => `./assets/masquerade/masquerade-${n}.webp`;

// Decode before revealing the scene so a slow connection doesn't leave empty spots.
export function prepareCostumes() {
  return Promise.all([sheet(1), sheet(2), sheet(3), './assets/masquerade/courtyard.webp'].map(src => {
    const image = new Image();
    image.src = src;
    return image.decode();
  }));
}

function costume(id, icon) {
  const [number,center,width,portrait] = costumes[id];
  const w = icon ? portrait : width;
  const h = icon ? portrait : 887;
  const offset = 100 * (w/2 - center) / w;
  const sheetWidth = 1774;
  return `<div class="costume" style="aspect-ratio:${w}/${h}">
    <img alt="" draggable="false" src="${sheet(number)}" style="width:${100 * sheetWidth / w}%;left:${offset}%">
  </div>`;
}
