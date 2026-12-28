import { portfolio, type Portfolio } from "@/data/portfolio";

export type TerminalResult = { lines: string[]; clear: boolean };

export const TERMINAL_COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "internship",
  "certs",
  "contact",
  "whoami",
  "clear",
] as const;

/**
 * The terminal only prints text from the portfolio data. It never
 * evaluates or executes what the visitor types.
 */
export function runCommand(input: string, data: Portfolio = portfolio): TerminalResult {
  const command = input.trim().toLowerCase();
  const out = (lines: string[]): TerminalResult => ({ lines, clear: false });
  const p = data.profile;

  switch (command) {
    case "":
      return out([]);
    case "help":
      return out([
        "Available commands:",
        "  help        show this list",
        "  about       who I am",
        "  skills      tools and topics I'm learning",
        "  projects    practice work and findings",
        "  internship  internship details",
        "  certs       certifications",
        "  contact     how to reach me",
        "  whoami      one-line summary",
        "  clear       clear the screen",
      ]);
    case "about":
      return out(data.about);
    case "whoami":
      return out([`${p.name} — ${p.headline}`, `${p.education} · ${p.location}`]);
    case "skills":
      return out(
        data.skills.flatMap((g) => [
          `${g.group}:`,
          ...g.items.map((i) => `  - ${i.name} (${i.status.toLowerCase()})`),
        ]),
      );
    case "projects":
      return out(data.projects.map((pr) => `- ${pr.title} [${pr.type}]`));
    case "internship":
      return out([
        `${data.internship.organisation}`,
        `Duration: ${data.internship.duration}`,
      ]);
    case "certs":
    case "certifications":
      return out(data.certifications.map((c) => `- ${c.name} · ${c.issuer}`));
    case "contact":
      return out([
        `Email:    ${p.email}`,
        `Phone:    ${p.phone}`,
        `LinkedIn: ${p.linkedin}`,
        `Open to:  ${p.targetRoles.join(", ")}`,
        `Location: ${p.preferredLocations.join(", ")}`,
      ]);
    case "clear":
      return { lines: [], clear: true };
    default:
      return out([`command not found: ${command}`, "Type 'help' to see available commands."]);
  }
}
