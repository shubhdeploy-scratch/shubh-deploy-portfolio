export default function BusinessProcess({ steps }: any) {
  return (
    <div className="relative">
      
      {/* Center Line (Desktop) */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200"></div>

      <div className="space-y-8 md:space-y-12">
        {steps.map((step: any, index: number) => (
          <div key={step.id} className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-0 ${
            index % 2 === 0 ? 'md:flex-row-reverse' : ''
          }`}>
            
            {/* Content Box */}
            <div className="flex-1 w-full md:w-1/2 md:px-12">
               <div className="p-8 rounded-2xl relative bg-white/40 backdrop-blur-md border border-white/50 shadow-lg text-left transition-all duration-500 hover:-translate-y-1">
                  {/* Big Number */}
                  <span className="absolute -top-4 -right-4 text-6xl font-black opacity-5 pointer-events-none text-blue-900">
                    0{step.id}
                  </span>
                  
                  <h3 className="text-xl font-bold mb-3 text-slate-900">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-slate-600">
                    {step.description}
                  </p>
               </div>
            </div>

            {/* Center Icon */}
            <div className="relative flex-shrink-0 z-10 hidden md:block">
              <div className="w-14 h-14 rounded-full flex items-center justify-center border-4 border-blue-100 bg-white text-blue-600 shadow-xl">
                {step.icon}
              </div>
            </div>

            {/* Empty Spacer */}
            <div className="flex-1 w-full md:w-1/2 hidden md:block"></div>

          </div>
        ))}
      </div>
    </div>
  );
}