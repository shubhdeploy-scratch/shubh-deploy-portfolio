import { CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

export default function BusinessFooter({ data }: any) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-2 space-y-4">
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            {data.brand}
          </h3>
          <p className="max-w-xs text-slate-600">
            {data.description}
          </p>
          <div className="flex gap-4 pt-2">
            {data.socials.map((social: any, idx: number) => (
              <a key={idx} href={social.href} className="p-2 rounded-lg bg-white/50 text-slate-600 hover:text-blue-600 hover:bg-white shadow-sm transition-all duration-300 hover:-translate-y-1">
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-bold mb-6 text-slate-900">{data.exploreTitle}</h4>
          <ul className="space-y-3">
            {data.links.map((link: any) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm text-slate-600 hover:text-blue-600 transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Status */}
        <div>
          <h4 className="font-bold mb-6 text-slate-900">{data.statusTitle}</h4>
          <div className="p-4 rounded-xl bg-white/50 border border-white/60 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">{data.statusLabel}</span>
              <span className="flex items-center gap-2 text-green-500 font-bold">
                <CheckCircle2 className="w-3 h-3" /> {data.statusValue}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
              <div className="bg-green-500 h-1.5 rounded-full w-full animate-pulse"></div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-gray-200/50">
              <ShieldCheck className="w-3 h-3" /> {data.securityLabel}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 border-t border-slate-200 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="flex items-center gap-1">
          &copy; {currentYear} {data.brand}. 
          <span className="hidden md:inline">Made with <Heart className="w-3 h-3 inline text-red-500 mx-1 animate-pulse" strokeWidth={3} /> in Agra.</span>
        </p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
        </div>
      </div>
    </>
  );
}