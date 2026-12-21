# Tests — Escape the Alchemist's Study

Run 2026-12-21 (UTC). All tests run locally with Node v24.22.1; no network.

## 1. Game-logic unit tests (`game.js`)

Command: `node /tmp/test-game.js`

- Safe is unreachable before the painting is moved (guard).
- Using a key you do not have is refused (guard).
- Wrong safe code (`9999`) is rejected; right code (`0315`) opens the safe
  and yields the iron key.
- Door word-lock refuses input while the deadbolt is locked; wrong word
  (`SILV`) is rejected; `GOLD` (case-insensitive) wins the game.
- Hints advance in order; taking the rug twice is refused.
- **Result: ALL GAME TESTS PASSED. Win path takes 14 moves.**

Two real bugs were found and fixed by these tests:
1. Clicking the portrait never set `paintingMoved`, so the safe could
   never be reached. Fixed: examining the portrait now swings it aside.
2. (Found by the UI test below) the keypad handler cleared `currentLock`
   before verifying the code, so every code was rejected. Fixed: the lock
   is captured before the modal closes.

## 2. Browser UI smoke test (`index.html` inline script)

Command: `node /tmp/test-ui.js` (DOM stub: `document.getElementById`,
`addEventListener`, `classList`, `style`, `setInterval`).

- Inline script passes `node --check`.
- Full playthrough by simulated clicks: rug → desk → bookshelf →
  portrait → safe keypad (`0315`) → door (iron key) → door word-lock
  (`GOLD`) → win overlay opens with time/moves/hints; Restart closes
  the overlay and resets the game.
- **Result: UI SMOKE TEST PASSED.**

## 3. Not tested here

- Real-browser rendering (no headless browser was used); the layout is
  plain CSS with positioned buttons and should render in any modern
  browser. Open `index.html` and click through once before submitting.
- The make.fun kit's `check` / `bundle` (kit not downloaded in this
  build session). Run the kit check on the final bundle before
  submitting.
