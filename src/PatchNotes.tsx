import { patchNotes } from "./data/patchNotes";

const IMG_BASE = "https://ddragon.leagueoflegends.com/cdn";

export default function PatchNotes() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 pb-10 pt-6">
      <header className="mb-6 text-center">
        <h1 className="text-3xl font-bold tracking-wide text-[#FB8C3C]">Patch Notes</h1>
        <p className="mt-1 text-sm text-[#B8A99B]">What changed for builds in each League patch</p>
      </header>

      {patchNotes.map((note) => (
        <article key={note.patch} className="mb-8 rounded-xl border border-[#3F352E] bg-[#28211D] p-4">
          <h2 className="text-2xl font-bold text-[#FB8C3C]">Patch {note.patch}</h2>
          <p className="mb-5 text-sm text-[#B8A99B]">Released {note.date}</p>

          {note.sections.map((section) => (
            <section key={section.title} className="mb-6">
              <h3 className="mb-3 border-b border-[#3F352E] pb-1 text-base font-semibold text-[#FF7A6B]">
                {section.title}
              </h3>

              {section.entries && (
                <div className="space-y-3">
                  {section.entries.map((entry) => (
                    <div key={entry.name} className="flex gap-3 rounded-lg bg-[#1B1714] p-3">
                      {entry.image && (
                        <img
                          src={`${IMG_BASE}/${note.ddragon}/img/${entry.image}`}
                          alt={entry.name}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-lg border-2 border-[#FB8C3C]"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-[#F7EEE3]">{entry.name}</p>
                        <ul className="mt-1 list-disc space-y-1 pl-4">
                          {entry.changes.map((change) => (
                            <li key={change} className="text-sm leading-snug text-[#B8A99B]">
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

          <a href={note.sourceUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#FB8C3C] underline">
            Read Riot's official patch notes
          </a>
        </article>
      ))}

      <p className="text-center text-xs text-[#8C7E72]">
        Summarized from Riot's official patch notes. Images from Riot Data Dragon.
      </p>
    </div>
  );
}
