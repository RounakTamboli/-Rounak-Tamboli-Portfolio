/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES IN THIS FILE.
 *  Edit the text here and the whole website (and the printable
 *  resume page) updates. Nothing else needs to change.
 *
 *  Anything written in [square brackets] is a placeholder: the
 *  site shows it with a dashed outline so you can spot what is
 *  still missing. Replace it with the real information.
 * ─────────────────────────────────────────────────────────────
 */

/** Your resume PDF. To replace it, send the new file in the chat. */
import resumeFile from "@/assets/Rounak_Tamboli_CV.pdf.asset.json";

/** An optional list shown inside a project card: a topic and the items under it. */
type ProjectDetail = { topic: string; items: string[] };
const noDetails: ProjectDetail[] = [];

export const portfolio = {
  profile: {
    name: "Rounak Tamboli",
    headline: "Ethical Hacking | Web Security | Vulnerability Research",
    tagline:
      "Computer Science student building hands-on skills in web application security, one lab at a time.",
    education: "Pursuing Bachelor of Computer Science",
    college: "Ashoka Center for Business and Computer Studies",
    /** Leave "" to hide it. Once your result is out, write e.g. "Expected 2027". */
    graduationYear: "",
    location: "Nashik, Maharashtra, India",
    targetRoles: ["Junior Penetration Tester", "Ethical Hacker", "Cybersecurity Trainee"],
    preferredLocations: ["Nashik", "Pune", "Mumbai"],
    email: "rounaktamboli07@gmail.com",
    phone: "+91 9359723676",
    linkedin: "https://www.linkedin.com/in/rounak-tamboli-0363b0301",
    /** Optional extra links. Leave "" to hide them. */
    github: "",
    tryHackMe: "",
    /** Link to your resume PDF. Write "" to offer only the printable resume page. */
    resumeFileUrl: resumeFile.url as string,
  },

  about: [
    "I'm a Computer Science undergraduate from Nashik, building a foundation in ethical hacking and web application security.",
    "I learn by doing: working through OverTheWire and TryHackMe, practising PortSwigger Web Security Academy labs, and getting comfortable with Kali Linux, Nmap and Burp Suite. I also identified and responsibly reported a vulnerability on a government website.",
    "I'm early in my career and honest about it. I'm looking for a junior role or traineeship where I can work under experienced testers, follow a proper methodology and keep improving.",
  ],

  /** Short facts shown under the hero. Keep them true and checkable. */
  highlights: [
    { value: "0–10", label: "OverTheWire Bandit levels completed" },
    { value: "1 month", label: "Internship at IqraSec Academy × Cyber Secured India" },
    { value: "1", label: "Vulnerability responsibly reported" },
  ],

  /** status: how far along you honestly are with each item. */
  skills: [
    {
      group: "Tools",
      items: [
        { name: "Kali Linux", status: "Learning" },
        { name: "Nmap", status: "Learning" },
        { name: "Burp Suite", status: "Learning" },
      ],
    },
    {
      group: "Web security",
      items: [
        { name: "OWASP Top 10", status: "Learning" },
        { name: "PortSwigger Web Security Academy labs", status: "Practising" },
      ],
    },
    {
      group: "Practice platforms",
      items: [
        { name: "TryHackMe", status: "Learning" },
        { name: "OverTheWire Bandit (levels 0–10)", status: "Completed" },
      ],
    },
  ],

  projects: [
    {
      title: "Responsible vulnerability disclosure",
      type: "Real-world finding",
      summary:
        "Identified a vulnerability on a government website and reported it to the responsible party. Technical details are kept confidential.",
      tags: ["Responsible disclosure", "Web security"],
      link: "",
      details: noDetails,
    },
    {
      title: "OverTheWire: Bandit",
      type: "Wargame",
      summary:
        "Completed levels 0–10, practising Linux command-line fundamentals such as file handling, permissions and SSH.",
      tags: ["Linux", "Command line"],
      link: "https://overthewire.org/wargames/bandit/",
      details: noDetails,
    },
    {
      title: "PortSwigger Web Security Academy",
      type: "Hands-on labs",
      summary:
        "Practising web vulnerability labs with Burp Suite. 12 labs solved so far across five topics.",
      tags: ["Burp Suite", "OWASP Top 10"],
      link: "https://portswigger.net/web-security",
      /** Labs solved, grouped by topic. Add a new line here each time you solve one. */
      details: [
        {
          topic: "SQL injection",
          items: [
            "SQL injection vulnerability in WHERE clause allowing retrieval of hidden data",
            "SQL injection vulnerability allowing login bypass",
            "SQL injection attack, querying the database type and version on Oracle",
          ],
        },
        {
          topic: "CSRF",
          items: ["CSRF vulnerability with no defenses"],
        },
        {
          topic: "HTTP request smuggling",
          items: ["HTTP request smuggling, basic TE.CL vulnerability"],
        },
        {
          topic: "Access control vulnerabilities",
          items: [
            "Unprotected admin functionality",
            "Unprotected admin functionality with unpredictable URL",
            "User role controlled by request parameter",
            "User ID controlled by request parameter with data leakage in redirect",
          ],
        },
        {
          topic: "Authentication",
          items: [
            "Username enumeration via different responses",
            "2FA simple bypass",
            "Password reset broken logic",
          ],
        },
      ] as ProjectDetail[],
    },
    {
      title: "TryHackMe",
      type: "Guided learning",
      summary: "Working through beginner security rooms. [Add rooms or paths you have completed]",
      tags: ["Kali Linux", "Nmap"],
      link: "",
      details: noDetails,
    },
  ],

  internship: {
    role: "[Your internship title]",
    organisation: "IqraSec Academy × Cyber Secured India",
    duration: "1 month",
    dates: "[Month Year – Month Year]",
    points: [
      "[What you worked on or learned — point 1]",
      "[What you worked on or learned — point 2]",
      "[What you worked on or learned — point 3]",
    ],
  },

  certifications: [
    {
      name: "[Cisco certification name 1]",
      issuer: "Cisco",
      date: "[Month Year]",
      link: "",
    },
    {
      name: "[Cisco certification name 2]",
      issuer: "Cisco",
      date: "[Month Year]",
      link: "",
    },
  ],

  /** Reorder these to match the order things actually happened. */
  journey: [
    {
      title: "Linux and scanning basics",
      detail: "Getting comfortable with Kali Linux and network scanning with Nmap.",
      status: "Learning",
    },
    {
      title: "OverTheWire Bandit",
      detail: "Completed levels 0–10.",
      status: "Completed",
    },
    {
      title: "Web application security",
      detail: "Studying the OWASP Top 10 and practising PortSwigger labs with Burp Suite.",
      status: "Practising",
    },
    {
      title: "Internship",
      detail: "One month at IqraSec Academy × Cyber Secured India.",
      status: "Completed",
    },
    {
      title: "First responsible disclosure",
      detail: "Reported a vulnerability found on a government website.",
      status: "Completed",
    },
    {
      title: "What's next",
      detail: "[Your next goal, e.g. a certification or learning path you are working toward]",
      status: "Planned",
    },
  ],
};

export type Portfolio = typeof portfolio;

/** True for text that is still a [placeholder]. */
export function hasPlaceholder(text: string): boolean {
  return /\[[^\]]+\]/.test(text);
}
