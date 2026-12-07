import { Fragment, useMemo } from "react";

interface RainbowPixelTextProps {
  text: string;
  baseColor: string;
  startIndex?: number;
  paused?: boolean;
  className?: string;
}

function splitWordsAndGraphemes(
  text: string,
): { word: string; graphemes: string[] }[] {
  const segmenter =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter("vi", { granularity: "grapheme" })
      : null;

  return text.split(" ").map((word) => ({
    word,
    graphemes: segmenter
      ? Array.from(segmenter.segment(word), (s) => s.segment)
      : Array.from(word),
  }));
}

const RAINBOW_PIXEL_PALETTE = [
  "#d62828",
  "#e85d04",
  "#b45309",
  "#15803d",
  "#0284c7",
  "#4338ca",
  "#9333ea",
] as const;

/**
 * Renders Vietnamese headline text with atomic grapheme clusters so diacritics
 * stay bound to base letters while a periodic 7-color retro pixel wave sweeps across.
 * Animated strictly via compositor-only opacity + transform for 60fps and zero paint overhead.
 */
export function RainbowPixelText({
  text,
  baseColor,
  startIndex = 0,
  paused = false,
  className = "",
}: RainbowPixelTextProps) {
  const words = useMemo(() => splitWordsAndGraphemes(text), [text]);

  let runningIndex = startIndex;

  return (
    <span
      aria-label={text}
      className={`${className} ${paused ? "hero-ambient-paused" : ""}`}
      style={{ color: baseColor } as React.CSSProperties}
    >
      <span aria-hidden="true">
        {words.map((item, wIdx) => (
          <Fragment key={wIdx}>
            <span className="inline-block whitespace-nowrap">
              {item.graphemes.map((char, cIdx) => {
                const charIdx = runningIndex++;
                const waveColor =
                  RAINBOW_PIXEL_PALETTE[charIdx % RAINBOW_PIXEL_PALETTE.length];
                return (
                  <span key={cIdx} className="relative inline-block">
                    <span>{char}</span>
                    <span
                      aria-hidden="true"
                      className="rainbow-pixel-glow pointer-events-none select-none absolute inset-0 inline-block"
                      style={
                        {
                          "--char-i": charIdx,
                          color: waveColor,
                          textShadow: "1.5px 1.5px 0px rgba(11, 31, 58, 0.22)",
                        } as React.CSSProperties
                      }
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
