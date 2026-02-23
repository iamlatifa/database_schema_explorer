import { Database, ExternalLink } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center mb-6">
          <Database className="w-16 h-16 text-blue-400" />
        </div>
        <h1 className="text-5xl font-bold text-center mb-4">
          HR Database System
        </h1>
        <p className="text-xl text-center text-slate-300 mb-8">
          Multinational IT Company | Oracle Database | 5,000 Employees | 10 Countries
        </p>
        <div className="flex justify-center">
          <a
            href="https://dbdiagram.io/d/69936cb3bd82f5fce2de71f4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <ExternalLink className="w-5 h-5" />
            View Interactive Database Diagram
          </a>
        </div>
      </div>
    </header>
  );
}
