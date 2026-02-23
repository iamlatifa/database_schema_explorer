import { useState } from "react";
import { Eye, ChevronDown, ChevronRight, Layers } from "lucide-react";
import type { ViewDefinition } from "../../types/database";

interface Props {
  view: ViewDefinition;
}

export default function ViewCard({ view }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="view-card">
      <button className="view-header" onClick={() => setOpen(!open)}>
        <div className="view-title-row">
          {view.isMaterialized ? (
            <Layers size={15} className="icon-view-mat" />
          ) : (
            <Eye size={15} className="icon-view" />
          )}
          <span className="view-name">{view.name}</span>
          {view.schema && <span className="badge badge-schema">{view.schema}</span>}
          {view.isMaterialized && (
            <span className="badge badge-materialized">MATERIALIZED</span>
          )}
        </div>
        <div className="view-meta">
          <span className="col-count">{view.columns.length} col{view.columns.length !== 1 ? "s" : ""}</span>
          {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>

      {view.description && (
        <p className="card-description">{view.description}</p>
      )}

      {view.dependsOn && view.dependsOn.length > 0 && (
        <div className="depends-row">
          <span className="depends-label">Depends on:</span>
          {view.dependsOn.map((t) => (
            <code key={t} className="depends-table">{t}</code>
          ))}
        </div>
      )}

      {open && (
        <div className="view-columns">
          <table className="col-table">
            <thead>
              <tr>
                <th>Column</th>
                <th>Type</th>
                <th>Source Table</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {view.columns.map((col) => (
                <tr key={col.name}>
                  <td><code>{col.name}</code></td>
                  <td><span className="type-pill">{col.type}</span></td>
                  <td>{col.sourceTable ? <code className="source-table">{col.sourceTable}</code> : "—"}</td>
                  <td className="col-desc">{col.description ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
