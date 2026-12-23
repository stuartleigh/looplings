import { sounds } from './sounds.js';

// The same cutout supplies the stage figure and the portrait in the tray.
// Values are [sheet number, horizontal center, full width, portrait size] in pixels.
const daylight = {
  cat:      [1,238,388,375],
  bot:      [1,665,393,395],
  bat:      [1,1102,458,416],
  frog:     [1,1551,392,406],
  bear:     [2,231,384,379],
  whale:    [2,658,408,404],
  bunny:    [2,1100,428,390],
  chick:    [2,1546,400,385],
  mushroom: [3,220,423,422],
  flower:   [3,662,452,452],
  alien:    [3,1108,393,399],
  dog:      [3,1536,457,457]
};
const masquerade = {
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

const sheet = (number, night) => night
  ? `./assets/masquerade/masquerade-${number}.webp`
  : `./assets/daytime/day-${number}.webp`;

// Decode the next scene before replacing a playing band.
export function prepareCostumes(night) {
  const stage = night ? './assets/masquerade/courtyard.webp' : './assets/daytime/meadow.webp';
  const sources = [1,2,3].map(number => sheet(number, night));
  return Promise.all([...sources, stage].map(src => {
    const image = new Image();
    image.src = src;
    return image.decode();
  }));
}

export function character(id, icon = false, night = false) {
  const sound = sounds.find(sound => sound.id === id);
  if (!night && sound.art) {
    return `<img alt="" draggable="false" src="${icon && sound.icon || sound.art}">`;
  }
  const [number,center,width,portrait] = (night ? masquerade : daylight)[id];
  const w = icon ? portrait : width;
  const h = icon ? portrait : 887;
  const offset = 100 * (w/2 - center) / w;
  const sheetWidth = 1774;
  return `<div class="costume" style="aspect-ratio:${w}/${h}">
    <img alt="" draggable="false" src="${sheet(number,night)}" style="width:${100 * sheetWidth / w}%;left:${offset}%">
  </div>`;
}
