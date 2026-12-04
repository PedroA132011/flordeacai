import { useEffect, useRef, useState, type FormEvent } from "react";
import { CreamPour, CupTopping, ToppingIcon, creamFinishes, toppings } from "./toppings";

function Flower({ size = 34 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <path key={r} transform={`rotate(${r} 24 24)`} d="M24 23C13 17 19 8 24 4c5 4 11 13 0 19Z" />
      ))}
      <circle cx="24" cy="24" r="3" />
    </svg>
  );
}
const links = [
  ["Início", "#inicio"],
  ["Cardápio", "#cardapio"],
  ["Adicionais", "#adicionais"],
  ["Sobre", "#essencia"],
  ["Contato", "#contato"],
] as const;
const products = [
  { name: "Pequeno", size: "300ML", price: 2000 },
  { name: "Médio", size: "400ML", price: 2200 },
  { name: "Grande", size: "500ML", price: 2500 },
];
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const formatPrice = (cents: number) => currency.format(cents / 100);
const whatsapp = "https://wa.me/5554992656446";
const instagram = "https://www.instagram.com/flordeacai2026/";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Paial%2C%20SC";
const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`;
function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5.1 17.4 4 21l3.8-1.1A9 9 0 1 0 5.1 17.4Z" />
      <path d="M9.5 8c-.9-.7-2.4.4-1.7 2.4a9 9 0 0 0 5.8 5.8c2 .7 3.1-.8 2.4-1.7l-1.9-1.1-1 1a5.9 5.9 0 0 1-3.5-3.5l1-1Z" />
    </svg>
  );
}
const checkoutInput =
  "min-h-11 w-full min-w-0 rounded-lg border border-[#9d70a7] bg-[#1b0d20] px-3 py-2 text-base";
function Photo({
  src,
  alt,
  className,
  loading = "lazy",
  fetchPriority,
}: {
  src: string;
  alt: string;
  className: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div
      className={`${className} grid place-items-center bg-[#311638] text-[#e3b4ed]`}
      role="img"
      aria-label={alt}
    >
      <Flower size={72} />
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
    />
  );
}
const introWords = ["MUITO SABOR", "CREMOSIDADE", "SEU MOMENTO AÇAÍ"];
const fragments = [
  [24, 32, 34],
  [71, 22, 22],
  [76, 58, 47],
  [29, 70, 28],
  [38, 24, 12],
  [64, 75, 15],
  [20, 54, 9],
  [81, 41, 14],
  [34, 61, 7],
  [66, 35, 10],
];
function Fruit({ berry = false }: { berry?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 44 44" width="100%" height="100%">
      {berry ? (
        <>
          <circle cx="22" cy="22" r="20" fill="#592865" />
          <circle cx="17" cy="15" r="9" fill="#8e5399" />
          <path d="m25 12 4 3 5-1-1 4 3 3-5 1-3 4-2-5-5-2 4-2Z" fill="#32133e" />
        </>
      ) : (
        <>
          <path d="M6 14C10 5 33 5 38 15c4 10-12 27-17 27S2 25 6 14Z" fill="#ed597d" />
          <path d="m10 8 10 3 3-8 3 8 9-1-7 7-6-3-7 3Z" fill="#8ba761" />
          <path
            d="m14 20 1 2m7-4 1 2m7 0-1 2m-10 5 1 2m6-2-1 2m-5 5 1 2"
            stroke="#ffe0a6"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
function Opening({ replay }: { replay: number }) {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const cupRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const hash = window.location.hash;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (!replay && (window.scrollY > 20 || (hash && hash !== "#inicio"))) return;
    try {
      if (!replay && sessionStorage.getItem("flor-opening-v2")) return;
    } catch {
      /* The opening still runs once on this mount. */
    }
    setEnabled(true);
    const stop = () => setEnabled(false);
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    events.forEach((event) => window.addEventListener(event, stop, { passive: true, once: true }));
    const deadline = window.setTimeout(stop, 7500);
    return () => {
      window.clearTimeout(deadline);
      events.forEach((event) => window.removeEventListener(event, stop));
    };
  }, [replay]);
  useEffect(() => {
    if (!enabled) return;
    const img = cupRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setReady(true);
      try {
        sessionStorage.setItem("flor-opening-v2", "seen");
      } catch {
        /* Storage is optional. */
      }
    }
  }, [enabled]);
  if (!enabled) return null;
  return (
    <div
      className={`opening ${ready ? "opening-ready" : ""}`}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === "opening-dissolve")
          setEnabled(false);
      }}
    >
      {introWords.map((word, index) => (
        <span
          className="opening-word"
          key={word}
          style={{ animationDelay: `${0.5 + index * 1.18}s` }}
        >
          {word}
        </span>
      ))}
      {fragments.map(([x, y, size], index) => (
        <span
          key={index}
          className={`opening-fragment ${index < 4 ? "opening-fruit" : ""}`}
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              "--drift-x": `${(x - 50) * 1.25}px`,
              "--drift-y": `${(y - 50) * 1.4}px`,
              animationDelay: `${0.36 + index * 0.047}s`,
            } as React.CSSProperties
          }
        >
          {index < 4 && <Fruit berry={index % 2 === 1} />}
        </span>
      ))}
      <div className="opening-cup">
        <img
          ref={cupRef}
          src={asset("opening-cup.webp")}
          alt=""
          onLoad={() => {
            setReady(true);
            try {
              sessionStorage.setItem("flor-opening-v2", "seen");
            } catch {
              /* Storage is optional. */
            }
          }}
          onError={() => setEnabled(false)}
        />
      </div>
    </div>
  );
}
export default function App() {
  const [menu, setMenu] = useState(false);
  const [openingReplay, setOpeningReplay] = useState(0);
  const [productIndex, setProductIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [fulfillment, setFulfillment] = useState("Entrega");
  const sizeInput = useRef<HTMLSelectElement>(null);
  const review = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!menu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menu]);
  const product = products[productIndex];
  const extras = toppings.reduce(
    (sum, group) =>
      sum + group.items.filter((item) => selected.includes(item)).length * group.price,
    0,
  );
  const total = formatPrice(product.price + extras);
  const groupedItems = toppings.map((group) => ({
    ...group,
    chosen: group.items
      .filter((item) => selected.includes(item))
      .map((item) => (group.price ? `${item} — ${formatPrice(group.price)}` : item)),
  }));
  function openWhatsApp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const message = [
      "*Pedido — Flor de Açaí*",
      "",
      `Cliente: ${value("name")}`,
      `Modalidade: ${fulfillment}`,
      ...(fulfillment === "Entrega" ? [`Endereço: ${value("address")}`] : []),
      `Observações: ${value("notes") || "Nenhuma"}`,
      "",
      `Tamanho: ${product.name} · ${product.size}`,
      `Preço inicial: ${formatPrice(product.price)}`,
      ...groupedItems.map(
        (group) =>
          `${group.name}: ${group.chosen.length ? `\n${group.chosen.map((item) => `• ${item}`).join("\n")}` : "Nenhum"}`,
      ),
      "",
      `*Total estimado do açaí: ${total}*`,
      ...(fulfillment === "Entrega" ? ["Taxa de entrega, se houver, a confirmar."] : []),
    ].join("\n");
    window.open(`${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }
  const brand = (
    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f9f2e0] p-1.5 ring-1 ring-[#e4b4ec]/30 sm:size-14">
      <img
        src={asset("logo.png")}
        alt=""
        className="h-full w-full object-contain"
        decoding="async"
      />
    </span>
  );
  return (
    <div className="overflow-clip">
      <Opening key={openingReplay} replay={openingReplay} />
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#170c1c]">
        <div className="wrap flex min-h-[76px] items-center justify-between gap-4">
          <a
            aria-label="Flor de Açaí — início"
            href="#inicio"
            className="flex items-center gap-2 text-[#e4b4ec]"
          >
            {brand}
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            {links.map(([name, href]) => (
              <a className="navlink" key={href} href={href}>
                {name}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#pedido" className="button order-button" onClick={() => setMenu(false)}>
              FAZER PEDIDO <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="min-h-11 min-w-11 text-sm lg:hidden"
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu(!menu)}
            >
              {menu ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>
        <nav
          id="mobile-nav"
          aria-label="Navegação móvel"
          className={`wrap pb-4 lg:hidden ${menu ? "grid" : "hidden"}`}
        >
          {links.map(([name, href]) => (
            <a key={href} className="navlink" href={href} onClick={() => setMenu(false)}>
              {name}
            </a>
          ))}
        </nav>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <section id="inicio" className="hero relative isolate flex items-center">
          <div className="hero-scene pointer-events-none absolute inset-0 -z-20">
            <Photo
              src={asset("hero.png")}
              alt="Copo Flor de Açaí com frutas e granola, cercado por flores roxas"
              className="hero-image absolute inset-0 h-full w-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="hero-shade absolute inset-0 -z-10" />
          <div
            className="hero-botanical pointer-events-none absolute hidden md:block"
            aria-hidden="true"
          >
            <Flower size={112} />
          </div>
          <div className="wrap hero-content">
            <p className="eyebrow">
              <span /> DA NATUREZA PARA VOCÊ
            </p>
            <h1 className="display mt-5">
              <span className="hero-line">
                <span>SEU MOMENTO</span>
              </span>{" "}
              <span className="hero-line">
                <em>MAIS CREMOSO</em>
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#f0dff1]">
              Um sabor especial em cada colherada.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a className="button" href="#cardapio">
                CONHECER CARDÁPIO <span aria-hidden="true">↓</span>
              </a>
              <button
                type="button"
                className="button outline replay-opening"
                onClick={() => setOpeningReplay((value) => value + 1)}
              >
                <span aria-hidden="true">▷</span> Ver abertura
              </button>
            </div>
          </div>
        </section>
        <div className="bg-[#391846] py-4 text-[#f1d7f5]">
          <div className="wrap flex flex-wrap items-center justify-center gap-x-8 gap-y-2 sm:justify-between">
            {["AÇAÍ CREMOSO", "FRUTAS FRESCAS", "DO SEU JEITO"].map((text) => (
              <div
                key={text}
                className="flex items-center gap-3 text-xs font-semibold tracking-[.17em]"
              >
                <Flower size={22} />
                {text}
              </div>
            ))}
          </div>
        </div>
        <section
          id="essencia"
          className="wrap grid items-center gap-9 py-18 md:grid-cols-2 md:gap-16 md:py-24"
        >
          <span className="chapter-word" aria-hidden="true">
            FRUTAS
          </span>
          <span className="chapter-fruit chapter-fruit-back" aria-hidden="true">
            <Fruit berry />
          </span>
          <span className="chapter-fruit chapter-fruit-front" aria-hidden="true">
            <Fruit />
          </span>
          <div className="essence-frame overflow-hidden rounded-3xl">
            <Photo
              src={asset("essencia.png")}
              alt="Frutos de açaí com uma orquídea roxa e folhas verdes"
              className="essence-photo aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">
              <span /> SOBRE A FLOR DE AÇAÍ
            </p>
            <h2 className="section-title mt-4">
              MAIS QUE AÇAÍ,
              <br /> <em>UMA EXPERIÊNCIA</em>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-[#dfcce3]">
              Em Paial, Santa Catarina, a Flor de Açaí prepara cada copinho com carinho. Combinamos
              açaí cremoso, frutas frescas e acompanhamentos selecionados para que você monte um
              copo do seu jeito, sem abrir mão do sabor e da qualidade.
            </p>
            <a
              className="navlink mt-4 text-[#edcf86]"
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Paial – SC{" "}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
          </div>
        </section>
        <section id="cardapio" className="chapter-light bg-[#f8f2f9] py-16 text-[#2d1535] md:py-24">
          <div className="wrap">
            <span className="chapter-word" aria-hidden="true">
              AÇAÍ
            </span>
            <div className="text-center">
              <div className="mx-auto flex w-fit items-center gap-3 text-[#713e7e]">
                <span className="h-px w-8 bg-current" />
                <Flower size={32} />
                <span className="h-px w-8 bg-current" />
              </div>
              <h2 className="section-title mt-4">NOSSO CARDÁPIO</h2>
              <p className="mt-4 text-lg text-[#614767]">Escolha seu tamanho e aproveite!</p>
            </div>
            <div className="mx-auto mt-10 grid max-w-md gap-6 md:max-w-none md:grid-cols-3">
              {products.map((item, index) => (
                <article
                  key={item.name}
                  className="menu-card overflow-hidden rounded-3xl border border-[#e5d6ea] bg-white shadow-[0_10px_30px_#39184612]"
                >
                  <div
                    className="menu-frame relative aspect-[3/4] overflow-hidden bg-[#ece0f2]"
                    style={{ "--cup-offset": `${-100 * index}%` } as React.CSSProperties}
                  >
                    <Photo
                      src={asset("cardapio.png")}
                      alt={`Copo de açaí ${item.name.toLowerCase()} com frutas e granola`}
                      className="menu-photo"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="section-title menu-name uppercase">{item.name}</h3>
                      <span className="rounded-full bg-[#f0e4f3] px-3 py-1 text-sm font-bold">
                        {item.size}
                      </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold">{formatPrice(item.price)}</p>
                    <a
                      href="#pedido"
                      aria-label={`Escolher açaí ${item.name.toLowerCase()}, ${item.size}`}
                      className="button menu-button mt-5 w-full justify-between"
                      onClick={() => {
                        setProductIndex(index);
                        sizeInput.current?.focus({ preventScroll: true });
                      }}
                    >
                      ESCOLHER <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="pedido" className="wrap py-16 md:py-24">
          <span className="chapter-word" aria-hidden="true">
            TOPPINGS
          </span>
          <p className="eyebrow">
            <span /> DO SEU JEITO
          </p>
          <h2 className="section-title mt-4">
            MONTE O SEU <em>AÇAÍ</em>
          </h2>
          <p className="mt-4 text-[#dfcce3]">
            Escolha seu tamanho e marque os ingredientes que quiser. Acompanhamentos e frutas não
            têm custo extra.
          </p>
          <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
            <div className="grid gap-6 rounded-3xl border border-[#684071] bg-[#2c1533] p-4 sm:p-7">
              <label className="grid gap-2 text-sm font-semibold">
                Tamanho
                <select
                  ref={sizeInput}
                  value={productIndex}
                  onChange={(e) => setProductIndex(Number(e.target.value))}
                >
                  {products.map((item, index) => (
                    <option key={item.size} value={index}>
                      {item.name} · {item.size} · {formatPrice(item.price)}
                    </option>
                  ))}
                </select>
              </label>
              {toppings.map((group) => (
                <fieldset
                  id={group.price ? "adicionais" : undefined}
                  key={group.name}
                  className="min-w-0 border-t border-[#684071] pt-3"
                >
                  <legend className="pr-3 text-sm font-bold tracking-wide uppercase">
                    {group.name}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <label
                        key={item}
                        className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-[#9d70a7] px-3 py-2 text-sm has-checked:border-[#f0d489] has-checked:bg-[#472251]"
                      >
                        <input
                          className="size-4 shrink-0 accent-[#f0d489]"
                          type="checkbox"
                          checked={selected.includes(item)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setSelected((current) =>
                              checked
                                ? [...current, item]
                                : current.filter((value) => value !== item),
                            );
                          }}
                        />
                        <ToppingIcon name={item} />
                        <span>{item}</span>
                        {group.price > 0 && (
                          <span className="ml-auto shrink-0 text-[#f0d489]">
                            + {formatPrice(group.price)}
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
            <aside className="contents lg:sticky lg:top-24 lg:block lg:overflow-hidden lg:rounded-3xl lg:border lg:border-[#684071] lg:bg-[#2c1533]">
              <figure className="sticky top-20 z-10 order-first grid justify-items-center rounded-2xl border border-[#684071] bg-[radial-gradient(ellipse_at_center,#61396d,#32173b)] p-2 lg:static lg:rounded-none lg:border-0 lg:p-4">
                <svg viewBox="0 -38 240 228" className="h-32 w-full lg:h-56" aria-hidden="true">
                  <defs>
                    <linearGradient id="cup-fill">
                      <stop stopColor="#211022" />
                      <stop offset=".48" stopColor="#562961" />
                      <stop offset="1" stopColor="#29122e" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="120" cy="170" rx="75" ry="10" fill="#211022" opacity=".55" />
                  <g
                    transform={`translate(120 165) scale(${[0.82, 0.91, 1][productIndex]}) translate(-120 -165)`}
                  >
                    <path
                      d="M52 66 L66 151 Q70 166 120 166 Q170 166 174 151 L188 66Z"
                      fill="url(#cup-fill)"
                      stroke="#996ca2"
                    />
                    <ellipse
                      cx="120"
                      cy="65"
                      rx="68"
                      ry="23"
                      fill="#38153f"
                      stroke="#d6aadf"
                      strokeWidth="3"
                    />
                    <path
                      d="M60 63 Q80 38 105 44 Q122 20 143 42 Q170 39 180 63 Q146 88 60 63Z"
                      fill="#713279"
                    />
                    {toppings
                      .filter((group) => !group.price)
                      .flatMap((group) => group.items)
                      .map(
                        (item) => selected.includes(item) && <CupTopping key={item} name={item} />,
                      )}
                    {toppings[2].items.map(
                      (item, index) =>
                        selected.includes(item) && (
                          <CreamPour key={item} finish={creamFinishes[index]} />
                        ),
                    )}
                    <image
                      href={asset("logo-light.png")}
                      x="91"
                      y="92"
                      width="58"
                      height="61"
                      opacity="0.92"
                    />
                  </g>
                </svg>
                <figcaption className="text-sm font-medium text-[#f0dff1]">
                  Prévia ilustrativa · {product.size}
                </figcaption>
              </figure>
              <div className="grid gap-4 rounded-3xl border border-[#684071] bg-[#2c1533] p-5 sm:p-7 lg:rounded-none lg:border-0">
                <h3 className="font-serif text-2xl">Resumo do pedido</h3>
                <dl className="grid gap-2 text-sm text-[#f0dff1]">
                  <div className="flex justify-between gap-2">
                    <dt>
                      {product.name} · {product.size}
                    </dt>
                    <dd>{formatPrice(product.price)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Adicionais pagos</dt>
                    <dd>{formatPrice(extras)}</dd>
                  </div>
                </dl>
                <p className="text-sm text-[#f0dff1]">
                  {selected.length ? selected.join(", ") : "Nenhum ingrediente selecionado."}
                </p>
                <p
                  aria-live="polite"
                  className="flex justify-between gap-2 border-t border-[#684071] pt-4 font-bold"
                >
                  Total <span className="text-xl text-[#f0d489]">{total}</span>
                </p>
                <button
                  type="button"
                  className="button w-full"
                  onClick={() => review.current?.showModal()}
                >
                  FINALIZAR PEDIDO <span aria-hidden="true">↗</span>
                </button>
              </div>
            </aside>
          </div>
          <dialog
            ref={review}
            aria-labelledby="review-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) review.current?.close();
            }}
            className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-[#9d70a7] bg-[#2c1533] p-4 text-[#fff7fc] backdrop:bg-black/70 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 id="review-title" className="font-serif text-2xl">
                Revise seu pedido
              </h3>
              <button
                type="button"
                autoFocus
                className="button outline"
                onClick={() => review.current?.close()}
              >
                Voltar
              </button>
            </div>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <dl className="grid content-start gap-3 rounded-xl border border-[#684071] bg-[#24112c] p-4 text-sm">
                <div>
                  <dt className="font-bold">Tamanho e volume</dt>
                  <dd>
                    {product.name} · {product.size}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold">Preço inicial</dt>
                  <dd>{formatPrice(product.price)}</dd>
                </div>
                {groupedItems.map((group) => (
                  <div key={group.name}>
                    <dt className="font-bold">{group.name}</dt>
                    <dd>
                      {group.chosen.length ? (
                        <ul>
                          {group.chosen.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        "Nenhum"
                      )}
                    </dd>
                  </div>
                ))}
                <div className="flex flex-wrap justify-between gap-2 border-t border-[#684071] pt-3 font-bold text-[#f0d489]">
                  <dt>Total estimado</dt>
                  <dd>{total}</dd>
                </div>
              </dl>
              <form className="grid content-start gap-3" onSubmit={openWhatsApp}>
                <label className="grid gap-1 text-sm font-semibold">
                  Nome do cliente
                  <input
                    className={checkoutInput}
                    name="name"
                    autoComplete="name"
                    required
                    pattern={String.raw`.*\S.*`}
                    maxLength={100}
                  />
                </label>
                <fieldset>
                  <legend className="mb-1 text-sm font-semibold">Como você quer receber?</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {["Entrega", "Retirada"].map((option) => (
                      <label
                        key={option}
                        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#9d70a7] px-2 text-sm has-checked:border-[#f0d489] has-checked:bg-[#472251]"
                      >
                        <input
                          type="radio"
                          name="fulfillment"
                          value={option}
                          checked={fulfillment === option}
                          onChange={() => setFulfillment(option)}
                          className="accent-[#f0d489]"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label
                  hidden={fulfillment !== "Entrega"}
                  className={
                    fulfillment === "Entrega" ? "grid gap-1 text-sm font-semibold" : "hidden"
                  }
                >
                  Endereço de entrega
                  <input
                    className={checkoutInput}
                    name="address"
                    autoComplete="street-address"
                    placeholder="Rua, número, bairro e cidade"
                    required={fulfillment === "Entrega"}
                    disabled={fulfillment !== "Entrega"}
                    pattern={String.raw`.*\S.*`}
                    maxLength={250}
                  />
                </label>
                <label className="grid gap-1 text-sm font-semibold">
                  Observações (opcional)
                  <textarea className={checkoutInput} name="notes" rows={2} maxLength={300} />
                </label>
                <p className="text-sm text-[#f0dff1]">
                  {fulfillment === "Entrega"
                    ? "Taxa e prazo de entrega, se aplicáveis, serão confirmados pela loja."
                    : "Confirme o local e o horário da retirada com a loja."}{" "}
                  Revise e envie a mensagem no WhatsApp.
                </p>
                <button type="submit" className="button w-full">
                  PEDIR PELO WHATSAPP <span aria-hidden="true">↗</span>
                </button>
              </form>
            </div>
          </dialog>
        </section>
        <section id="entrega" className="border-y border-[#684071] bg-[#391846] py-14 md:py-20">
          <div className="wrap flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <div className="grid size-28 shrink-0 place-items-center rounded-full border border-[#9d70a7] bg-[#2c1533] text-[#f0d489]">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 64"
                className="size-16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="14" cy="49" r="8" />
                <circle cx="50" cy="49" r="8" />
                <path d="M14 49l9-15h13l6 15H26m24 0-8-20h-7M8 32h13v10H8z" />
                <circle cx="34" cy="13" r="5" />
                <path d="m35 20-9 8 7 6m1-11 7 5h6M4 20h15m-12 6h10" />
              </svg>
            </div>
            <div>
              <p className="eyebrow">
                <span /> ENTREGA E RETIRADA
              </p>
              <h2 className="section-title mt-3">
                SEU AÇAÍ CHEGA <em>ATÉ VOCÊ</em>
              </h2>
              <p className="mt-4 text-[#f0dff1]">
                Escolha receber em casa ou retirar na loja. Combine os detalhes pelo WhatsApp.
              </p>
              <a className="button mt-5" href="#pedido">
                MONTE O SEU AÇAÍ <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
        <section
          id="instagram"
          className="chapter-light bg-[#f8f2f9] py-16 text-[#2d1535] md:py-24"
        >
          <div className="wrap">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow social-eyebrow">
                  <span /> INSTAGRAM
                </p>
                <h2 className="section-title mt-4">
                  SIGA NOSSA <em>DOÇURA</em>
                </h2>
                <p className="mt-3 text-[#614767]">@flordeacai2026</p>
              </div>
              <a
                className="button menu-button shrink-0"
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                SEGUIR NO INSTAGRAM <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer id="contato" className="border-t border-white/10 bg-[#100813]">
        <div className="wrap flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              aria-label="Flor de Açaí — início"
              href="#inicio"
              className="flex min-h-11 w-fit items-center gap-2 text-[#e4b4ec]"
            >
              {brand}
            </a>
            <p className="mt-1 text-xs text-[#dfcce3]">
              Açaí cremoso, frutas frescas e carinho em cada copinho.
            </p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <ul className="flex flex-wrap gap-x-4">
              {links.map(([name, href]) => (
                <li key={href}>
                  <a className="navlink" href={href}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-4 text-[#f0d489]">
            <li>
              <a className="navlink" href={instagram} target="_blank" rel="noopener noreferrer">
                @flordeacai2026 ↗
              </a>
            </li>
            <li>
              <a className="navlink" href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
            </li>
            <li>
              <a className="navlink" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                Paial – SC ↗
              </a>
            </li>
          </ul>
        </div>
        <div className="wrap border-t border-white/10 py-3.5 pr-16 text-xs text-[#dfcce3] sm:pr-0">
          © {new Date().getFullYear()} Flor de Açaí
        </div>
      </footer>
      <a
        className="floating-whatsapp fixed z-30 grid size-14 place-items-center rounded-full border border-[#d6fae4] bg-[#137344] text-white shadow-lg"
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Flor de Açaí pelo WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
