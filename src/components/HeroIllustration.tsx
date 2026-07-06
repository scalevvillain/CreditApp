import React from 'react';
import styled, { keyframes } from 'styled-components';

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const growBar = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`;

const IllustrationWrapper = styled.div`
  width: 420px;
  height: 340px;
  position: relative;
  flex-shrink: 0;
`;

const Svg = styled.svg`
  width: 100%;
  height: 100%;
  animation: ${float} 5s ease-in-out infinite;
`;

const Bar = styled.rect`
  transform-origin: bottom;
  animation: ${growBar} 0.8s ease-out forwards;
`;

const HeroIllustration: React.FC = () => {
  const bars = [
    { x: 60, height: 60, delay: '0s' },
    { x: 120, height: 100, delay: '0.1s' },
    { x: 180, height: 140, delay: '0.2s' },
    { x: 240, height: 180, delay: '0.3s' },
    { x: 300, height: 220, delay: '0.4s' },
  ];
  const baseY = 280;

  return (
    <IllustrationWrapper>
      <Svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg">
        {/* Clouds */}
        <ellipse cx="320" cy="60" rx="55" ry="22" fill="#e8ecf8" />
        <ellipse cx="350" cy="52" rx="36" ry="18" fill="#dde3f5" />
        <ellipse cx="80" cy="200" rx="48" ry="18" fill="#eef0f8" />
        <ellipse cx="108" cy="192" rx="32" ry="15" fill="#e5e9f5" />

        {/* Mountain/background shape */}
        <polygon points="200,280 310,120 400,280" fill="#e0e5ef" opacity="0.6" />
        <polygon points="260,280 340,150 400,280" fill="#d0d8ec" opacity="0.5" />

        {/* Bars */}
        {bars.map((bar, i) => (
          <Bar
            key={i}
            x={bar.x}
            y={baseY - bar.height}
            width={44}
            height={bar.height}
            rx="5"
            fill={i === bars.length - 1 ? '#2563eb' : '#4b7ef5'}
            opacity={0.85 + i * 0.03}
            style={{ animationDelay: bar.delay }}
          />
        ))}

        {/* Ground line */}
        <line x1="50" y1="280" x2="370" y2="280" stroke="#c8d0e0" strokeWidth="2" />

        {/* Sun */}
        <circle cx="60" cy="60" r="18" fill="#fbbf24" opacity="0.9" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <line
            key={i}
            x1={60 + Math.cos((angle * Math.PI) / 180) * 22}
            y1={60 + Math.sin((angle * Math.PI) / 180) * 22}
            x2={60 + Math.cos((angle * Math.PI) / 180) * 30}
            y2={60 + Math.sin((angle * Math.PI) / 180) * 30}
            stroke="#fbbf24"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        ))}

        {/* Dollar coin */}
        <circle cx="370" cy="55" r="22" fill="#60a5fa" opacity="0.9" />
        <circle cx="370" cy="55" r="18" fill="#3b82f6" opacity="0.9" />
        <text x="370" y="61" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="bold">$</text>
      </Svg>
    </IllustrationWrapper>
  );
};

export default HeroIllustration;
