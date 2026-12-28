import { describe, expect, it } from "vitest";
import { runCommand, TERMINAL_COMMANDS } from "@/lib/terminal";

describe("portfolio terminal", () => {
  it("lists every command in help", () => {
    const text = runCommand("help").lines.join("\n");
    for (const name of TERMINAL_COMMANDS) expect(text).toContain(name);
  });

  it("answers the requested commands with content", () => {
    for (const name of ["about", "skills", "projects", "contact"]) {
      expect(runCommand(name).lines.length).toBeGreaterThan(0);
    }
    expect(runCommand("  CONTACT ").lines.join("\n")).toContain("rounaktamboli07@gmail.com");
  });

  it("refuses anything that is not a known command", () => {
    const result = runCommand("rm -rf /");
    expect(result.lines[0]).toBe("command not found: rm -rf /");
    expect(result.clear).toBe(false);
  });

  it("clears only on clear", () => {
    expect(runCommand("clear")).toEqual({ lines: [], clear: true });
  });
});
