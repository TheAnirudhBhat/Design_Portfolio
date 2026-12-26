"use client";

const experience = [
  {
    company: "slice",
    logoText: "s", logoUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/e1/c4/28/e1c42858-b7f5-841a-2f77-8525ab82ec57/AppIcon-0-0-1x_U007emarketing-0-7-0-sRGB-85-220.png/512x512bb.jpg",
    logoColor: "#D30AD7",
    date: "Jan 2026 – Present",
    roles: [
      { title: "Senior Product Designer", period: "Jan 2026 – Present" },
    ],
    projects: [
      { name: "UPI Payments", desc: "Leading end-to-end UPI payment flows across the slice app." },
      { name: "Credit Card Management", desc: "Detail pages for credit-card surfaces." },
      { name: "Savings (FDs)", desc: "Designing the fixed deposit experience for first-time savers." },
      { name: "DLS 2.0", desc: "Contributing to slice's design system, 80+ components." },
    ],
  },
  {
    company: "MobiKwik",
    logoText: "M", logoUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bd/9b/42/bd9b428c-cf33-1e16-0dc4-cb2888b06bef/AppIcon-0-0-1x_U007epad-0-1-0-sRGB-85-220.png/512x512bb.jpg",
    logoColor: "#00B9F5",
    date: "2022 – 2026",
    roles: [
      { title: "Lead Product Designer", period: "2024 – 2026" },
      { title: "Product Designer", period: "2022 – 2024" },
    ],
    projects: [
      { name: "LENS", desc: "Personal finance dashboard for bank accounts. 10M+ users impacted, ↓40% support queries." },
      { name: "Xtra 2.0", desc: "Savings & FD vertical. ₹150Cr+ AUM." },
      { name: "EPFO Dashboard", desc: "Simplified PF withdrawal. Conversion 7%→12%, retention ~+30%." },
      { name: "UPI Onboarding", desc: "First-time setup flow. +18% first txn." },
      { name: "Design System", desc: "50+ components, ~80% adoption across product teams." },
    ],
  },
  {
    company: "Freelance",
    logoText: "F", logoUrl: "",
    logoColor: "#888888",
    date: "2020 – 2022",
    roles: [
      { title: "UI/UX Designer", period: "2020 – 2022" },
    ],
    projects: [
      { name: "D2C Startups", desc: "End-to-end product design for early-stage consumer brands." },
      { name: "Branding", desc: "Visual identity systems for 3 startups." },
      { name: "Slyricly", desc: "D2C stickers venture — 1,200+ orders." },
    ],
  },
];

export default function Experience() {
  return (
    <section className="v2-experience">
      <h2 className="v2-section-title" id="experience">Experience</h2>

      <div className="v2-exp-list">
        {experience.map((exp) => (
          <div className="v2-exp-block" key={exp.company}>
            <div className="v2-exp-header">
              <div className="v2-exp-company-row">
                <span className="v2-exp-logo" style={{ background: exp.logoColor }}>{exp.logoUrl ? <img src={exp.logoUrl} alt={exp.company} style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : exp.logoText}</span>
                <h3 className="v2-exp-company">{exp.company}</h3>
              </div>
              <span className="v2-exp-date">{exp.date}</span>
            </div>
            <div className="v2-exp-body">
              <div className="v2-exp-col">
                <h4>Role</h4>
                {exp.roles.map((r) => (
                  <div key={r.title}>
                    <p className="v2-exp-role-primary">{r.title}</p>
                    <p className="v2-exp-role-note">{r.period}</p>
                  </div>
                ))}
              </div>
              <div className="v2-exp-col v2-exp-col--projects">
                <h4>Key Projects</h4>
                {exp.projects.map((p) => (
                  <p key={p.name}><strong>{p.name}</strong>: {p.desc}</p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
