// Lanternfall: the Storm Parkour, a chapter of the Sky Roads built on extreme parkour: jumps
// off moving platforms (drifting ferries, rising lifts) and wall-jump gauntlets (chimneys
// that get wider, with spike balls hung on their walls). No enemies, no floor: miss and it's
// a long way down. In the Sky Roads you get a longer coyote time (a jump still works 0.2
// seconds after you leave an edge) and a far wall jump (a wall up to a third of a block away
// still counts), and these levels lean on both. Load after levels-20.js and before bosses.js,
// which slots them in after the Shell Skies.
(() => {
  const LF = window.LF;
  const B = LF.build;
  const isle = r => (x, y, w) => { r(x, y, x + w - 1, y); if (w > 2) r(x + 1, y + 1, x + w - 2, y + 1); };
  const lvl = (name, w, h, sign, draw) => ({
    chapter: 'The Storm Parkour', name, sky: true, since: 25, dark: .3,
    signs: [{ x: 1, y: 8.4, t: sign }],
    map: B(w, h, ({ r, s }) => draw({ r, s, isle: isle(r) })),
  });
  // A ferry on row y: it drifts between columns a (the stone it starts against) and b, a '|'
  // stopper at b (its far end), and carries you along.
  const ferry = (r, s, y, a, b) => { s(a, y, 'M'); s(b, y, '|'); };
  // A lift in column x (two wide): it rises and falls between rows top and bot, with stoppers
  // over and under it.
  const lift = (r, s, x, y, top, bot) => { s(x, y, 'V'); r(x, top - 1, x + 1, top - 1, '|'); r(x, bot + 1, x + 1, bot + 1, '|'); };
  // A chimney: walls `gap` columns apart (left wall at x0, right wall at x0 + gap + 1), n rows
  // tall from the floor row y up. The left wall leaves two rows open at the bottom to walk in; the
  // right wall's top is the next floor (y - n), with `run` columns of floor going on from it.
  // Spike balls hang on the inside of the walls every few rows, one side then the other (`balls`:
  // the row offsets from the bottom, side by side).
  const chimney = (r, s, x0, y, gap, n, balls = [], run = 5) => {
    const x1 = x0 + gap + 1;
    r(x0, y, x1, y);
    r(x0, y - n - 2, x0, y - 3);
    r(x1, y - n, x1, y - 1);
    r(x1, y - n, x1 + run, y - n);
    balls.forEach(([k, side]) => s(side < 0 ? x0 + 1 : x1 - 1, y - k, '¤'));
    return [x1 + run, y - n];
  };

  LF.STORM_LEVELS = [
    // Jumps off moving platforms, and lifts.
    lvl('Ferry Phase', 134, 22, 'FERRY PHASE · jump from the ferry as it reaches the end · low jumps under the spike balls', ({ r, s, isle }) => {
      isle(0, 14, 6); s(2, 13, 'P');
      // A long ferry out to an island across a four-tile gap, spike balls hung over the end.
      ferry(r, s, 14, 6, 17);
      for (let x = 11; x <= 17; x++) s(x, 9, '¤');
      isle(21, 14, 5); s(23, 13, 'L');
      // Two ferries one after the other, the second running up the other way a row higher.
      ferry(r, s, 14, 26, 38);
      isle(41, 12, 4);
      ferry(r, s, 12, 45, 57);
      for (let x = 51; x <= 57; x++) s(x, 7, '¤');
      isle(61, 12, 4); s(63, 11, 'o');
      // A lift up a shaft to an island seven rows higher, spike balls over its top.
      lift(r, s, 68, 12, 4, 13);
      for (let x = 66; x <= 71; x++) s(x, 0, '¤');
      isle(74, 5, 5); s(76, 4, 'L');
      // A ferry running left to right across a long drop, its far end under a low ceiling of spike balls.
      ferry(r, s, 5, 79, 94);
      for (let x = 86; x <= 94; x++) s(x, 1, '¤');
      isle(98, 5, 3);
      // Down a lift, and a last ferry to the door.
      lift(r, s, 104, 6, 3, 16);
      isle(108, 16, 3);
      ferry(r, s, 16, 111, 121);
      isle(125, 16, 6); s(128, 15, 'D');
    }),
    // Wall-jump chimneys, wider and wider, spike balls on their walls.
    lvl('Wall Gauntlet', 92, 64, 'WALL GAUNTLET · wall-jump up the chimneys · each wider than the last', ({ r, s, isle }) => {
      let y = 58; isle(0, y, 6); s(2, y - 1, 'P');
      r(6, y, 8, y);
      let [x, top] = chimney(r, s, 9, y, 3, 12, [[6, 1]], 3); y = top;
      s(x - 1, y - 1, 'L');
      [x, top] = chimney(r, s, x + 1, y, 4, 13, [[5, -1], [10, 1]], 3); y = top;
      [x, top] = chimney(r, s, x + 1, y, 4, 14, [[4, 1], [8, -1], [12, 1]], 3); y = top;
      s(x - 1, y - 1, 'L');
      [x, top] = chimney(r, s, x + 1, y, 5, 14, [[5, -1], [9, 1], [13, -1]], 4); y = top;
      isle(x - 1, y, 5); s(x + 1, y - 1, 'D');
    }),
    // A lift up into a wall-jump chimney, then a ferry to the door.
    lvl('Lift Leaps', 70, 40, 'LIFT LEAPS · ride the lift up, then wall-jump out of the shaft', ({ r, s, isle }) => {
      const y = 34; isle(0, y, 6); s(2, y - 1, 'P');
      r(6, y, 7, y);
      // The shaft: walls four apart, the lift rising in it to row y - 14, spike balls on the walls above.
      r(6, y - 28, 6, y - 3); r(11, y - 28, 11, y - 1); r(11, y - 28, 17, y - 28);
      lift(r, s, 8, y, y - 14, y);
      [[17, 1], [20, -1], [23, 1]].forEach(([k, side]) => s(side < 0 ? 7 : 10, y - k, '¤'));
      s(14, y - 29, 'L');
      ferry(r, s, y - 28, 18, 30);
      for (let x = 24; x <= 30; x++) s(x, y - 33, '¤');
      isle(34, y - 28, 5);
      ferry(r, s, y - 28, 39, 49);
      isle(53, y - 26, 3);
      isle(60, y - 26, 8); s(64, y - 27, 'D');
    }),
    // Everything at once.
    lvl('Storm Run', 150, 48, 'STORM RUN · ferry, lift, chimney, ferry · no breathers', ({ r, s, isle }) => {
      let y = 42; isle(0, y, 6); s(2, y - 1, 'P');
      ferry(r, s, y, 6, 16); for (let x = 10; x <= 16; x++) s(x, y - 5, '¤');
      isle(20, y, 4); s(22, y - 1, 'L');
      let [x, top] = chimney(r, s, 25, y, 4, 10, [[4, 1], [8, -1]], 3); y = top;
      ferry(r, s, y, x + 1, x + 13);
      isle(x + 17, y - 2, 3); y -= 2;
      lift(r, s, x + 23, y, y - 8, y + 3);
      isle(x + 27, y - 8, 4); s(x + 29, y - 9, 'L');
      y -= 8;
      [x, top] = chimney(r, s, x + 32, y, 5, 12, [[5, -1], [9, 1]], 3); y = top;
      ferry(r, s, y, x + 1, x + 14);
      for (let k = 0; k < 8; k++) s(x + 5 + k, y - 5, '¤');
      isle(x + 18, y, 5); s(x + 21, y - 1, 'D');
    }),
  ];
})();
