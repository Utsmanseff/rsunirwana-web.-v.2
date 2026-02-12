import Link from 'next/link';
import { ChevronRight, LucideIcon } from 'lucide-react';

interface Service {
  id: number;
  title: string;
  slug: string;
  icon: LucideIcon;
}

interface ServiceSidebarProps {
  services: Service[];
  currentSlug: string;
}

export default function ServiceSidebar({ services, currentSlug }: ServiceSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-24">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Layanan Unggulan Lainnya
        </h3>
        
        <nav className="space-y-2">
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = service.slug === currentSlug;
            
            return (
              <Link
                key={service.id}
                href={`/layanan-unggulan/${service.slug}`}
                className={`
                  group flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                  ${isActive 
                    ? 'bg-gradient-success text-white shadow-md' 
                    : 'hover:bg-gray-50 text-gray-700'
                  }
                `}
              >
                <div className={`
                  shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all
                  ${isActive 
                    ? 'bg-white/20' 
                    : 'bg-success-50 group-hover:bg-success-100'
                  }
                `}>
                  <Icon 
                    className={`h-5 w-5 ${isActive ? 'text-white' : 'text-success-600'}`} 
                    strokeWidth={2.5} 
                  />
                </div>
                
                <span className="flex-1 font-medium text-sm">
                  {service.title}
                </span>
                
                <ChevronRight 
                  className={`
                    h-4 w-4 transition-transform
                    ${isActive ? 'text-white' : 'text-gray-400 group-hover:translate-x-1'}
                  `} 
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}