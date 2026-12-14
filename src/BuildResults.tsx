import type { ReactNode } from "react";
import { builds } from "./data/builds";

const RARITY_COLORS = { Prismatic: "#B78AFF", Gold: "#D9A441", Silver: "#A0A0A0" };
const AUGMENT_MODES = ["ARAM Mayhem", "Arena 3v3"];
const DDRAGON = "https://ddragon.leagueoflegends.com";

type Props = {
  championId: string;
  championName: string;
  mode: string;
  role: string | null;
  version: string;
};

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-[#3C3C41] bg-[#1E2328] p-4">
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-[#C8AA6E]">
        {n}. {title}
      </h3>
      {children}
    </section>
  );
}

const Empty = () => <p className="text-sm text-[#A09B8C]">No verified data yet.</p>;

const Bullets = ({ list }: { list: string[] }) =>
  list.length ? (
    <ul className="list-disc space-y-1 pl-5 text-sm">
      {list.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  ) : (
    <Empty />
  );

export default function BuildResults({ championId, championName, mode, role, version }: Props) {
  const build = builds.find(
    (b) => b.champion === championId && b.mode === mode && (b.role ?? null) === role
  );
  const usesAugments = AUGMENT_MODES.includes(mode);
  const label = `${championName} in ${mode}${role ? ` (${role})` : ""}`;

  return (
    <div className="mt-6 space-y-4">
      <h2 className="text-center text-xl font-bold text-[#F0E6D2]">{label}</h2>

      {!build && (
        <p className="rounded-lg border border-[#3C3C41] bg-[#0A1428] p-3 text-sm text-[#A09B8C]">
          There's no verified build for {label} yet. We only show builds from named sources, so this one hasn't been added.
        </p>
      )}

      {build?.placeholder && (
        <p className="rounded-lg border border-[#D9A441] bg-[#D9A441]/10 p-3 text-sm font-semibold text-[#D9A441]">
          EXAMPLE DATA: this is placeholder text to show the layout, not a real recommendation.
        </p>
      )}

      <Section n={1} title={usesAugments ? "Augments" : "Runes"}>
        {usesAugments ? (
          build?.augments?.length ? (
            <ul className="space-y-3">
              {build.augments.map((a) => (
                <li key={a.name}>
                  <p className="font-bold" style={{ color: RARITY_COLORS[a.rarity] }}>
                    {a.name} <span className="text-xs font-normal">({a.rarity})</span>
                  </p>
                  <p className="text-sm text-[#A09B8C]">{a.explanation}</p>
                </li>
              ))}
            </ul>
          ) : (
            <Empty />
          )
        ) : build?.runes?.length ? (
          <ul className="space-y-2">
            {build.runes.map((r) => (
              <li key={r.name} className="text-sm">
                <span className="font-bold">{r.name}</span>
                {r.note && <span className="text-[#A09B8C]"> - {r.note}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <Empty />
        )}
      </Section>

      <Section n={2} title="Item Build">
        {build?.items.length ? (
          <ol className="space-y-2">
            {build.items.map((it, i) => (
              <li key={it.name} className="flex items-center gap-3 text-sm">
                <span className="w-5 text-[#A09B8C]">{i + 1}.</span>
                {it.itemId && version && (
                  <img
                    src={`${DDRAGON}/cdn/${version}/img/item/${it.itemId}.png`}
                    alt={it.name}
                    className="h-10 w-10 rounded border border-[#C8AA6E]"
                  />
                )}
                <span>
                  <span className="font-bold">{it.name}</span>
                  {it.note && <span className="text-[#A09B8C]"> - {it.note}</span>}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <Empty />
        )}
      </Section>

      <Section n={3} title="Major Champion Mechanic">
        {build?.mechanic ? <p className="text-sm">{build.mechanic}</p> : <Empty />}
      </Section>

      <Section n={4} title="Skill Order">
        {build?.skillOrder ? <p className="text-sm">{build.skillOrder}</p> : <Empty />}
      </Section>

      <Section n={5} title="Champion Combos">
        <Bullets list={build?.combos ?? []} />
      </Section>

      <Section n={6} title="Gameplay Tips">
        <Bullets list={build?.tips ?? []} />
      </Section>

      <Section n={7} title={usesAugments ? "Best Augment Combinations" : "Best Item Combinations"}>
        <Bullets list={build?.synergies ?? []} />
      </Section>

      <Section n={8} title="Sources and Data Freshness">
        {build ? (
          <div className="space-y-1 text-sm">
            {build.sources.map((s) => (
              <a key={s.url + s.name} href={s.url} target="_blank" rel="noreferrer" className="block text-[#0AC8B9] underline">
                {s.name}
              </a>
            ))}
            <p className="text-[#A09B8C]">Checked on patch {build.patch}, {build.dateChecked}.</p>
          </div>
        ) : (
          <Empty />
        )}
      </Section>
    </div>
  );
}
