import { Database, Table, Columns, Link } from 'lucide-react';
import { Module } from '../types/database';

interface StatisticsProps {
  modules: Module[];
}

export function Statistics({ modules }: StatisticsProps) {
  const totalTables = modules.reduce((acc, module) => acc + module.tables.length, 0);
  const totalColumns = modules.reduce(
    (acc, module) =>
      acc + module.tables.reduce((tAcc, table) => tAcc + table.columns.length, 0),
    0
  );
  const totalForeignKeys = modules.reduce(
    (acc, module) =>
      acc +
      module.tables.reduce(
        (tAcc, table) =>
          tAcc + table.columns.filter((col) => col.isForeignKey).length,
        0
      ),
    0
  );

  const stats = [
    { label: 'Modules', value: modules.length, icon: Database, color: 'bg-blue-500' },
    { label: 'Tables', value: totalTables, icon: Table, color: 'bg-green-500' },
    { label: 'Columns', value: totalColumns, icon: Columns, color: 'bg-orange-500' },
    { label: 'Relationships', value: totalForeignKeys, icon: Link, color: 'bg-pink-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`${stat.color} p-3 rounded-lg`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold text-slate-800">{stat.value}</div>
          </div>
          <div className="text-sm font-medium text-slate-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
