import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The box around a code editor, with a bar underneath that students drag to
 * make it taller or shorter (mouse, finger or pen; arrow keys when the bar
 * has focus). Double-click the bar to go back to the normal size. The chosen
 * height is remembered in this browser, so a student who likes a big editor
 * gets it on every task.
 */

const HEIGHT_KEY = "hcode-editor-height";
const WIDE_KEY = "hcode-editor-wide";
const MIN = 160;
const STEP = 40;

const maxHeight = () => Math.round(window.innerHeight * 0.9);

function readNumber(key: string): number | null {
  try {
    const n = Number(window.localStorage.getItem(key));
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Storage blocked: the editor just goes back to its normal size next time.
  }
}

export function EditorFrame({ children }: { children: ReactNode }) {
  // null = the normal, responsive size (taller on bigger screens).
  const [height, setHeight] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; startHeight: number } | null>(null);

  useEffect(() => {
    const saved = readNumber(HEIGHT_KEY);
    if (saved) setHeight(Math.min(Math.max(saved, MIN), maxHeight()));
  }, []);

  const apply = (h: number) => {
    const clamped = Math.round(Math.min(Math.max(h, MIN), maxHeight()));
    setHeight(clamped);
    write(HEIGHT_KEY, String(clamped));
  };

  const current = () => height ?? boxRef.current?.getBoundingClientRect().height ?? 480;

  return (
    <div>
      <div
        ref={boxRef}
        className={`overflow-hidden rounded-t-xl border border-b-0 border-border ${
          height === null ? "h-[24rem] sm:h-[36rem]" : ""
        }`}
        style={height === null ? undefined : { height }}
      >
        {children}
      </div>
      <div
        role="separator"
        aria-orientation="horizontal"
        aria-label="Drag to make the editor taller or shorter"
        aria-valuenow={Math.round(current())}
        aria-valuemin={MIN}
        tabIndex={0}
        title="Drag to resize. Double-click for the normal size."
        className="flex h-5 cursor-row-resize touch-none items-center justify-center rounded-b-xl border border-border bg-secondary/60 text-muted-foreground select-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { startY: e.clientY, startHeight: current() };
        }}
        onPointerMove={(e) => {
          if (drag.current) apply(drag.current.startHeight + e.clientY - drag.current.startY);
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onDoubleClick={() => {
          setHeight(null);
          write(HEIGHT_KEY, null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            apply(current() + STEP);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            apply(current() - STEP);
          }
        }}
      >
        <span aria-hidden="true" className="h-1 w-10 rounded-full bg-muted-foreground/40" />
      </div>
    </div>
  );
}

/**
 * Whether the editor takes the whole width of the page (task and console
 * below it) instead of sharing it side by side. Remembered in this browser.
 */
export function useWideEditor(): [boolean, () => void] {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    try {
      setWide(window.localStorage.getItem(WIDE_KEY) === "1");
    } catch {
      // Storage blocked: start side by side.
    }
  }, []);
  const toggle = () =>
    setWide((w) => {
      write(WIDE_KEY, w ? null : "1");
      return !w;
    });
  return [wide, toggle];
}

export function WideEditorButton({ wide, onToggle }: { wide: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={wide}
      className="hidden rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground lg:inline-flex"
    >
      {wide ? "Side by side" : "Wide editor"}
    </button>
  );
}
