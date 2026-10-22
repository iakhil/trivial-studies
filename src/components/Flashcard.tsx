import { useState } from "react";

interface FlashcardProps {
  frontLabel: string;
  frontValue: string;
  backLabel: string;
  backValue: string;
  wrapperClassName?: string;
}

export default function Flashcard({
  frontLabel,
  frontValue,
  backLabel,
  backValue,
  wrapperClassName,
}: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);
  const wrapperClasses = `country-card-wrapper fact-card-wrapper${
    wrapperClassName ? ` ${wrapperClassName}` : ""
  }`;

  return (
    <button
      type="button"
      className={wrapperClasses}
      aria-label={
        flipped
          ? `${backLabel}: ${backValue} Activate to show ${frontLabel.toLowerCase()}.`
          : `${frontLabel}: ${frontValue} Activate to show ${backLabel.toLowerCase()}.`
      }
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <div className={`country-card-inner${flipped ? " flipped" : ""}`}>
        <div
          className="country-card-front fact-card-front"
          aria-hidden={flipped}
        >
          <span className="fact-card-label">{frontLabel}</span>
          <span className="fact-card-country">{frontValue}</span>
          <span className="flashcard-hint">Flip to discover ↗</span>
        </div>
        <div
          className="country-card-back fact-card-back"
          aria-hidden={!flipped}
        >
          <span className="fact-card-label">{backLabel}</span>
          <span className="fact-card-value">{backValue}</span>
          <span className="flashcard-hint">
            ↶ Back to {frontLabel.toLowerCase()}
          </span>
        </div>
      </div>
    </button>
  );
}
