import { ChevronRight, Home, BarChart3, Users, Target, FileSpreadsheet } from "lucide-react";

interface BreadcrumbNavigationProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const SECTIONS = {
  "resumen": { 
    label: "Resumen Ejecutivo", 
    icon: Home,
    description: "Vista general y KPIs principales"
  },
  "ingresos": { 
    label: "Análisis de Ingresos", 
    icon: BarChart3,
    description: "Ingresos por especialista y tendencias"
  },
  "especialistas": { 
    label: "Comparación de Especialistas", 
    icon: Users,
    description: "Rendimiento individual y rankings"
  },
  "source-leads": { 
    label: "Fuentes de Leads", 
    icon: Target,
    description: "Análisis ROI y conversión por fuente"
  },
  "datos-excel": { 
    label: "Datos Detallados", 
    icon: FileSpreadsheet,
    description: "Vista completa de datos por mes"
  }
};

export function BreadcrumbNavigation({ activeSection, onSectionChange }: BreadcrumbNavigationProps) {
  const currentSection = SECTIONS[activeSection as keyof typeof SECTIONS];
  
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Simplified Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm">
          <div className="flex items-center text-gray-900 font-medium">
            {currentSection && (
              <>
                <currentSection.icon className="h-4 w-4 mr-1" />
                {currentSection.label}
              </>
            )}
          </div>
        </nav>
        
        {/* Compact section indicator */}
        <div className="text-xs text-gray-500">
          {currentSection?.description}
        </div>
      </div>
      
      {/* Compact navigation tabs */}
      <div className="mt-3 flex space-x-1 overflow-x-auto">
        {Object.entries(SECTIONS).map(([key, section]) => {
          const Icon = section.icon;
          const isActive = key === activeSection;
          
          return (
            <button
              key={key}
              onClick={() => onSectionChange(key)}
              className={`flex items-center space-x-1 px-3 py-2 rounded text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? "bg-purple-100 text-purple-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <Icon className="h-3 w-3" />
              <span className="hidden sm:inline">{section.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}