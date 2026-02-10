
import React, { useEffect, useState } from 'react';
import { FlowerData } from '../types';

interface FlowerProps {
  data: FlowerData;
  onClick: (id: string) => void;
  isSelected: boolean;
}

export const Flower: React.FC<FlowerProps> = ({ data, onClick, isSelected }) => {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    // Growth animation
    const timer = setTimeout(() => setScale(1), 50);
    return () => clearTimeout(timer);
  }, []);

  const petalArray = Array.from({ length: data.petalCount });
  const angleStep = 360 / data.petalCount;

  return (
    <div
      className={`absolute transition-all duration-700 ease-out cursor-pointer group`}
      style={{
        left: `${data.x}%`,
        bottom: `calc(${100 - data.y}% - 10px)`,
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
        zIndex: isSelected ? 50 : Math.floor(data.y),
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(data.id);
      }}
    >
      <svg
        width={data.size * 2}
        height={data.size * 3}
        viewBox={`0 0 100 ${150 + data.stemHeight}`}
        className="drop-shadow-lg"
      >
        {/* Stem */}
        <path
          d={`M 50 ${150 + data.stemHeight} Q 45 ${100 + data.stemHeight / 2} 50 100`}
          stroke="#166534"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Leaves */}
        <path
          d={`M 50 ${120 + data.stemHeight/2} Q 30 ${110 + data.stemHeight/2} 40 ${130 + data.stemHeight/2}`}
          fill="#15803d"
          className="group-hover:translate-x-[-2px] transition-transform"
        />
        <path
          d={`M 50 ${130 + data.stemHeight/2} Q 70 ${120 + data.stemHeight/2} 60 ${140 + data.stemHeight/2}`}
          fill="#15803d"
          className="group-hover:translate-x-[2px] transition-transform"
        />

        {/* Head Rotation */}
        <g transform={`translate(50, 100) rotate(${data.rotation})`}>
          {/* Petals */}
          {petalArray.map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-25"
              rx={data.petalShape === 'pointy' ? "8" : "15"}
              ry="25"
              fill={data.color}
              opacity="0.9"
              transform={`rotate(${i * angleStep})`}
              className="transition-all duration-500 group-hover:scale-110"
              style={{ transformOrigin: '0px 0px' }}
            />
          ))}
          
          {/* Center */}
          <circle cx="0" cy="0" r="10" fill="#facc15" stroke="#a16207" strokeWidth="1" />
          <circle cx="0" cy="0" r="6" fill="#ca8a04" opacity="0.3" />
        </g>
        
        {/* Selection Glow */}
        {isSelected && (
          <circle
            cx="50"
            cy="100"
            r="45"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="animate-[spin_4s_linear_infinite]"
          />
        )}
      </svg>
    </div>
  );
};
