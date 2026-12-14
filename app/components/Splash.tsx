// Pre-loader: a speech bubble types "Oh, hello!", swaps to "You found me!",
// then the whole screen fades away (pure CSS, ~2.15s total).

function Typed({ text, start }: { text: string; start: number }) {
  return Array.from(text).map((ch, i) => (
    <span
      key={i}
      className="splash-char inline-block whitespace-pre"
      style={{ animationDelay: `${(start + i * 0.045).toFixed(3)}s` }}
    >
      {ch}
    </span>
  ));
}

const bubble =
  "col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-ink bg-yellow px-4 py-3 text-3xl font-medium leading-[1.1] text-ink sm:text-[2.5rem]";

export default function Splash() {
  return (
    <div aria-hidden className="splash paper-grid pointer-events-none fixed inset-0 z-[80] grid place-items-center">
      <span className={`splash-b1 ${bubble}`}>
        <Typed text="Oh, hello!" start={0.15} />
      </span>
      <span className={`splash-b2 ${bubble}`}>
        <Typed text="You found me!" start={0.95} />
      </span>
    </div>
  );
}
