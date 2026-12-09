import film from "../assets/film/hero-film.mp4";
import filmSmall from "../assets/film/hero-film-720.mp4";
import filmWebm from "../assets/film/hero-film.webm";
import filmSmallWebm from "../assets/film/hero-film-720.webm";
import filmPoster from "../assets/film/hero-poster.jpg";
import planning from "../assets/raivan-planning-v5.jpg";
import planningSmall from "../assets/raivan-planning-v5-small.jpg";
import privateImage from "../assets/private.webp";
import enterpriseImage from "../assets/enterprise.webp";

// Working approved copy from BRIEF.md. Keep wording and punctuation verbatim.
export const copy = {
  hero: {
    title: "Your independent security advisers.",
    body: "We advise individuals, families and enterprises on security strategy, oversee their existing arrangements and independently verify their effectiveness.",
    action: "Discover our approach",
  },
  approach: {
    title: "Having security and knowing it works are two different things.",
    body: "Your security may involve many people, systems and providers. RAIVAN brings the independent expertise to assess how effectively they work together, identify what may be overlooked and guide what needs to change.",
  },
  methodology: {
    number: "4,174",
    caption: "Audit task entries across six stages of security assurance.",
    body: "A structured framework for identifying risks, evaluating security effectiveness and assessing operational readiness.",
    action: "Explore our methodology",
    note: "Applicable assessments are selected for each engagement. The framework includes cross-filed task entries.",
  },
  clients: {
    title:
      "For those who have too much at stake to leave their security unverified.",
    private: {
      title: "Private clients.",
      body: "Routine performance is not the same as crisis readiness. We independently assess your personal, family and estate security and, through controlled exercises, evaluate how effectively your existing security teams and systems respond under pressure.",
      action: "Private advisory",
    },
    enterprise: {
      title: "Enterprise clients.",
      body: "When security affects profitability, asset integrity and operational continuity, its effectiveness becomes a leadership responsibility. We independently evaluate existing controls, identify overlooked exposures and assess preparedness for events that could disrupt business operations.",
      action: "Enterprise advisory",
    },
  },
  firm: {
    title: "Special Forces experience. A culture of discretion.",
    paragraphs: [
      "Led by Special Forces officers, RAIVAN brings a discipline of anticipating risk, meticulous planning and sound judgement under pressure to the security decisions our clients face.",
      "This experience informs a structured methodology for assessing risk, evaluating preparedness and independently verifying security effectiveness.",
    ],
    confidentiality: "Confidentiality is fundamental to our work.",
    note: "We do not publish the identities of our clients or details of their security arrangements. Discretion is integral to every relationship we undertake.",
  },
  contact: {
    title: "It begins with a conversation.",
    body: "Every security environment is different. We begin by understanding yours.",
    action: "Request a private consultation",
  },
  footer: "RAIVAN GLOBAL — Independent Security Advisory & Assurance",
} as const;

export const images = {
  private: privateImage,
  enterprise: enterpriseImage,
  planning: { src: planning, small: planningSmall, width: 1254, height: 1254 },
} as const;

// Hero film: shoulder title, aerial estate, survey plan (scripts/build-hero-film.sh).
export const heroFilm = {
  src: film,
  small: filmSmall,
  webm: filmWebm,
  smallWebm: filmSmallWebm,
  poster: filmPoster,
  // Shot boundaries in seconds, used by the progress indicator.
  shots: [0, 5.6, 10.2, 16],
} as const;

// Section labels follow the numbered structure in BRIEF.md.
export const sections = {
  approach: ["02", "The RAIVAN difference"],
  methodology: ["", "Our methodology"],
  clients: ["03", "Who we advise"],
  firm: ["04", "The firm"],
  contact: ["05", "Contact"],
} as const;

// Methodology and advisory details retained from the supplied HTML prototype.
export const stages = [
  {
    name: "Assess",
    description: "Understand risks and existing arrangements.",
  },
  { name: "Anticipate", description: "Consider evolving exposure." },
  { name: "Plan", description: "Guide appropriate security measures." },
  { name: "Prepare", description: "Evaluate crisis preparedness." },
  { name: "Train", description: "Develop relevant readiness and competence." },
  {
    name: "Assure",
    description: "Verify effectiveness and review improvements.",
  },
] as const;
export type DialogKind =
  "methodology" | "private" | "enterprise" | "contact" | "privacy";
export type OpenDialog = (kind: DialogKind) => void;
