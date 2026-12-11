import { sitePath } from "@/data/profile";

const experience = [
  {
    company: "Enterpret",
    logo: "enterpret.png",
    role: "Solutions Architect, Applied AI · Forward-Deployed Engineering",
    period: "Mar 2026 — Present",
    detail: "Own architecture and technical delivery for customer engagements, from discovery and solution design through integration, validation, and rollout. Work across Product, Engineering, and Customer Success to resolve delivery constraints and turn recurring integration needs into reusable capability.",
  },
  {
    company: "Observe.AI",
    logo: "observe-ai.svg",
    role: "Integration Lead",
    period: "Feb 2024 — Mar 2026",
    detail: "Built the integration team from scratch and owned enterprise integration strategy and technical delivery for DoorDash, SoFi, and Uber. Established delivery ownership, documentation, and customer handoffs as the team became self-sustaining, while staying hands-on with engineering. Earlier roles: Senior Implementation Engineer and Implementation Engineer (Mar 2020 — Apr 2024).",
  },
  {
    company: "Unbxd (Netcore)",
    logo: "unbxd.jpg",
    logoClass: "employer-unbxd",
    role: "Solution Engineer",
    period: "Aug 2019 — Mar 2020",
    detail: "Worked with customers on application integrations and implementation planning, connecting onboarding requirements to the technical delivery.",
  },
  {
    company: "Bloomreach",
    logo: "bloomreach.png",
    role: "Solution Engineer",
    period: "Sep 2017 — Jul 2019",
    detail: "Delivered customer integrations and investigated issues across the implementation, troubleshooting, and escalation process.",
  },
  {
    company: "LTI",
    logo: "lti.png",
    role: "Software Engineer",
    period: "Nov 2014 — Sep 2017",
    detail: "Enterprise application engineering and client issue resolution, establishing the technical foundation for later integration and architecture work.",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-space anchor-section border-t border-border" aria-labelledby="experience-title">
    <div className="container mx-auto px-4 md:px-8">
      <div data-reveal className="mb-12 md:mb-14">
        <p className="eyebrow mb-4">Experience</p>
        <h2 id="experience-title" className="section-title">Architecture and delivery experience.</h2>
      </div>
      <ol className="divide-y divide-border border-y border-border">
        {experience.map((item) => (
          <li data-reveal key={item.company} className="grid gap-2 py-6 md:grid-cols-12 md:gap-8 md:py-7">
            <div className="employer-identity md:col-span-3">
              <div className="employer-logo" aria-hidden="true"><img className={item.logoClass} src={sitePath(`/logos/${item.logo}`)} width="48" height="48" loading="lazy" decoding="async" alt="" /></div>
              <div>
                <h3 className="text-lg font-semibold">{item.company}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.period}</p>
              </div>
            </div>
            <div className="md:col-span-9">
              <p className="font-medium">{item.role}</p>
              <p className="mt-2 max-w-3xl text-base leading-7 text-muted-foreground">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <a className="employer-logo-credits" href={sitePath("/logos/credits.txt")}>Logo credits</a>
    </div>
  </section>
);

export default ExperienceSection;
