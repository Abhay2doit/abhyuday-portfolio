import { Code2, Database } from "lucide-react";
import { useId } from "react";
import { useFlowPreview } from "@/hooks/use-flow-preview";

const stages = [
  { label: "Delivery", detail: "Step Functions orchestrates the delivery Lambdas as part of the complete ingestion path." },
  { label: "Transform", detail: "Processing stays in Lambda functions, with stage coordination handled by Step Functions." },
  { label: "Ingest", detail: "The platform ingestion stage completes the pipeline, with observability and KMS-backed security in the architecture." },
];

const PipelinePreview = () => {
  const flow = useFlowPreview(stages.length);
  const id = useId();
  return (
    <div ref={flow.ref} className="pipeline-preview" data-running={flow.running} data-stage={flow.stage}>
      <div className="project-scope scope-high-volume-etl">
        <div className="scope-customer"><Database size={22} aria-hidden="true" /><span>Around 1M records/day</span></div>
        <div className="scope-stem" aria-hidden="true" />
        <div className="scope-core"><Code2 size={25} aria-hidden="true" /><strong>AWS Step Functions</strong></div>
        <div className="scope-stem" aria-hidden="true" />
        <div className="pipeline-stages" role="group" aria-label="Inspect the ETL stages">
          <div className="pipeline-track" aria-hidden="true"><i /></div>
          {stages.map((stage, index) => (
            <button key={stage.label} type="button" aria-pressed={flow.stage === index} aria-controls={id} onClick={() => flow.select(index)}>
              <span className="pipeline-node" aria-hidden="true">{index === 2 ? "✓" : "λ"}</span>
              {stage.label}
            </button>
          ))}
        </div>
        <p className="scope-service-note">Coordinated Lambda functions</p>
        <div className="scope-foundations"><span>SQS</span><span>KMS</span><span>Observability</span></div>
      </div>
      <p className="pipeline-detail" id={id}><strong>{stages[flow.stage].label}.</strong> {stages[flow.stage].detail}</p>
      <p className="flow-hint">Select a stage to inspect · schematic flow</p>
    </div>
  );
};

export default PipelinePreview;
