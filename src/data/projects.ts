export type Project = {
  number: string;
  slug: string;
  featured?: boolean;
  flow: string[];
  context: string;
  title: string;
  problem: string;
  contribution: string;
  decisions: string;
  outcome: string;
  technologies?: string[];
  details?: { title: string; body: string; items?: string[] }[];
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "high-volume-etl",
    featured: true,
    flow: ["Step Functions orchestration", "Delivery Lambdas", "Transformation Lambdas", "Ingestion Lambdas"],
    context: "AWS · Data engineering",
    title: "Bringing high volumes of customer data into the platform",
    problem: "Large volumes of customer data needed a complete path from delivery through transformation and ingestion, with visibility into how the pipeline was running.",
    contribution: "I built the end-to-end ETL pipeline on AWS, using Step Functions to coordinate multiple Lambda functions across delivery, transformation, and ingestion.",
    decisions: "I organized the pipeline into coordinated processing stages and brought SQS, KMS security keys, and observability into the architecture. The work covered both moving the data and making the system operable.",
    outcome: "Delivered a complete AWS-based ETL pipeline with coordinated processing, observability, and KMS-backed security.",
    technologies: ["AWS Step Functions", "AWS Lambda", "Amazon SQS", "AWS KMS", "ETL", "Observability"],
    details: [
      {
        title: "Coordinate the processing stages",
        body: "Step Functions coordinated multiple Lambda functions responsible for data delivery, transformation, and ingestion. My scope covered the complete pipeline, from delivery through ingestion.",
      },
      {
        title: "Include operations and security in the architecture",
        body: "The system included SQS, KMS security keys, and observability. These were part of the delivery architecture alongside the data processing itself.",
      },
    ],
  },
  {
    number: "02",
    slug: "self-serve-connectors",
    featured: true,
    flow: ["Application connection", "Reusable integration logic", "Application-specific connector", "Self-serve setup"],
    context: "Product integrations · Reusable connectors",
    title: "Turning application integrations into self-serve connectors",
    problem: "Application integrations needed reusable connection building blocks and a self-serve way to connect customer data.",
    contribution: "I built self-serve connectors for Decagon, Google Play Store, Intercom, Qualtrics, Salesforce, Snowflake, and Zendesk, alongside reusable OAuth integration components for Zoom and Zendesk.",
    decisions: "I built connection components for reuse across OAuth applications while handling each application's integration requirements in its connector.",
    outcome: "Delivered self-serve connectors across these applications and reusable OAuth components for further integration work.",
    technologies: ["OAuth", "APIs", "Self-serve integrations", "Reusable connectors"],
    details: [
      {
        title: "Self-serve data connectors",
        body: "I built the integrations that supported self-serve connections to these applications and data sources:",
        items: ["Decagon", "Google Play Store", "Intercom", "Qualtrics", "Salesforce", "Snowflake", "Zendesk"],
      },
      {
        title: "Reusable OAuth building blocks",
        body: "I also built reusable integration connection components for OAuth applications, including Zoom and Zendesk. This work focused on carrying shared connection logic into subsequent integrations.",
      },
    ],
  },
  {
    number: "03",
    slug: "customer-data-delivery",
    featured: true,
    flow: ["Source & access constraints", "Architecture trade-offs", "Agreed delivery approach", "Customer data ingestion"],
    context: "Enterprise delivery · Multi-month projects",
    title: "Delivering customer data without direct database access",
    problem: "Customers needed data brought in from internal databases and warehouses but could not grant a direct connection because of security concerns.",
    contribution: "I worked with customer and internal teams over multi-month projects to understand the constraints, decide on trade-offs, and build an architecture for bringing the data in.",
    decisions: "I treated the customer's access restrictions as a starting point for the architecture. We worked through the delivery trade-offs together and agreed on how the data could reach the platform.",
    outcome: "Established data delivery architectures that brought customer data in while working within the agreed access constraints.",
    technologies: ["Solution architecture", "Databases & warehouses", "Security constraints", "Customer delivery"],
    details: [
      {
        title: "Start with the access boundary",
        body: "A direct database or warehouse connection was not available. I worked with the teams to understand the source systems and security constraints before deciding on the delivery architecture.",
      },
      {
        title: "Make the trade-offs with the teams",
        body: "The work included technical decisions and alignment across the customer and internal teams. We chose an approach for bringing in the data that worked within the customer's restrictions.",
      },
      {
        title: "Stay with the delivery",
        body: "These engagements spanned multiple months. My work connected architecture decisions to the implementation needed to bring customer data into the platform.",
      },
    ],
  },
  {
    number: "04",
    slug: "mcp-connectors",
    flow: ["Application APIs", "Nango integration", "MCP connector", "Connected tools"],
    context: "Applied AI · MCP integrations",
    title: "Connecting applications through MCP with Nango",
    problem: "Application connections also needed to be available through Model Context Protocol (MCP), alongside the data integration work.",
    contribution: "I built MCP connectors using Nango for monday.com, Microsoft Outlook Calendar, and custom integrations.",
    decisions: "I used Nango for the MCP integration work and built application-specific and custom connectors around the connections we needed.",
    outcome: "Made monday.com and Microsoft Outlook Calendar available through MCP, alongside custom connections.",
    technologies: ["MCP", "Nango", "monday.com", "Microsoft Outlook Calendar"],
    details: [
      {
        title: "Application and custom connectors",
        body: "The MCP work included monday.com and Microsoft Outlook Calendar, as well as custom connectors. Nango was the framework used for these integrations.",
        items: ["monday.com", "Microsoft Outlook Calendar", "Custom MCP integrations"],
      },
    ],
  },
  {
    number: "05",
    slug: "integration-team",
    flow: ["Customer requirements", "Integration engineering", "Delivery documentation", "Customer handoff"],
    context: "Observe.AI · Integration Lead",
    title: "Building an integration team that could deliver independently",
    problem: "The integration function needed to support technical pre-sales, implementation, and strategic enterprise customer delivery.",
    contribution: "I built the team from scratch and stayed hands-on with integration engineering while shaping delivery plans, documentation, and team processes.",
    decisions: "I focused on repeatable documentation, clear delivery ownership, and customer handoffs so the work could move across the team.",
    outcome: "The team became self-sustaining. I also owned integration strategy and technical delivery for DoorDash, SoFi, and Uber.",
  },
  {
    number: "06",
    slug: "pipeline-validation",
    flow: ["Snowflake, webhooks & CSV", "Quality & watermark checks", "Ingestion diagnostics", "Documented follow-up"],
    context: "Data integrations · Validation tooling",
    title: "Making pipeline checks repeatable",
    problem: "Data pipelines called for consistent validation and a clearer way to investigate ingestion issues.",
    contribution: "I created checks for Snowflake, webhooks, CSV files, watermarks, and ingestion diagnostics.",
    decisions: "The checks focus on data quality and root-cause investigation, with documented handoffs for follow-up.",
    outcome: "Engineers gained a repeatable way to validate data and investigate ingestion problems.",
  },
  {
    number: "07",
    slug: "onboarding-workflows",
    flow: ["API-backed onboarding", "SSO & MFA", "Implementation progress", "Customer handoff"],
    context: "Customer onboarding · Platform workflows",
    title: "Giving implementation teams a clearer onboarding view",
    problem: "Onboarding needed a self-service surface for implementation state, access, and customer progress.",
    contribution: "I developed dashboard workflows with API-backed onboarding steps, SSO and MFA, and handoff visibility.",
    decisions: "I brought access and onboarding progress into the same workflow, with customer-facing clarity as a design goal.",
    outcome: "Onboarding progress and customer handoffs could be viewed in one place.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const supportingProjects = projects.filter((project) => !project.featured);

