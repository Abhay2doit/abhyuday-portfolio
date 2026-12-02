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
    title: "Ingesting around one million records a day",
    problem: "Around one million customer records a day needed a complete path from delivery through transformation and ingestion, with visibility into how the pipeline was running.",
    contribution: "I built the end-to-end ETL pipeline on AWS, using Step Functions to coordinate multiple Lambda functions across delivery, transformation, and ingestion.",
    decisions: "I chose Lambda functions over an EC2-hosted script and used Step Functions to coordinate the processing stages, with SQS, KMS keys, and observability in the architecture.",
    outcome: "The pipeline brought in around one million records per day, with coordinated delivery, transformation, and ingestion, plus observability and KMS-backed security.",
    technologies: ["AWS Step Functions", "AWS Lambda", "Amazon SQS", "AWS KMS", "ETL", "Observability"],
    details: [
      {
        title: "Choose Lambda with Step Functions",
        body: "I chose Lambda functions over an EC2-hosted script for the processing. Step Functions coordinated the functions responsible for data delivery, transformation, and ingestion. My scope covered the complete pipeline.",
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
    flow: ["Access constraints", "Agreed architecture", "S3 replication + KMS", "Customer data ingestion"],
    context: "Enterprise delivery · Multi-month projects",
    title: "Delivering customer data without direct database access",
    problem: "Customers needed data brought in from internal databases and warehouses but could not grant a direct connection because of security concerns.",
    contribution: "I worked with customer and internal teams over multi-month projects to understand the constraints, agree on the architecture, and set up data delivery through Amazon S3 replication with KMS keys.",
    decisions: "We chose S3 replication with KMS keys over SFTP, working within the customer's restrictions on direct database and warehouse access.",
    outcome: "Enabled customer data ingestion through S3 replication with KMS keys, within the agreed access constraints.",
    technologies: ["Solution architecture", "Amazon S3 replication", "AWS KMS", "Databases & warehouses", "Customer delivery"],
    details: [
      {
        title: "Start with the access boundary",
        body: "A direct database or warehouse connection was not available. I worked with the teams to understand the source systems and security constraints before deciding on the delivery architecture.",
      },
      {
        title: "Choose S3 replication over SFTP",
        body: "We chose Amazon S3 replication with KMS keys instead of SFTP. I worked with the customer and internal teams to agree on this delivery architecture within the restrictions on direct access to the source databases and warehouses.",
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
    flow: ["Application & custom connections", "MCP integration", "Dashboard", "Workflow use"],
    context: "Applied AI · MCP integrations",
    title: "Connecting applications through MCP with Nango",
    problem: "Dashboard workflows needed to support application integrations as well as custom and niche Model Context Protocol (MCP) connections.",
    contribution: "I built MCP connectors using Nango for monday.com and Microsoft Outlook Calendar, and added support for bringing custom or niche MCP connections into dashboard workflows.",
    decisions: "I supported application-specific connectors alongside bring-your-own MCP connections, so users could include their own or niche MCPs in the workflow.",
    outcome: "Dashboard workflows could use monday.com and Microsoft Outlook Calendar integrations alongside users' own and niche MCP connections.",
    technologies: ["MCP", "Nango", "monday.com", "Microsoft Outlook Calendar", "Dashboard workflows", "Bring-your-own MCP"],
    details: [
      {
        title: "Application and custom connectors",
        body: "The MCP work included monday.com and Microsoft Outlook Calendar, as well as custom connectors. Nango was the framework used for these integrations.",
        items: ["monday.com", "Microsoft Outlook Calendar", "Custom MCP integrations"],
      },
      {
        title: "Bring custom MCPs into the dashboard",
        body: "I added support for users to bring their own or niche MCP connections into dashboard workflows, extending which integrations they could include in a workflow.",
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

