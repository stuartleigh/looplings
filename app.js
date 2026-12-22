import { Band } from './audio.js';
import { sounds, startingMix, groups } from './sounds.js';
import { character, prepareCostumes } from './characters.js?v=masquerade';
import { icon } from './icons.js';

const $ = selector => document.querySelector(selector);
const band = new Band();
const stage = $('.stage');
const tray = $('.tray');
const hint = $('.hint');
const controls = $('.controls');
const help = $('dialog');
const play = $('#play');
const volume = $('.volume');
const volumeButton = $('.utility > [data-icon=volume]');
const mode = $('#mode');
const slider = $('input');
const muteButton = $('[data-icon=mute]');
const soloButton = $('[data-icon=solo]');
const nameOf = id => sounds.find(sound => sound.id === id)?.performer;
let lineup = [...startingMix];
let muted = new Set();
let solo = null;
let selected = null;
let active = null;
let drag = null;
let busy = false;

for (const button of document.querySelectorAll('[data-icon]')) {
  button.innerHTML = icon(button.dataset.icon);
}
function tileContents(id) {
  return character(id,true,band.night) + '<span>' + icon('check') + '</span><b>' + nameOf(id) + '</b>';
}
tray.innerHTML = groups.map((group,index) =>
  `<div class="group"><h2>${icon(group)}${group}</h2><div class="sounds">` +
  sounds.slice(index * 3,index * 3 + 3).map(({id,performer,role,color}) =>
    `<button class="tile" data-id="${id}" aria-label="${performer}, ${group} – ${role}" title="${performer} · ${role}" style="--color:${color}">
       ${tileContents(id)}</button>`
  ).join('') + '</div></div>'
).join('');
const tiles = [...tray.querySelectorAll('button')];
const slots = lineup.map((_,i) => {
  const slot = document.createElement('button');
  slot.className = 'slot';
  slot.style.setProperty('--delay', -i * 1.07 + 's');
  stage.append(slot);
  slot.onclick = () => {
    if (busy) return;
    if (selected) assign(selected,i);
    else if (lineup[i]) showControls(i);
    else {
      hint.textContent = 'Choose a sound below, then tap the empty spot.';
      tiles.find(tile => !lineup.includes(tile.dataset.id))?.focus();
    }
  };
  return slot;
});

function audible() {
  return lineup.filter(id => id && (solo ? id === solo : !muted.has(id)));
}
function update() {
  const playing = audible();
  slots.forEach((slot,i) => {
    const id = lineup[i];
    const silent = id && !playing.includes(id);
    const badge = silent ? 'mute' : id && id === solo ? 'solo' : null;
    slot.classList.toggle('empty', !id);
    slot.classList.toggle('silent', !!silent);
    slot.classList.toggle('picked', active === i);
    const label = id ? nameOf(id) + (silent ? ', muted' : badge ? ', solo' : '') : 'Empty';
    slot.title = label;
    slot.ariaLabel = `${label}, spot ${i+1}`;
    if (slot.dataset.id !== String(id) || slot.dataset.night !== String(band.night)) {
      slot.dataset.night = band.night;
      slot.dataset.id = id;
      slot.innerHTML = `<div class="actor">${id ? character(id,false,band.night) : icon('plus')}</div>
        <span class="note">${icon('Melody')}</span>`;
    }
    slot.querySelector('.badge')?.remove();
    if (badge) slot.insertAdjacentHTML('beforeend',`<span class="badge">${icon(badge)}</span>`);
  });
  tiles.forEach(tile => {
    const id = tile.dataset.id;
    tile.classList.toggle('used',lineup.includes(id));
    tile.ariaPressed = String(selected === id);
  });
  play.innerHTML = icon(band.playing ? 'pause' : 'play');
  play.ariaLabel = band.playing ? 'Pause' : 'Play';
  play.title = play.ariaLabel + ' (Space)';
  hint.textContent = selected ? `Tap a spot for ${nameOf(selected)}` :
    'Drag a sound onto a character or tap to swap';
  if (active !== null) {
    const id = lineup[active];
    const isMuted = muted.has(id) && !solo;
    muteButton.ariaPressed = String(isMuted);
    muteButton.title = muteButton.ariaLabel = isMuted ? 'Unmute' : 'Mute';
    muteButton.innerHTML = icon(isMuted ? 'volume' : 'mute');
    soloButton.ariaPressed = String(solo === id);
    soloButton.title = soloButton.ariaLabel = solo === id ? 'End solo' : 'Solo';
  }
  if (!band.playing) stage.querySelectorAll('.singing').forEach(el => el.classList.remove('singing'));
}

function closePanels() {
  active = null;
  controls.hidden = volume.hidden = true;
  volumeButton.ariaExpanded = 'false';
}
function positionControls() {
  if (active === null) return;
  const rect = slots[active].getBoundingClientRect();
  const offset = $('main').getBoundingClientRect();
  const edge = controls.offsetWidth/2 + 6;
  controls.style.left = Math.min(innerWidth - edge, Math.max(edge, rect.x + rect.width/2)) + 'px';
  controls.style.top = Math.max(controls.offsetHeight + 10,rect.y - offset.y + rect.height * .08) + 'px';
}
function showControls(i) {
  const previous = active;
  closePanels();
  if (previous !== i) {
    active = i;
    controls.hidden = false;
    positionControls();
    muteButton.focus({preventScroll:true});
  }
  update();
}
window.addEventListener('resize',positionControls);
document.addEventListener('pointerdown', event => {
  if (event.target.closest('.bubble,.slot,.tile') || event.target === volumeButton) return;
  closePanels();
  selected = null;
  update();
});

let frame;
function animate() {
  cancelAnimationFrame(frame);
  const phase = band.phase;
  slots.forEach((slot,i) => {
    const time = phase - i * .024;
    const moving = band.playing && lineup[i] && !slot.classList.contains('silent');
    const bob = moving ? Math.cos(time * 2 * Math.PI) : 0;
    const tilt = moving ? Math.sin(time * Math.PI) * (i % 2 ? -1 : 1) : 0;
    const actor = slot.firstElementChild;
    if (!band.night) {
      actor.style.setProperty('--bob',bob.toFixed(3));
      actor.style.setProperty('--tilt',tilt.toFixed(3));
    }
    const singing = !!moving && band.isSinging(lineup[i]);
    actor.classList.toggle('singing', singing);
    const note = slot.querySelector('.note');
    const turn = (phase + i * 1.5) % 4;
    if (!moving || turn >= 3) note.classList.remove('up');
    else if (turn < 1.4 && singing) note.classList.add('up');
  });
  if (band.playing) frame = requestAnimationFrame(animate);
}
async function sync(start = false) {
  if (busy) return;
  busy = true;
  const ids = audible();
  try {
    if (band.playing) {
      await band.prepare(ids);
      band.update(ids);
    } else if (start && ids.length) {
      await band.play(ids);
      animate();
    }
    update();
    if (!ids.length) hint.textContent = 'Add or unmute a sound to hear the band';
  } catch (error) {
    console.error(error);
    band.pause();
    update();
    hint.textContent = 'Audio unavailable. Check your sound files and try again.';
  } finally {
    busy = false;
  }
}
function togglePlayback() {
  if (busy) return;
  closePanels();
  selected = null;
  if (!band.playing) return sync(true);
  band.pause();
  update();
}
play.onclick = togglePlayback;

mode.onclick = async () => {
  if (busy) return;
  busy = true;
  closePanels();
  cancelDrag();
  selected = null;
  try {
    if (!band.night) {
      hint.textContent = 'Lighting the lanterns…';
      await prepareCostumes();
    }
    await band.switchMode(audible());
    const night = band.night;
    document.body.classList.toggle('night',night);
    document.querySelector('meta[name=theme-color]').content = night ? '#102630' : '#75d4ff';
    mode.innerHTML = icon(night ? 'sun' : 'moon');
    mode.ariaPressed = String(night);
    mode.title = night ? 'Switch to daytime' : 'Switch to spooky mode';
    for (const tile of tiles) {
      tile.innerHTML = tileContents(tile.dataset.id);
    }
    update();
    hint.textContent = night ? 'Spooky mode • Tap the sun to bring back daylight' :
      'Daytime • Tap the moon for spooky mode';
  } catch (error) {
    console.error(error);
    hint.textContent = 'Could not load the new scene. Please try again.';
  } finally {
    busy = false;
  }
};

function assign(id,index) {
  if (busy) return;
  const from = lineup.indexOf(id);
  const replaced = lineup[index];
  if (from !== -1) lineup[from] = replaced;
  else muted.delete(replaced);
  lineup[index] = id;
  muted.delete(id);
  solo = selected = null;
  closePanels();
  update();
  sync(true);
}
function changeBand(ids) {
  if (busy) return;
  closePanels();
  muted.clear();
  solo = selected = null;
  lineup = ids;
  update();
  sync();
}
$('[data-icon=shuffle]').onclick = () => {
  const pick = list => list[Math.floor(Math.random()*list.length)];
  const ids = groups.map((_,i) => pick(sounds.slice(i*3,i*3+3)).id);
  ids.splice(3,0,pick(sounds.filter(s => !ids.includes(s.id) && sounds.indexOf(s)<3)).id);
  changeBand(ids);
};
$('[data-icon=reset]').onclick = () => {
  if (busy) return;
  band.pause(true);
  changeBand([...startingMix]);
};
muteButton.onclick = () => {
  if (busy) return;
  const id = lineup[active];
  if (solo) muted.delete(id);
  solo = null;
  if (muted.has(id)) muted.delete(id);
  else muted.add(id);
  sync();
};
soloButton.onclick = () => {
  if (busy) return;
  const id = lineup[active];
  solo = solo === id ? null : id;
  sync();
};
$('.controls [data-icon=remove]').onclick = () => {
  if (busy) return;
  const id = lineup[active];
  muted.delete(id);
  if (solo === id) solo = null;
  lineup[active] = null;
  closePanels();
  if (!lineup.some(Boolean)) band.pause(true);
  sync();
};

function select(id) {
  closePanels();
  selected = selected === id ? null : id;
  update();
}
function cancelDrag() {
  drag?.ghost?.remove();
  drag = null;
  slots.forEach(slot => slot.classList.remove('target'));
}
for (const tile of tiles) {
  const id = tile.dataset.id;
  tile.onclick = event => {
    if (event.detail === 0) select(id);
  };
  tile.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || busy) return;
    closePanels();
    tile.setPointerCapture(event.pointerId);
    drag = {startX:event.clientX,startY:event.clientY,id};
  };
  tile.onpointermove = event => {
    if (!drag || !event.isPrimary) return;
    const {clientX:x,clientY:y} = event;
    if (!drag.ghost) {
      if (Math.hypot(x-drag.startX,y-drag.startY) < 6) return;
      drag.ghost = document.createElement('div');
      drag.ghost.className = 'tile ghost';
      drag.ghost.style.setProperty('--color',tile.style.getPropertyValue('--color'));
      drag.ghost.innerHTML = character(id,true,band.night);
      document.body.append(drag.ghost);
    }
    Object.assign(drag.ghost.style,{left:x+'px',top:y+'px'});
    const target = document.elementFromPoint(x,y)?.closest('.slot');
    slots.forEach(slot => slot.classList.toggle('target',slot === target));
  };
  tile.onpointerup = event => {
    if (!drag || !event.isPrimary) return;
    if (!drag.ghost) select(id);
    else {
      const index = slots.indexOf(document.elementFromPoint(event.clientX,event.clientY)?.closest('.slot'));
      if (index !== -1) assign(id,index);
    }
    cancelDrag();
  };
  tile.onlostpointercapture = cancelDrag;
}

volumeButton.onclick = () => {
  const open = volume.hidden;
  closePanels();
  volume.hidden = !open;
  volumeButton.ariaExpanded = String(open);
  update();
};
let lastVolume = 75;
slider.oninput = () => {
  band.volume = slider.valueAsNumber / 100;
  if (slider.valueAsNumber) lastVolume = slider.valueAsNumber;
  volumeButton.innerHTML = $('#mute').innerHTML = icon(slider.valueAsNumber ? 'volume' : 'mute');
  $('#mute').ariaLabel = slider.valueAsNumber ? 'Mute all' : 'Unmute all';
};
$('#mute').onclick = () => {
  slider.value = slider.valueAsNumber ? 0 : lastVolume;
  slider.oninput();
};
$('[data-icon=help]').onclick = () => help.showModal();
$('.close').onclick = () => help.close();
help.onclick = e => {
  const rect = help.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right ||
      e.clientY < rect.top || e.clientY > rect.bottom) help.close();
};
document.addEventListener('keydown',e => {
  if (help.open || e.repeat) return;
  if (e.key === 'Escape') {
    if (active !== null) slots[active].focus();
    closePanels();
    cancelDrag();
    selected = null;
    update();
  }
  if (e.code === 'Space' && !e.target.matches('input')) {
    e.preventDefault();
    togglePlayback();
  }
});
update();

if (new URLSearchParams(location.search).get('mode') === 'spooky') mode.click();
