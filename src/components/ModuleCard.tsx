import { Module } from '../types/database';
import { TableCard } from './TableCard';

interface ModuleCardProps {
  module: Module;
}

export function ModuleCard({ module }: ModuleCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100">
      <div className="flex items-center gap-4 mb-6">
        <div className="text-4xl">{module.icon}</div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-slate-800 mb-1">{module.name}</h2>
        </div>
        <div className="px-4 py-2 bg-blue-500 text-white rounded-full font-semibold text-sm">
          {module.tables.length} {module.tables.length === 1 ? 'table' : 'tables'}
        </div>
      </div>

      <ul className="space-y-2">
        {module.tables.map((table) => (
          <TableCard key={table.name} table={table} />
        ))}
      </ul>
    </div>
  );
}
