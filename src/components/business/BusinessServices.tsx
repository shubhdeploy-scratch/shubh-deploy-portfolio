import { ArrowUpRight } from 'lucide-react';

export default function BusinessServices({ data }: any) {
  return (
    <>
      {/* Header */}
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-4 bg-blue-100 text-blue-700">
          {data.header.badge}
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-slate-900">
          {data.header.titlePrefix} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{data.header.titleHighlight}</span>
        </h2>
        <p className="max-w-2xl mx-auto text-xl text-slate-600">
          {data.header.description}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.items.map((service: any, index: number) => (
          <div 
            key={service.id}
            style={{ animationDelay: `${index * 100}ms` }}
            className={`group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up bg-white/40 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-2xl ${service.shadowClass}`}
          >
            {/* Hover Gradient Overlay */}
            <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${service.colorClass}`}></div>

            {/* Icon */}
            <div className={`relative mb-8 inline-flex p-4 rounded-2xl transition-all duration-500 group-hover:scale-110 shadow-lg bg-gradient-to-br ${service.colorClass} text-white`}>
              {service.icon}
            </div>

            {/* Content */}
            <div className="relative space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-slate-400 transition-all duration-300 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
              </div>
              
              <p className="leading-relaxed text-base text-slate-600">
                {service.desc}
              </p>

              <div className="pt-6 mt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-2">
                   <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.colorClass}`}></span>
                   <p className="text-sm font-bold text-slate-700">
                     {service.benefit}
                   </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}