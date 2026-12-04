export type ToppingGroup = {
  name: string;
  price: number;
  items: readonly string[];
};

export const toppings: readonly ToppingGroup[] = [
  {
    name: "Acompanhamentos",
    price: 0,
    items: ["Leite condensado", "Leite em pó", "Granola", "Sucrilhos", "Paçoca", "Amendoim"],
  },
  {
    name: "Frutas",
    price: 0,
    items: ["Morango", "Banana", "Manga", "Abacaxi"],
  },
  {
    name: "Adicionais",
    price: 300,
    items: ["Creme de Avelã", "Creme de Morango", "Creme de Ninho"],
  },
];

export const creamFinishes = [
  { x: 92, y: 57, color: "#9c5840", dark: "#512821", shine: "#dd9c73" },
  { x: 120, y: 50, color: "#e56e99", dark: "#a74069", shine: "#ffb6cc" },
  { x: 148, y: 59, color: "#f4dea7", dark: "#bd985c", shine: "#fff6d8" },
] as const;

const cupPositions: Record<string, { x: number; y: number }> = {
  "Leite condensado": { x: 118, y: 49 },
  "Leite em pó": { x: 92, y: 45 },
  Granola: { x: 146, y: 47 },
  Sucrilhos: { x: 78, y: 58 },
  Paçoca: { x: 120, y: 63 },
  Amendoim: { x: 162, y: 57 },
  Morango: { x: 84, y: 42 },
  Banana: { x: 112, y: 36 },
  Manga: { x: 138, y: 38 },
  Abacaxi: { x: 158, y: 46 },
};

function IngredientShape({ name, animated }: { name: string; animated: boolean }) {
  const drop = (delay = "") =>
    animated ? `ingredient-piece${delay ? ` ${delay}` : ""}` : undefined;

  switch (name) {
    case "Morango":
      return (
        <g className={drop()}>
          <path
            d="M0 12C-7.5 8.5-11 0-9-6C-7-10 7-10 9-6C11 0 7.5 8.5 0 12Z"
            fill="#ef3b5b"
            stroke="#b81d3a"
            strokeWidth="1"
          />
          <path
            d="M-5-3.5Q-5.5 2-2 6.5"
            fill="none"
            stroke="#ff8da1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M-7.5-7L-3-11L0-8L3-11L7.5-7L3.5-4.5L0-6.5L-3.5-4.5Z"
            fill="#74a842"
            stroke="#4e7828"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <path d="M0-7.5V-12" stroke="#537d2b" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="-4" cy="-1" r="0.85" fill="#ffe39f" />
          <circle cx="3.5" cy="-2" r="0.85" fill="#ffe39f" />
          <circle cx="0" cy="2" r="0.85" fill="#ffe39f" />
          <circle cx="-3" cy="5.5" r="0.85" fill="#ffe39f" />
          <circle cx="3.5" cy="4.5" r="0.85" fill="#ffe39f" />
        </g>
      );

    case "Banana":
      return (
        <>
          <g className={drop()} transform="translate(-4 -2) rotate(-14)">
            <ellipse
              cx="0"
              cy="0"
              rx="7.5"
              ry="6"
              fill="#f0ca5c"
              stroke="#c89e35"
              strokeWidth="0.9"
            />
            <ellipse cx="0" cy="0" rx="5.5" ry="4.2" fill="#fff7d6" />
            <circle cx="-1.5" cy="-0.8" r="0.6" fill="#c9a552" />
            <circle cx="1.6" cy="-0.5" r="0.6" fill="#c9a552" />
            <circle cx="0" cy="1.5" r="0.6" fill="#c9a552" />
          </g>
          <g className={drop("ingredient-piece-d1")} transform="translate(5 3) rotate(12)">
            <ellipse
              cx="0"
              cy="0"
              rx="7.5"
              ry="6"
              fill="#f5d572"
              stroke="#c89e35"
              strokeWidth="0.9"
            />
            <ellipse cx="0" cy="0" rx="5.5" ry="4.2" fill="#fffbe6" />
            <circle cx="-1.5" cy="-0.8" r="0.6" fill="#c9a552" />
            <circle cx="1.6" cy="-0.5" r="0.6" fill="#c9a552" />
            <circle cx="0" cy="1.5" r="0.6" fill="#c9a552" />
          </g>
        </>
      );

    case "Manga":
      return (
        <>
          <g className={drop()}>
            <path
              d="M-9-2L0-9L9-3L0 4Z"
              fill="#ffbe3b"
              stroke="#d97706"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path
              d="M-9-2L0 4L0 10L-9 4Z"
              fill="#ff981a"
              stroke="#d97706"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <path
              d="M0 4L9-3L9 3L0 10Z"
              fill="#ea7600"
              stroke="#c25e00"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
          </g>
          <g
            className={drop("ingredient-piece-d1")}
            transform="translate(6 5) scale(0.62) rotate(22)"
          >
            <path
              d="M-8-2L0-8L8-2L0 4Z"
              fill="#ffd15c"
              stroke="#d97706"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M-8-2L0 4L0 9L-8 3Z"
              fill="#ff9f1c"
              stroke="#d97706"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d="M0 4L8-2L8 3L0 9Z"
              fill="#e67a00"
              stroke="#c25e00"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </g>
        </>
      );

    case "Abacaxi":
      return (
        <>
          <g className={drop()}>
            <path d="M-2-8L0-13L3-8Z" fill="#77ad3f" stroke="#4f7c23" strokeWidth="0.7" />
            <path
              d="M-9 6L0-9L10 5Q0 10-9 6Z"
              fill="#f9d423"
              stroke="#cf9200"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M-4 1L3-3M-6 5L5-1M-2 7L7 2"
              stroke="#d49500"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path d="M-4 5L2 6M-2 0L4 1" stroke="#fff3a8" strokeWidth="1" strokeLinecap="round" />
          </g>
          <g className={drop("ingredient-piece-d1")} transform="translate(7 5) rotate(18)">
            <rect
              x="-4"
              y="-3"
              width="7"
              height="6"
              rx="1.5"
              fill="#ffe047"
              stroke="#cf9200"
              strokeWidth="0.8"
            />
          </g>
        </>
      );

    case "Granola":
      return (
        <>
          <g className={drop()} transform="translate(-5 1) rotate(-18)">
            <path
              d="M-6-2C-5-6 3-6 6-2C7 2 2 5-3 4C-6 3-7 0-6-2Z"
              fill="#c98942"
              stroke="#8b5422"
              strokeWidth="0.9"
            />
            <circle cx="-1" cy="-1" r="1.4" fill="#e9bc74" />
            <circle cx="2.5" cy="1" r="1.1" fill="#fff0c7" />
          </g>
          <g className={drop("ingredient-piece-d1")} transform="translate(5 -3) rotate(24)">
            <ellipse
              cx="0"
              cy="0"
              rx="5.5"
              ry="3.6"
              fill="#dca158"
              stroke="#8b5422"
              strokeWidth="0.9"
            />
            <circle cx="-1.5" cy="0" r="1.1" fill="#8b5422" />
          </g>
          <g className={drop("ingredient-piece-d2")} transform="translate(3 5) rotate(-8)">
            <ellipse
              cx="0"
              cy="0"
              rx="4.5"
              ry="2.8"
              fill="#b77734"
              stroke="#7c4719"
              strokeWidth="0.8"
            />
            <circle cx="1.2" cy="-0.4" r="1" fill="#f3cb85" />
          </g>
        </>
      );

    case "Sucrilhos":
      return (
        <>
          <g className={drop()} transform="translate(-5 1) rotate(-22)">
            <path
              d="M-6 0Q-2-6 5-3Q8 1 2 5Q-4 6-6 0Z"
              fill="#f6c945"
              stroke="#c98a12"
              strokeWidth="0.9"
            />
            <path
              d="M-3 0Q0-3 3-1"
              fill="none"
              stroke="#fff2a6"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
          <g className={drop("ingredient-piece-d1")} transform="translate(4 -3) rotate(16)">
            <path
              d="M-5-1Q0-6 6-2Q7 3 1 5Q-4 4-5-1Z"
              fill="#ffd966"
              stroke="#c98a12"
              strokeWidth="0.9"
            />
          </g>
          <g className={drop("ingredient-piece-d2")} transform="translate(3 5) rotate(-10)">
            <path
              d="M-5 0Q0-4 5-1Q6 3 0 4Q-4 4-5 0Z"
              fill="#eab32a"
              stroke="#b5790d"
              strokeWidth="0.9"
            />
          </g>
        </>
      );

    case "Paçoca":
      return (
        <>
          <g className={drop()} transform="translate(-2 0) rotate(-12)">
            <rect
              x="-7"
              y="-5.5"
              width="13"
              height="10"
              rx="2.5"
              fill="#c88b4b"
              stroke="#8f5925"
              strokeWidth="0.9"
            />
            <ellipse cx="-0.5" cy="-4.5" rx="6" ry="2" fill="#e0ab6f" />
            <circle cx="-3" cy="0" r="0.8" fill="#8f5925" />
            <circle cx="2" cy="1.5" r="0.8" fill="#8f5925" />
            <circle cx="0" cy="-1.5" r="0.7" fill="#f1c896" />
          </g>
          <g className={drop("ingredient-piece-d1")}>
            <circle cx="7" cy="4" r="2.1" fill="#d39655" stroke="#8f5925" strokeWidth="0.6" />
            <circle cx="-8" cy="6" r="1.6" fill="#c88b4b" />
          </g>
          <g className={drop("ingredient-piece-d2")}>
            <circle cx="4" cy="7.5" r="1.4" fill="#e0ab6f" />
            <circle cx="8" cy="-2" r="1.3" fill="#b77a3c" />
          </g>
        </>
      );

    case "Amendoim":
      return (
        <>
          <g className={drop()} transform="translate(-5 2) rotate(-25)">
            <ellipse
              cx="0"
              cy="0"
              rx="5.5"
              ry="3.3"
              fill="#d99f59"
              stroke="#8f5924"
              strokeWidth="0.9"
            />
            <path d="M-4 0H4" stroke="#996026" strokeWidth="0.9" strokeLinecap="round" />
            <path d="M-2.5-1.4H2.5" stroke="#f5cf97" strokeWidth="0.9" strokeLinecap="round" />
          </g>
          <g className={drop("ingredient-piece-d1")} transform="translate(5 -2) rotate(22)">
            <ellipse
              cx="0"
              cy="0"
              rx="5.5"
              ry="3.3"
              fill="#e3ad68"
              stroke="#8f5924"
              strokeWidth="0.9"
            />
            <path d="M-4 0H4" stroke="#996026" strokeWidth="0.9" strokeLinecap="round" />
          </g>
          <g className={drop("ingredient-piece-d2")} transform="translate(3 6) rotate(-5)">
            <ellipse
              cx="0"
              cy="0"
              rx="4.8"
              ry="2.9"
              fill="#c98c46"
              stroke="#8f5924"
              strokeWidth="0.9"
            />
            <path d="M-3.5 0H3.5" stroke="#8f5924" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        </>
      );

    case "Leite em pó":
      return (
        <>
          <g className={drop()}>
            <path
              d="M-11 6Q-7-3 0-2Q7-4 11 6Q0 9-11 6Z"
              fill="#fff9ec"
              stroke="#dfd0b0"
              strokeWidth="0.9"
            />
            <path
              d="M-6 3Q0 0 6 3"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
          <g className={drop("ingredient-piece-d1")}>
            <circle cx="-5" cy="-5" r="1.5" fill="#fffaf0" />
            <circle cx="4" cy="-6" r="1.3" fill="#fffaf0" />
            <circle cx="0" cy="-8" r="1.2" fill="#f4e6c8" />
          </g>
          <g className={drop("ingredient-piece-d2")}>
            <circle cx="-8" cy="-1" r="1.2" fill="#f7ebd2" />
            <circle cx="8" cy="-2" r="1.4" fill="#fffaf0" />
          </g>
        </>
      );

    case "Leite condensado":
      return (
        <g>
          <path
            d="M-9 5Q-4-1 1 3T9 2"
            fill="none"
            stroke="#d9bf82"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M-9 5Q-4-1 1 3T9 2"
            fill="none"
            stroke="#fff6db"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M0-10C2-6 4-4 4-2A4 4 0 1 1-4-2C-4-4-2-6 0-10Z"
            fill="#fff6db"
            stroke="#d9bf82"
            strokeWidth="0.8"
          />
        </g>
      );

    default:
      return null;
  }
}

export function ToppingIcon({ name }: { name: string }) {
  const creamIndex = toppings[2].items.indexOf(name);
  if (creamIndex >= 0) {
    const finish = creamFinishes[creamIndex];
    return (
      <svg viewBox="-15 -15 30 30" className="size-6 shrink-0" aria-hidden="true">
        <path
          d="M-9 3Q-4-4 1 1T9 0"
          fill="none"
          stroke={finish.dark}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M-9 3Q-4-4 1 1T9 0"
          fill="none"
          stroke={finish.color}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M-7 2Q-4-2 1 1T8 0"
          fill="none"
          stroke={finish.shine}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="-15 -15 30 30" className="size-6 shrink-0" aria-hidden="true">
      <IngredientShape name={name} animated={false} />
    </svg>
  );
}

export function CupTopping({ name }: { name: string }) {
  const pos = cupPositions[name];
  if (!pos) return null;

  if (name === "Leite condensado") {
    const ribbon = "M-22 4Q-13-4-4 2T12 1Q22-3 22 2Q21 7 8 7Q-8 6-16 10";
    const stream = "M2-62C8-47-3-37 1-24S-3-8 0 3";
    return (
      <g transform={`translate(${pos.x} ${pos.y})`} fill="none" strokeLinecap="round">
        <g className="cream-settle">
          <path d={ribbon} stroke="#d4b878" strokeWidth="8.5" />
          <path d={ribbon} stroke="#fff4d2" strokeWidth="5.8" />
          <path d="M-19 3Q-12-1-4 2T12 1Q18-1 20 1" stroke="#ffffff" strokeWidth="1.5" />
        </g>
        <g className="cream-stream">
          <path d={stream} stroke="#d4b878" strokeWidth="6" />
          <path d={stream} stroke="#fff4d2" strokeWidth="4.2" />
          <path d={stream} stroke="#ffffff" strokeWidth="1.2" transform="translate(-1 0)" />
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${pos.x} ${pos.y})`}>
      <IngredientShape name={name} animated />
    </g>
  );
}

export function CreamPour({ finish }: { finish: (typeof creamFinishes)[number] }) {
  const ribbon = "M-19 5Q-13-2-5 2T9 2Q18-2 18 3Q18 8 7 8Q-7 7-13 11";
  const stream = "M3-54C9-41-3-33 1-22S-3-8 0 4";
  return (
    <g transform={`translate(${finish.x} ${finish.y})`} fill="none" strokeLinecap="round">
      <g className="cream-settle">
        <path d={ribbon} stroke={finish.dark} strokeWidth="10" />
        <path d={ribbon} stroke={finish.color} strokeWidth="7" />
        <path d="M-17 4Q-12 0-5 2T9 2Q14 0 16 2" stroke={finish.shine} strokeWidth="1.7" />
      </g>
      <g className="cream-stream">
        <path d={stream} stroke={finish.dark} strokeWidth="7" />
        <path d={stream} stroke={finish.color} strokeWidth="5" />
        <path d={stream} stroke={finish.shine} strokeWidth="1.4" transform="translate(-1 0)" />
      </g>
    </g>
  );
}
