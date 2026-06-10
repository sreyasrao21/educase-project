import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './LandingScreen.css';

const LandingScreen = () => {
  const navigate = useNavigate();
  const [transitioning, setTransitioning] = useState(null);

  useEffect(() => {
    if (!transitioning) return;
    const timer = setTimeout(() => {
      navigate(transitioning);
    }, 2200);
    return () => clearTimeout(timer);
  }, [transitioning, navigate]);

  const handleClick = (route) => {
    setTransitioning(route);
  };

  const burstCoins = useMemo(() => {
    if (!transitioning) return [];
    return Array.from({ length: 60 }).map((_, i) => {
      const angle = (i / 60) * 360;
      const rad = (angle * Math.PI) / 180;
      const dist = 120 + Math.random() * 300;
      return {
        id: i,
        tx: Math.cos(rad) * dist,
        ty: Math.sin(rad) * dist,
        size: 10 + Math.random() * 20,
        delay: 0.6 + Math.random() * 0.3,
        symbol: Math.random() > 0.5 ? '$' : '₹',
      };
    });
  }, [transitioning]);

  return (
    <div className="landing-container">
      <div className="landing-illustration">
        <svg viewBox="0 0 220 220" fill="none" className="character-svg">
          {/* Decorative background circles */}
          <circle cx="110" cy="110" r="100" fill="#EDE4FF" opacity="0.4" />
          <circle cx="110" cy="110" r="70" fill="#EDE4FF" opacity="0.3" />

          {/* Character group with gentle floating motion */}
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0; 0 -6; 0 0" dur="4s" repeatCount="indefinite" />

            {/* Body */}
            <rect x="82" y="118" width="56" height="60" rx="14" fill="#6C25E9" />
            {/* Body highlight */}
            <rect x="90" y="118" width="20" height="60" rx="14" fill="#7E3DF0" opacity="0.4" />

            {/* Legs */}
            <rect x="88" y="174" width="12" height="28" rx="5" fill="#6C25E9" />
            <rect x="120" y="174" width="12" height="28" rx="5" fill="#6C25E9" />

            {/* Shoes */}
            <ellipse cx="94" cy="202" rx="14" ry="6" fill="#1D2229" />
            <ellipse cx="126" cy="202" rx="14" ry="6" fill="#1D2229" />

            {/* Left arm */}
            <path d="M82 132 L55 115" stroke="#FFD9C0" strokeWidth="12" strokeLinecap="round" />

            {/* Right arm */}
            <path d="M138 132 L165 110" stroke="#FFD9C0" strokeWidth="12" strokeLinecap="round" />

            {/* Head */}
            <circle cx="110" cy="90" r="32" fill="#FFD9C0" />

            {/* Hair */}
            <path d="M78 82 Q110 50 142 82 Q145 75 140 65 Q110 40 80 65 Q75 75 78 82Z" fill="#4A3728" />

            {/* Eyes */}
            <ellipse cx="100" cy="88" rx="3.5" ry="4" fill="#1D2229" />
            <ellipse cx="120" cy="88" rx="3.5" ry="4" fill="#1D2229" />
            {/* Eye shine */}
            <circle cx="101" cy="86" r="1.5" fill="#FFFFFF" />
            <circle cx="121" cy="86" r="1.5" fill="#FFFFFF" />

            {/* Smile */}
            <path d="M100 100 Q110 108 120 100" stroke="#1D2229" strokeWidth="2.5" fill="none" strokeLinecap="round" />

            {/* Blush */}
            <ellipse cx="90" cy="98" rx="6" ry="3" fill="#FFB5A7" opacity="0.6" />
            <ellipse cx="130" cy="98" rx="6" ry="3" fill="#FFB5A7" opacity="0.6" />

            {/* Coin in right hand */}
            <circle cx="180" cy="98" r="22" fill="#FFD700" stroke="#FFA500" strokeWidth="2.5" />
            <circle cx="180" cy="98" r="17" fill="none" stroke="#FFF5CC" strokeWidth="1" opacity="0.6" />
            <text x="180" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">$</text>
          </g>

          {/* Small floating coins */}
          <g opacity="0.6">
            <circle cx="55" cy="55" r="8" fill="#FFD700">
              <animate attributeName="cy" values="55;45;55" dur="3s" repeatCount="indefinite" />
            </circle>
            <text x="55" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">$</text>
          </g>
          <g opacity="0.5">
            <circle cx="170" cy="40" r="6" fill="#FFD700">
              <animate attributeName="cy" values="40;30;40" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <text x="170" y="43" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700">$</text>
          </g>
          <g opacity="0.4">
            <circle cx="45" cy="160" r="7" fill="#FFD700">
              <animate attributeName="cy" values="160;150;160" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <text x="45" y="163" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700">$</text>
          </g>
        </svg>
      </div>

      <div className="landing-header">
        <h1 className="landing-title">Welcome to PopX</h1>
        <p className="landing-subtitle">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="landing-actions">
        <Button 
          variant="primary" 
          onClick={() => handleClick('/signup')}
        >
          Create Account
        </Button>

        <div className="divider" />

        <p className="login-prompt">Already have an account?</p>

        <Button 
          variant="secondary" 
          onClick={() => handleClick('/login')}
        >
          Login
        </Button>
      </div>

      {transitioning && (
        <div className="transition-overlay">
          <div className="overlay-character">
            <svg viewBox="0 0 220 220" fill="none" className="overlay-svg">
              <circle cx="110" cy="110" r="100" fill="#EDE4FF" opacity="0.3" />
              <g>
                <rect x="82" y="118" width="56" height="60" rx="14" fill="#6C25E9" />
                <rect x="90" y="118" width="20" height="60" rx="14" fill="#7E3DF0" opacity="0.4" />
                <rect x="88" y="174" width="12" height="28" rx="5" fill="#6C25E9" />
                <rect x="120" y="174" width="12" height="28" rx="5" fill="#6C25E9" />
                <ellipse cx="94" cy="202" rx="14" ry="6" fill="#1D2229" />
                <ellipse cx="126" cy="202" rx="14" ry="6" fill="#1D2229" />
                <path d="M82 132 L55 115" stroke="#FFD9C0" strokeWidth="12" strokeLinecap="round" />
                {/* Throwing arm - raised up */}
                <path d="M138 125 L170 85" stroke="#FFD9C0" strokeWidth="12" strokeLinecap="round" className="throw-arm" />
                <circle cx="110" cy="90" r="32" fill="#FFD9C0" />
                <path d="M78 82 Q110 50 142 82 Q145 75 140 65 Q110 40 80 65 Q75 75 78 82Z" fill="#4A3728" />
                <ellipse cx="100" cy="88" rx="3.5" ry="4" fill="#1D2229" />
                <ellipse cx="120" cy="88" rx="3.5" ry="4" fill="#1D2229" />
                <circle cx="101" cy="86" r="1.5" fill="#FFFFFF" />
                <circle cx="121" cy="86" r="1.5" fill="#FFFFFF" />
                <path d="M100 100 Q110 108 120 100" stroke="#1D2229" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <ellipse cx="90" cy="98" rx="6" ry="3" fill="#FFB5A7" opacity="0.6" />
                <ellipse cx="130" cy="98" rx="6" ry="3" fill="#FFB5A7" opacity="0.6" />
              </g>
            </svg>
            {/* Flying coin thrown by character */}
            <div className="flying-coin">$</div>
          </div>

          {/* Burst coins */}
          <div className="coin-burst-container">
            {burstCoins.map((c) => (
              <div
                key={c.id}
                className="burst-coin"
                style={{
                  '--tx': `${c.tx}px`,
                  '--ty': `${c.ty}px`,
                  '--size': `${c.size}px`,
                  '--delay': `${c.delay}s`,
                  animationDelay: `${c.delay}s`,
                }}
              >
                {c.symbol}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingScreen;
