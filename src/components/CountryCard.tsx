import { useState } from "react";

interface CountryCardProps {
  name: string;
  code: string;
}

export default function CountryCard({ name, code }: CountryCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className="country-card-wrapper"
      aria-label={flipped ? `${name}. Show flag` : "Reveal country name"}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <div className={`country-card-inner${flipped ? " flipped" : ""}`}>
        <div className="country-card-front" aria-hidden={flipped}>
          <img
            className="country-flag"
            src={`/flags/${code}.svg`}
            alt={`Flag of ${name}`}
          />
        </div>
        <div className="country-card-back" aria-hidden={!flipped}>
          <span className="country-name">{name}</span>
        </div>
      </div>
    </button>
  );
}
