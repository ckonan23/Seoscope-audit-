import React from 'react';

interface ScoreGaugeProps {
  score: number;
  title: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  title,
  subtitle,
  size = 'md',
  showLabel = true
}) => {
  const getStatusColor = (val: number) => {
    if (val >= 80) return { stroke: '#10B981', text: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', label: 'Good' };
    if (val >= 60) return { stroke: '#F59E0B', text: 'text-amber-500 bg-amber-500/10 border-amber-500/20', label: 'Needs Imp.' };
    return { stroke: '#EF4444', text: 'text-rose-500 bg-rose-500/10 border-rose-500/20', label: 'Poor' };
  };

  const status = getStatusColor(score);
  const radius = size === 'lg' ? 44 : size === 'md' ? 36 : 26;
  const strokeWidth = size === 'lg' ? 7 : size === 'md' ? 6 : 4;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const svgSize = (radius + strokeWidth) * 2;

  return (
    <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 shadow-xs backdrop-blur-xs transition-all hover:border-slate-300 dark:hover:border-zinc-700">
      <div className="relative flex items-center justify-center">
        <svg width={svgSize} height={svgSize} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100 dark:text-zinc-800"
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            stroke={status.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-black ${size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-xl' : 'text-sm'} text-slate-900 dark:text-white`}>
            {score}
          </span>
        </div>
      </div>

      <div className="mt-2.5 w-full">
        <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 truncate">{title}</h4>
        {subtitle && <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{subtitle}</p>}
        {showLabel && (
          <span className={`inline-block mt-1.5 px-2 py-0.5 text-[10px] font-bold rounded-full border ${status.text}`}>
            {status.label}
          </span>
        )}
      </div>
    </div>
  );
};
