import { Code2, Database, Calculator } from 'lucide-react';

interface CodePanelProps {
  xpHistory: number[];
  level: number;
  totalXp: number;
  xpToNextLevel: number;
}

export function CodePanel({ xpHistory, level, totalXp, xpToNextLevel }: CodePanelProps) {
return (
<div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 h-fit border border-white/60 hover:shadow-3xl transition-all duration-300">
<div className="mb-6">
  <div className="flex items-center gap-3 mb-2">
    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
      <Code2 className="w-5 h-5 text-white" />
    </div>
    <h2 className="text-2xl font-bold text-gray-800">
      Live Code & Logic
    </h2>
  </div>
  <p className="text-sm text-gray-500 ml-13">Real-time data visualization</p>
</div>

{/* XP History */}
<div className="mb-6">
  <div className="flex items-center gap-2 mb-3">
    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
      <Database className="w-4 h-4 text-white" />
    </div>
    <h3 className="font-bold text-gray-800">xpHistory Array</h3>
  </div>
  <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-green-400 p-5 rounded-2xl font-mono text-sm overflow-x-auto shadow-xl border border-gray-700">
    <div className="whitespace-pre">
      {`[\n${xpHistory.map((xp, idx) => `  ${xp}${idx < xpHistory.length - 1 ? ',' : ''}`).join('\n')}\n]`}
    </div>
  </div>
  <div className="mt-3 text-xs font-semibold text-gray-700 bg-gradient-to-r from-gray-100 to-gray-200 p-3 rounded-xl border border-gray-300 shadow-sm">
    <div className="flex items-center justify-between">
      <span><strong className="text-blue-600">Sum:</strong> {xpHistory.reduce((sum, xp) => sum + xp, 0)}</span>
      <span className="text-gray-400">→</span>
      <span><strong className="text-purple-600">Capped:</strong> {totalXp}</span>
    </div>
    <div className="mt-1 text-gray-500 text-center">(can't go below 0)</div>
  </div>
</div>

{/* Current State */}
<div className="mb-6">
  <div className="flex items-center gap-2 mb-3">
    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
      <Calculator className="w-4 h-4 text-white" />
    </div>
    <h3 className="font-bold text-gray-800">Current State</h3>
  </div>
  <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-blue-300 p-5 rounded-2xl font-mono text-sm shadow-xl border border-gray-700">
    <div className="whitespace-pre">
{`{
  level: ${level},
  totalXp: ${totalXp},
  xpToNextLevel: ${xpToNextLevel}
}`}
          </div>
        </div>
      </div>

{/* Calculate Level Function */}
<div>
<div className="flex items-center gap-2 mb-3">
  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-md">
    <Code2 className="w-4 h-4 text-white" />
  </div>
  <h3 className="font-bold text-gray-800">calculateLevel()</h3>
</div>
<div className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-300 p-5 rounded-2xl font-mono text-xs overflow-x-auto shadow-xl border border-gray-700">
  <pre className="whitespace-pre">
{`function calculateLevel(totalXp) {
if (totalXp <= 100) {
return {
level: 1,
xpToNextLevel: 101 - totalXp
};
} else if (totalXp <= 300) {
return {
level: 2,
xpToNextLevel: 301 - totalXp
};
} else if (totalXp <= 600) {
return {
level: 3,
xpToNextLevel: 601 - totalXp
};
} else {
return {
level: 4,
xpToNextLevel: 0
};
}
}`}
          </pre>
        </div>
      </div>

<div className="mt-6 p-5 bg-gradient-to-r from-green-100 via-emerald-50 to-teal-100 rounded-2xl border-2 border-green-300 shadow-md">
  <div className="flex gap-3">
    <div>
      <p className="font-semibold text-gray-800 mb-1">How it works</p>
      <p className="text-sm text-gray-700 leading-relaxed">
        Every action adds to xpHistory. We sum the array, cap it at 0, then check which level range the XP falls into. The function returns your current level and how much XP until the next one!
      </p>
    </div>
  </div>
</div>
</div>
);
}