import React, { useState } from 'react';
import { AppProvider } from './lib/AppContext';
import { Timeline } from './components/Timeline';
import { ProfileEdit } from './components/ProfileEdit';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'profile'>('timeline');

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-logo">
          ECHO<span style={{ color: 'var(--text-muted)' }}>SYS</span>
        </div>
        <nav className="nav-links">
          <button 
            className={`nav-link ${activeTab === 'timeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('timeline')}
            style={{ background: 'none', border: 'none', fontFamily: 'var(--font-body)', padding: '0', paddingBottom: '4px' }}
          >
            TIMELINE
          </button>
          <button 
            className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
            style={{ background: 'none', border: 'none', fontFamily: 'var(--font-body)', padding: '0', paddingBottom: '4px' }}
          >
            PROFILE
          </button>
        </nav>
      </header>

      <main style={{ flex: 1 }}>
        {activeTab === 'timeline' && (
          <div>
            <h1 className="text-h1" style={{ textAlign: 'center', marginBottom: '64px' }}>
              ECHO<br/><span style={{ color: 'var(--text-muted)' }}>CHAMBER</span>
            </h1>
            <Timeline />
          </div>
        )}
        {activeTab === 'profile' && <ProfileEdit />}
      </main>
      
      <footer style={{ marginTop: '96px', padding: '48px 0', borderTop: '1px solid var(--border-default)', textAlign: 'center' }}>
        <p className="text-small">ECHO-SYS TERMINAL PROTOCOL // xAI INSPIRED DESIGN</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
