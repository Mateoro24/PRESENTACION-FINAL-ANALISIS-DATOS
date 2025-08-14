
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Loader2, TrendingUp, Users, Target, Briefcase, HelpCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface SpecialistComparison {
  specialist: {
    id: string;
    name: string;
  };
  metrics: {
    totalScheduledConsultations: number;
    totalCompletedConsultations: number;
    totalProspects: number;
    totalCases: number;
  };
}

interface ConversionFunnelChartProps {
  selectedSpecialist: string;
  selectedMonths: number[];
}

export function ConversionFunnelChart({ selectedSpecialist, selectedMonths }: ConversionFunnelChartProps) {
  const { data: specialists = [] } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  const processedData = () => {
    let totalScheduled = 0;
    let totalCompleted = 0;
    let totalProspects = 0;
    let totalCases = 0;

    specialists.forEach((spec) => {
      if (selectedSpecialist !== "todos" && selectedSpecialist !== spec.specialist.id) {
        return;
      }

      totalScheduled += spec.metrics.totalScheduledConsultations || 0;
      totalCompleted += spec.metrics.totalCompletedConsultations || 0;
      totalProspects += spec.metrics.totalProspects || 0;
      totalCases += spec.metrics.totalCases || 0;
    });

    const data = [
      {
        stage: "Consultas Programadas",
        value: totalScheduled,
        percentage: 100,
        icon: Users,
        color: "#4F81BD"
      },
      {
        stage: "Consultas Completadas",
        value: totalCompleted,
        percentage: totalScheduled > 0 ? ((totalCompleted / totalScheduled) * 100) : 0,
        icon: Target,
        color: "#9BBB59"
      },
      {
        stage: "Buenos Prospectos",
        value: totalProspects,
        percentage: totalCompleted > 0 ? ((totalProspects / totalCompleted) * 100) : 0,
        icon: TrendingUp,
        color: "#F79646"
      },
      {
        stage: "Casos Nuevos",
        value: totalCases,
        percentage: totalProspects > 0 ? ((totalCases / totalProspects) * 100) : 0,
        icon: Briefcase,
        color: "#C0504D"
      }
    ];

    return data;
  };

  const data = processedData();

  if (!specialists.length) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-center h-80">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-900">Embudo de Conversión</h3>
          <div className="group relative">
            <button className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
              <HelpCircle className="h-4 w-4" />
            </button>
            <div className="absolute left-0 top-8 w-96 p-4 bg-gray-900 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="font-semibold mb-2">Embudo de Conversión</div>
              <div className="mb-3">Como un embudo real - muestra cómo los clientes van reduciéndose en cada paso:</div>
              <div className="text-xs text-gray-300 space-y-1">
                <div><strong>1. CONSULTAS PROGRAMADAS:</strong> Todas las citas agendadas</div>
                <div><strong>2. CONSULTAS REALIZADAS:</strong> Los que efectivamente asistieron</div>
                <div><strong>3. PROSPECTOS:</strong> Los que mostraron interés real</div>
                <div><strong>4. NUEVOS CASOS:</strong> Los que contrataron servicios</div>
                <div className="pt-2 border-t border-gray-700">
                  <strong>Los porcentajes muestran la efectividad de cada etapa</strong>
                </div>
              </div>
              <div className="absolute -top-1 left-6 w-2 h-2 bg-gray-900 rotate-45"></div>
            </div>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {selectedSpecialist === "todos" ? "Todos los Especialistas" : 
           specialists.find(s => s.specialist.id === selectedSpecialist)?.specialist.name}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {data.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.stage} className="relative">
              <div 
                className="p-4 rounded-lg border-2 text-center relative"
                style={{ backgroundColor: `${item.color}20`, borderColor: item.color }}
              >
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: item.color }} />
                <div className="text-2xl font-bold" style={{ color: item.color }}>
                  {item.value}
                </div>
                <div className="text-sm font-medium text-gray-700 mb-1">
                  {item.stage}
                </div>
                <div className="text-xs text-gray-500">
                  {item.percentage.toFixed(1)}%
                </div>
              </div>
              {index < data.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <div className="w-4 h-4 bg-gray-300 rotate-45"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
              dataKey="stage" 
              stroke="#666"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={100}
            />
            <YAxis stroke="#666" fontSize={12} />
            <Tooltip 
              formatter={(value: number, name: string, props: any) => [
                `${value} (${props.payload.percentage.toFixed(1)}%)`,
                name
              ]}
              labelStyle={{ color: '#374151' }}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
