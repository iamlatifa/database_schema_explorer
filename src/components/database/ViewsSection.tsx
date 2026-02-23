import { Eye } from "lucide-react";
import ViewCard from "./ViewCard";
import type { ViewDefinition } from "../../types/database";

interface Props {
  views: ViewDefinition[];
}

export default function ViewsSection({ views }: Props) {
  const materialized = views.filter((v) => v.isMaterialized).length;
  return (
    <section className="db-section">
      <div className="section-heading">
        <Eye size={20} />
        <h2>Views</h2>
        <span className="section-count">{views.length}</span>
        {materialized > 0 && (
          <span className="section-sub">{materialized} materialized</span>
        )}
      </div>
      <div className="card-grid">
        {views.map((v) => (
          <ViewCard key={v.name} view={v} />
        ))}
      </div>
    </section>
  );
}
