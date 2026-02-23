import { Zap } from "lucide-react";
import type { TriggerDefinition } from "../../types/database";

interface Props {
  trigger: TriggerDefinition;
}

const timingColor: Record<string, string> = {
  BEFORE: "badge-before",
  AFTER: "badge-after",
  "INSTEAD OF": "badge-instead",
};

const eventColor: Record<string, string> = {
  INSERT: "event-insert",
  UPDATE: "event-update",
  DELETE: "event-delete",
  TRUNCATE: "event-truncate",
};

export default function TriggerCard({ trigger }: Props) {
  return (
    <div className={`trigger-card ${!trigger.enabled ? "trigger-disabled" : ""}`}>
      <div className="trigger-header">
        <div className="trigger-title-row">
          <Zap size={15} className="icon-trigger" />
          <span className="trigger-name">{trigger.name}</span>
          {!trigger.enabled && <span className="badge badge-disabled">DISABLED</span>}
        </div>
        <div className="trigger-badges">
          <span className={`badge ${timingColor[trigger.timing] ?? ""}`}>
            {trigger.timing}
          </span>
          {trigger.events.map((e) => (
            <span key={e} className={`badge ${eventColor[e] ?? ""}`}>{e}</span>
          ))}
          <span className="badge badge-orient">{trigger.orientation}</span>
        </div>
      </div>

      {trigger.description && (
        <p className="card-description">{trigger.description}</p>
      )}

      <div className="trigger-meta-row">
        <span className="trigger-meta-label">Table</span>
        <code className="trigger-meta-value">
          {trigger.schema ? `${trigger.schema}.` : ""}{trigger.table}
        </code>
        <span className="trigger-meta-label">Function</span>
        <code className="trigger-meta-value">{trigger.functionName}</code>
      </div>
    </div>
  );
}
