import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Text } from "@/components/portfolio/Text";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Rounak Tamboli" },
      {
        name: "description",
        content:
          "Printable resume of Rounak Tamboli: ethical hacking and web security skills, practice work, internship and certifications.",
      },
      { property: "og:title", content: "Resume — Rounak Tamboli" },
      {
        property: "og:description",
        content:
          "Printable one-page resume for junior penetration testing and cybersecurity roles.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mt-7 border-b border-ink/20 pb-1 font-display text-sm font-semibold uppercase tracking-widest text-ink">
      {children}
    </h2>
  );
}

function ResumePage() {
  const { profile: p, skills, projects, internship, certifications, about } = portfolio;

  return (
    <div className="min-h-screen bg-muted px-4 py-8 print:bg-paper print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-3xl items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Printer className="size-4" /> Print / Save as PDF
        </button>
      </div>

      <article className="mx-auto max-w-3xl rounded-lg bg-paper p-8 text-sm leading-relaxed text-ink shadow-xl sm:p-12 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        <header>
          <h1 className="font-display text-3xl font-bold text-ink">{p.name}</h1>
          <p className="mt-1 text-ink-muted">{p.headline}</p>
          <p className="mt-3 text-ink-muted">
            {p.location} · {p.email} · {p.phone}
          </p>
          <p className="break-all text-ink-muted">{p.linkedin}</p>
        </header>

        <Heading>Profile</Heading>
        <p className="mt-2">{about[0]}</p>
        <p className="mt-1">
          Seeking: {p.targetRoles.join(", ")} · {p.preferredLocations.join(", ")}
        </p>

        <Heading>Education</Heading>
        <p className="mt-2 font-medium">{p.education}</p>
        <p className="text-ink-muted">
          <Text>{p.college}</Text>
          {p.graduationYear ? (
            <>
              {" "}
              · <Text>{p.graduationYear}</Text>
            </>
          ) : null}
        </p>

        <Heading>Skills</Heading>
        <ul className="mt-2 space-y-1">
          {skills.map((group) => (
            <li key={group.group}>
              <span className="font-medium">{group.group}:</span>{" "}
              {group.items.map((i) => `${i.name} (${i.status.toLowerCase()})`).join(", ")}
            </li>
          ))}
        </ul>

        <Heading>Internship</Heading>
        <p className="mt-2 font-medium">
          <Text>{internship.role}</Text> — {internship.organisation}
        </p>
        <p className="text-ink-muted">
          {internship.duration} · <Text>{internship.dates}</Text>
        </p>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {internship.points.map((point) => (
            <li key={point}>
              <Text>{point}</Text>
            </li>
          ))}
        </ul>

        <Heading>Practice and findings</Heading>
        <ul className="mt-2 space-y-2">
          {projects.map((project) => (
            <li key={project.title}>
              <span className="font-medium">{project.title}</span>{" "}
              <span className="text-ink-muted">({project.type})</span>
              <br />
              <Text>{project.summary}</Text>
              {project.details.length > 0 ? (
                <>
                  <br />
                  <span className="text-ink-muted">
                    {project.details
                      .map((group) => `${group.topic} (${group.items.length})`)
                      .join(", ")}
                  </span>
                </>
              ) : null}
            </li>
          ))}
        </ul>

        <Heading>Certifications</Heading>
        <ul className="mt-2 space-y-1">
          {certifications.map((cert) => (
            <li key={cert.name}>
              <Text>{cert.name}</Text> — {cert.issuer}
              {cert.date ? (
                <>
                  {" "}
                  · <Text>{cert.date}</Text>
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
