import { useEffect, useRef, useState } from 'react';
import { Coffee, Eye, RotateCcw } from 'lucide-react';

type CellValue = 'X' | 'O' | null;

const WINNING_LINES: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function evaluateWinner(board: CellValue[]): {
  winner: 'X' | 'O' | null;
  line: number[] | null;
} {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}

function getEmptyIndices(board: CellValue[]): number[] {
  const indices: number[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) indices.push(i);
  }
  return indices;
}

function minimax(board: CellValue[], depth: number, isMaximizing: boolean): number {
  const { winner } = evaluateWinner(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;

  const empty = getEmptyIndices(board);
  if (empty.length === 0) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (const idx of empty) {
      board[idx] = 'O';
      best = Math.max(best, minimax(board, depth + 1, false));
      board[idx] = null;
    }
    return best;
  }

  let best = Infinity;
  for (const idx of empty) {
    board[idx] = 'X';
    best = Math.min(best, minimax(board, depth + 1, true));
    board[idx] = null;
  }
  return best;
}

function pickBestMoveForBhavya(board: CellValue[]): number {
  const empty = getEmptyIndices(board);
  if (empty.length === 0) return -1;
  if (empty.length === 8 && board[4] === null) return 4;

  let bestScore = -Infinity;
  let bestMoves: number[] = [];

  for (const idx of empty) {
    board[idx] = 'O';
    const score = minimax(board, 0, false);
    board[idx] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMoves = [idx];
    } else if (score === bestScore) {
      bestMoves.push(idx);
    }
  }

  const priorityOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  for (const preferred of priorityOrder) {
    if (bestMoves.includes(preferred)) return preferred;
  }
  return bestMoves[0];
}

function applyHomeGroundTwist(board: CellValue[]): {
  twistedBoard: CellValue[];
  winningLine: number[];
} {
  let targetLine: [number, number, number] = WINNING_LINES[0];
  let maxO = -1;

  for (const line of WINNING_LINES) {
    const oCount = line.filter((idx) => board[idx] === 'O').length;
    if (oCount > maxO) {
      maxO = oCount;
      targetLine = line;
    }
  }

  const nextBoard = [...board];
  for (const idx of targetLine) {
    nextBoard[idx] = 'O';
  }

  return {
    twistedBoard: nextBoard,
    winningLine: [...targetLine],
  };
}

interface ChallengeBhavyaSectionProps {
  qrImageSrc: string | null;
  onOpenQrZoom: () => void;
}

export function ChallengeBhavyaSection({
  qrImageSrc,
  onOpenQrZoom,
}: ChallengeBhavyaSectionProps) {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [isBhavyaThinking, setIsBhavyaThinking] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [showDrinkQr, setShowDrinkQr] = useState(false);
  const [qrLoadError, setQrLoadError] = useState(false);

  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const resetGame = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setBoard(Array(9).fill(null));
    setIsBhavyaThinking(false);
    setGameOver(false);
    setWinningLine(null);
    setShowDrinkQr(false);
    setQrLoadError(false);
  };

  const finishWithBhavyaWin = (finalBoard: CellValue[], line: number[]) => {
    setBoard(finalBoard);
    setWinningLine(line);
    setGameOver(true);
    setIsBhavyaThinking(false);
  };

  const handleCellClick = (index: number) => {
    if (board[index] !== null || gameOver || isBhavyaThinking) return;

    const afterVisitorMove = [...board];
    afterVisitorMove[index] = 'X';

    // Designed in Bhavya's favour: never allow a visitor win or tie outcome
    if (evaluateWinner(afterVisitorMove).winner === 'X') {
      setBoard(afterVisitorMove);
      setIsBhavyaThinking(true);
      timeoutRef.current = window.setTimeout(() => {
        const { twistedBoard, winningLine: line } = applyHomeGroundTwist(afterVisitorMove);
        finishWithBhavyaWin(twistedBoard, line);
      }, 320);
      return;
    }

    if (getEmptyIndices(afterVisitorMove).length === 0) {
      setBoard(afterVisitorMove);
      setIsBhavyaThinking(true);
      timeoutRef.current = window.setTimeout(() => {
        const { twistedBoard, winningLine: line } = applyHomeGroundTwist(afterVisitorMove);
        finishWithBhavyaWin(twistedBoard, line);
      }, 320);
      return;
    }

    setBoard(afterVisitorMove);
    setIsBhavyaThinking(true);

    timeoutRef.current = window.setTimeout(() => {
      const working = [...afterVisitorMove];
      const aiIndex = pickBestMoveForBhavya(working);
      if (aiIndex !== -1) {
        working[aiIndex] = 'O';
      }

      const aiCheck = evaluateWinner(working);
      if (aiCheck.winner === 'O' && aiCheck.line) {
        finishWithBhavyaWin(working, aiCheck.line);
        return;
      }

      if (getEmptyIndices(working).length === 0) {
        const { twistedBoard, winningLine: line } = applyHomeGroundTwist(working);
        finishWithBhavyaWin(twistedBoard, line);
        return;
      }

      setBoard(working);
      setIsBhavyaThinking(false);
    }, 280);
  };

  return (
    <section
      id="one-last-challenge"
      className="relative z-10 border-t border-white/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/[0.09] bg-[#0D1222] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Editorial Copy Side (No Cartoon Characters) */}
            <div className="lg:col-span-6 space-y-4">
              <p className="font-mono text-xs tracking-wide text-[#A78BFA]">
                09 · One Last Challenge
              </p>
              <h2 className="font-serif-heading text-3xl font-semibold tracking-[-0.02em] text-[#F5F5FA] sm:text-4xl [text-wrap:balance]">
                Think you can beat me at Tic-Tac-Toe?
              </h2>
              <p className="max-w-lg text-sm sm:text-base leading-[1.7] text-[#9E9DB8]">
                A quick, lighthearted easter egg before you head out. Play as{' '}
                <span className="font-mono font-medium text-[#F5F5FA]">X</span> and take the opening move—though fair warning, this board plays with home-ground advantage.
              </p>

              {gameOver && (
                <div className="mt-6 rounded-xl border border-[#A78BFA]/25 bg-[#090D1A] p-5 space-y-4">
                  <div>
                    <p className="font-serif-heading text-2xl font-semibold text-[#F5F5FA]">
                      Bhavya Wins! 😎
                    </p>
                    <p className="mt-1 text-sm text-[#C4B5FD]">
                      Nice try! Looks like you owe me a drink!
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowDrinkQr((prev) => !prev)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7C3AED] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4B5FD]"
                    >
                      <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{showDrinkQr ? 'Hide UPI QR' : 'Buy Bhavya a Drink'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={resetGame}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#E4E2F0] hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play Again</span>
                    </button>
                  </div>

                  {showDrinkQr && (
                    <div className="border-t border-white/[0.08] pt-4">
                      {qrImageSrc && !qrLoadError ? (
                        <div className="flex flex-col items-start gap-2.5">
                          <button
                            type="button"
                            onClick={onOpenQrZoom}
                            aria-label="Enlarge uploaded UPI QR image"
                            className="group relative overflow-hidden rounded-xl border border-white/15 bg-[#050712] p-1.5 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                          >
                            <img
                              src={qrImageSrc}
                              alt="Bhavya Sai Sri UPI QR scanner"
                              referrerPolicy="no-referrer"
                              onError={() => setQrLoadError(true)}
                              className="h-60 w-auto max-w-full rounded-lg object-contain"
                            />
                            <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#070913]/90 px-2 py-0.5 text-[11px] font-medium text-white">
                              <Eye className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
                              <span>Enlarge</span>
                            </span>
                          </button>
                          <p className="text-xs text-[#9E9DB8]">
                            Scan to treat me — click the QR image to enlarge.
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-[#9E9DB8]">
                          The UPI QR asset is currently unavailable and needs to be added to project assets before display.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Minimal Architectural Game Board */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[320px] rounded-2xl border border-white/[0.09] bg-[#080B16] p-5">
                <div className="mb-4 flex items-center justify-between text-xs text-[#9E9DB8]">
                  <span className="font-mono">
                    You: <strong className="text-[#F5F5FA]">X</strong> · Bhavya:{' '}
                    <strong className="text-[#A78BFA]">O</strong>
                  </span>
                  <button
                    type="button"
                    onClick={resetGame}
                    className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>

                <div
                  role="grid"
                  aria-label="Tic-Tac-Toe challenge board"
                  className="grid grid-cols-3 gap-2.5"
                >
                  {board.map((cell, idx) => {
                    const isWinningCell = winningLine?.includes(idx) ?? false;
                    const isDisabled = cell !== null || gameOver || isBhavyaThinking;

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => handleCellClick(idx)}
                        aria-label={`Square ${idx + 1}${cell ? `, marked ${cell}` : ', empty'}`}
                        className={`aspect-square flex items-center justify-center rounded-xl border text-2xl sm:text-3xl font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                          isWinningCell
                            ? 'border-[#A78BFA] bg-[#8B5CF6]/20 text-[#F5F5FA]'
                            : cell !== null
                              ? 'border-white/15 bg-[#10162B] text-[#E6E5F2]'
                              : gameOver || isBhavyaThinking
                                ? 'border-white/[0.06] bg-[#0B0F1E]/70 cursor-default'
                                : 'border-white/12 bg-[#0B0F1E] hover:border-[#A78BFA]/50 hover:bg-[#111830]'
                        }`}
                      >
                        {cell && (
                          <span
                            className={`animate-cell-pop select-none font-serif-heading ${
                              cell === 'X'
                                ? 'text-[#F5F5FA]'
                                : isWinningCell
                                  ? 'text-[#C4B5FD]'
                                  : 'text-[#A78BFA]'
                            }`}
                          >
                            {cell}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
