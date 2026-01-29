import { Star, Quote } from 'lucide-react';

export default function BusinessTestimonials({ data }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {data.items.map((t: any, i: number) => (
        <div 
          key={t.id}
          style={{ animationDelay: `${i * 150}ms` }}
          className="relative p-8 rounded-2xl transition-all duration-500 animate-fade-in-up hover:-translate-y-2 bg-white/40 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-xl"
        >
          <Quote className="w-10 h-10 text-blue-100 absolute top-6 right-6" />
          
          <div className="flex gap-1 mb-6 text-yellow-400">
            {[...Array(t.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>

          <p className="text-slate-700 leading-relaxed mb-6 font-medium relative z-10">
            "{t.quote}"
          </p>

          <div className="flex items-center gap-4 mt-auto">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold text-xl shadow-md">
              {t.name.charAt(0)}
            </div>
            <div>
              <h4 className="font-bold text-slate-900">{t.name}</h4>
              <p className="text-sm text-slate-500">{t.role}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}