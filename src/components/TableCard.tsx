import { ChevronRight } from 'lucide-react';
import { Table, Column } from '../types/database';
import { useState } from 'react';

interface TableCardProps {
  table: Table;
}

function ColumnBadge({ column }: { column: Column }) {
  return (
    <div className="bg-white p-4 rounded-lg border-l-4 border-slate-200 hover:border-blue-500 transition-all duration-200 hover:shadow-md">
      <div className="flex items-center gap-2 mb-2">
        <span className="font-semibold text-slate-800">{column.name}</span>
        {column.isPrimaryKey && (
          <span className="px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded uppercase">
            PK
          </span>
        )}
        {column.isForeignKey && (
          <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded uppercase">
            FK
          </span>
        )}
      </div>
      <div className="text-sm text-blue-600 font-mono mb-1">{column.type}</div>
      {column.constraints && (
        <div className="text-xs text-red-600 font-medium">{column.constraints}</div>
      )}
    </div>
  );
}

export function TableCard({ table }: TableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <li className="mb-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center gap-2 ${
          isExpanded
            ? 'bg-blue-50 border-l-4 border-blue-500'
            : 'hover:bg-slate-50 border-l-4 border-transparent hover:border-slate-300'
        }`}
      >
        <ChevronRight
          className={`w-4 h-4 text-blue-500 transition-transform duration-300 ${
            isExpanded ? 'rotate-90' : ''
          }`}
        />
        <span className="font-semibold text-slate-800">{table.name}</span>
        <span className="ml-auto text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
          {table.columns.length} columns
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[2000px] opacity-100 mt-3' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="ml-6 bg-slate-50 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">
            Columns
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {table.columns.map((column) => (
              <ColumnBadge key={column.name} column={column} />
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
