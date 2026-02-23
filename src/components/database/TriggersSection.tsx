import { Zap } from "lucide-react";
import TriggerCard from "./TriggerCard";
import type { TriggerDefinition } from "../../types/database";

interface Props {
  triggers: TriggerDefinition[];
}

export default function TriggersSection({ triggers }: Props) {
  const enabled = triggers.filter((t) => t.enabled !== false).length;
  return (
    <section className="db-section">
      <div className="section-heading">
        <Zap size={20} />
        <h2>Triggers</h2>
        <span className="section-count">{triggers.length}</span>
        <span className="section-sub">{enabled} enabled</span>
      </div>
      <div className="card-grid">
        {triggers.map((t) => (
          <TriggerCard key={t.name} trigger={t} />
        ))}
      </div>
    </section>
  );
}
