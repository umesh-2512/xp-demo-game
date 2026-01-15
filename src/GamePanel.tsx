import { Trophy, Star } from 'lucide-react';

interface GamePanelProps {
level: number;
totalXp: number;
xpToNextLevel: number;
onAddXp: (amount: number) => void;
onReset: () => void;
celebrateLevel: boolean;
}

export function GamePanel({ 
level, 
totalXp, 
xpToNextLevel, 
onAddXp,
onReset,
celebrateLevel 
}: GamePanelProps) {
const getProgressPercent = () => {
  const thresholds = [0, 101, 301, 601];
  if (level === 4) return 100;
  
  const currentThreshold = thresholds[level - 1];
  const nextThreshold = thresholds[level];
  const progressInLevel = totalXp - currentThreshold;
  const levelRange = nextThreshold - currentThreshold;
  
  return Math.min(100, (progressInLevel / levelRange) * 100);
};

return (
<div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/60 hover:shadow-3xl transition-all duration-300 relative">
<div className="text-center mb-8">
  <div className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white text-3xl font-bold transition-all duration-500 shadow-2xl ${
    celebrateLevel 
      ? 'bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 scale-110 animate-pulse' 
      : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600'
  }`}>
    <Trophy className={`w-10 h-10 ${celebrateLevel ? 'animate-bounce' : ''}`} />
    Level {level}
  </div>
  {celebrateLevel && (
    <div className="mt-3 text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-pink-500 animate-pulse">
      🎉 Level Up! 🎉
    </div>
  )}
</div>

<div className="space-y-6">

<div className="text-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200 shadow-inner">
<div className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">Total Experience</div>
<div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 transition-all">
{totalXp}
<span className="text-2xl ml-2">XP</span>
</div>
</div>

<div className="space-y-3">
<div className="flex justify-between text-sm font-semibold text-gray-700">
<span className="flex items-center gap-2">
  <span className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></span>
  Progress to Level {level === 4 ? 4 : level + 1}
</span>
<span className="text-purple-600">{level === 4 ? 'MAX LEVEL' : `${xpToNextLevel} XP needed`}</span>
</div>
<div className="h-10 bg-gray-200 rounded-2xl overflow-hidden shadow-inner relative">
<div
  className={`h-full transition-all duration-700 ease-out relative ${
    level === 4
      ? 'bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600'
      : 'bg-gradient-to-r from-green-400 via-emerald-500 to-blue-500'
  }`}
  style={{ width: `${getProgressPercent()}%` }}
>
  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
  {getProgressPercent() > 15 && (
    <div className="h-full flex items-center justify-center text-white text-sm font-bold drop-shadow-lg">
      {Math.round(getProgressPercent())}%
    </div>
  )}
</div>
</div>
</div>

<div className="p-5 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl border-2 border-purple-300 shadow-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
  <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center shadow-lg">
    <Star className="w-5 h-5 text-white" />
  </div>
  <span className="text-gray-800 font-bold text-lg">Next Level</span>
</div>
<div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
  {level === 4 ? '—' : `${xpToNextLevel}`}
</div>
</div>
</div>

<div className="space-y-4">
<div className="text-center">
<div className="inline-block px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl shadow-sm">
  <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Take Action</span>
</div>
</div>

<div className="grid grid-cols-2 gap-4">
<button
  onClick={() => onAddXp(20)}
  className="group px-6 py-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 relative overflow-hidden"
>
  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  <div className="relative">
    <div className="text-3xl font-black">+20</div>
    <div className="text-xs opacity-90 font-semibold">XP</div>
  </div>
</button>

<button
  onClick={() => onAddXp(50)}
  className="group px-6 py-6 bg-gradient-to-br from-green-600 to-emerald-700 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 relative overflow-hidden"
>
  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  <div className="relative">
    <div className="text-3xl font-black">+50</div>
    <div className="text-xs opacity-90 font-semibold">XP</div>
  </div>
</button>

<button
  onClick={() => onAddXp(-30)}
  className="group px-6 py-6 bg-gradient-to-br from-red-500 to-rose-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 relative overflow-hidden"
>
  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  <div className="relative">
    <div className="text-3xl font-black">−30</div>
    <div className="text-xs opacity-90 font-semibold">XP</div>
  </div>
</button>

<button
  onClick={() => onAddXp(-150)}
  className="group px-6 py-6 bg-gradient-to-br from-red-600 to-rose-700 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all active:scale-95 relative overflow-hidden"
>
  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
  <div className="relative">
    <div className="text-3xl font-black">−150</div>
    <div className="text-xs opacity-90 font-semibold">XP</div>
  </div>
</button>
</div>

<button
onClick={onReset}
className="w-full px-6 py-4 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2"
>
<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
</svg>
<span>Reset Game</span>
</button>
</div>


<div className="p-5 bg-gradient-to-br from-gray-50 to-slate-100 rounded-2xl border-2 border-gray-300 shadow-md">
<div className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
<div className="w-1 h-4 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
Level Thresholds
</div>
<div className="grid grid-cols-2 gap-2 text-xs">
<div className={`p-3 rounded-xl transition-all shadow-sm ${
  level === 1 
    ? 'bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-blue-400 shadow-md scale-105' 
    : 'bg-white border border-gray-200 hover:border-gray-300'
}`}>
  <div className="font-bold text-gray-800">Level 1</div>
  <div className="text-gray-600">0 - 100 XP</div>
</div>
<div className={`p-3 rounded-xl transition-all shadow-sm ${
  level === 2 
    ? 'bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-blue-400 shadow-md scale-105' 
    : 'bg-white border border-gray-200 hover:border-gray-300'
}`}>
  <div className="font-bold text-gray-800">Level 2</div>
  <div className="text-gray-600">101 - 300 XP</div>
</div>
<div className={`p-3 rounded-xl transition-all shadow-sm ${
  level === 3 
    ? 'bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-blue-400 shadow-md scale-105' 
    : 'bg-white border border-gray-200 hover:border-gray-300'
}`}>
  <div className="font-bold text-gray-800">Level 3</div>
  <div className="text-gray-600">301 - 600 XP</div>
</div>
<div className={`p-3 rounded-xl transition-all shadow-sm ${
  level === 4 
    ? 'bg-gradient-to-br from-yellow-100 to-amber-100 border-2 border-yellow-400 shadow-md scale-105' 
    : 'bg-white border border-gray-200 hover:border-gray-300'
}`}>
  <div className="font-bold text-gray-800">Level 4 ⭐</div>
  <div className="text-gray-600">601+ XP</div>
</div>
</div>
</div>
</div>
</div>
);
}