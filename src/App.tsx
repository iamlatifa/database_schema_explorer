import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { Statistics } from './components/Statistics';
import { ModuleCard } from './components/ModuleCard';
import { databaseModules } from './data/databaseSchema';
import PackagesSection from './components/database/PackagesSection';
import TriggersSection from './components/database/TriggersSection';
import ViewsSection from './components/database/ViewsSection';
import { packages, triggers, views } from './data/packagesTriggersViews';
import QRCodeFooter from './components/common/QRCodeFooter';
// Note: no sections.css import — styles live in index.css

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredModules = useMemo(() => {
    if (!searchTerm.trim()) {
      return databaseModules;
    }

    const lowerSearch = searchTerm.toLowerCase();
    return databaseModules
      .map((module) => ({
        ...module,
        tables: module.tables.filter((table) =>
          table.name.toLowerCase().includes(lowerSearch)
        ),
      }))
      .filter((module) => module.tables.length > 0);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />

      <div className="container mx-auto px-6 py-12">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <Statistics modules={databaseModules} />

        {filteredModules.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-slate-700 mb-2">
              No tables found
            </h3>
            <p className="text-slate-500">
              Try searching for a different term
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredModules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        )}

        <PackagesSection packages={packages} />
        <TriggersSection triggers={triggers} />
        <ViewsSection views={views} />

        <footer className="text-center mt-16 py-8 text-slate-600">
          <p className="mb-2 font-medium">
            HR Database System | Oracle Database | Enterprise HR Management
          </p>
          <a
            href="https://dbdiagram.io/d/69936cb3bd82f5fce2de71f4"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            View Full Interactive ERD →
          </a>

          <QRCodeFooter />
        </footer>
      </div>
    </div>
  );
}

export default App;
