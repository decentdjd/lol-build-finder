import { patchNotes } from "./data/patchNotes";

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
          <p className="mb-4 text-sm text-[#A09B8C]">Released {note.date}</p>

          {note.sections.map((section) => (
            <section key={section.title} className="mb-4">
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-[#0AC8B9]">{section.title}</h3>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <a href={note.sourceUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#C8AA6E] underline">
            Read Riot's official patch notes
          </a>
        </article>
      ))}

      <p className="text-center text-xs text-[#5B5A56]">
        Summarized from Riot's official patch notes. LoL Build Finder isn't endorsed by Riot Games.
      </p>
    </div>
  );
}
