import { ChevronDown, Plus, Minus } from 'lucide-react';

export default function BusinessFAQ({ data, openIndex, toggleFAQ }: any) {
  return (
    <div className="space-y-4">
      {data.items.map((item: any, index: number) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={item.id}
            className={`rounded-2xl overflow-hidden transition-all duration-300 ${
              isOpen 
                ? 'bg-white shadow-lg shadow-blue-900/5 ring-1 ring-black/5' 
                : 'bg-white/40 backdrop-blur-sm border border-white/60 hover:bg-white/60'
            }`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-blue-200">0{item.id}</span>
                <span className={`font-bold text-lg ${isOpen ? 'text-blue-600' : 'text-slate-800'}`}>
                  {item.question}
                </span>
              </div>
              <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-600' : 'text-slate-400'}`}>
                 <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-6 pt-0 text-slate-600 leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}