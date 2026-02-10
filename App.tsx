
import React, { useState, useCallback, useRef } from 'react';
import { Flower } from './components/Flower';
import { FlowerData } from './types';

const FLOWER_COLORS = [
  '#f87171', '#fb923c', '#fbbf24', '#facc15', '#a3e635', 
  '#4ade80', '#2dd4bf', '#22d3ee', '#60a5fa', '#818cf8', 
  '#a78bfa', '#c084fc', '#f472b6', '#fb7185', '#ffffff'
];

const PETAL_SHAPES: ('oval' | 'pointy' | 'round')[] = ['oval', 'pointy', 'round'];

const App: React.FC = () => {
  const [flowers, setFlowers] = useState<FlowerData[]>([]);
  const [selectedFlowerId, setSelectedFlowerId] = useState<string | null>(null);
  const gardenRef = useRef<HTMLDivElement>(null);

  const growFlower = useCallback((e: React.MouseEvent) => {
    if (!gardenRef.current) return;

    const rect = gardenRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Only allow planting in the bottom area (the ground)
    if (y < 40) return;

    const newFlower: FlowerData = {
      id: Math.random().toString(36).substr(2, 9),
      x,
      y,
      color: FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)],
      petalCount: Math.floor(Math.random() * 8) + 5,
      petalShape: PETAL_SHAPES[Math.floor(Math.random() * PETAL_SHAPES.length)],
      size: Math.floor(Math.random() * 30) + 40,
      rotation: Math.random() * 360,
      stemHeight: Math.random() * 50 + 20,
      isBlooming: true,
    };

    setFlowers(prev => [...prev, newFlower]);
    setSelectedFlowerId(newFlower.id);
  }, []);

  return (
    <div className="relative w-full h-screen bg-slate-900 overflow-hidden flex flex-col font-sans">
      {/* Sky Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-900 to-emerald-900 opacity-60 pointer-events-none" />
      
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-20 animate-pulse"
            style={{
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              top: Math.random() * 60 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}
      </div>

      {/* Main Interaction Layer */}
      <div 
        ref={gardenRef}
        className="relative flex-1 cursor-crosshair overflow-hidden"
        onClick={growFlower}
      >
        {/* Ground */}
        <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-emerald-950 to-emerald-900/40 rounded-t-[50%] scale-x-125 border-t border-emerald-500/30" />
        
        {/* Distant Hills */}
        <div className="absolute bottom-20 left-[-10%] w-[120%] h-[30%] bg-emerald-900/20 rounded-t-[50%] blur-xl" />

        {/* Flowers */}
        {flowers.map(flower => (
          <Flower 
            key={flower.id} 
            data={flower} 
            isSelected={selectedFlowerId === flower.id}
            onClick={(id) => setSelectedFlowerId(id)}
          />
        ))}

        {/* Helper UI */}
        {flowers.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/50 pointer-events-none">
            <i className="fa-solid fa-seedling text-6xl mb-4 animate-bounce"></i>
            <p className="text-xl font-light">Click on the ground to grow a flower</p>
          </div>
        )}
      </div>

      {/* Header / Stats Overlay */}
      <div className="absolute top-6 left-6 text-white/60 pointer-events-none flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white/90 uppercase tracking-tighter">Ethereal Garden</h1>
        <div className="flex items-center gap-2 text-sm">
          <i className="fa-solid fa-leaf text-emerald-400"></i>
          <span>{flowers.length} Flowers Blooming</span>
        </div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute top-6 right-6 flex gap-2">
        <button 
          onClick={(e) => { e.stopPropagation(); setFlowers([]); }}
          className="bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white/60 px-4 py-2 rounded-full text-sm font-medium transition-all"
        >
          <i className="fa-solid fa-trash-can mr-2"></i> Clear Garden
        </button>
      </div>
    </div>
  );
};

export default App;
