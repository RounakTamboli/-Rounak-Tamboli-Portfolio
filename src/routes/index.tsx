import { useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Target,
  X,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/portfolio/Reveal";
import { Terminal } from "@/components/portfolio/Terminal";
import { Text } from "@/components/portfolio/Text";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rounak Tamboli — Ethical Hacking & Web Security Portfolio" },
      {
        name: "description",
        content:
          "Rounak Tamboli is a Computer Science student in Nashik seeking junior penetration tester and cybersecurity trainee roles. Skills, practice work, internship and contact.",
      },
      {
        property: "og:title",
        content: "Rounak Tamboli — Ethical Hacking & Web Security Portfolio",
      },
      {
        property: "og:description",
        content:
          "Skills, hands-on practice, internship and contact details of an aspiring penetration tester from Nashik, India.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "internship", label: "Internship" },
  { id: "certifications", label: "Certifications" },
  { id: "journey", label: "Journey" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const STATUS_STYLE: Record<string, string> = {
  Completed: "border-primary/40 bg-primary/10 text-primary",
  Practising: "border-teal/40 bg-teal/10 text-teal",
  Learning: "border-border bg-muted text-muted-foreground",
  Planned: "border-dashed border-border text-muted-foreground",
};

function Status({ children }: { children: string }) {
  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
        STATUS_STYLE[children] ?? STATUS_STYLE["Learning"] ?? ""
      }`}
    >
      {children}
    </span>
  );
}

function Section({
  id,
  index,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            {index} // {id}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro ? <p className="mt-3 max-w-2xl text-muted-foreground">{intro}</p> : null}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="truncate font-mono text-sm font-medium">
          <span className="text-primary">~/</span>rounak-tamboli
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Sections (mobile)"
          className="grid grid-cols-2 gap-1 border-t border-border px-5 py-3 lg:hidden"
        >
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function Index() {
  const {
    profile: p,
    about,
    highlights,
    skills,
    projects,
    internship,
    certifications,
    journey,
  } = portfolio;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Home */}
        <section id="home" className="relative scroll-mt-20 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-grid" />
          <div className="pointer-events-none absolute inset-0 hero-glow" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Open to junior roles and traineeships
              </p>
              <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                {p.name}
                <span className="cursor-blink text-primary">_</span>
              </h1>
              <p className="mt-4 font-mono text-sm text-gradient sm:text-base">{p.headline}</p>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">{p.tagline}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="size-4" /> Contact me
                </a>
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <FileText className="size-4" /> View resume
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-primary" /> {p.location}
              </p>
            </div>

            <div className="min-w-0">
              <Terminal />
            </div>
          </div>

          <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8">
            <dl className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item, i) => (
                <Reveal key={item.label} delay={i * 80}>
                  <div className="h-full rounded-xl border border-border bg-card/70 p-5">
                    <dt className="font-display text-2xl font-semibold text-primary">
                      {item.value}
                    </dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{item.label}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <Section id="about" index="01" title="About me">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="space-y-4 text-lg leading-relaxed text-muted-foreground">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
            <Reveal delay={100}>
              <ul className="space-y-5 rounded-xl border border-border bg-card p-6 text-sm">
                <li className="flex gap-3">
                  <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-medium">{p.education}</p>
                    <p className="mt-1 text-muted-foreground">
                      <Text>{p.college}</Text>
                      {p.graduationYear ? (
                        <>
                          {" "}
                          · <Text>{p.graduationYear}</Text>
                        </>
                      ) : null}
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Target className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-medium">Roles I'm looking for</p>
                    <p className="mt-1 text-muted-foreground">{p.targetRoles.join(" · ")}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-medium">Preferred locations</p>
                    <p className="mt-1 text-muted-foreground">{p.preferredLocations.join(" · ")}</p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section
          id="skills"
          index="02"
          title="Skills"
          intro="What I'm working with right now, labelled by how far along I honestly am."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {skills.map((group, i) => (
              <Reveal key={group.group} delay={i * 80}>
                <div className="h-full rounded-xl border border-border bg-card p-6">
                  <h3 className="font-display text-lg font-semibold">{group.group}</h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-start justify-between gap-3 text-sm"
                      >
                        <span className="min-w-0">{item.name}</span>
                        <Status>{item.status}</Status>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          index="03"
          title="Projects and practice"
          intro="Hands-on work so far: labs, wargames and one real-world report."
        >
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={project.title} delay={(i % 2) * 80}>
                <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                  <p className="font-mono text-xs uppercase tracking-wider text-teal">
                    {project.type}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    <Text>{project.summary}</Text>
                  </p>
                  {project.details.length > 0 ? (
                    <dl className="mt-4 space-y-3 border-t border-border pt-4 text-sm">
                      {project.details.map((group) => (
                        <div key={group.topic}>
                          <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                            {group.topic} · {group.items.length}
                          </dt>
                          <dd className="mt-1.5">
                            <ul className="space-y-1 text-muted-foreground">
                              {group.items.map((item) => (
                                <li key={item} className="flex gap-2 leading-snug">
                                  <span aria-hidden className="text-teal">
                                    ›
                                  </span>
                                  <span className="min-w-0">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        Platform <ArrowUpRight className="size-4" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="internship" index="04" title="Internship">
          <Reveal>
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 gap-4">
                  <Briefcase className="mt-1 size-6 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold">
                      {internship.organisation}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      <Text>{internship.role}</Text>
                    </p>
                  </div>
                </div>
                <p className="font-mono text-xs text-muted-foreground">
                  {internship.duration} · <Text>{internship.dates}</Text>
                </p>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {internship.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <Text>{point}</Text>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>

        <Section id="certifications" index="05" title="Certifications">
          <div className="grid gap-5 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 80}>
                <div className="flex h-full gap-4 rounded-xl border border-border bg-card p-6">
                  <Award className="mt-0.5 size-6 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <h3 className="font-medium">
                      <Text>{cert.name}</Text>
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {cert.issuer}
                      {cert.date ? (
                        <>
                          {" "}
                          · <Text>{cert.date}</Text>
                        </>
                      ) : null}
                    </p>
                    {cert.link ? (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        View credential <ArrowUpRight className="size-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="journey" index="06" title="Learning journey">
          <ol className="relative space-y-6 border-l border-border pl-8">
            {journey.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute -left-[2.3rem] top-1.5 size-3 rounded-full border-2 border-primary bg-background" />
                <Reveal delay={i * 50}>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                    <Status>{step.status}</Status>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <Text>{step.detail}</Text>
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="resume"
          index="07"
          title="Resume"
          intro="A one-page resume built from the same details as this site."
        >
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="flex min-w-0 items-center gap-4">
                <FileText className="size-8 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold">{p.name} — Resume</p>
                  <p className="text-sm text-muted-foreground">
                    Open it, then print or save it as a PDF.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <FileText className="size-4" /> Open resume
                </Link>
                {p.resumeFileUrl ? (
                  <a
                    href={p.resumeFileUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                  >
                    <Download className="size-4" /> Download PDF
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        </Section>

        <Section
          id="contact"
          index="08"
          title="Get in touch"
          intro="I'm happy to talk about junior roles, traineeships and internships in Nashik, Pune or Mumbai."
        >
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: Mail, label: "Email", value: p.email, href: `mailto:${p.email}` },
              {
                icon: Phone,
                label: "Phone",
                value: p.phone,
                href: `tel:${p.phone.replace(/\s/g, "")}`,
              },
              {
                icon: ArrowUpRight,
                label: "LinkedIn",
                value: "rounak-tamboli",
                href: p.linkedin,
              },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex h-full items-center gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary"
                >
                  <item.icon className="size-6 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 truncate font-medium">{item.value}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8">
        <p className="mx-auto max-w-6xl px-5 text-center font-mono text-xs text-muted-foreground sm:px-8">
          {p.name} · {p.location}
        </p>
      </footer>
    </div>
  );
}
