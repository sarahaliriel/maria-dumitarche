import { Heading } from "./editorial";

export function Impact() {
  return (
    <section className="impact">
      <div className="cloud-edge" aria-hidden="true" />
      <div className="shell split impact-inner">
        <div>
          <Heading
            label="IMPACTO SOCIAL"
            title="Histórias que atravessam fronteiras."
            text="Do acolhimento em São Paulo ao trabalho de orientação na Europa, a informação aproxima pessoas de novas oportunidades."
          />
          <div className="impact-since">
            <strong>2014</strong>
            <span>O início em São Paulo</span>
          </div>
        </div>
        <svg
          className="globe"
          viewBox="0 0 550 390"
          role="img"
          aria-label="Globo estilizado com rota entre Brasil, Portugal e Espanha"
        >
          <defs>
            <pattern
              id="globe-dots"
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.3" fill="#29241d" />
            </pattern>
          </defs>
          <g fill="none" stroke="currentColor" opacity=".5">
            <circle cx="282" cy="193" r="164" />
            <ellipse cx="282" cy="193" rx="104" ry="164" />
            <ellipse cx="282" cy="193" rx="48" ry="164" />
            <ellipse cx="282" cy="193" rx="164" ry="100" />
            <ellipse cx="282" cy="193" rx="164" ry="51" />
            <path d="M118 193h328M282 29v328" />
          </g>
          <path
            fill="url(#globe-dots)"
            d="M128 129l18-27 32-25 28 3 32-14 25 21-18 26-29 14-18 29 18 22-13 8-24-13-16-26-25 1z M204 191l23-2 24 13 30 15 6 22-18 25-15 17-18 43-15-15 1-38-13-28-15-23z M315 116l18-26 22 3 18-12 32 23 17 15-28 14-28-3-13 20-28-1-14-14z M317 151l41-14 18 18 28 14-10 28-21 24-10 39-24-14-9-42-22-26z"
          />
          <path
            className="globe-route"
            d="M253 267 Q233 140 339 137 Q350 117 365 121"
            fill="none"
            stroke="#306BAD"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          <g fill="#306BAD" stroke="#fffdfb" strokeWidth="2">
            <circle cx="253" cy="267" r="7" />
            <circle cx="339" cy="137" r="7" />
            <circle cx="365" cy="121" r="7" />
          </g>
          <g fill="#24201b" fontSize="14" fontWeight="700">
            <text x="190" y="291">
              BRASIL
            </text>
            <text x="253" y="129">
              PORTUGAL
            </text>
            <text x="376" y="115">
              ESPANHA
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
