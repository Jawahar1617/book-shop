import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ message = 'Opening your library...' }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    'Summoning ancient tomes...',
    'Whispering to the pages...',
    'Opening the mystical gates...',
    'Welcome to your library...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 12;
      });
    }, 150);

    const phaseInterval = setInterval(() => {
      setPhase(p => (p + 1) % phases.length);
    }, 1200);

    return () => { clearInterval(interval); clearInterval(phaseInterval); };
  }, []);

  return (
    <div className="loading-screen">
      {/* Starfield */}
      <div className="stars-bg">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${1.5 + Math.random() * 2}s`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
            }}
          />
        ))}
      </div>

      {/* Ambient orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="loading-content">
        {/* Animated Book */}
        <div className="book-container">
          <div className="book">
            <div className="book-cover">
              <span className="book-icon">📚</span>
            </div>
            <div className="book-pages">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="page" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
            <div className="book-glow" />
          </div>

          {/* Floating particles */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${20 + Math.random() * 60}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1.5 + Math.random() * 1.5}s`,
              }}
            >
              {['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>

        {/* Title */}
        <h1 className="loading-title">
          <span className="title-book">Book</span>
          <span className="title-cms"> Publishing CMS</span>
        </h1>

        {/* Phase message */}
        <p className="loading-phase">{phases[phase]}</p>

        {/* Progress bar */}
        <div className="progress-container">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
            <div className="progress-glow" style={{ left: `${Math.min(progress, 100)}%` }} />
          </div>
          <span className="progress-text">{Math.min(Math.round(progress), 100)}%</span>
        </div>

        {/* Lore text */}
        <p className="loading-lore">Where stories come to life ✦ Where authors find their throne</p>
      </div>
    </div>
  );
};

export default LoadingScreen;