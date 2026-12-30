import { Plus } from "lucide-react";
import { profile, sitePath } from "@/data/profile";
import "@/styles/about.css";

const experience = [
  {
    company: profile.company,
    logo: "cresta.png",
    role: profile.role,
    period: "Dec 2026 — Present",
    detail: "I support customers across Asia Pacific as part of Cresta’s customer engineering team.",
  },
  {
    company: "Enterpret",
    logo: "enterpret.png",
    role: "Forward-Deployed Engineer (FDE)",
    period: "Mar 2026 — Dec 2026",
    detail:
      "I worked with customers from the first design conversation through implementation, validation and rollout. When a need kept coming up, I worked with Product, Engineering and Customer Success to build a reusable integration.",
  },
  {
    company: "Observe.AI",
    logo: "observe-ai.svg",
    role: "Integration Lead",
    period: "Feb 2024 — Mar 2026",
    detail:
      "I built the integrations team and led technical delivery for enterprise customers. I stayed hands-on with engineering while establishing how the team documented its work and handed it over to customers. I also worked as an Implementation Engineer and Senior Implementation Engineer (Mar 2020 — Apr 2024).",
  },
  {
    company: "Unbxd (Netcore)",
    logo: "unbxd.jpg",
    role: "Solution Engineer",
    period: "Aug 2019 — Mar 2020",
    detail:
      "I worked with customers to turn onboarding requirements into implementation plans and helped them integrate their applications.",
  },
  {
    company: "Bloomreach",
    logo: "bloomreach.png",
    role: "Solution Engineer",
    period: "Sep 2017 — Jul 2019",
    detail: "I delivered customer integrations, investigated implementation issues and handled escalations.",
  },
  {
    company: "LTI",
    logo: "lti.png",
    role: "Software Engineer",
    period: "Nov 2014 — Sep 2017",
    detail: "I worked on enterprise applications and resolved issues reported by clients.",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="bio-career anchor-section" aria-labelledby="experience-title">
    <div className="container mx-auto bio-split">
      <h2 data-reveal id="experience-title">
        Experience
      </h2>
      <div>
        <ol>
          {experience.map((item) => (
            <li data-reveal key={item.company}>
              <details>
                <summary>
                  <span className="bio-logo">
                    <img
                      src={sitePath(`/logos/${item.logo}`)}
                      width="40"
                      height="40"
                      loading="lazy"
                      decoding="async"
                      alt=""
                    />
                  </span>
                  <span className="bio-role">
                    <strong>{item.company}</strong>
                    {item.role}
                  </span>
                  <span className="bio-period">{item.period}</span>
                  <span className="bio-toggle">
                    <Plus size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </summary>
                <p>{item.detail}</p>
              </details>
            </li>
          ))}
        </ol>
        <a className="bio-credits" href={sitePath("/logos/credits.txt")}>
          Logo credits
        </a>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
