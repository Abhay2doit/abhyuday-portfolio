import { Code2, Database, KeyRound, Link2, Users } from "lucide-react";
import PipelinePreview from "./PipelinePreview";

/** Scope diagrams, not product screenshots or claims about measured results. */
const ProjectScope = ({ slug }: { slug: string }) => slug === "high-volume-etl" ? <PipelinePreview /> : (
  <div className={`project-scope scope-${slug}`} aria-hidden="true">
    {slug === "self-serve-connectors" ? <>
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
    </> : null}
  </div>
);

export default ProjectScope;
