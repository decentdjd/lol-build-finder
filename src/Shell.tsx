import { useState } from "react";
import App from "./App";
import PatchNotes from "./PatchNotes";

export default function Shell() {
  const [screen, setScreen] = useState<"builds" | "patches">("builds");

  const tab = (active: boolean) =>
    `flex-1 rounded-lg py-2 text-sm font-bold transition ${
      active ? "bg-gradient-to-r from-[#C2410C] to-[#9A3412] text-white" : "text-[#B8A99B]"
    }`;

  return (
    <>
      <nav className="sticky top-0 z-10 border-b border-[#3F352E] bg-[#1B1714]/95 px-4 py-2 backdrop-blur">
        <div className="mx-auto flex max-w-2xl gap-2">
          <button onClick={() => setScreen("builds")} className={tab(screen === "builds")}>
            Builds
          </button>
          <button onClick={() => setScreen("patches")} className={tab(screen === "patches")}>
            Patch Notes
          </button>
        </div>
      </nav>

      {screen === "builds" ? <App /> : <PatchNotes />}

      <footer className="mx-auto max-w-2xl px-4 pb-10 text-center text-xs text-[#8C7E72]">
        <p>
          LoL Build Finder isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or
          anyone officially involved in producing or managing Riot Games properties. League of Legends and Riot Games
          are trademarks or registered trademarks of Riot Games, Inc.
        </p>
      </footer>
    </>
  );
}
