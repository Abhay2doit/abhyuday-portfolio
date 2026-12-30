export type Project = {
  number: string;
  slug: string;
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
    flow: ["Step Functions orchestration", "Delivery Lambdas", "Transformation Lambdas", "Ingestion Lambdas"],
    context: "Data architecture · AWS",
    title: "Orchestrating high-volume ingestion on AWS",
    problem: "Around one million customer records a day needed a coordinated path from delivery through transformation and ingestion, with operational visibility and data security built into the system.",
    contribution: "I owned the pipeline architecture and implementation: Step Functions for orchestration, Lambda functions for processing, and SQS, KMS, and observability across the delivery architecture.",
    decisions: "I chose Lambda with Step Functions over an EC2-hosted script. Orchestration stayed separate from the delivery, transformation, and ingestion functions, with explicit coordination between stages.",
    outcome: "Around one million records ingested daily through the AWS pipeline, with observability and KMS-backed security.",
    technologies: ["AWS Step Functions", "AWS Lambda", "Amazon SQS", "AWS KMS", "ETL", "Observability"],
    details: [
      {
        title: "Separate orchestration from processing",
        body: "Step Functions coordinated the processing stages, while Lambda functions handled delivery, transformation, and ingestion. I designed and built the complete path, including the coordination between those functions.",
      },
      {
        title: "Include the operational architecture",
        body: "SQS, KMS keys, and observability were part of the system alongside the ETL processing. My scope covered how the pipeline ran and how customer data was secured, as well as moving the records into the platform.",
      },
    ],
  },
  {
    number: "02",
    slug: "self-serve-connectors",
    flow: ["Ingest Zendesk tickets, Salesforce accounts and Snowflake events", "Remove duplicate records within each dataset", "Load the clean datasets into a workspace", "Export via SFTP, S3 or webhook"],
    context: "Integration architecture · Reusable connections",
    title: "Connection architecture for self-serve integrations",
    problem: "Customers needed self-serve data connections across applications with different integration requirements. Shared connection logic needed to remain reusable as more connectors were added.",
    contribution: "I delivered seven self-serve data connectors and reusable OAuth connection components for Zoom and Zendesk, separating shared connection logic from application-specific integration requirements.",
    decisions: "I kept reusable OAuth connection components separate from the requirements handled by each application’s connector. This established which logic could carry into subsequent integrations and which belonged to the individual source.",
    outcome: "Self-serve connections across seven applications, with reusable OAuth components for further integration work.",
    technologies: ["OAuth", "APIs", "Self-serve integrations", "Reusable connectors"],
    details: [
      {
        title: "Deliver across different source systems",
        body: "I built the self-serve data connectors for the following applications and sources:",
        items: ["Decagon", "Google Play Store", "Intercom", "Qualtrics", "Salesforce", "Snowflake", "Zendesk"],
      },
      {
        title: "Follow a sample record through the pipeline",
        body: "In this example, a Salesforce account arrives twice with the same ID. The pipeline keeps one copy, then loads the account into the workspace alongside Zendesk tickets and Snowflake events. From there, an export can deliver a file over SFTP, write to an S3 bucket or send a webhook to another app.",
      },
      {
        title: "Define the boundary for reuse",
        body: "The connection components carried the shared OAuth logic, including work for Zoom and Zendesk. Each connector retained its application-specific requirements. The design separated those responsibilities as part of the integration work.",
      },
    ],
  },
  {
    number: "03",
    slug: "customer-data-delivery",
    flow: ["Access constraints", "Agreed architecture", "S3 replication + KMS", "Customer data ingestion"],
    context: "Enterprise architecture · Customer delivery",
    title: "Designing data delivery around enterprise access constraints",
    problem: "Customers needed to ingest data from internal databases and warehouses, but security restrictions ruled out direct source connections.",
    contribution: "I worked with customer and internal teams across multi-month engagements to define the access constraints, agree on the architecture, and implement data delivery through S3 replication with KMS keys.",
    decisions: "We selected S3 replication with KMS over SFTP. The delivery architecture had to fit the customer’s access restrictions and provide a workable path from their source systems into the platform.",
    outcome: "Customer data ingestion through an agreed S3 delivery architecture, within the restrictions on direct database and warehouse access.",
    technologies: ["Solution architecture", "Amazon S3 replication", "AWS KMS", "Databases & warehouses", "Customer delivery"],
    details: [
      {
        title: "Make the access boundary a design input",
        body: "A direct connection to the customer’s databases or warehouses was unavailable. I worked with the teams to understand the source systems and security restrictions before deciding how data would reach the platform.",
      },
      {
        title: "Agree on S3 replication and KMS",
        body: "We chose S3 replication with KMS keys over SFTP. The architecture was agreed with customer and internal teams, connecting the security constraints to the implementation required for ingestion.",
      },
      {
        title: "Carry the decision through implementation",
        body: "These were multi-month delivery engagements. My responsibility extended from working through the constraints and architecture with the teams to setting up the data delivery path.",
      },
    ],
  },
  {
    number: "04",
    slug: "mcp-connectors",
    flow: ["Application & custom connections", "MCP integration", "Dashboard", "Workflow use"],
    context: "Applied AI · MCP integration architecture",
    title: "Application and custom MCP connections in one workflow",
    problem: "Dashboard workflows needed access to application integrations and to custom or niche Model Context Protocol (MCP) servers supplied by users.",
    contribution: "I built Nango-based MCP connectors for monday.com and Microsoft Outlook Calendar, and added support for users to bring custom or niche MCP connections into dashboard workflows.",
    decisions: "I supported application-specific connectors alongside user-provided MCP connections. Both integration paths were available to dashboard workflows, extending the set of tools a user could work with.",
    outcome: "Dashboard workflows could use monday.com, Microsoft Outlook Calendar, and users’ own MCP connections.",
    technologies: ["MCP", "Nango", "monday.com", "Microsoft Outlook Calendar", "Dashboard workflows", "Bring-your-own MCP"],
    details: [
      {
        title: "Support two integration paths",
        body: "Nango supported the application connectors for monday.com and Microsoft Outlook Calendar. Custom and niche MCP connections provided a second path for users who needed other integrations in their workflows.",
        items: ["monday.com", "Microsoft Outlook Calendar", "Custom MCP integrations"],
      },
      {
        title: "Connect the integrations to workflow use",
        body: "My scope included making these connections available within dashboard workflows. The result covered the application integrations and the support for users to bring their own MCP connections.",
      },
    ],
  },
];

export const retiredProjectSlugs = ["integration-team", "pipeline-validation", "onboarding-workflows"] as const;
