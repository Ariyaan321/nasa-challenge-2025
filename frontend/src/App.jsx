import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar.jsx';
import KGraph from './components/KGraph.jsx';
import ExpResults from './components/ExpResults.jsx';
import ExpProgress from './components/ExpProgress.jsx';
import './App.css';

const NAV_OPTIONS = ['KGraph', 'ExpResults', 'ExpProgress'];

export default function App() {
  const [activeNav, setActiveNav] = useState(NAV_OPTIONS[0]);
  const [sidebarWidth, setSidebarWidth] = useState(280);
  const isResizing = useRef(false);
  const [currentPaperLink, setCurrentPaperLink] = useState(null);
  const [geminiReply, setGeminiReply] = useState("");
  const [loadingReply, setLoadingReply] = useState(false);

  // Mouse event handlers for resizing
  const handleMouseDown = () => {
    isResizing.current = true;
    document.body.style.cursor = 'col-resize';
  };

  const handleMouseMove = (e) => {
    if (isResizing.current) {
      const newWidth = Math.max(180, Math.min(500, e.clientX));
      setSidebarWidth(newWidth);
    }
  };

  const handleMouseUp = () => {
    isResizing.current = false;
    document.body.style.cursor = 'default';
  };

  React.useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div className="app-layout">
      <div
        className="sidebar-container"
        style={{ width: sidebarWidth }}
      >
        <Sidebar
          onPaperSelect={async (link) => {
            setCurrentPaperLink(link);
            setLoadingReply(true);
            try {
              console.log('in sidebar about to fetch----');
              const res = await fetch("http://localhost:8080/url", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  url: link,
                  message: "Summarize the introduction of this paper in 1 sentence."
                }),
              });
              const data = await res.json();
              console.log('data received ------: ', data);
              setGeminiReply(data.reply || "No response from Gemini");
            } catch (err) {
              console.error(err);
              setGeminiReply("Error fetching data from backend");
            } finally {
              setLoadingReply(false);
            }
          }}
        />

      </div>
      <div
        className="sidebar-resizer"
        onMouseDown={handleMouseDown}
        style={{ left: sidebarWidth - 2 }}
      />
      <div className="main-content">
        <div className="nav-bar">
          {NAV_OPTIONS.map((option) => (
            <button
              key={option}
              className={`nav-btn${activeNav === option ? ' active' : ''}`}
              onClick={() => setActiveNav(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="content-area">
          <div className="content-section">
            {activeNav === 'KGraph' && <KGraph />}
            {activeNav === 'ExpProgress' && <ExpProgress />}
            {activeNav === 'ExpResults' && (
              <ExpResults reply={geminiReply} loading={loadingReply} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}