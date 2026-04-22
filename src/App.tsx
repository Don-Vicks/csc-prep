import { useState } from 'react';
import { ExamPrep } from './ExamPrep';
import { SummaryQuestions } from './SummaryQuestions';
import './App.css';

function App() {
  const [view, setView] = useState<'home' | 'prep' | 'summary'>('home');

  return (
    <div className="app-root">
      {/* Premium Header/Navigation */}
      <nav className="navbar">
        <div className="nav-brand" onClick={() => setView('home')}>
          <div className="brand-logo">N</div>
          <div className="brand-text">
            <h2 className="brand-title">NAUB Portal</h2>
            <p className="brand-subtitle">Web Programming</p>
          </div>
        </div>

        <div className="nav-tabs">
          <button 
            onClick={() => setView('home')}
            className={`tab-link ${view === 'home' ? 'active' : ''}`}
          >
            🏠 Home
          </button>
          <button 
            onClick={() => setView('prep')}
            className={`tab-link ${view === 'prep' ? 'active' : ''}`}
          >
            📖 Study Portal
          </button>
          <button 
            onClick={() => setView('summary')}
            className={`tab-link ${view === 'summary' ? 'active' : ''}`}
          >
            📝 Q&A Summary
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        {view === 'home' && (
          <div className="home-hero">
            <div className="hero-icon">🚀</div>
            <h1 className="hero-title">
              Complete Exam Prep <br/> <span className="hero-highlight">Master CSC 211/212</span>
            </h1>
            <p className="hero-description">
              Everything you need to ace your Web Programming exams. Interactive notes, real past paper summaries, and a full practice quiz.
            </p>
            
            <div className="feature-grid">
              <div 
                onClick={() => setView('prep')}
                className="feature-card"
              >
                <div className="card-icon study">📖</div>
                <h3 className="card-title">Study Portal</h3>
                <p className="card-text">Dive into HTML, CSS, and JS notes with key code snippets and interactive quizzes.</p>
              </div>
              
              <div 
                onClick={() => setView('summary')}
                className="feature-card"
              >
                <div className="card-icon summary">🎯</div>
                <h3 className="card-title">Q&A Summary</h3>
                <p className="card-text">Review categorized past paper questions and specimen answers to understand exam patterns.</p>
              </div>
            </div>
          </div>
        )}

        <div className="view-container">
          {view === 'prep' && <ExamPrep />}
          {view === 'summary' && <SummaryQuestions />}
        </div>
      </main>

      <footer className="footer">
        © 2026 NAUB COMPUTER SCIENCE · DESIGNED FOR EXCELLENCE
      </footer>
    </div>
  );
}

export default App;
