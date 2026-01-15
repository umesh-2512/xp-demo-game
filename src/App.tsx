import { useState } from 'react';
import { TutorialPanel } from './TutorialPanel';
import { GamePanel } from './GamePanel';
import { CodePanel } from './CodePanel';
import { calculateLevel } from './levelCalculator';

export default function App() {
const [xpHistory, setXpHistory] = useState<number[]>([0]);
const [celebrateLevel, setCelebrateLevel] = useState<boolean>(false);

// Calculate total XP (with floor of 0 - can't go negative)
const totalXp = Math.max(0, xpHistory.reduce((sum, xp) => sum + xp, 0));
const { level, xpToNextLevel } = calculateLevel(totalXp);

const addXp = (amount: number) => {
  const previousLevel = level;
  const newTotalXp = Math.max(0, totalXp + amount);
  const { level: newLevel } = calculateLevel(newTotalXp);
  
  setXpHistory(prev => [...prev, amount]);

// Show celebration animation when leveling up
  if (amount > 0 && newLevel > previousLevel) {
    setCelebrateLevel(true);
    setTimeout(() => setCelebrateLevel(false), 2000);
  }
};

const resetGame = () => {
  setXpHistory([0]);
  setCelebrateLevel(false);
};

return (

<div className="container mx-auto px-4 py-8 relative z-10">
<header className="text-center mb-12">
  <div className="inline-block mb-4">
    <div className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl shadow-xl">
      <div className="text-left">
        <h1 className="text-3xl font-bold">
          XP Level System
        </h1>
        <p className="text-blue-100 text-sm">
          Interactive Learning Tutorial
        </p>
      </div>
    </div>
  </div>
  <p className="text-gray-600 text-lg max-w-2xl mx-auto">
    Master the fundamentals of experience point systems through hands-on interaction
  </p>
</header>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
    <TutorialPanel currentLevel={level} totalXp={totalXp} />
    <GamePanel 
      level={level}
      totalXp={totalXp}
      xpToNextLevel={xpToNextLevel}
      onAddXp={addXp}
      onReset={resetGame}
      celebrateLevel={celebrateLevel}
    />
    <CodePanel xpHistory={xpHistory} level={level} totalXp={totalXp} xpToNextLevel={xpToNextLevel} />
  </div>

  {/* Footer */}
  <footer className="mt-12 text-center">
    <div className="inline-block bg-white/60 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/60">
      <p className="text-gray-600 text-sm mb-1">
        Built with <span className="font-semibold text-blue-600">React</span>, <span className="font-semibold text-blue-600">TypeScript</span> & <span className="font-semibold text-blue-600">Tailwind CSS</span>
      </p>
      <p className="text-gray-500 text-xs">
        Coded by <span className="font-bold text-purple-600">Umesh</span>
      </p>
    </div>
  </footer>
</div>
);
}