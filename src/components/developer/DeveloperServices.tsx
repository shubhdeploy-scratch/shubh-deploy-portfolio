import { ArrowUpRight, Terminal } from 'lucide-react';

export default function DeveloperServices({ data }: any) {
  return (
    <>
      {/* Header */}
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-4 bg-gray-800 text-green-400 border border-gray-700 font-mono">
          {data.header.badge}
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-white font-mono">
          System.<span className="text-green-400">Architecture</span>
        </h2>
        <p className="max-w-2xl mx-auto text-xl text-gray-400 font-mono">
          {data.header.description}
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.items.map((service: any, index: number) => (
          <div 
            key={service.id}
            style={{ animationDelay: `${index * 100}ms` }}
            className="group relative p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up bg-[#0D1117] border border-gray-800 hover:border-gray-600 hover:shadow-2xl hover:shadow-green-900/10"
          >
            {/* Icon */}
            <div className="relative mb-8 inline-flex p-4 rounded-2xl transition-all duration-500 group-hover:scale-110 shadow-sm bg-gray-800 text-green-400 border border-gray-700 group-hover:text-white group-hover:border-green-500">
              {service.icon}
            </div>

            {/* Content */}
            <div className="relative space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-gray-100 font-mono">
                  {service.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-green-400 transition-all duration-300 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
              </div>
              
              <p className="leading-relaxed text-sm font-mono text-gray-400">
                {`// ${service.desc}`}
              </p>

              <div className="pt-6 mt-2 border-t border-gray-800">
                <div className="flex flex-wrap gap-2">
                  {service.tech.map((tech: string) => (
                    <span key={tech} className="flex items-center gap-1 text-[11px] px-2 py-1 rounded bg-gray-800 text-gray-300 border border-gray-700 font-mono group-hover:border-gray-500 transition-colors">
                      <Terminal className="w-3 h-3" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}