import { CheckCircle2, Zap, Heart, GitBranch } from 'lucide-react';

export default function DeveloperFooter({ data }: any) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 font-mono">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-2 space-y-4">
          <h3 className="text-2xl font-bold text-green-400">
            {data.brand}
          </h3>
          <pre className="max-w-xs text-gray-400 text-sm whitespace-pre-wrap">
            {data.description}
          </pre>
          <div className="flex gap-4 pt-2">
            {data.socials.map((social: any, idx: number) => (
              <a key={idx} href={social.href} className="p-2 rounded-lg bg-gray-900 text-gray-400 hover:text-green-400 border border-gray-800 transition-all duration-300 hover:-translate-y-1">
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-bold mb-6 text-white">{data.exploreTitle}</h4>
          <ul className="space-y-3">
            {data.links.map((link: any) => (
              <li key={link.name}>
                <a href={link.href} className="text-sm text-gray-400 hover:text-green-400 flex items-center gap-2 transition-colors">
                  <span className="text-gray-600">./</span>{link.name.replace(/^\//, '')}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Status */}
        <div>
          <h4 className="font-bold mb-6 text-white">{data.statusTitle}</h4>
          <div className="p-4 rounded-xl bg-gray-900 border border-gray-800 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">{data.statusLabel}</span>
              <span className="flex items-center gap-2 text-green-500 font-bold">
                <CheckCircle2 className="w-3 h-3" /> {data.statusValue}
              </span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-green-500 h-1.5 rounded-full w-full animate-pulse"></div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-gray-800">
              <Zap className="w-3 h-3" /> {data.securityLabel}
            </div>
          </div>
        </div>
      </div>

      {/* VS Code Style Status Bar */}
      <div className="pt-8 border-t border-gray-800 text-sm text-gray-500 font-mono flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="flex items-center gap-1">
          &copy; {currentYear} ShubhDeploy. 
          <span className="hidden md:inline">Made with <Heart className="w-3 h-3 inline text-red-500 mx-1 animate-pulse" /> in Agra.</span>
        </p>

        <div className="flex items-center gap-6 text-xs">
          <span className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
            <GitBranch className="w-3 h-3" /> main
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            <span className="w-2 h-2 rounded-full bg-transparent border border-gray-500 inline-block mr-1"></span>
            0 errors
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">
            UTF-8
          </span>
          <span className="flex items-center gap-1 text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">
            <span className="text-yellow-400">{'{'}</span> TypeScript <span className="text-yellow-400">{'}'}</span>
          </span>
        </div>
      </div>
    </>
  );
}