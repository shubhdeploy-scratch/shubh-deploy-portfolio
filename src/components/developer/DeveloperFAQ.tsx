import { ChevronRight } from 'lucide-react';

export default function DeveloperFAQ({ data, openIndex, toggleFAQ }: any) {
  return (
    <div className="space-y-4 font-mono">
      {data.items.map((item: any, index: number) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={item.id}
            className={`rounded-lg overflow-hidden border transition-all duration-300 ${
              isOpen 
                ? 'bg-[#0D1117] border-green-500/30' 
                : 'bg-[#0D1117] border-gray-800 hover:border-gray-700'
            }`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center p-4 text-left hover:bg-white/5 transition-colors"
            >
              <div className="mr-4 text-gray-600">
                 <ChevronRight className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-90 text-green-400' : ''}`} />
              </div>
              <div className="flex-1">
                <span className={`text-lg ${isOpen ? 'text-green-400' : 'text-gray-300'}`}>
                  <span className="text-purple-400 mr-2">$</span>
                  {item.question}
                </span>
              </div>
            </button>

            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-4 pt-0 pl-14 text-sm text-gray-400 leading-relaxed border-l-2 border-gray-800 ml-6 mb-4">
                <span className="text-gray-500 select-none mr-2">{'//'}</span>
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}