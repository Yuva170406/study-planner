import { useState } from 'react'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import Card from './components/UI/Card'
import Courses from './pages/Courses'
import ChatWidget from './components/AI/ChatWidget'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderContent = () => {
    switch (currentPage) {
      case 'courses':
        return <Courses />;
      case 'dashboard':
      default:
        return (
          <div className="content-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            <Card>
              <h3 style={{ marginBottom: '1rem' }}>Welcome back, Student.</h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>You have 3 assignments due this week.</p>
              <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem' }}>
                <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                  <div style={{ width: '70%', height: '100%', background: 'var(--color-success)', borderRadius: '4px' }}></div>
                </div>
              </div>
            </Card>

            <Card>
              <h3 style={{ marginBottom: '1rem' }}>Study Hours</h3>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                4.5 <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 'normal' }}>hrs today</span>
              </div>
            </Card>

            <Card>
              <h3 style={{ marginBottom: '1rem' }}>Upcoming</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span>Math Algebra</span>
                  <span style={{ color: 'var(--color-danger)' }}>Tomorrow</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span>Physics Lab</span>
                  <span style={{ color: 'var(--color-warning)' }}>Wed</span>
                </li>
              </ul>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="app-container" style={{ display: 'flex', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <Sidebar onNavigate={setCurrentPage} activePage={currentPage} />

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column' }}>
        <Header title={currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} />

        <div className="content-scroll" style={{ flex: 1, overflowY: 'auto', paddingBottom: '2rem' }}>
          {renderContent()}
        </div>
      </main>

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  )
}

export default App
