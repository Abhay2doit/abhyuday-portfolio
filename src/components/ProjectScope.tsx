import { CheckCheck, Code2, Database, FileText, KeyRound, Link2, Users } from "lucide-react";

/** Scope diagrams, not product screenshots or claims about measured results. */
const ProjectScope = ({ slug }: { slug: string }) => (
  <div className={`project-scope scope-${slug}`} aria-hidden="true">
    {slug === "high-volume-etl" ? <>
      <div className="scope-customer"><Database size={22} /><span>Around 1M records/day</span></div>
      <div className="scope-stem" />
      <div className="scope-core"><Code2 size={25} /><strong>AWS Step Functions</strong></div>
      <div className="scope-stem" />
      <div className="scope-lambda-stages"><span>Delivery</span><span>Transformation</span><span>Ingestion</span></div>
      <p className="scope-service-note">Coordinated Lambda functions</p>
      <div className="scope-foundations"><span>SQS</span><span>KMS</span><span>Observability</span></div>
      <p className="scope-service-note">Lambda chosen over an EC2-hosted script</p>
    </> : slug === "self-serve-connectors" ? <>
      <div className="scope-customer"><Link2 size={22} /><span>Application integrations</span></div>
      <div className="scope-stem" />
      <div className="scope-core"><Code2 size={25} /><strong>Reusable connectors</strong></div>
      <div className="scope-stem" />
      <div className="scope-connector-catalog"><span>Decagon</span><span>Google Play Store</span><span>Intercom</span><span>Qualtrics</span><span>Salesforce</span><span>Snowflake</span><span>Zendesk</span></div>
      <p className="scope-service-note">OAuth components · Zoom &amp; Zendesk</p>
    </> : slug === "customer-data-delivery" ? <>
      <div className="scope-sources"><span>Internal databases</span><span>Data warehouses</span></div>
      <div className="scope-boundary"><KeyRound size={18} /><span>No direct connection</span></div>
      <div className="scope-core"><Users size={25} /><strong>S3 replication + KMS</strong></div>
      <div className="scope-stem" />
      <div className="scope-customer"><Database size={22} /><span>Customer data ingestion</span></div>
      <p className="scope-service-note">S3 replication chosen over SFTP</p>
    </> : slug === "mcp-connectors" ? <>
      <div className="scope-pair scope-mcp-inputs">
        <span><Link2 size={22} /><strong>Nango connectors</strong><small>monday.com<br />Outlook Calendar</small></span>
        <span><Code2 size={22} /><strong>Custom &amp; niche MCPs</strong><small>Bring your own connections</small></span>
      </div>
      <div className="scope-funnel" />
      <div className="scope-core"><Code2 size={25} /><strong>Dashboard workflows</strong></div>
      <div className="scope-stem" />
      <div className="scope-customer"><Link2 size={22} /><span>Connected tools</span></div>
    </> : slug === "integration-team" ? <>
      <div className="scope-customer"><Users size={22} /><span>Customer requirements</span></div>
      <div className="scope-stem" />
      <div className="scope-core"><Code2 size={25} /><strong>Integration engineering</strong></div>
      <div className="scope-fork" />
      <div className="scope-pair"><span><FileText size={18} />Documentation</span><span><Link2 size={18} />Customer handoff</span></div>
    </> : slug === "pipeline-validation" ? <>
      <div className="scope-sources"><span>Snowflake</span><span>Webhooks</span><span>CSV</span></div>
      <div className="scope-funnel" />
      <div className="scope-core"><CheckCheck size={25} /><strong>Quality & watermark checks</strong></div>
      <div className="scope-stem" />
      <div className="scope-customer"><Database size={21} /><span>Ingestion diagnostics</span></div>
    </> : <>
      <div className="scope-access"><KeyRound size={25} /><div><span>Access</span><strong>SSO + MFA</strong></div></div>
      <div className="scope-stem" />
      <div className="scope-onboarding"><span>Onboarding workflow</span><div><i />API-backed steps</div><div><i />Implementation progress</div><div><i />Customer handoff</div></div>
    </>}
  </div>
);

export default ProjectScope;
