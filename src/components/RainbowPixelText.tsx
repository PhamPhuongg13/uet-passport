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

/**
 * Renders Vietnamese headline text with atomic grapheme clusters so diacritics
 * stay bound to base letters while a periodic 7-color retro pixel wave sweeps across.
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
      style={{ "--brand-ink": baseColor } as React.CSSProperties}
    >
      <span aria-hidden="true">
        {words.map((item, wIdx) => (
          <Fragment key={wIdx}>
            <span className="inline-block whitespace-nowrap">
              {item.graphemes.map((char, cIdx) => {
                const charIdx = runningIndex++;
                return (
                  <span
                    key={cIdx}
                    className="rainbow-pixel-char inline-block"
                    style={{ "--char-i": charIdx } as React.CSSProperties}
                  >
                    {char}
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
