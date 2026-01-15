import { BookOpen, Plus, Minus, Shield, TrendingUp } from 'lucide-react';

interface TutorialPanelProps {
currentLevel: number;
totalXp: number;
}

export function TutorialPanel({ currentLevel, totalXp }: TutorialPanelProps) {
const steps = [
{
  icon: <BookOpen className="w-5 h-5" />,
  title: "What is XP?",
  description: "XP (Experience Points) represents your progress. Every action you take can earn or lose XP.",
  highlight: totalXp === 0
},
{
  icon: <Plus className="w-5 h-5" />,
  title: "Earning XP",
  description: "Click the green buttons to add XP. Each button adds a different amount to your total.",
  highlight: totalXp > 0 && totalXp <= 100
},
{
  icon: <Minus className="w-5 h-5" />,
  title: "Losing XP",
  description: "Click the red buttons to lose XP. Don't worry—XP can never go below zero!",
  highlight: false
},
{
  icon: <Shield className="w-5 h-5" />,
  title: "XP Floor",
  description: "Even if you lose more XP than you have, your total will stay at 0. You can't have negative XP!",
  highlight: totalXp === 0
},
{
  icon: <TrendingUp className="w-5 h-5" />,
  title: "Leveling Up",
  description: "When you reach certain XP thresholds, you level up! Level 1 (0-100), Level 2 (101-300), Level 3 (301-600), Level 4 (601+)",
  highlight: currentLevel > 1
}
];

return (
<div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 h-fit border border-white/60 hover:shadow-3xl transition-all duration-300">
  <div className="mb-6">
    <div className="flex items-center gap-3 mb-2">
      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
        <BookOpen className="w-5 h-5 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">
        Tutorial Guide
      </h2>
    </div>
    <p className="text-sm text-gray-500 ml-13">Step-by-step learning path</p>
  </div>
  
  <div className="space-y-3">
    {steps.map((step, index) => (
      <div
        key={index}
        className={`p-5 rounded-2xl border-2 transition-all duration-300 hover:scale-[1.02] ${
          step.highlight
            ? 'border-blue-400 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg ring-2 ring-blue-200 ring-opacity-50'
            : 'border-gray-200 bg-gradient-to-br from-gray-50 to-white hover:border-gray-300'
        }`}
      >
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl transition-all duration-300 shadow-md ${
            step.highlight 
              ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white scale-110' 
              : 'bg-gradient-to-br from-gray-200 to-gray-300 text-gray-600'
          }`}>
            {step.icon}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-800 mb-2 text-base">
              <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs mr-2 ${
                step.highlight ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {index + 1}
              </span>
              {step.title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {step.description}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>

  <div className="mt-6 p-5 bg-gradient-to-r from-purple-100 via-pink-50 to-blue-100 rounded-2xl border-2 border-purple-200 shadow-md">
    <div className="flex gap-3">
      <div className="text-2xl">💡</div>
      <div>
        <p className="font-semibold text-gray-800 mb-1">Pro Tip</p>
        <p className="text-sm text-gray-700">
          Watch the Code Panel on the right to see how your actions affect the underlying data structure in real-time!
        </p>
      </div>
    </div>
  </div>
</div>
);
}