// Each lane shares a 16-beat timeline. Optional audio files should be seamless
// four-bar loops. They are conformed to the session tempo when played.
export const bpm = 104;
export const sounds = [
  { id: 'cat', performer: 'Oren', role: 'Kick', color: '#ffac50' },
  { id: 'bot', performer: 'Funbot', role: 'Clap', color: '#59c3ff' },
  { id: 'bat', performer: 'Durple', role: 'Hi-hat', color: '#b49aff' },
  { id: 'frog', performer: 'Vineria', role: 'Bounce', color: '#96df69' },
  { id: 'bear', performer: 'Brud', role: 'Sub', color: '#ff946e' },
  { id: 'whale', performer: 'Sky', role: 'Slide', color: '#61ded5' },
  { id: 'bunny', performer: 'Pinky', role: 'Keys', color: '#c4a0fa' },
  { id: 'chick', performer: 'Garnold', role: 'Bells', color: '#ffda56' },
  { id: 'mushroom', performer: 'Raddy', role: 'Pluck', color: '#ff8079' },
  { id: 'flower', performer: 'Mr Tree', role: 'Ooh', color: '#ff94bc' },
  { id: 'alien', performer: 'Wenda', role: 'Bop', color: '#80edd5' },
  { id: 'dog', performer: 'Tunner', role: 'Ahh', color: '#ffc675' }
];
export const startingMix = ['cat', 'frog', 'bunny', 'bot', 'flower'];
export const groups = ['Beats', 'Bass', 'Melody', 'Voices'];
