import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useISS } from '../../context/ISSContext';
import { useTheme } from '../../context/ThemeContext';

const ISSSpeedChart = () => {
  const { speedHistory, loading } = useISS();
  const { theme } = useTheme();

  if (loading && speedHistory.length === 0) {
    return (
      <div className="h-[250px] w-full flex items-center justify-center">
        <div className="animate-pulse flex space-x-4">
          <div className="h-2 bg-[#d8cfc0] dark:bg-slate-700 rounded w-24"></div>
        </div>
      </div>
    );
  }

  // Format data for chart - using pre-formatted values from context
  const data = speedHistory.map(entry => ({
    time: entry.time,
    speed: Math.round(entry.speed),
  }));

  // Calculate min and max for better Y-axis scaling (giving it some padding)
  const speeds = data.map(d => d.speed);
  const minSpeed = speeds.length > 0 ? Math.min(...speeds) - 50 : 27000;
  const maxSpeed = speeds.length > 0 ? Math.max(...speeds) + 50 : 28000;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#f8f4ec]/95 dark:bg-slate-900/90 backdrop-blur-md border border-[#d8cfc0] dark:border-slate-700 p-3 rounded-lg shadow-xl">
          <p className="text-xs text-[#6b7280] mb-1 font-mono uppercase tracking-tighter">{label}</p>
          <p className="text-blue-600 dark:text-blue-400 font-bold text-lg">
            {payload[0].value.toLocaleString()} <span className="text-xs font-normal">km/h</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const axisColor = theme === 'dark' ? '#94a3b8' : '#6b7280';
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  return (
    <div className="h-[250px] w-full -ml-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 10,
            left: 10,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 9, fill: axisColor, fontWeight: 600 }} 
            tickMargin={10}
            minTickGap={20}
            stroke={gridColor}
          />
          <YAxis 
            domain={[minSpeed, maxSpeed]} 
            tick={{ fontSize: 9, fill: axisColor, fontWeight: 600 }}
            width={60}
            tickFormatter={(value) => value.toLocaleString()}
            stroke={gridColor}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="speed" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorSpeed)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ISSSpeedChart;
