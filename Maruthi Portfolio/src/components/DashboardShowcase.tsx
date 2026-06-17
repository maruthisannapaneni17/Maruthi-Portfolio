import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Sparkles, 
  Database, 
  Layers, 
  Cpu, 
  BarChart3, 
  PieChart, 
  Activity, 
  ArrowRight,
  RefreshCw,
  Search,
  CheckCircle2
} from 'lucide-react';

interface MetricPoint {
  month: string;
  accuracy: number;
  dataCount: number;
  sentiment: number; // positive %
}

const HISTORICAL_METRICS: MetricPoint[] = [
  { month: 'Jan', accuracy: 82, dataCount: 2100, sentiment: 52 },
  { month: 'Feb', accuracy: 84, dataCount: 3400, sentiment: 55 },
  { month: 'Mar', accuracy: 85, dataCount: 4500, sentiment: 58 },
  { month: 'Apr', accuracy: 88, dataCount: 6800, sentiment: 61 },
  { month: 'May', accuracy: 91, dataCount: 9500, sentiment: 64 },
  { month: 'Jun', accuracy: 93, dataCount: 12500, sentiment: 68 },
];

export default function DashboardShowcase({ isDarkMode }: { isDarkMode: boolean }) {
  const [activeMetric, setActiveMetric] = useState<'accuracy' | 'dataCount' | 'sentiment'>('accuracy');
  const [hoveredPoint, setHoveredPoint] = useState<MetricPoint | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample mini datasets
  const kpis = [
    { 
      id: 'kpi-1',
      title: 'ML Prediction F1-Score', 
      value: '91.4%', 
      change: '+3.2%', 
      detail: 'Vs. Baseline Models',
      icon: Cpu,
      color: 'text-emerald-500', 
      glow: 'box-glow-emerald',
      bgGlow: 'bg-emerald-500/10'
    },
    { 
      id: 'kpi-2',
      title: 'Total Analyzed Records', 
      value: '42,500+', 
      change: '+18.4%', 
      detail: 'Across All Live Pipelines',
      icon: Database,
      color: 'text-blue-500', 
      glow: 'box-glow-blue',
      bgGlow: 'bg-blue-500/10'
    },
    { 
      id: 'kpi-3',
      title: 'Avg. Sentiment Precision', 
      value: '87.4%', 
      change: '+5.6%', 
      detail: 'Text Processing Kernels',
      icon: Sparkles,
      color: 'text-cyan-500', 
      glow: 'box-glow-cyan',
      bgGlow: 'bg-cyan-500/10'
    },
    { 
      id: 'kpi-4',
      title: 'Live Azure ETL Speed', 
      value: '1.2M req/hr', 
      change: '+40% Faster', 
      detail: 'Synapse Serverless SQL',
      icon: Layers,
      color: 'text-violet-500', 
      glow: 'box-glow-violet',
      bgGlow: 'bg-violet-500/10'
    },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  const maxVal = activeMetric === 'accuracy' ? 100 : activeMetric === 'sentiment' ? 100 : 15000;
  const chartHeight = 220;
  const paddingX = 40;
  const paddingY = 20;

  // Sentiment Breakdown Pie Matrix
  const sentimentBreakdown = [
    { name: 'Positive Sentiment (Customer Focus)', val: 58, color: '#10b981' },
    { name: 'Neutral / General feedback', val: 25, color: '#06b6d4' },
    { name: 'Negative / Feature issues', val: 17, color: '#3b82f6' },
  ];

  return (
    <div className={`p-6 rounded-2xl transition-all duration-300 ${
      isDarkMode ? 'glass-panel-dark' : 'glass-panel-light'
    }`}>
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 gap-4 border-b border-dashed border-slate-700/30">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium font-mono bg-blue-500/10 text-brand-blue border border-blue-500/20">
              <Activity size={12} className="animate-pulse" /> MARUTHI_LIVE_ANALYTICS_COCKPIT
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight text-slate-800 dark:text-slate-100">
            Interactive AI & Data Analytics Dashboard
          </h3>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Fusing live state controls, interactive visual modeling, and real-time outcomes.
          </p>
        </div>
        
        {/* Dashboard control bar */}
        <div className="flex items-center gap-2.5">
          <button 
            id="refresh-dashboard"
            onClick={handleRefresh}
            className={`flex items-center justify-center p-2 rounded-lg border transition-all ${
              isDarkMode 
                ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-100 hover:bg-slate-800' 
                : 'border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
            title="Reload metrics dataset"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
          
          <div className={`flex rounded-lg border p-1 ${
            isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'
          }`}>
            <button
              id="metric-btn-accuracy"
              onClick={() => setActiveMetric('accuracy')}
              className={`px-3 py-1 text-xs font-mono rounded-md font-medium transition-all ${
                activeMetric === 'accuracy'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              F1 Accuracy (%)
            </button>
            <button
              id="metric-btn-datacount"
              onClick={() => setActiveMetric('dataCount')}
              className={`px-3 py-1 text-xs font-mono rounded-md font-medium transition-all ${
                activeMetric === 'dataCount'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Data Count
            </button>
            <button
              id="metric-btn-sentiment"
              onClick={() => setActiveMetric('sentiment')}
              className={`px-3 py-1 text-xs font-mono rounded-md font-medium transition-all ${
                activeMetric === 'sentiment'
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Sentiment (%)
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6">
        {kpis.map((kpi, kIdx) => {
          const IconComponent = kpi.icon;
          return (
            <motion.div
              id={`kpi-card-${kIdx}`}
              key={kpi.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: kIdx * 0.1, duration: 0.4 }}
              className={`p-4 rounded-xl border transition-all hover:scale-[1.02] ${
                isDarkMode 
                  ? 'bg-slate-950/40 border-slate-800 hover:border-slate-700/80 hover:bg-slate-950/75' 
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 capitalize truncate">
                  {kpi.title}
                </span>
                <div className={`p-1.5 rounded-lg ${kpi.bgGlow} ${kpi.color}`}>
                  <IconComponent size={14} />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg md:text-2xl font-bold font-display text-slate-800 dark:text-white">
                  {kpi.value}
                </span>
                <span className="text-[10px] md:text-xs font-mono font-semibold text-emerald-500">
                  {kpi.change}
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 mt-1 block">
                {kpi.detail}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Content Chart Split Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main interactive SVG graph */}
        <div className={`lg:col-span-2 p-4 rounded-xl border relative ${
          isDarkMode ? 'bg-slate-950/30 border-slate-800/85' : 'bg-[#FAFBFD] border-slate-100'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold font-display text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <BarChart3 size={15} className="text-blue-500" />
              Trend Visualizations: <span className="text-blue-500 font-mono capitalize">{activeMetric}</span>
            </h4>
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
              Interactive Model Checkpoint Logs (2026)
            </span>
          </div>

          <div className="relative h-[250px] w-full mt-2">
            {/* Interactive hover display card */}
            <div className="absolute right-2 top-2 z-10">
              {hoveredPoint ? (
                <div className={`p-2 rounded-md border text-xs font-mono shadow-md ${
                  isDarkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  <div className="font-bold text-blue-500">{hoveredPoint.month} Batch</div>
                  <div>Accuracy: <span className="font-semibold text-emerald-500">{hoveredPoint.accuracy}%</span></div>
                  <div>Tweets: <span className="font-semibold">{hoveredPoint.dataCount.toLocaleString()}</span></div>
                  <div>Sentiment: <span className="font-semibold text-cyan-400">{hoveredPoint.sentiment}% Pos</span></div>
                </div>
              ) : (
                <div className="text-[10px] font-mono text-slate-400 italic">
                  Hover points to read coordinates
                </div>
              )}
            </div>

            {/* SVG Interactive Chart Canvas */}
            <svg viewBox="0 0 1000 250" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="blue-area-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="emerald-area-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="cyan-area-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0, 1, 2, 3, 4].map((gridLineIndex) => {
                const stepY = paddingY + (gridLineIndex * (chartHeight - paddingY * 2)) / 4;
                return (
                  <g key={`grid-${gridLineIndex}`}>
                    <line
                      x1={paddingX}
                      y1={stepY}
                      x2={1000 - 45}
                      y2={stepY}
                      stroke={isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.05)'}
                      strokeDasharray="4 4"
                    />
                    <text
                      x={paddingX - 10}
                      y={stepY + 3}
                      textAnchor="end"
                      fontSize="10"
                      fill={isDarkMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(15, 23, 42, 0.4)'}
                      className="font-mono"
                    >
                      {Math.round(maxVal - (maxVal * gridLineIndex) / 4).toLocaleString()}
                    </text>
                  </g>
                );
              })}

              {/* Chart Line Plot & Area Fill */}
              {(() => {
                const totalPoints = HISTORICAL_METRICS.length;
                const pointsSvgArray: string[] = [];
                const viewBoxWidth = 1000;

                HISTORICAL_METRICS.forEach((p, index) => {
                  const fractionX = index / (totalPoints - 1);
                  const xCoord = paddingX + fractionX * (viewBoxWidth - paddingX - 45);
                  const value = p[activeMetric];
                  const yFraction = value / maxVal;
                  const yCoord = chartHeight - paddingY - yFraction * (chartHeight - paddingY * 2);

                  pointsSvgArray.push(`${xCoord},${yCoord}`);
                });

                const linePath = `M ${pointsSvgArray.join(' L ')}`;
                const areaPath = `${linePath} L ${pointsSvgArray[pointsSvgArray.length - 1].split(',')[0]},${chartHeight - paddingY} L ${pointsSvgArray[0].split(',')[0]},${chartHeight - paddingY} Z`;

                const activeGradient = 
                  activeMetric === 'accuracy' ? 'url(#emerald-area-gradient)' :
                  activeMetric === 'sentiment' ? 'url(#cyan-area-gradient)' : 'url(#blue-area-gradient)';

                const activeStroke = 
                  activeMetric === 'accuracy' ? '#10b981' :
                  activeMetric === 'sentiment' ? '#06b6d4' : '#3b82f6';

                return (
                   <g>
                    {/* Fill Area */}
                    <path
                      d={areaPath}
                      fill={activeGradient}
                      className="transition-all duration-500 ease-in-out"
                    />
                    {/* Draw Line */}
                    <path
                      d={linePath}
                      fill="none"
                      stroke={activeStroke}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-all duration-500 ease-in-out"
                    />

                    {/* Interactive overlay nodes */}
                    {HISTORICAL_METRICS.map((p, index) => {
                      const fractionX = index / (totalPoints - 1);
                      const xCoord = paddingX + fractionX * (viewBoxWidth - paddingX - 45);
                      const value = p[activeMetric];
                      const yFraction = value / maxVal;
                      const yCoord = chartHeight - paddingY - yFraction * (chartHeight - paddingY * 2);

                      return (
                        <g 
                          id={`node-${activeMetric}-${index}`}
                          key={`node-${index}`} 
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredPoint(p)}
                          onMouseLeave={() => setHoveredPoint(null)}
                        >
                          <circle
                            cx={xCoord}
                            cy={yCoord}
                            r="15"
                            fill="transparent"
                            className="hover:stroke-slate-500/20 hover:stroke-[8px]"
                          />
                          <circle
                            cx={xCoord}
                            cy={yCoord}
                            r="5"
                            fill={activeStroke}
                            className="stroke-white dark:stroke-slate-950 stroke-2 transition-all duration-300"
                          />
                        </g>
                      );
                    })}
                  </g>
                );
              })()}

              {/* X Axis Labels */}
              {(() => {
                const viewBoxWidth = 1000;
                return HISTORICAL_METRICS.map((p, index) => {
                  const xCoord = paddingX + (index / (HISTORICAL_METRICS.length - 1)) * (viewBoxWidth - paddingX - 45);
                  return (
                    <text
                      key={`label-x-${p.month}`}
                      x={xCoord}
                      y={chartHeight + 10}
                      textAnchor="middle"
                      fontSize="10"
                      fill={isDarkMode ? 'rgba(255, 255, 255, 0.5)' : 'rgba(15, 23, 42, 0.5)'}
                      className="font-mono"
                    >
                      {p.month}
                    </text>
                  );
                });
              })()}
            </svg>
          </div>
        </div>

        {/* Breakdown side panel */}
        <div className={`p-4 rounded-xl border h-full ${
          isDarkMode ? 'bg-slate-950/30 border-slate-800/85' : 'bg-[#FAFBFD] border-slate-100'
        }`}>
          <div className="mb-4">
            <h4 className="text-sm font-semibold font-display text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <PieChart size={15} className="text-violet-500" />
              Dataset Stratification
            </h4>
            <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">
              Twitter Sentiment Breakdown Matrix
            </p>
          </div>

          <div className="space-y-4">
            {sentimentBreakdown.map((item, idx) => (
              <div id={`sentiment-breakdown-${idx}`} key={item.name} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1.5 truncate">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: item.color }} />
                    {item.name}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-white font-mono">{item.val}%</span>
                </div>
                <div className={`h-2 w-full rounded-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'} overflow-hidden`}>
                  <motion.div
                    id={`sentiment-percentage-${idx}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.val}%` }}
                    transition={{ delay: 0.2 * idx, duration: 0.8, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className={`mt-6 p-4 rounded-lg border text-xs leading-relaxed ${
            isDarkMode ? 'border-slate-800 bg-slate-900/40 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'
          }`}>
            <span className="font-semibold text-slate-800 dark:text-slate-200 font-display block mb-1">
              Data Insights Summary
            </span>
            Our NLP predictive models demonstrate excellent performance, scaling seamlessly in the Azure Synapse computing workspace.
            <div className="mt-3 flex justify-end">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-500 hover:underline cursor-pointer">
                View Project Pipeline <ArrowRight size={12} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
