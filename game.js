// Escape the Alchemist's Study — pure game logic (no DOM).
// Loaded by index.html and unit-tested in Node (see TESTS.md).
// State machine: examine / take / useItem / enterCode / hint.
'use strict';

const HINTS = [
  'Something in this room is out of place. Try the rug.',
  'The drawer is locked. A key must be hidden somewhere in the room.',
  'The clock stopped at 3:15. The safe wants a four-digit code.',
  'Behind the painting there is a safe. Its code is the stopped time: 0315.',
  'The iron key from the safe opens the door\'s deadbolt. Then the door wants a word — the book on the shelf says what the alchemist sought: GOLD.',
];

function newGame() {
  return {
    won: false,
    moves: 0,
    hintsUsed: 0,
    startedAt: Date.now(),
    inventory: [], // item ids
    flags: {
      rugMoved: false,
      drawerOpen: false,
      paintingMoved: false,
      safeOpen: false,
      deadboltOpen: false,
    },
    log: [],
  };
}

function hasItem(state, item) {
  return state.inventory.indexOf(item) !== -1;
}

function addItem(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
}

function say(state, text) {
  state.log.push(text);
  return text;
}

function examine(state, target) {
  state.moves++;
  switch (target) {
    case 'rug':
      return say(state, state.flags.rugMoved
        ? 'The rug is pushed aside. There is nothing else under it.'
        : 'A worn rug. One corner is curled up, as if someone lifted it recently.');
    case 'desk':
      return say(state, 'A heavy oak desk. Its drawer is locked shut.');
    case 'drawer':
      return say(state, state.flags.drawerOpen
        ? 'The drawer hangs open. Inside: a torn note, nothing else.'
        : 'The drawer is locked. It needs a small key.');
    case 'bookshelf':
      return say(state, 'Dusty shelves. One book stands out: "Aurum — On Gold". Its spine is cracked from use.');
    case 'book':
      return say(state, 'You open "Aurum". A margin note reads: "What I sought above all was GOLD — and gold alone opens the last door."');
    case 'painting':
      if (!state.flags.paintingMoved) {
        state.flags.paintingMoved = true;
        return say(state, 'You swing the painting aside. Behind it: a wall safe with a four-digit keypad.');
      }
      return say(state, 'The painting hangs crooked. Behind it: a wall safe with a four-digit keypad.');
    case 'safe':
      if (!state.flags.paintingMoved) return say(state, 'You see no safe here.');
      return say(state, state.flags.safeOpen
        ? 'The safe stands open and empty.'
        : 'A wall safe with a four-digit keypad. It looks sturdy.');
    case 'clock':
      return say(state, 'The wall clock has stopped. Its hands point at 3:15.');
    case 'door':
      if (state.won) return say(state, 'The door stands open. You are free.');
      return say(state, state.flags.deadboltOpen
        ? 'The deadbolt is open, but a word-lock still bars the door. It wants four letters.'
        : 'A heavy iron door. It is locked with a deadbolt and a four-letter word-lock.');
    default:
      return say(state, 'Nothing interesting there.');
  }
}

function take(state, target) {
  state.moves++;
  if (target === 'rug' && !state.flags.rugMoved) {
    state.flags.rugMoved = true;
    addItem(state, 'brassKey');
    return say(state, 'You lift the rug. Underneath: a small brass key. You take it.');
  }
  if (target === 'rug') return say(state, 'Nothing else under the rug.');
  if (target === 'book') {
    return say(state, 'The book stays on the shelf — but you have read what matters.');
  }
  return say(state, 'There is nothing to take there.');
}

function useItem(state, item, target) {
  state.moves++;
  if (!hasItem(state, item)) return say(state, 'You do not have that.');
  if (item === 'brassKey' && target === 'drawer') {
    if (state.flags.drawerOpen) return say(state, 'The drawer is already open.');
    state.flags.drawerOpen = true;
    addItem(state, 'note');
    return say(state, 'The brass key turns. The drawer opens — inside is a torn note: "The safe wants the time the clock stopped."');
  }
  if (item === 'ironKey' && target === 'door') {
    if (state.flags.deadboltOpen) return say(state, 'The deadbolt is already open.');
    state.flags.deadboltOpen = true;
    return say(state, 'The iron key turns with a heavy clunk. The deadbolt is open — but the word-lock still holds the door.');
  }
  if (item === 'note' && (target === 'safe' || target === 'clock')) {
    return say(state, '"The safe wants the time the clock stopped." The clock reads 3:15.');
  }
  return say(state, 'That does not work here.');
}

function enterCode(state, lock, code) {
  state.moves++;
  const clean = String(code).trim().toUpperCase();
  if (lock === 'safe') {
    if (!state.flags.paintingMoved) return say(state, 'You see no safe here.');
    if (state.flags.safeOpen) return say(state, 'The safe is already open.');
    if (clean === '0315' || clean === '315') {
      state.flags.safeOpen = true;
      addItem(state, 'ironKey');
      return say(state, 'Click. The safe swings open. Inside: a heavy iron key. You take it.');
    }
    return say(state, 'The keypad buzzes. Wrong code.');
  }
  if (lock === 'door') {
    if (!state.flags.deadboltOpen) return say(state, 'The deadbolt is still locked. The word-lock will not even respond.');
    if (clean === 'GOLD') {
      state.won = true;
      return say(state, 'The lock clicks, the door swings open, and cold night air rushes in. You are free!');
    }
    return say(state, 'The word-lock rattles and stays shut. Wrong word.');
  }
  return say(state, 'There is no lock like that here.');
}

function getHint(state) {
  state.moves++;
  if (state.hintsUsed >= HINTS.length) return say(state, 'No more hints — you have everything you need.');
  const hint = HINTS[state.hintsUsed];
  state.hintsUsed++;
  return say(state, 'Hint: ' + hint);
}

function elapsedSeconds(state) {
  return Math.floor((Date.now() - state.startedAt) / 1000);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { newGame, examine, take, useItem, enterCode, getHint, hasItem, elapsedSeconds, HINTS };
}
