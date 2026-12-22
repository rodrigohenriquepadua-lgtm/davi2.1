// EPISÓDIO 02: A coragem de Davi.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { makeClock, makeChords } = MU;
  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = false;
  const clock = makeClock({ bpm: 96, offset: 0 });
  const { T, BEAT } = clock;
  const DURATION = 76;
  const S = {
    jesse: [0, 13], journey: [13, 24], brothers: [24, 34],
    giant: [34, 45], stones: [45, 54], battle: [54, 68], victory: [68, 76],
  };
  const { chords, chordAt } = makeChords(clock, {
    G: { notes: ['G3', 'B3', 'D4'], bass: 'G2' },
    D: { notes: ['A3', 'D4', 'F#4'], bass: 'D2' },
    Em: { notes: ['G3', 'B3', 'E4'], bass: 'E2' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, [
    [0,0,4,'G'],[1,0,4,'D'],[2,0,4,'Em'],[3,0,4,'C'],
    [4,0,4,'G'],[5,0,4,'D'],[6,0,4,'Em'],[7,0,4,'C'],
    [8,0,4,'G'],[9,0,4,'D'],[10,0,4,'Em'],[11,0,4,'C'],
    [12,0,4,'G'],[13,0,4,'D'],[14,0,4,'Em'],[15,0,4,'C'],
    [16,0,4,'G'],[17,0,4,'D'],[18,0,4,'C'],[19,0,4,'G'],
    [20,0,4,'D'],[21,0,4,'Em'],[22,0,4,'C'],[23,0,4,'G'],
    [24,0,4,'D'],[25,0,4,'G'],[26,0,4,'C'],[27,0,4,'G'],
  ]);
  const david = { startX: 0.22, endX: 0.78, play: 999, notes: [] };
  const ev = {
    sun: 0, walk: 13, arrive: 24, call: 4, turn: 10,
    chord: 68, peace: 68, title: 999, end: DURATION,
  };
  const markers = { call: ev.call, turn: ev.turn, arrive: ev.arrive, title: ev.title, end: ev.end };
  const vo = [];
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m: MU.m, chords, chordAt, harp: [], david, ev, markers, vo };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
