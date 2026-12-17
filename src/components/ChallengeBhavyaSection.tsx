import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Coffee, Eye, QrCode, RotateCcw, Sparkles, Trophy, Upload } from 'lucide-react';
import { CharacterPoseId } from '../data/characterAssets';
import { SectionLayout } from './SectionLayout';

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

const CONFETTI_PARTICLES = [
  { left: '8%', delay: '0ms', color: '#F472B6', size: 'w-2 h-2' },
  { left: '18%', delay: '260ms', color: '#FDE047', size: 'w-2.5 h-1.5' },
  { left: '31%', delay: '480ms', color: '#A78BFA', size: 'w-2 h-2' },
  { left: '46%', delay: '140ms', color: '#F9A8D4', size: 'w-1.5 h-2.5' },
  { left: '60%', delay: '540ms', color: '#FDE68A', size: 'w-2 h-2' },
  { left: '74%', delay: '320ms', color: '#C4B5FD', size: 'w-2.5 h-1.5' },
  { left: '88%', delay: '180ms', color: '#EC4899', size: 'w-2 h-2' },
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

  // Prefer center on opening turn when available for strongest minimax play
  if (empty.length === 8 && board[4] === null) {
    return 4;
  }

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

  // Prefer center/corners when multiple optimal moves tie
  const priorityOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  for (const preferred of priorityOrder) {
    if (bestMoves.includes(preferred)) return preferred;
  }
  return bestMoves[0];
}

/**
 * Playful "home-ground advantage" guarantee:
 * If a board would otherwise end in a draw (or favor X), converts one cell on Bhavya's
 * strongest line so Bhavya ALWAYS achieves an authentic 3-in-a-row O victory.
 */
function applyHomeGroundTwist(board: CellValue[]): {
  twistedBoard: CellValue[];
  winningLine: number[];
  convertedCell: number;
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
  let convertedCell = targetLine[0];
  for (const idx of targetLine) {
    if (nextBoard[idx] !== 'O') {
      convertedCell = idx;
    }
    nextBoard[idx] = 'O';
  }

  return {
    twistedBoard: nextBoard,
    winningLine: [...targetLine],
    convertedCell,
  };
}

interface ChallengeBhavyaSectionProps {
  qrImageSrc: string | null;
  onUploadQr: (file: File) => void;
  onOpenQrZoom: () => void;
}

export function ChallengeBhavyaSection({
  qrImageSrc,
  onUploadQr,
  onOpenQrZoom,
}: ChallengeBhavyaSectionProps) {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [isBhavyaThinking, setIsBhavyaThinking] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [twistMessage, setTwistMessage] = useState<string | null>(null);
  const [convertedCell, setConvertedCell] = useState<number | null>(null);
  const [showDrinkQr, setShowDrinkQr] = useState(false);
  const [gamesPlayed, setGamesPlayed] = useState(0);

  const timeoutRef = useRef<number | null>(null);
  const qrInputRef = useRef<HTMLInputElement | null>(null);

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
    setTwistMessage(null);
    setConvertedCell(null);
    setShowDrinkQr(false);
  };

  const finishWithBhavyaWin = (
    finalBoard: CellValue[],
    line: number[],
    twistNote: string | null = null,
    flippedIdx: number | null = null
  ) => {
    setBoard(finalBoard);
    setWinningLine(line);
    setTwistMessage(twistNote);
    setConvertedCell(flippedIdx);
    setGameOver(true);
    setIsBhavyaThinking(false);
    setGamesPlayed((prev) => prev + 1);
  };

  const handleCellClick = (index: number) => {
    if (board[index] !== null || gameOver || isBhavyaThinking) return;

    const afterVisitorMove = [...board];
    afterVisitorMove[index] = 'X';

    // Defensive check: if visitor somehow forms 3-in-a-row, trigger playful override
    const visitorCheck = evaluateWinner(afterVisitorMove);
    if (visitorCheck.winner === 'X') {
      setBoard(afterVisitorMove);
      setIsBhavyaThinking(true);
      timeoutRef.current = window.setTimeout(() => {
        const { twistedBoard, winningLine: line, convertedCell: flipped } =
          applyHomeGroundTwist(afterVisitorMove);
        finishWithBhavyaWin(
          twistedBoard,
          line,
          'Cosmic override! That winning spot magically switched to O. 😎',
          flipped
        );
      }, 420);
      return;
    }

    // If visitor filled the 9th cell (would otherwise be a draw), Bhavya activates her twist
    if (getEmptyIndices(afterVisitorMove).length === 0) {
      setBoard(afterVisitorMove);
      setIsBhavyaThinking(true);
      timeoutRef.current = window.setTimeout(() => {
        const { twistedBoard, winningLine: line, convertedCell: flipped } =
          applyHomeGroundTwist(afterVisitorMove);
        finishWithBhavyaWin(
          twistedBoard,
          line,
          'Wait—almost a tie! Home-ground advantage flipped a cosmic cell to O. ✨',
          flipped
        );
      }, 440);
      return;
    }

    // Show visitor move immediately, then let Bhavya respond smoothly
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

      // If AI's move leaves the board completely full without a winner, twist into Bhavya win
      if (getEmptyIndices(working).length === 0) {
        const { twistedBoard, winningLine: line, convertedCell: flipped } =
          applyHomeGroundTwist(working);
        finishWithBhavyaWin(
          twistedBoard,
          line,
          'Home-ground advantage! Bhavya claimed the final cosmic line. ✨',
          flipped
        );
        return;
      }

      setBoard(working);
      setIsBhavyaThinking(false);
    }, 360);
  };

  const handleQrFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onUploadQr(file);
    }
    e.target.value = '';
  };

  const activePose: CharacterPoseId = gameOver ? 'celebrate' : 'coffee';

  return (
    <SectionLayout
      id="challenge-bhavya"
      poseId={activePose}
      leftFooter={
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#E9D5FF]">
            {gameOver
              ? 'Victory Pose · Bhavya'
              : isBhavyaThinking
                ? 'Calculating best move...'
                : 'Your move · Playing X'}
          </span>
          <span className="font-mono tabular-nums text-[#FDE68A]">
            Bhavya {gamesPlayed} – 0 You
          </span>
        </div>
      }
    >
      <div className="space-y-6">
        <div>
          <p className="text-sm font-medium text-[#F472B6]">
            Challenge Bhavya – Tic-Tac-Toe!
          </p>
          <h2 className="mt-2 font-serif-heading text-3xl font-bold tracking-tight text-[#F5F3FF] sm:text-4xl [text-wrap:balance]">
            Think You Can Beat Me?
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#C4B5FD]/90">
            A little brain challenge before you explore my work!
          </p>
          <p className="mt-2 text-xs sm:text-sm font-medium text-[#FDE68A]/95">
            Warning: Bhavya has home-ground advantage. 😎
          </p>
        </div>

        {/* Game Board Card */}
        <div className="relative overflow-hidden rounded-2xl border border-[#C4B5FD]/25 bg-[#0B0E26]/80 backdrop-blur-md p-5 sm:p-6 shadow-[0_0_45px_rgba(124,58,237,0.12)]">
          {/* Confetti Overlay when Bhavya wins */}
          {gameOver && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden"
            >
              {CONFETTI_PARTICLES.map((particle, idx) => (
                <span
                  key={idx}
                  className={`animate-confetti-float absolute top-0 rounded-sm ${particle.size}`}
                  style={{
                    left: particle.left,
                    animationDelay: particle.delay,
                    backgroundColor: particle.color,
                  }}
                />
              ))}
            </div>
          )}

          {/* Turn & Legend Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 text-xs sm:text-sm">
            <div className="flex items-center gap-3 text-[#E9D5FF]">
              <span className="font-semibold text-[#F472B6]">You: X</span>
              <span aria-hidden="true" className="text-white/25">·</span>
              <span className="font-semibold text-[#FDE68A]">Bhavya: O</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#C4B5FD]/85">
                {gameOver
                  ? 'Round complete'
                  : isBhavyaThinking
                    ? 'Bhavya is thinking...'
                    : 'Your turn (X)'}
              </span>
              <button
                type="button"
                onClick={resetGame}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#E9D5FF] hover:border-[#F472B6]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play Again</span>
              </button>
            </div>
          </div>

          {/* Interactive 3x3 Board */}
          <div className="mt-6 flex flex-col items-center">
            <div
              role="grid"
              aria-label="Tic-Tac-Toe game board"
              className="grid grid-cols-3 gap-2.5 sm:gap-3 w-full max-w-[300px] sm:max-w-[330px]"
            >
              {board.map((cell, idx) => {
                const isWinningCell = winningLine?.includes(idx) ?? false;
                const isConverted = convertedCell === idx;
                const isDisabled = cell !== null || gameOver || isBhavyaThinking;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleCellClick(idx)}
                    aria-label={`Square ${idx + 1}${cell ? `, marked ${cell}` : ', empty'}`}
                    className={`relative aspect-square flex items-center justify-center rounded-2xl border text-3xl sm:text-4xl font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
                      isWinningCell
                        ? 'border-[#FDE047]/85 bg-gradient-to-br from-[#7C3AED]/45 via-[#EC4899]/35 to-[#F59E0B]/30 shadow-[0_0_26px_rgba(253,224,71,0.38)] scale-[1.03]'
                        : cell !== null
                          ? 'border-[#C4B5FD]/25 bg-[#121538]/85'
                          : gameOver || isBhavyaThinking
                            ? 'border-white/10 bg-[#07091B]/70 cursor-default'
                            : 'border-white/15 bg-[#07091B]/80 hover:border-[#F472B6]/60 hover:bg-[#15173C]/85 hover:shadow-[0_0_18px_rgba(244,114,182,0.22)] active:scale-[0.97]'
                    }`}
                  >
                    {cell && (
                      <span
                        key={`${idx}-${cell}-${isConverted ? 'twist' : 'std'}`}
                        className={`animate-cell-pop select-none font-serif-heading ${
                          cell === 'X'
                            ? 'text-[#F472B6] drop-shadow-[0_0_10px_rgba(244,114,182,0.5)]'
                            : isWinningCell
                              ? 'text-[#FDE047] drop-shadow-[0_0_14px_rgba(253,224,71,0.65)]'
                              : 'text-[#C4B5FD] drop-shadow-[0_0_10px_rgba(196,181,253,0.45)]'
                        }`}
                      >
                        {cell}
                      </span>
                    )}
                    {isConverted && (
                      <Sparkles
                        aria-hidden="true"
                        className="absolute right-1.5 top-1.5 w-3.5 h-3.5 text-[#FDE047]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {twistMessage && (
              <p className="mt-4 text-center text-xs font-medium text-[#FDE68A]">
                {twistMessage}
              </p>
            )}
          </div>

          {/* Post-Game Result: Bhavya Always Wins! */}
          {gameOver && (
            <div className="mt-6 border-t border-white/10 pt-5 text-center space-y-4 animate-pose-enter">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#FDE047]/40 bg-gradient-to-br from-[#F59E0B]/20 to-[#EC4899]/25 text-[#FDE047]">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-serif-heading text-2xl font-bold text-[#F5F3FF]">
                  Bhavya Wins! 😎
                </h3>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-[#E9D5FF]/90">
                  Nice try! But you can&apos;t beat me. Looks like you owe me a drink! ☕
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowDrinkQr((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F59E0B]/90 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(236,72,153,0.28)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
                >
                  <Coffee className="w-4 h-4" aria-hidden="true" />
                  <span>Buy Bhavya a Drink ☕</span>
                </button>

                <button
                  type="button"
                  onClick={resetGame}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#E9D5FF] hover:border-[#F472B6]/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Play Again</span>
                </button>
              </div>

              {/* Revealed ONLY after visitor clicks "Buy Bhavya a Drink ☕" */}
              {showDrinkQr && (
                <div className="mt-5 border-t border-white/10 pt-5 flex flex-col items-center animate-pose-enter">
                  <input
                    ref={qrInputRef}
                    type="file"
                    accept="image/*"
                    aria-label="Upload your actual UPI QR scanner image"
                    onChange={handleQrFileChange}
                    className="sr-only"
                  />

                  {qrImageSrc ? (
                    <>
                      <button
                        type="button"
                        onClick={onOpenQrZoom}
                        aria-label="Enlarge UPI QR scanner image"
                        className="group relative overflow-hidden rounded-2xl border border-[#C4B5FD]/30 bg-[#050712] p-2 shadow-[0_12px_40px_rgba(244,114,182,0.22)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047]"
                      >
                        <img
                          src={qrImageSrc}
                          alt="Bhavya Sai Sri uploaded UPI QR scanner"
                          referrerPolicy="no-referrer"
                          className="h-76 w-auto max-w-full sm:h-88 rounded-xl object-contain"
                        />
                        <span className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-lg bg-[#060818]/90 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                          <Eye className="w-3 h-3 text-[#F472B6]" aria-hidden="true" />
                          <span>Enlarge</span>
                        </span>
                      </button>

                      <p className="mt-4 text-sm font-semibold text-[#FDE68A]">
                        Scan to buy me a drink!
                      </p>
                      <p className="mt-1 text-xs text-[#C4B5FD]/80">
                        Just for fun — only if you feel like treating me!
                      </p>
                    </>
                  ) : (
                    <div className="flex flex-col items-center">
                      <div className="flex h-52 w-52 sm:h-60 sm:w-60 flex-col items-center justify-center rounded-2xl border border-dashed border-[#C4B5FD]/35 bg-[#07091C]/85 p-5">
                        <QrCode className="w-8 h-8 text-[#FDE68A]" aria-hidden="true" />
                        <p className="mt-3 text-sm font-semibold text-[#F5F3FF]">
                          Upload Your UPI QR Image
                        </p>
                        <p className="mt-1 text-xs text-[#C4B5FD]/75">
                          Displays your exact uploaded QR scanner without modifications.
                        </p>
                        <button
                          type="button"
                          onClick={() => qrInputRef.current?.click()}
                          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
                        >
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Choose QR Image</span>
                        </button>
                      </div>

                      <p className="mt-4 text-sm font-semibold text-[#FDE68A]">
                        Scan to buy me a drink!
                      </p>
                      <p className="mt-1 text-xs text-[#C4B5FD]/80">
                        Just for fun — only if you feel like treating me!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
