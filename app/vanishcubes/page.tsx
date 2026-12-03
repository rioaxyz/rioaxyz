import Image from "next/image";
import Link from "next/link";
import { VanishStrip } from "./banner";
import { MiniBoard } from "./cube";
import { BOARDS, VANISH } from "./site";
import { Voiced } from "./voice";
import { Tagline, Wordmark } from "./wordmark";

/// The first four of the game's App Store screenshots, which read as one sentence. They are drawn by
/// Tools/store/make_screenshots.swift in the game's repo and are here at half size.
const SHOTS = [
  {
    file: "iphone-watch",
    alt: "Watch the pattern: one cube, one tone at a time. A board of sixteen cubes under the cue WATCH, the magenta one lit.",
  },
  {
    file: "iphone-fade",
    alt: "The cubes fade: every round, a little less to see. The same board, dimmer, with the violet cube lit.",
  },
  {
    file: "iphone-lights-out",
    alt: "Then, lights out: from round 6 the board is pure black. One azure cube lit, alone in the dark.",
  },
  {
    file: "iphone-repeat",
    alt: "Tap it back: in the same order. Then it grows by one. A board of four cubes under the cue REPEAT, two taps into a pattern of three.",
  },
];

/// A round, cue by cue. In a sentence a command is written as the game shows it, in caps, and
/// `Voiced` sets it in the game's type.
const CUES = [
  {
    name: "Watch",
    body: "Choose a board and tap PLAY. The cubes light up one at a time, each with its own note: that is the pattern.",
  },
  {
    name: "Repeat",
    body: "When the cue above the board changes from WATCH to REPEAT, tap the same cubes in the same order. You have five seconds for each tap.",
  },
  {
    name: "Clear",
    body: "Get it right and the next round plays the same pattern with one more cube on the end. A wrong cube ends the game, and so does running out of time.",
  },
];

/// What the App Store listing says of each board, in the order of `BOARDS`.
const BOARD_LINES = ["The classic.", "More to hold.", "Good luck."];

/// What the App Store listing says under MADE FOR THE DARK.
const DARK = [
  [
    "True black",
    "The board is true black, so on an OLED screen a vanished cube is really gone. No grid, no outlines, nothing left on the board.",
  ],
  ["Color, note, place", "Every cube has its own color, its own note and its own place: three ways to remember it."],
  ["Near misses count", "A near miss on the right cube still counts. This is about memory, not millimeters."],
  ["Haptics", "On every tap that counts, on iPhone."],
];

/// The music's four parts in the order they leave, from `MusicPlayer.stemLevels` in the game.
const STEMS = [
  ["Melody", "Gone by round 4"],
  ["Drums", "Gone by round 5"],
  ["Chords", "Gone by round 6"],
  ["Heartbeat", "Never leaves"],
];

/// The four leaderboards, by the names they have in Game Center.
const LEADERBOARDS = [
  ...BOARDS.map((board) => [`${board.name} · ${board.side}×${board.side}`, "Best game"]),
  ["Cubes Remembered", "Lifetime"],
];

const CARD = "rounded-[14px] bg-vanish-surface border border-vanish-plaster/10";
const BODY = "text-pretty text-[17px] leading-[1.65] text-vanish-plaster/80";

/// The way to the App Store, as the game's own PLAY button.
function GetIt() {
  return (
    <a href={VANISH.appStoreUrl} className="vanish-btn">
      Download on the App Store
    </a>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`vanish-title text-balance text-[clamp(30px,5vw,46px)] leading-[1.05] ${className}`}>
      {children}
    </h2>
  );
}

/// A card that ends in a list: a title, a sentence, names with a word or two about each, and a
/// note. Two of them stand side by side and share their rows, so that each part starts level with
/// the other card's.
function Ledger({
  title,
  rows,
  note,
  children,
}: {
  title: string;
  rows: string[][];
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${CARD} p-6 sm:p-8 lg:grid lg:grid-rows-subgrid lg:row-span-4 lg:gap-y-0`}>
      <h2 className="vanish-title text-balance text-[26px] sm:text-[32px] leading-[1.1]">{title}</h2>
      <p className={`mt-4 ${BODY}`}>{children}</p>
      <ul className="mt-6 border-t border-vanish-plaster/10">
        {rows.map(([name, about]) => (
          <li key={name} className="py-3 border-b border-vanish-plaster/10 flex items-baseline justify-between gap-4">
            <span className="vanish-label text-[15px] text-vanish-plaster">{name}</span>
            <span className="vanish-caption text-[11px] text-vanish-secondary">{about}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-pretty text-[15px] leading-relaxed text-vanish-secondary">{note}</p>
    </div>
  );
}

export default function VanishcubesPage() {
  return (
    <>
      {/* The title screen: the name with its line under it, and the one button */}
      <section className="vanish-hero pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
          {/* The name is as wide as the screen lets it be, and the line under it keeps its share
              of that. The line's indent balances the tracking after its last letter. */}
          <div className="text-[min(6rem,calc((100vw-3rem)/8.4))]">
            <h1 className="flex justify-center">
              <Wordmark />
            </h1>
            <Tagline className="mt-[1.1em] indent-[0.18em] !text-[max(0.28em,10px)]" />
          </div>
          <p className="mt-9 sm:mt-11 max-w-[36rem] text-pretty text-lg sm:text-xl leading-relaxed text-vanish-plaster/80">
            A memory game played on a board that disappears. The cubes play a
            pattern, you tap it back, and every round they fade a little
            more. A few rounds in, they are gone.
          </p>
          {/* On phones the buttons are as wide as the column, as the game's are. */}
          <div className="mt-9 w-full max-w-[22rem] sm:w-auto sm:max-w-none flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <GetIt />
            <Link href="#play" className="vanish-btn-ghost">
              How it plays
            </Link>
          </div>
          <p className="mt-6 text-[15px] text-vanish-secondary">Free · iPhone and iPad · Game Center</p>
        </div>

        {/* On phones the four are a strip to swipe; from a tablet up they stand in a row. The
            first is the largest thing in view as the page opens, so it is fetched ahead of the rest. */}
        <div className="mt-14 sm:mt-16 overflow-x-auto sm:overflow-visible snap-x scroll-pl-6">
          <ul className="flex gap-4 w-max px-6 sm:w-auto sm:max-w-5xl sm:mx-auto sm:grid sm:grid-cols-4 lg:gap-6">
            {SHOTS.map((shot, index) => (
              <li key={shot.file} className="shrink-0 snap-start w-[min(226px,62vw)] sm:w-auto">
                <Image
                  src={`/assets/vanishcubes/shots/${shot.file}.png`}
                  alt={shot.alt}
                  width={660}
                  height={1434}
                  sizes="(max-width: 639px) 226px, (max-width: 1023px) 22vw, 226px"
                  preload={index === 0}
                  className="w-full h-auto rounded-[14px] border border-vanish-plaster/10"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it plays */}
      <section id="play" className="border-t border-vanish-plaster/10 scroll-mt-4">
        <div className="max-w-5xl mx-auto px-6 py-20 sm:py-24">
          <p className="vanish-caption text-[13px] text-vanish-secondary">How it plays</p>
          <SectionTitle className="mt-3">Watch. Repeat.</SectionTitle>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-3">
            {CUES.map((cue) => (
              <div key={cue.name} className={`${CARD} p-5 sm:p-6`}>
                <h3 className="vanish-cue text-lg text-vanish-plaster">{cue.name}</h3>
                <p className={`mt-3 ${BODY}`}>
                  <Voiced>{cue.body}</Voiced>
                </p>
              </div>
            ))}
            <div className={`${CARD} lg:col-span-3 p-5 sm:p-6 flex flex-wrap items-center gap-x-14 gap-y-7`}>
              <div className="flex-[1_1_22rem]">
                <h3 className="vanish-cue text-lg text-vanish-plaster">Lights out</h3>
                <p className={`mt-3 ${BODY}`}>
                  Here is the catch. The cubes are at full strength in round 1
                  and lose a fifth of it every round. From round 6 they are
                  gone: you see a cube only while the pattern lights it, and
                  you tap where the cubes were.
                </p>
              </div>
              <VanishStrip compact className="shrink-0 sm:pr-10" />
            </div>
          </div>
        </div>
      </section>

      {/* The three boards, as the title screen shows them */}
      <section className="border-t border-vanish-plaster/10">
        <div className="max-w-5xl mx-auto px-6 py-20 sm:py-24">
          <SectionTitle>Three boards</SectionTitle>
          <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-vanish-plaster/80">
            All three are open from the start. Each keeps its own best, and
            the cubes fade the same way on every one.
          </p>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {BOARDS.map((board, index) => (
              <li
                key={board.name}
                className={`${CARD} p-5 sm:px-6 sm:py-9 flex sm:flex-col items-center gap-5 sm:gap-0 sm:text-center`}
              >
                <MiniBoard side={board.side} colors={board.colors} className="shrink-0 w-24 sm:w-36" />
                <div>
                  <h3 className="vanish-title sm:mt-6 text-xl text-vanish-plaster">{board.name}</h3>
                  <p className="vanish-caption mt-1 text-[13px] text-vanish-secondary">
                    {board.side}×{board.side}
                  </p>
                  <p className="mt-2.5 text-balance text-[17px] text-vanish-plaster/80">
                    {board.name} cubes. {BOARD_LINES[index]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Made for the dark */}
      <section className="border-t border-vanish-plaster/10">
        <div className="max-w-5xl mx-auto px-6 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-x-16 gap-y-10">
          <div>
            <SectionTitle>Made for the dark</SectionTitle>
            <p className="mt-4 text-lg leading-relaxed text-vanish-plaster/80">Simple to learn. Brutal in the dark.</p>
          </div>
          <dl className="border-t border-vanish-plaster/10">
            {DARK.map(([term, line]) => (
              <div
                key={term}
                className="py-5 border-b border-vanish-plaster/10 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-x-6 sm:items-baseline"
              >
                <dt className="vanish-label text-[15px] text-vanish-plaster">{term}</dt>
                <dd className={`mt-1.5 sm:mt-0 ${BODY}`}>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The music, and Game Center */}
      <section className="border-t border-vanish-plaster/10">
        <div className="max-w-5xl mx-auto px-6 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-3">
          <Ledger
            title="Music that vanishes too"
            rows={STEMS}
            note="If you have music of your own playing, the game’s music stays silent and the cubes’ notes still play."
          >
            A chiptune soundtrack, synthesized on your device, thins out as
            the cubes fade. First the melody goes, then the drums, then the
            chords, until only a heartbeat is left in the dark.
          </Ledger>
          <Ledger
            title="Chase the board"
            rows={LEADERBOARDS}
            note="Game Center is optional, and the game plays the same without it."
          >
            Game Center has a leaderboard for your best game on each board,
            and Cubes Remembered, which counts every cube you remember on all
            three. When a game ends, the results name the Game Center friend
            just ahead of you.
          </Ledger>
        </div>
      </section>

      {/* Back to the one button */}
      <section className="border-t border-vanish-plaster/10">
        <div className="max-w-5xl mx-auto px-6 py-24 sm:py-28 flex flex-col items-center text-center">
          <SectionTitle>How far can you go?</SectionTitle>
          <div className="mt-10 w-full max-w-[22rem] sm:w-auto sm:max-w-none flex flex-col">
            <GetIt />
          </div>
          <p className={`mt-9 max-w-[34rem] ${BODY}`}>
            {VANISH.name} is free, with no ads, no in-app purchases and no
            account. For iPhone and iPad with iOS 26 or iPadOS 26 or later.
          </p>
        </div>
      </section>
    </>
  );
}
