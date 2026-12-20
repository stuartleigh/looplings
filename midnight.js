// D minor, B-flat, G minor, A7. Shared harmony lets any combination play together.
const progression = [
  [38, 53, 57, 62, 64],
  [34, 53, 58, 62, 65],
  [31, 50, 55, 58, 62],
  [33, 52, 55, 57, 61]
];
const hz = note => 440 * 2 ** ((note - 69) / 12);
const sin = t => Math.sin(2 * Math.PI * t);

export function midnight(id, {event, beat, noise, sing}) {
  for (const [bar, chord] of progression.entries()) {
    const at = bar * 4;
    const [bass, low, middle, high, top] = chord;
    switch (id) {
      case 'cat':
        // Paired, heartbeat-like drum strokes.
        for (const step of [0,.52,2,bar === 3 ? 3.5 : 2.52]) {
          event(at+step,.55,step % 1 ? .26 : .52,t =>
            sin(48*t + 1.7*(1-Math.exp(-29*t))) * Math.exp(-8*t)
            + .08*noise()*Math.exp(-90*t),.005);
        }
        break;
      case 'bot':
        // Hollow wood knock with a soft, distant answer.
        for (const step of [1,3,3.75]) {
          event(at+step,.5,step === 3.75 ? .09 : .24,t =>
            (sin(163*t) + .47*sin(391*t) + .23*sin(588*t)) * Math.exp(-17*t)
            + .36*noise()*Math.exp(-31*t),.004);
        }
        break;
      case 'bat':
        for (const step of [.5,1.25,1.5,2.5,3.25,3.5,3.75]) {
          let lowpass = 0;
          event(at+step,.36,.068,t => {
            const n = noise();
            lowpass += .58 * (n-lowpass);
            return (n-lowpass)*Math.exp(-12*t) + .24*sin(2320*t)*Math.exp(-26*t);
          },.01);
        }
        break;
      case 'frog':
      case 'bear':
      case 'whale': {
        const line = id === 'frog' ? [[0,0,1.5],[1.75,12,.48],[2.5,7,1],[3.5,12,.38]]
          : id === 'bear' ? [[0,0,3.95]] : [[.5,12,1.75],[2.5,7,1.4]];
        for (const [step, interval, length] of line) {
          const f = hz(bass+interval);
          const slow = id === 'bear';
          event(at+step,length*beat,slow ? .16 : .23,t => {
            const p = f * (t + (id === 'whale' ? .038*Math.exp(-5*t) : 0));
            return (sin(p) + .33*sin(2*p) + .22*sin(3.006*p)) *
              Math.exp(-(slow ? .33 : 2.2)*t) * Math.min(1,(length*beat-t)/.16);
          },slow ? .22 : .024);
        }
        break;
      }
      case 'bunny':
        // A creaky music box. The second tine drifts just above the first.
        for (const [step,note] of [[0,high],[.75,low],[1.5,middle],[2.5,top],[3,high]]) {
          const f = hz(note);
          event(at+step,2,.124,t =>
            (sin(f*t)+.36*sin(2.008*f*t)+.26*sin(3.97*f*t)*Math.exp(-5*t))*Math.exp(-2.4*t),.012);
        }
        break;
      case 'chick':
        for (const [step,note] of [[.5,top+12],[2,high+12],[3.5,middle+12]]) {
          const f = hz(note);
          event(at+step,2.5,.083,t =>
            (sin(f*t)+.4*sin(2.006*f*t)+.12*sin(4.23*f*t))*Math.exp(-1.9*t),.026);
        }
        break;
      case 'mushroom':
        for (const [step,note] of [[0,low],[.5,middle],[1,high],[1.75,middle],[2.5,low],[3.25,high]]) {
          const f = hz(note);
          event(at+step,.83,.17,t =>
            sin(f*t + .23*sin(2*f*t)*Math.exp(-10*t))*Math.exp(-7*t),.006);
        }
        break;
      case 'flower':
        sing(at+.25,high,beat*1.8,[360,740],.09,.26);
        sing(at+2.25,bar === 3 ? top : middle,beat*1.6,[400,830],.105,.23);
        break;
      case 'alien':
        for (const [step,note] of [[.75,high],[1.5,top],[3,middle]]) {
          sing(at+step,note,.34,[510,1020,1500],.13,.075);
        }
        break;
      case 'dog':
        for (const note of [low-12,middle,high]) {
          sing(at,note,beat*3.93,[560,890,1600],.044,.42);
        }
        break;
    }
  }
}
