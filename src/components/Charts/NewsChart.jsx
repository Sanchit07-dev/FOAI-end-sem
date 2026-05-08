import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { useNews } from "../../context/NewsContext";

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b', '#6366f1'];

const CustomTooltip = ({ active, payload, sourceFilter }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#f8f4ec]/95 dark:bg-[#081028]/95 backdrop-blur-md border border-[#d8cfc0] dark:border-slate-700 p-3 rounded-xl shadow-xl flex flex-col gap-1 z-50">
        <p className="font-bold text-sm text-[#1f2937] dark:text-white">{payload[0].name}</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: payload[0].payload.fill }}></span>
          <p className="text-[#6b7280] dark:text-slate-300 text-xs font-semibold">
            {payload[0].value} {payload[0].value === 1 ? 'article' : 'articles'}
          </p>
        </div>
        {sourceFilter === payload[0].name ? (
          <p className="text-[10px] text-red-500 mt-1 font-bold">Click to remove filter</p>
        ) : (
          <p className="text-[10px] text-blue-500 mt-1">Click to filter by source</p>
        )}
      </div>
    );
  }
  return null;
};

const NewsChart = () => {
  const { sourceFilter, setSourceFilter, getSourceStats, totalTracked, filteredTracked } = useNews();
  const sourceStats = getSourceStats ? getSourceStats() : [];

  const handlePieClick = (data) => {
    if (data && data.name) {
      if (sourceFilter === data.name) {
        setSourceFilter("");
      } else {
        setSourceFilter(data.name);
      }
    }
  };

  return (
    <div className="bg-[#f8f4ec] border border-[#d8cfc0] shadow-sm dark:bg-[#14213d] dark:border-slate-700 rounded-xl p-4 h-full flex flex-col items-center justify-center transition-colors duration-300 relative group overflow-hidden">
      <h3 className="font-bold text-[10px] text-[#6b7280] dark:text-slate-400 mb-2 self-start w-full text-center uppercase tracking-widest opacity-70">Distribution Intelligence</h3>
      
      {!sourceStats || sourceStats.length === 0 ? (
        <div className="h-48 w-full flex items-center justify-center text-[#6b7280]">
          No data available
        </div>
      ) : (
        <div className="relative w-full h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sourceStats}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                onClick={handlePieClick}
                className="cursor-pointer focus:outline-none"
                stroke="none"
              >
                {sourceStats.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={COLORS[index % COLORS.length]} 
                    className="transition-all duration-300 hover:opacity-80"
                    opacity={sourceFilter ? (sourceFilter === entry.name ? 1 : 0.3) : 1}
                  />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomTooltip sourceFilter={sourceFilter} />} cursor={{fill: 'transparent'}} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '9px', paddingTop: '10px' }}
                formatter={(value) => <span className="text-[#6b7280] dark:text-slate-300 font-bold uppercase tracking-tighter">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Metric Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none -mt-4">
            <span className="text-3xl font-black text-[#1f2937] dark:text-white leading-none">
              {sourceFilter ? filteredTracked : totalTracked}
            </span>
            <span className="text-[10px] font-bold text-[#6b7280] dark:text-slate-400 uppercase tracking-widest mt-1 opacity-60">
              {sourceFilter ? 'Filtered' : 'Total'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsChart;
