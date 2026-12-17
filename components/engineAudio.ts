// Very slow, overlapping swells with a sparse, spatial call and response.
export function startEngine() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  const echo = context.createDelay(2);
  echo.delayTime.value = .67;
  const feedback = context.createGain();
  feedback.gain.value = .38;
  echo.connect(feedback).connect(echo);
  feedback.connect(master);

  function note(hz: number, offset: number, attack: number, decay: number, level: number, pan: number) {
    const t = context.currentTime + offset;
    const osc = context.createOscillator();
    const gain = context.createGain();
    const position = context.createStereoPanner();
    position.pan.value = pan;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.006, t + attack + decay);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(level, t + attack);
    gain.gain.exponentialRampToValueAtTime(.00001, t + attack + decay);
    osc.connect(gain).connect(position);
    position.connect(master);
    position.connect(echo);
    osc.start(t);
    osc.stop(t + attack + decay);
  }
  let timer = 0, phrase = 0, active = false, lastWarp = false;
  function swell() {
    const chord = [[146.83, 220, 329.63], [110, 164.81, 293.66], [130.81, 196, 329.63]][phrase % 3];
    chord.forEach((hz, i) => note(hz, i * 1.6, 3 + i, 21, .032 / (1 + i), i * .55 - .55));
    if (phrase++ % 2 === 0) {
      const t = 4 + Math.random() * 4;
      note(659.25, t, .16, 3, .008, -.6);
      note(987.77, t + .45, .25, 4, .004, .65);
    }
    timer = window.setTimeout(swell, 8300 + Math.random() * 3200);
  }
  void context.resume();
  function update(warp: boolean, muted: boolean) {
    if (active === muted) {
      active = !muted;
      master.gain.setTargetAtTime(muted ? 0 : .65, context.currentTime, muted ? .03 : .4);
      if (active) swell();
      else clearTimeout(timer);
    }
    if (active && warp && !lastWarp) {
      [293.66, 440, 659.25, 880].forEach((hz, i) => note(hz, i * .14, .45, 3, .012, i * .45 - .7));
    }
    lastWarp = warp;
  }
  return { update, close() {
    update(false, true);
    window.setTimeout(() => void context.close(), 200);
  } };
}
