import { useEffect, useMemo, useState } from "react";
import BuildResults from "./BuildResults";
import { championRoles, ROLE_DATA_PATCH, type LaneRole } from "./data/championRoles";

type Champion = {
  id: string;
  name: string;
  title: string;
  image: { full: string };
};

const MODES = [
  "ARAM Mayhem",
  "Standard ARAM",
  "Swiftplay",
  "Draft",
  "Ranked Solo/Duo",
  "Arena 3v3",
] as const;
type Mode = (typeof MODES)[number];

const ROLE_MODES: Mode[] = ["Draft", "Ranked Solo/Duo"];
const ROLES: LaneRole[] = ["Top", "Jungle", "Middle", "Bottom", "Support"];
const ROLE_ICON_FILE: Record<LaneRole, string> = {
  Top: "top",
  Jungle: "jungle",
  Middle: "middle",
  Bottom: "bottom",
  Support: "utility",
};
const roleIcon = (r: LaneRole) =>
  `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-clash/global/default/assets/images/position-selector/positions/icon-position-${ROLE_ICON_FILE[r]}.png`;
const DDRAGON = "https://ddragon.leagueoflegends.com";

export default function App() {
  const [version, setVersion] = useState("");
  const [champions, setChampions] = useState<Champion[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Champion | null>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [showNotice, setShowNotice] = useState(false);
  const [roleFilter, setRoleFilter] = useState<LaneRole | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const versions: string[] = await fetch(`${DDRAGON}/api/versions.json`).then((r) => r.json());
        const latest = versions[0];
        const data = await fetch(`${DDRAGON}/cdn/${latest}/data/en_US/champion.json`).then((r) => r.json());
        const list = Object.values(data.data) as Champion[];
        list.sort((a, b) => a.name.localeCompare(b.name));
        setVersion(latest);
        setChampions(list);
      } catch {
        setError("Couldn't load champions from Riot Data Dragon. Check your connection and refresh.");
      }
    }
    load();
  }, []);

  const filtered = useMemo(
    () =>
      champions.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) &&
          (roleFilter === null || (championRoles[c.id] ?? []).includes(roleFilter))
      ),
    [champions, search, roleFilter]
  );

  const needsRole = mode !== null && ROLE_MODES.includes(mode);
  const ready = selected !== null && mode !== null && (!needsRole || role !== null);

  function pickMode(m: Mode) {
    setMode(m);
    setRole(null);
    setShowNotice(false);
  }

  const btn = (active: boolean) =>
    `rounded-lg border px-3 py-3 text-sm font-semibold transition ${
      active
        ? "border-[#C8AA6E] bg-[#C8AA6E]/20 text-[#F0E6D2]"
        : "border-[#3C3C41] bg-[#1E2328] text-[#A09B8C]"
    }`;

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 pb-10 pt-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-wide text-[#C8AA6E]">LoL Build Finder</h1>
        <p className="mt-1 text-sm text-[#A09B8C]">Champion builds for the exact mode you're playing</p>
      </header>

      {error && <p className="mb-4 rounded-lg bg-red-900/40 p-3 text-sm">{error}</p>}

      <section className="mb-6">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#C8AA6E]">1. Champion</h2>
        {selected ? (
          <div className="flex items-center gap-3 rounded-xl border border-[#C8AA6E] bg-[#1E2328] p-3">
            <img src={`${DDRAGON}/cdn/${version}/img/champion/${selected.image.full}`} alt={selected.name} className="h-16 w-16 rounded-lg" />
            <div className="flex-1">
              <p className="text-lg font-bold">{selected.name}</p>
              <p className="text-sm capitalize text-[#A09B8C]">{selected.title}</p>
            </div>
            <button onClick={() => { setSelected(null); setShowNotice(false); }} className="text-sm text-[#0AC8B9]">
              Change
            </button>
          </div>
        ) : (
          <>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search champions..."
              className="mb-3 w-full rounded-lg border border-[#3C3C41] bg-[#1E2328] px-4 py-3 text-base outline-none focus:border-[#C8AA6E]"
            />
            <div className="mb-1 grid grid-cols-6 gap-1">
              <button
                onClick={() => setRoleFilter(null)}
                className={`rounded-lg border py-2 text-xs font-bold ${
                  roleFilter === null ? "border-[#C8AA6E] bg-[#C8AA6E]/20 text-[#F0E6D2]" : "border-[#3C3C41] bg-[#1E2328] text-[#A09B8C]"
                }`}
              >
                All
              </button>
              {ROLES.map((r) => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  aria-label={r}
                  className={`flex flex-col items-center rounded-lg border py-1 ${
                    roleFilter === r ? "border-[#C8AA6E] bg-[#C8AA6E]/20" : "border-[#3C3C41] bg-[#1E2328]"
                  }`}
                >
                  <img src={roleIcon(r)} alt="" className={`h-6 w-6 ${roleFilter === r ? "" : "opacity-60"}`} />
                  <span className="text-[10px] text-[#A09B8C]">{r}</span>
                </button>
              ))}
            </div>
            <p className="mb-3 text-[11px] text-[#5B5A56]">
              Main roles from Meraki Analytics, patch {ROLE_DATA_PATCH}. May be out of date.
            </p>
            <div className="grid max-h-80 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6">
              {filtered.map((c) => (
                <button key={c.id} onClick={() => setSelected(c)} className="flex flex-col items-center gap-1">
                  <img src={`${DDRAGON}/cdn/${version}/img/champion/${c.image.full}`} alt={c.name} loading="lazy" className="h-14 w-14 rounded-lg border border-[#3C3C41]" />
                  <span className="w-full truncate text-center text-xs">{c.name}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="mb-6">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#C8AA6E]">2. Game mode</h2>
        <div className="grid grid-cols-2 gap-2">
          {MODES.map((m) => (
            <button key={m} onClick={() => pickMode(m)} className={btn(mode === m)}>
              {m}
            </button>
          ))}
        </div>
      </section>

      {needsRole && (
        <section className="mb-6">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#C8AA6E]">3. Role</h2>
          <div className="grid grid-cols-3 gap-2">
            {ROLES.map((r) => (
              <button key={r} onClick={() => setRole(r)} className={`${btn(role === r)} flex items-center justify-center gap-2`}>
                <img src={roleIcon(r)} alt="" className="h-5 w-5" />
                {r}
              </button>
            ))}
          </div>
        </section>
      )}

      <button
        disabled={!ready}
        onClick={() => setShowNotice(true)}
        className="w-full rounded-xl bg-gradient-to-r from-[#5B3FD1] to-[#0A7BC8] py-4 text-lg font-bold disabled:opacity-40"
      >
        Generate Build
      </button>

      {showNotice && ready && selected && mode && (
        <BuildResults
          championId={selected.id}
          championName={selected.name}
          mode={mode}
          role={needsRole ? role : null}
          version={version}
        />
      )}

      <footer className="mt-10 space-y-2 text-center text-xs text-[#5B5A56]">
        <p>Champion data and images from Riot Data Dragon{version ? `, patch ${version}` : ""}.</p>
        <p>
          LoL Build Finder isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or
          anyone officially involved in producing or managing Riot Games properties. League of Legends and Riot Games
          are trademarks or registered trademarks of Riot Games, Inc.
        </p>
      </footer>
    </div>
  );
}
