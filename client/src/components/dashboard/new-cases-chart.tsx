import { useState } from "react";
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react";

interface MonthlyData {
  month: string;
  cases: number;
  change: number;
}

interface NewCasesChartProps {
  data?: MonthlyData[];
  isLoading?: boolean;
}

const MONTHS_DATA: MonthlyData[] = [
  { month: "Ene", cases: 135, change: 37.26 },
  { month: "Feb", cases: 100, change: -25.93 },
  { month: "Mar", cases: 163, change: 63.00 },
  { month: "Abr", cases: 161, change: -1.23 },
  { month: "May", cases: 208, change: 29.19 },
  { month: "Jun", cases: 256, change: 23.08 },
  { month: "Jul", cases: 145, change: -43.36 },
  { month: "Ago", cases: 303, change: 109.0 }
];

export function NewCasesChart({ data = MONTHS_DATA, isLoading = false }: NewCasesChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("M");

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-center h-80">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  const maxCases = Math.max(...data.map(d => d.cases));
  const currentYear = new Date().getFullYear();

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-600";
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-3 w-3" />;
    if (change < 0) return <TrendingDown className="h-3 w-3" />;
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Consultas Programadas</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">CY vs PY</span>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button 
              onClick={() => setSelectedPeriod("M")}
              className={`px-3 py-1 text-xs font-medium rounded ${
                selectedPeriod === "M" 
                  ? "bg-purple-600 text-white" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              M
            </button>
            <button 
              onClick={() => setSelectedPeriod("Q")}
              className={`px-3 py-1 text-xs font-medium rounded ${
                selectedPeriod === "Q" 
                  ? "bg-purple-600 text-white" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Q
            </button>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-64 flex flex-col justify-between text-xs text-gray-500">
          <span>400</span>
          <span>300</span>
          <span>200</span>
          <span>100</span>
          <span>0</span>
        </div>

        {/* Chart area */}
        <div className="ml-12 relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="border-t border-gray-100"></div>
            ))}
          </div>

          {/* Bars container */}
          <div className="relative h-64 flex items-end justify-between px-4">
            {data.map((item, index) => {
              const height = (item.cases / maxCases) * 100;
              const isHighest = item.cases === maxCases;
              
              return (
                <div key={item.month} className="flex flex-col items-center group cursor-pointer">
                  {/* Percentage change */}
                  <div className={`mb-2 flex items-center gap-1 text-xs font-medium ${getChangeColor(item.change)}`}>
                    {getChangeIcon(item.change)}
                    <span>{item.change > 0 ? '+' : ''}{item.change.toFixed(2)}%</span>
                  </div>
                  
                  {/* Value label */}
                  <div className="mb-2 text-xs font-medium text-gray-900">
                    {item.cases}
                  </div>
                  
                  {/* Bar */}
                  <div className="relative flex flex-col items-center">
                    <div 
                      className={`w-12 rounded-t transition-all duration-300 group-hover:opacity-80 ${
                        isHighest 
                          ? 'bg-gradient-to-t from-purple-600 to-purple-500' 
                          : 'bg-gradient-to-t from-purple-500 to-purple-400'
                      }`}
                      style={{ height: `${height * 0.64}px` }}
                    ></div>
                    
                    {/* Light bar for comparison */}
                    <div 
                      className="w-12 bg-gray-200 rounded-b"
                      style={{ height: '8px' }}
                    ></div>
                  </div>
                  
                  {/* Month label */}
                  <div className="mt-2 text-xs font-medium text-gray-600">
                    {item.month}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gradient-to-t from-purple-600 to-purple-500"></div>
          <span className="text-xs text-gray-600">Casos {currentYear}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gray-200"></div>
          <span className="text-xs text-gray-600">Casos {currentYear - 1}</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-100">
        <div className="text-center">
          <div className="text-lg font-bold text-purple-600">
            {data.reduce((sum, item) => sum + item.cases, 0)}
          </div>
          <div className="text-xs text-gray-500">Total Casos</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-green-600">
            {Math.round(data.reduce((sum, item) => sum + item.cases, 0) / data.length)}
          </div>
          <div className="text-xs text-gray-500">Promedio Mensual</div>
        </div>
        <div className="text-center">
          <div className={`text-lg font-bold ${getChangeColor(data[data.length - 1]?.change || 0)}`}>
            {data[data.length - 1]?.change > 0 ? '+' : ''}{data[data.length - 1]?.change.toFixed(1) || 0}%
          </div>
          <div className="text-xs text-gray-500">Último Mes</div>
        </div>
      </div>
    </div>
  );
}