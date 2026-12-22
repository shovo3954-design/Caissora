/**
 * Reusable board: chessboard2 draws the pieces, chess.js decides what is legal.
 * The owner supplies positions with set() and receives legal moves through onMove.
 */
import { Chessboard2 } from "/vendor/chessboard2/chessboard2.min.mjs";
import { Chess } from "/vendor/chessjs/chess.js";
import { h, button, onLeave } from "./dom.js";

const FILES = "abcdefgh";
const PIECES = "/vendor/pieces/{piece}.svg";

export function createBoard({ onMove, onSquare, orientation = "white" } = {}) {
  const target = h("div", {});
  const overlay = h("div", { class: "board-overlay", "aria-hidden": "true" });
  const element = h("div", { class: "board", role: "img", "aria-label": "Chessboard" }, target, overlay);
  const state = { fen: new Chess().fen(), orientation, enabled: true, selected: null, lastMove: null, hint: null };
  let board;
  let downSquare = null;
  let lastSet = 0;

  const game = () => new Chess(state.fen, { skipValidation: true });
  const legalFrom = (square) => (state.enabled && !onSquare ? game().moves({ square, verbose: true }) : []);

  function squareNames() {
    const names = [];
    for (let rank = 8; rank >= 1; rank--) for (const file of FILES) names.push(file + rank);
    return state.orientation === "white" ? names : names.reverse();
  }

  function squareAt(event) {
    const box = overlay.getBoundingClientRect();
    const column = Math.floor(((event.clientX - box.left) / box.width) * 8);
    const row = Math.floor(((event.clientY - box.top) / box.height) * 8);
    return column >= 0 && column < 8 && row >= 0 && row < 8 ? squareNames()[row * 8 + column] : null;
  }

  function paint() {
    const position = game();
    const targets = new Map(state.selected ? legalFrom(state.selected).map((m) => [m.to, m.captured]) : []);
    const checked = position.inCheck() ? position.findPiece({ type: "k", color: position.turn() })[0] : null;
    overlay.replaceChildren(...squareNames().map((name, i) => {
      const classes = [];
      if (state.lastMove?.includes(name)) classes.push("last");
      if (state.selected === name) classes.push("selected");
      if (state.hint === name) classes.push("hint");
      if (checked === name) classes.push("check");
      if (targets.has(name)) classes.push("target", targets.get(name) ? "capture" : "quiet");
      return h("div", {
        class: classes.join(" "), "data-square": name,
        "data-file": i >= 56 ? name[0] : undefined, "data-rank": i % 8 === 0 ? name[1] : undefined,
      });
    }));
  }

  function askPromotion(color) {
    return new Promise((resolve) => {
      const dialog = h("dialog", { class: "promotion" }, h("p", {}, "Promote to"));
      const close = (piece) => { dialog.close(); dialog.remove(); resolve(piece); };
      dialog.append(h("div", { class: "row" }, ["q", "r", "b", "n"].map((p) =>
        button(h("img", { src: PIECES.replace("{piece}", color + p.toUpperCase()), alt: { q: "Queen", r: "Rook", b: "Bishop", n: "Knight" }[p] }), () => close(p), { "data-piece": p }))));
      dialog.addEventListener("cancel", () => close(null));
      document.body.append(dialog);
      dialog.showModal();
    });
  }

  async function attempt(from, to) {
    const candidates = legalFrom(from).filter((m) => m.to === to);
    state.selected = null;
    if (!candidates.length) return paint();
    const fenBefore = state.fen;
    const promotion = candidates[0].promotion ? await askPromotion(candidates[0].color) : undefined;
    if (promotion === null || state.fen !== fenBefore) return set(state.fen, { lastMove: state.lastMove });
    const position = game();
    const move = position.move({ from, to, promotion });
    set(position.fen(), { lastMove: [from, to] });
    onMove?.(move, position);
  }

  element.addEventListener("pointerdown", (event) => { downSquare = squareAt(event); });
  // Listen on window: while a piece is held, chessboard2's floating copy sits under the pointer.
  const release = (event) => {
    const square = downSquare && squareAt(event);
    const pressed = downSquare;
    downSquare = null;
    if (!square || square !== pressed) return; // drags are reported by chessboard2
    if (onSquare) return onSquare(square);
    if (state.selected && legalFrom(state.selected).some((m) => m.to === square)) return attempt(state.selected, square);
    state.selected = state.selected !== square && legalFrom(square).length ? square : null;
    paint();
  };
  window.addEventListener("pointerup", release);
  onLeave(() => window.removeEventListener("pointerup", release));

  function set(fen, { lastMove = null, animate = true } = {}) {
    Object.assign(state, { fen, lastMove, selected: null, hint: null });
    // chessboard2 0.5 throws if a new position interrupts a running animation, so rapid updates jump.
    const settled = performance.now() - lastSet > 450;
    lastSet = performance.now();
    board?.position(fen.split(" ")[0], animate && settled);
    paint();
  }

  function setOrientation(color) {
    state.orientation = color;
    board?.orientation(color);
    paint();
  }

  /** chessboard2 measures its container, so it is created once the element is on the page. */
  const observer = new ResizeObserver(() => {
    if (!element.clientWidth) return;
    if (!board) {
      board = Chessboard2(target, {
        position: state.fen.split(" ")[0], orientation: state.orientation, pieceTheme: PIECES, draggable: !onSquare,
        onDragStart: ({ square }) => legalFrom(square).length > 0,
        onDrop: ({ source, target: to }) => {
          // Illegal drops slide back. Legal ones stay; chess.js then supplies the full position.
          if (source === to || !legalFrom(source).some((m) => m.to === to)) return "snapback";
          setTimeout(() => attempt(source, to));
          return undefined;
        },
      });
    } else board.resize();
  });
  observer.observe(element);
  onLeave(() => { observer.disconnect(); board?.destroy(); });
  paint();

  return {
    element, set, setOrientation,
    flip: () => setOrientation(state.orientation === "white" ? "black" : "white"),
    enable: (on) => { state.enabled = on; state.selected = null; paint(); },
    showHint: (square) => { state.hint = square; paint(); },
    get fen() { return state.fen; },
    get orientation() { return state.orientation; },
  };
}
