const paths = {
  moon: '<path fill="currentColor" stroke-width="1.5" d="M13 2a10 10 0 1 0 9 13C14 18 8 10 13 2Z"/><path stroke-width="1" fill="currentColor" d="M18 3q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4Z"/>',
  sun: '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  reset: '<path d="M4 10a8.5 8.5 0 1 1 1.4 7M4 4v6h6"/>',
  play: '<path fill="currentColor" d="M7 4.5Q7 3 8.5 4L20 11Q21.5 12 20 13L8.5 20Q7 21 7 19.5Z"/>',
  pause: '<path stroke-width="5" d="M7.5 5v14M16.5 5v14"/>',
  shuffle: '<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1-2 4-2h2m-3-3 3 3-3 3"/>',
  volume: '<path fill="currentColor" d="M3 9h3l5-5v16l-5-5H3Z"/><path d="M15 9q3 3 0 6M18 5q6 7 0 14"/>',
  mute: '<path fill="currentColor" d="M3 9h3l5-5v16l-5-5H3Z"/><path d="m16 10 5 5m0-5-5 5"/>',
  solo: '<path d="M3 15v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="13" width="4" height="7" rx="1"/><rect x="17" y="13" width="4" height="7" rx="1"/>',
  help: '<path stroke-width="3.2" d="M7 8c0-6 10-6 10 0 0 4-5 3-5 7"/><circle fill="currentColor" cx="12" cy="20" r=".85"/>',
  remove: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path stroke-width="3.8" d="m4 12 5 5L20 6"/>',
  Beats: '<ellipse cx="12" cy="11" rx="9.5" ry="3"/><path d="M2.5 11v7c1 4 18 4 19 0v-7M7 14v6m10-6v6M3 3l6 7M21 3l-6 7"/>',
  Bass: '<path stroke-width="3" d="M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4"/>',
  Melody: '<path d="M8 17V6l12-3v12M8 9l12-3"/><g fill="currentColor"><ellipse cx="5" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/></g>',
  Voices: '<rect x="8" y="2" width="8" height="13" rx="4" fill="currentColor"/><path d="M4 11a8 8 0 0 0 16 0M12 19v3"/>',
  drag: '<path d="M5 12V6m0 0L2 9m3-3 3 3M4 17l4 4m-4-4 4-4m-4 4h9M16 2l-1 9 7-3z"/>',
  plus: '<path d="M5 12h14M12 5v14"/>'
};

export function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
