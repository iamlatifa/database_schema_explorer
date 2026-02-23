import { useState } from "react";
import { Package, ChevronDown, ChevronRight, Code2 } from "lucide-react";
import type { PackageDefinition } from "../../types/database";

interface Props {
  pkg: PackageDefinition;
}

export default function PackageCard({ pkg }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="package-card">
      <button className="package-header" onClick={() => setOpen(!open)}>
        <div className="package-title-row">
          <Package size={16} className="icon-pkg" />
          <span className="package-name">{pkg.name}</span>
          {pkg.schema && <span className="badge badge-schema">{pkg.schema}</span>}
          {pkg.language && <span className="badge badge-lang">{pkg.language}</span>}
        </div>
        <div className="package-meta">
          <span className="proc-count">{pkg.procedures.length} procedure{pkg.procedures.length !== 1 ? "s" : ""}</span>
          {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>
      </button>

      {pkg.description && <p className="card-description">{pkg.description}</p>}

      {open && (
        <div className="procedure-list">
          {pkg.procedures.map((proc) => (
            <div key={proc.name} className="procedure-item">
              <div className="proc-sig">
                <Code2 size={12} className="icon-proc" />
                <code className="proc-name">{proc.name}</code>
                {proc.parameters && (
                  <code className="proc-params">({proc.parameters})</code>
                )}
                {proc.returns && (
                  <span className="proc-returns">→ {proc.returns}</span>
                )}
              </div>
              {proc.description && (
                <p className="proc-description">{proc.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
