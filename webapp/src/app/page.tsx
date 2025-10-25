"use client";

import { useMemo, useState } from "react";

const grazingInsights = [
  {
    label: "Hydration Gain",
    value: "27%",
    detail: "Morning dew trapped in savanna grass adds unexpected hydration.",
  },
  {
    label: "Fiber Surge",
    value: "18g",
    detail: "A single grazing cycle outpaces the fiber from typical prey organs.",
  },
  {
    label: "Heat Relief",
    value: "-3.4°C",
    detail: "Chewing grass lowers core temp as the lion rests in the shade.",
  },
];

const timeline = [
  {
    time: "01:05",
    title: "Curiosity",
    description:
      "A midday lull pushes the lion to sniff at the damp patch near the river bank.",
  },
  {
    time: "01:12",
    title: "First Bite",
    description:
      "Gentle nibbling starts with the sweeter Aristida tufts, leveraging a feline palate.",
  },
  {
    time: "01:17",
    title: "Chewing Rhythm",
    description:
      "Molar grinding replaces tearing. Jaw muscles relax, the mane lifts in the breeze.",
  },
  {
    time: "01:24",
    title: "Digestive Pause",
    description:
      "Ruminant-style patience fails; fermentation is limited, but the lion savors the calm.",
  },
];

const nutrientBands = [
  { label: "Moisture", percent: 55, tone: "from-emerald-200 to-emerald-500" },
  { label: "Micronutrients", percent: 22, tone: "from-lime-200 to-lime-500" },
  { label: "Energy Return", percent: 8, tone: "from-amber-200 to-amber-500" },
  { label: "Digestive Cost", percent: 15, tone: "from-rose-200 to-rose-500" },
];

const grassPalette = [
  "#A7F3D0",
  "#6EE7B7",
  "#34D399",
  "#059669",
  "#065F46",
  "#022C22",
];

function LionGlyph() {
  return (
    <svg
      viewBox="0 0 440 320"
      className="h-auto w-full max-w-[420px] drop-shadow-2xl"
    >
      <defs>
        <linearGradient id="mane" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#FCE7F3" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="coat" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#FED7AA" />
          <stop offset="100%" stopColor="#FB923C" />
        </linearGradient>
        <linearGradient id="grass" x1="0%" x2="0%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>

      <rect width="440" height="320" rx="32" fill="url(#grass)" opacity="0.18" />
      <path
        d="M33 280 Q 145 240 220 250 Q 320 265 405 240 L 420 320 L 20 320 Z"
        fill="url(#grass)"
      />
      <path
        d="M150 130 Q 110 90 118 74 Q 132 38 190 46 Q 252 16 282 30 Q 324 48 325 96 Q 350 142 330 184 Q 316 230 266 238 Q 206 258 160 220 Q 122 190 150 130 Z"
        fill="url(#mane)"
      />
      <path
        d="M176 214 Q 210 188 244 194 Q 312 160 310 114 Q 312 84 294 68 Q 266 50 232 58 Q 188 40 166 68 Q 138 110 142 164 Q 140 186 152 202 Q 162 216 176 214 Z"
        fill="url(#coat)"
      />
      <path
        d="M220 220 Q 234 214 240 222 Q 245 232 232 236 Q 214 240 208 228 Q 206 216 220 220 Z"
        fill="#1F2937"
        opacity="0.3"
      />
      <circle cx="206" cy="144" r="12" fill="#1F2937" />
      <circle cx="256" cy="146" r="12" fill="#1F2937" />
      <circle cx="204" cy="140" r="4" fill="#F9FAFB" />
      <circle cx="252" cy="142" r="4" fill="#F9FAFB" />
      <path
        d="M220 176 Q 234 182 252 176"
        stroke="#1F2937"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M288 198 Q 354 190 370 176 Q 384 162 374 150 Q 364 138 320 150 Q 292 156 278 170"
        fill="none"
        stroke="#14532D"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 250 C 80 200 100 192 120 240"
        stroke="#047857"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M320 250 C 340 210 360 208 380 248"
        stroke="#059669"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M264 206 Q 240 210 236 220 Q 232 232 260 232"
        fill="#14532D"
      />
    </svg>
  );
}

export default function Home() {
  const [minutesGrazed, setMinutesGrazed] = useState(8);
  const cycle = useMemo(() => {
    const hydration = minutesGrazed * 0.85;
    const calories = Math.max(0, 30 - minutesGrazed * 1.9);
    const micronutrients = minutesGrazed * 1.4;
    return {
      hydration: hydration.toFixed(1),
      calories: calories.toFixed(1),
      micronutrients: micronutrients.toFixed(1),
    };
  }, [minutesGrazed]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-emerald-950 text-emerald-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.26),_transparent_60%)]" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-28 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <section className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-900/60 px-4 py-1 text-sm uppercase tracking-[0.2em] text-emerald-200/90 backdrop-blur">
              Case Study
              <span className="h-1 w-1 rounded-full bg-emerald-300" />
              Savanna Biome
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-tight text-emerald-50 sm:text-6xl">
              Lion Eating Grass
            </h1>
            <p className="text-lg leading-relaxed text-emerald-200/90 sm:text-xl">
              Witness a carnivore experiment with herbivory. This immersive field
              note visualizes the posture, nutrition, and atmosphere of a lion
              calmly grazing among wind-swept grasses.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {grazingInsights.map((insight) => (
                <div
                  key={insight.label}
                  className="rounded-2xl border border-emerald-400/30 bg-emerald-900/50 p-4 shadow-[0_30px_60px_rgba(6,78,59,0.35)] backdrop-blur"
                >
                  <p className="text-sm uppercase tracking-[0.25em] text-emerald-200/70">
                    {insight.label}
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-50">
                    {insight.value}
                  </p>
                  <p className="mt-2 text-sm text-emerald-100/70">
                    {insight.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute -top-12 right-12 h-24 w-24 rounded-full bg-emerald-400/30 blur-3xl" />
            <LionGlyph />
          </div>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="space-y-8 rounded-3xl border border-emerald-500/20 bg-emerald-900/40 p-8 backdrop-blur">
            <header className="space-y-3">
              <h2 className="text-3xl font-semibold text-emerald-50">
                Grazing Dashboard
              </h2>
              <p className="text-emerald-100/80">
                Adjust the grazing span to understand how moisture, micronutrients,
                and caloric trade-offs shift when a lion chooses calm over the
                chase.
              </p>
            </header>
            <div>
              <div className="flex items-center justify-between text-sm text-emerald-100/70">
                <span>Minutes spent grazing</span>
                <strong className="text-base text-emerald-200">{minutesGrazed} min</strong>
              </div>
              <input
                type="range"
                min={2}
                max={22}
                step={1}
                value={minutesGrazed}
                onChange={(event) => setMinutesGrazed(Number(event.target.value))}
                className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-emerald-700 accent-emerald-300"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <GaugeCard
                label="Hydration Uptake"
                metric={`${cycle.hydration} ml`}
                description="Dew and plant sap boost water levels without a hunt."
              />
              <GaugeCard
                label="Energy Reserve"
                metric={`${cycle.calories} kcal`}
                description="Calories drop sharply; grazing is respite, not refueling."
              />
              <GaugeCard
                label="Micronutrients"
                metric={`${cycle.micronutrients} mg`}
                description="Trace minerals help recovery during drought fatigue."
              />
            </div>
          </div>

          <aside className="flex flex-col gap-6 rounded-3xl border border-emerald-500/20 bg-emerald-900/30 p-8 backdrop-blur">
            <h3 className="text-2xl font-semibold text-emerald-50">
              Field Notes Timeline
            </h3>
            <div className="space-y-6">
              {timeline.map((entry, index) => (
                <article
                  key={entry.time}
                  className="relative rounded-2xl border border-emerald-400/20 bg-emerald-950/40 p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-semibold text-emerald-200">
                    {entry.time}
                  </span>
                  <h4 className="mt-4 text-lg font-semibold text-emerald-50">
                    {entry.title}
                  </h4>
                  <p className="mt-2 text-sm text-emerald-100/75">
                    {entry.description}
                  </p>
                  {index < timeline.length - 1 ? (
                    <span className="absolute -bottom-5 left-5 h-10 w-px bg-gradient-to-b from-emerald-500/40 to-transparent" />
                  ) : null}
                </article>
              ))}
            </div>
          </aside>
        </section>

        <section className="grid gap-12 rounded-3xl border border-emerald-500/20 bg-emerald-900/40 p-8 backdrop-blur lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            <h3 className="text-3xl font-semibold text-emerald-50">
              Grass Spectrum
            </h3>
            <p className="text-emerald-100/80">
              Blades shimmer between dawn mint and midnight jade. Each shade hints
              at moisture content and the mineral pulse quietly entering a lion’s
              system.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            {grassPalette.map((color, index) => (
              <div
                key={color}
                className="flex h-24 w-24 flex-col justify-end rounded-2xl p-3 text-xs font-medium text-emerald-50"
                style={{
                  background: `linear-gradient(135deg, ${color}, rgba(6,78,59,0.92))`,
                  boxShadow: "0 18px 40px rgba(6, 95, 70, 0.35)",
                }}
              >
                Shade {index + 1}
                <span className="mt-1 text-[10px] opacity-80">{color}</span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-2 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-emerald-100">
                Nutrient Bands
              </h4>
              <p className="text-sm text-emerald-100/75">
                While lions lack the enzymes for efficient cellulose digestion,
                short grazing intervals still alter their internal chemistry. These
                bands track the trade-offs.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              {nutrientBands.map((band) => (
                <div key={band.label}>
                  <div className="flex items-center justify-between text-sm text-emerald-100/75">
                    <span>{band.label}</span>
                    <span className="font-semibold text-emerald-200">
                      {band.percent}%
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-emerald-950/60">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${band.tone}`}
                      style={{ width: `${band.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent" />
    </div>
  );
}

type GaugeCardProps = {
  label: string;
  metric: string;
  description: string;
};

function GaugeCard({ label, metric, description }: GaugeCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-950/50 p-5 shadow-[0_24px_45px_rgba(4,120,87,0.35)]">
      <span className="text-xs uppercase tracking-[0.4em] text-emerald-200/60">
        {label}
      </span>
      <span className="text-3xl font-semibold text-emerald-50">{metric}</span>
      <p className="text-sm text-emerald-100/70">{description}</p>
    </div>
  );
}
