import { Package } from "lucide-react";
import PackageCard from "./PackageCard";
import type { PackageDefinition } from "../../types/database";

interface Props {
  packages: PackageDefinition[];
}

export default function PackagesSection({ packages }: Props) {
  return (
    <section className="db-section">
      <div className="section-heading">
        <Package size={20} />
        <h2>Packages</h2>
        <span className="section-count">{packages.length}</span>
      </div>
      <div className="card-grid">
        {packages.map((pkg) => (
          <PackageCard key={pkg.name} pkg={pkg} />
        ))}
      </div>
    </section>
  );
}
