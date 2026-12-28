import { useEffect, useRef, useState, type FormEvent } from "react";
import { runCommand } from "@/lib/terminal";

type Entry = { id: number; kind: "input" | "output"; text: string };

const WELCOME: Entry[] = [
  { id: 0, kind: "output", text: "Welcome. This terminal only prints portfolio info." },
  { id: 1, kind: "output", text: "Type 'help' and press Enter to begin." },
];

const SUGGESTIONS = ["help", "about", "skills", "projects", "contact"];

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>(WELCOME);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const nextId = useRef(WELCOME.length);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  function execute(raw: string) {
    const result = runCommand(raw);
    if (result.clear) {
      setEntries([]);
    } else {
      const added: Entry[] = [
        { id: nextId.current++, kind: "input", text: raw },
        ...result.lines.map((text) => ({ id: nextId.current++, kind: "output" as const, text })),
      ];
      setEntries((prev) => [...prev, ...added]);
    }
    if (raw.trim()) setHistory((prev) => [...prev, raw.trim()]);
    setCursor(-1);
    setValue("");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    execute(value);
  }

  function recall(direction: 1 | -1) {
    if (history.length === 0) return;
    const start = cursor === -1 ? history.length : cursor;
    const next = Math.min(history.length, Math.max(0, start + direction));
    setCursor(next === history.length ? -1 : next);
    setValue(history[next] ?? "");
  }

  return (
    <div
      className="overflow-hidden rounded-xl border border-terminal-border bg-terminal font-mono text-sm text-terminal-foreground shadow-glow"
      onClick={() => input.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-terminal-border px-4 py-3">
        <span className="size-3 rounded-full bg-destructive/80" />
        <span className="size-3 rounded-full bg-chart-4/80" />
        <span className="size-3 rounded-full bg-primary/80" />
        <span className="ml-3 truncate text-xs text-terminal-muted">rounak@portfolio: ~</span>
      </div>

      <div
        ref={scroller}
        className="h-72 overflow-y-auto px-4 py-3 leading-relaxed"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {entries.map((entry) =>
          entry.kind === "input" ? (
            <p key={entry.id} className="break-words">
              <span className="text-terminal-accent">$</span> {entry.text}
            </p>
          ) : (
            <p key={entry.id} className="whitespace-pre-wrap break-words text-terminal-muted">
              {entry.text}
            </p>
          ),
        )}
        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <span className="text-terminal-accent">$</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                recall(-1);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                recall(1);
              }
            }}
            aria-label="Terminal command"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-terminal-foreground caret-terminal-accent outline-hidden"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-terminal-border px-4 py-3">
        {SUGGESTIONS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(name);
            }}
            className="rounded-md border border-terminal-border px-2.5 py-1 text-xs text-terminal-muted transition-colors hover:border-terminal-accent hover:text-terminal-accent"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
