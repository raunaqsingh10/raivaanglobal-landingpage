// Extended homepage copy, drawn from the Private Client Introduction (V0.6) and
// the Strategic Briefing (V2). DRAFT: pending partner approval. Once approved,
// add these passages to BRIEF.md so `npm run check:copy` protects them too.

export const independence = {
  title: "Who looks after the complete picture?",
  body: "Your providers may each be excellent at what they do.",
  providers: [
    { name: "Security agency", role: "Manages personnel" },
    { name: "Technology provider", role: "Maintains systems" },
    { name: "Estate and site teams", role: "Manage residences and facilities" },
  ],
  raivan: "Independently verifies your security as a whole.",
  commitments: ["No equipment sales.", "No guard force.", "No vendor commissions."],
  close: "Your security interests come first.",
  note: "If this responsibility is already well covered, additional assurance may not be needed.",
} as const;

export type Situation = { title: string; situation: string; question: string };

export const situations = {
  title: "Consider the following situations.",
  body: "Some may already be fully addressed in your security arrangements.",
  private: [
    {
      title: "A business threat becomes personal",
      situation: "A serious business dispute leads to a credible threat against you or your family.",
      question: "How quickly could your protection adapt to the new threat?",
    },
    {
      title: "Your family has its own security needs",
      situation: "Your spouse, children and parents lead different lives and may face different risks.",
      question: "Has each family member’s protection been considered independently?",
    },
    {
      title: "Detection without prevention",
      situation: "A serious incident occurs at your residence. Your cameras, alarms and security personnel are all operational.",
      question: "Has the full response been tested, rather than just the equipment?",
    },
    {
      title: "Misuse of trusted access",
      situation: "A trusted person abuses legitimate responsibilities. The impact may include personal harm, theft or loss of confidentiality.",
      question: "How is trust supported by appropriate safeguards?",
    },
    {
      title: "A convincing impersonation",
      situation: "Someone impersonates a trusted individual and makes an urgent request to your family or staff.",
      question: "Are the people around you prepared for deception?",
    },
    {
      title: "A crisis that needs everyone at once",
      situation: "A serious threat involves your family. Your security team, estate staff and advisers need to act together.",
      question: "Have they rehearsed their response together under controlled conditions?",
    },
  ] satisfies Situation[],
  enterprise: [
    {
      title: "When the records agree",
      situation: "Every purchase and stock movement is documented. Management receives regular reports.",
      question: "Have the actual quantities, grades and movements been independently verified?",
    },
    {
      title: "When a loss has no clear owner",
      situation: "A shipment arrives with a discrepancy. Dispatch, transport and receiving teams each have their own records.",
      question: "Can the business establish what happened and who is responsible?",
    },
    {
      title: "The protection you pay for",
      situation: "Personnel are deployed. Equipment is maintained. Contracts appear to be fulfilled.",
      question: "Has anyone measured whether the protection delivered meets the business’s needs?",
    },
    {
      title: "When conditions change",
      situation: "Individual security systems perform well during normal operations.",
      question: "Has their combined performance been tested when a disruption could halt critical operations?",
    },
    {
      title: "When a loss cannot be substantiated",
      situation: "A substantial loss occurs. Incident reports exist, but the underlying evidence may be incomplete.",
      question: "Can the business establish accountability?",
    },
    {
      title: "Closed, but not solved",
      situation: "A deficiency is identified. Corrective action is reported complete.",
      question: "Has anyone independently retested the fix?",
    },
  ] satisfies Situation[],
};

export const verify = {
  title: "We test performance, not just presence.",
  body: "Evidence of effectiveness, not just an inspection of what is installed.",
  items: [
    { name: "Security systems", text: "Whether cameras, alarms and access systems perform as intended." },
    { name: "Personnel readiness", text: "What your teams know and how effectively they respond." },
    { name: "Emergency preparedness", text: "Coordinated responses, evaluated through controlled exercises." },
    { name: "Independent security challenges", text: "Separately commissioned, authorised exercises that challenge your protection." },
  ],
  chainTitle: "Detecting a threat is not the same as preventing harm.",
  chain: [
    { name: "Detect", text: "Recognise the incident" },
    { name: "Assess", text: "Understand the situation" },
    { name: "Respond", text: "Take appropriate action" },
    { name: "Protect", text: "Safeguard occupants" },
  ],
  chainGroups: ["Cameras and alarms", "Security personnel and procedures"],
  chainNote: "A threat can be recorded without harm being prevented.",
} as const;

export const depth = {
  stats: [
    { value: "6", label: "Stages" },
    { value: "16", label: "Security categories" },
    { value: "184", label: "Subcategories" },
  ],
  coverage: "Every applicable subcategory is audited in full. Exclusions are documented with reasons.",
  weakness: "One critical weakness can outweigh hundreds of satisfactory checks.",
  how: "Day and night inspections. Timed responses. Controlled exercises.",
  timingTitle: "Indicative initial assessment",
  timing: [
    { scope: "Family, one residence", onSite: "3–4 days on site", briefing: "4–5 weeks to final briefing" },
    { scope: "Plant, warehouse or logistics site", onSite: "6–10 days on site", briefing: "7–10 weeks to final briefing" },
  ],
  timingNote: "Indicative timing from signed scope.",
} as const;

export const receive = {
  title: "What changes once you appoint RAIVAN?",
  items: [
    {
      name: "Know where you stand",
      text: "A signed, confidential report explains what works and what needs attention. Critical findings are raised immediately.",
      deliverable: "Signed confidential report",
    },
    {
      name: "Know what to do",
      text: "A prioritised security plan and action tracker set out what to improve, who is responsible and by when.",
      deliverable: "Security plan and action tracker",
    },
    {
      name: "Verify improvements",
      text: "A follow-up review about 90 days after the report. Actions are closed only when retesting confirms the fix works.",
      deliverable: "Follow-up review, about 90 days",
    },
  ],
  note: "We retain what works. Reports go only to named recipients.",
} as const;

export const engage = {
  title: "Three ways to work with RAIVAN.",
  body: "Choose the level of involvement that suits your existing arrangements.",
  models: [
    { name: "Strategic assessment", text: "Independent assessment, security plan and a follow-up review after about 90 days." },
    { name: "Security partnership", text: "Annual support, a named Lead Auditor and half-yearly independent re-audits." },
    { name: "Dedicated security office", text: "A dedicated former Special Forces executive overseeing security day to day, backed by senior review." },
  ],
  partnershipTitle: "With an annual partnership",
  partnership: [
    { name: "Someone who knows your security", text: "A named RAIVAN professional to advise you as your needs evolve." },
    { name: "When your circumstances change", text: "Focused assessments for a new home, travel or a new security concern." },
    { name: "Protection that stays under review", text: "Monthly action updates, regular inspections and preparedness exercises." },
  ],
  incident: { value: "24/7", text: "Telephone access to a named senior RAIVAN leader for critical incidents." },
  note: "Both annual models include the initial assessment and plan. Scope and fees are agreed confidentially.",
} as const;

export const firmRoles = {
  roles: [
    { name: "Operational leadership", text: "Experienced leadership directs strategy and the quality of security delivery." },
    { name: "Independent assessments", text: "Former Special Forces personnel assess threats and evaluate existing protection." },
    { name: "Training and preparedness", text: "Experienced personnel prepare teams and evaluate readiness under pressure." },
    { name: "Dedicated oversight", text: "A former Special Forces executive provides day-to-day oversight in a dedicated engagement." },
  ],
  partners: "Qualified specialist partners support technical work outside our core expertise.",
} as const;
