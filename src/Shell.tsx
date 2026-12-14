import { useState } from "react";
import App from "./App";
import PatchNotes from "./PatchNotes";

export default function Shell() {
  const [screen, setScreen] = useState<"builds" | "patches">("builds");

  const tab = (active: boolean) =>
    `flex-1 rounded-lg py-2 text-sm font-bold transition ${
      active ? "bg-[#C8AA6E] text-[#0A1428]" : "text-[#A09B8C]"
    }`;

  return (
    <>
      <nav className="sticky top-0 z-10 border-b border-[#3C3C41] bg-[#0A1428]/95 px-4 py-2 backdrop-blur">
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
    </>
  );
}
