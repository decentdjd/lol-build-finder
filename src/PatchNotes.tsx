import { patchNotes } from "./data/patchNotes";

const IMG_BASE = "https://ddragon.leagueoflegends.com/cdn";

export default function PatchNotes() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 pb-10 pt-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-wide text-[#C8AA6E]">Patch Notes</h1>
        <p className="mt-1 text-sm text-[#A09B8C]">What changed for builds in each League patch</p>
      </header>

      {patchNotes.map((note) => (
        <article key={note.patch} className="mb-8 rounded-xl border border-[#3C3C41] bg-[#1E2328] p-4">
          <h2 className="text-2xl font-bold text-[#C8AA6E]">Patch {note.patch}</h2>
          <p className="mb-5 text-sm text-[#A09B8C]">Released {note.date}</p>

          {note.sections.map((section) => (
            <section key={section.title} className="mb-6">
              <h3 className="mb-3 border-b border-[#3C3C41] pb-1 text-sm font-bold uppercase tracking-wider text-[#0AC8B9]">
                {section.title}
              </h3>

              {section.entries && (
                <div className="space-y-3">
                  {section.entries.map((entry) => (
                    <div key={entry.name} className="flex gap-3 rounded-lg bg-[#0A1428] p-3">
                      {entry.image && (
                        <img
                          src={`${IMG_BASE}/${note.ddragon}/img/${entry.image}`}
                          alt={entry.name}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-lg border-2 border-[#C8AA6E]"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-[#F0E6D2]">{entry.name}</p>
                        <ul className="mt-1 list-disc space-y-1 pl-4">
                          {entry.changes.map((change) => (
                            <li key={change} className="text-sm leading-snug text-[#A09B8C]">
                              {change}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.items && (
                <ul className="list-disc space-y-2 pl-5">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <a href={note.sourceUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#C8AA6E] underline">
            Read Riot's official patch notes
          </a>
        </article>
      ))}

      <p className="text-center text-xs text-[#5B5A56]">
        Summarized from Riot's official patch notes. Images from Riot Data Dragon. LoL Build Finder isn't endorsed by Riot Games.
      </p>
    </div>
  );
}
