export default function DeveloperProcess({ steps }: any) {
  return (
    <div className="relative">
      
      {/* Git Branch Line (Desktop) */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block bg-gray-800 border-r border-dashed border-gray-700"></div>

      <div className="space-y-8 md:space-y-12">
        {steps.map((step: any, index: number) => (
          <div key={step.id} className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${
            index % 2 === 0 ? 'md:flex-row-reverse' : ''
          }`}>
            
            {/* Code Block */}
            <div className="flex-1 w-full md:w-1/2 md:px-12">
               <div className="p-6 rounded-lg relative bg-[#0D1117] border border-gray-800 font-mono text-left hover:border-green-500/30 transition-all duration-500">
                  <span className="absolute -top-4 -right-4 text-6xl font-black opacity-10 pointer-events-none text-gray-700">
                    0{step.id}
                  </span>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-purple-400">$</span>
                    <h3 className="text-xl font-bold text-green-400">
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="leading-relaxed text-gray-400 text-sm pl-4 border-l border-gray-800">
                    {`// ${step.description}`}
                  </p>
               </div>
            </div>

            {/* Commit Node */}
            <div className="relative flex-shrink-0 z-10 hidden md:block">
              <div className="w-14 h-14 rounded-full flex items-center justify-center border-4 border-gray-800 bg-gray-900 text-green-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                {step.icon}
              </div>
              {/* Pulse Effect */}
              <div className="absolute inset-0 rounded-full bg-green-500/10 animate-ping"></div>
            </div>

            {/* Empty Spacer */}
            <div className="flex-1 w-full md:w-1/2 hidden md:block"></div>

          </div>
        ))}
      </div>
    </div>
  );
}