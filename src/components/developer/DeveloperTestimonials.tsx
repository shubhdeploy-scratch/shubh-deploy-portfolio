import { GitPullRequest, GitMerge, CheckCircle2, ThumbsUp, MessageSquare } from 'lucide-react';

export default function DeveloperTestimonials({ data }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {data.items.map((t: any, i: number) => (
        <div 
          key={t.id}
          style={{ animationDelay: `${i * 150}ms` }}
          className="relative p-8 rounded-2xl transition-all duration-500 animate-fade-in-up hover:-translate-y-2 bg-[#0D1117] border border-gray-800 hover:border-gray-600"
        >
          <div className="font-mono text-sm h-full flex flex-col">
            {/* PR Header */}
            <div className="flex items-center gap-2 text-gray-400 border-b border-gray-800 pb-3 mb-4">
              <GitPullRequest className="w-4 h-4 text-purple-400" />
              <span>{t.prId}</span>
              <span className="text-gray-600">in</span>
              <span className="text-blue-400 truncate max-w-[120px]">{t.prTitle}</span>
            </div>

            {/* Comment Body */}
            <div className="flex gap-3 mb-4">
               <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center border border-gray-700 text-gray-400 flex-shrink-0">
                  {t.author.charAt(0).toUpperCase()}
               </div>
               <div className="bg-[#161b22] border border-gray-700 rounded-md p-3 relative flex-grow">
                 {/* CSS Triangle for chat bubble effect */}
                 <div className="absolute top-3 -left-[6px] w-3 h-3 bg-[#161b22] border-l border-t border-gray-700 transform -rotate-45"></div>
                 
                 <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-gray-300">{t.author}</span>
                    <span className="text-xs text-gray-600">now</span>
                 </div>
                 <p className="text-gray-300 leading-relaxed">
                   {t.comment}
                 </p>
               </div>
            </div>

            {/* PR Status Footer */}
            <div className="mt-auto pt-4 flex items-center justify-between">
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs border ${
                 t.status === "Merged" 
                   ? 'bg-[#2da44e]/10 border-[#2da44e]/30 text-[#2da44e]' 
                   : 'bg-[#1f6feb]/10 border-[#1f6feb]/30 text-[#1f6feb]'
              }`}>
                {t.status === "Merged" ? <GitMerge className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                {t.status}
              </div>
              <div className="flex gap-2 text-gray-500">
                <ThumbsUp className="w-4 h-4 hover:text-gray-300 cursor-pointer" />
                <MessageSquare className="w-4 h-4 hover:text-gray-300 cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}