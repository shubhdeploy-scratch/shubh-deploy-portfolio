import { Send, CheckCircle2, Loader2, Code2 } from 'lucide-react';

export default function DeveloperContact({ data, formData, setFormData, handleSubmit, isSubmitting, isSent, setIsSent, error }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
      {/* Left Info */}
      <div className="space-y-12">
        <div>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-6 tracking-wide uppercase bg-gray-800 text-green-400 border border-gray-700 font-mono">
            {data.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 font-mono text-white">
            <span className="text-purple-400">{data.codeTitle.const}</span> <span className="text-blue-400">{data.codeTitle.var}</span> <span className="text-white">=</span> <span className="text-yellow-300">{data.codeTitle.val}</span>;
          </h2>
          <p className="text-lg leading-relaxed text-gray-400 font-mono">
            {data.description}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6 font-mono">
          <DevCard icon={data.iconMail} label={data.emailLabel} value={data.emailValue} />
          <DevCard icon={data.iconPin} label={data.locationLabel} value={data.locationValue} />
        </div>
      </div>

      {/* Right Form (IDE Style) */}
      <div className="relative p-8 md:p-10 rounded-3xl bg-[#0D1117] border border-gray-800 shadow-2xl shadow-green-900/10 font-mono">
        {/* File Header */}
        <div className="flex gap-2 mb-8 border-b border-gray-800 pb-4">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
          <div className="ml-auto text-xs text-gray-500 flex items-center gap-1">
            <Code2 className="w-3 h-3" /> contact_form.tsx
          </div>
        </div>

        {isSent ? (
          <SuccessState data={data} setIsSent={setIsSent} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <DevInput 
              variable="name" 
              type="text" 
              value={formData.name} 
              onChange={(e: any) => setFormData({...formData, name: e.target.value})} 
            />
            <DevInput 
              variable="email" 
              type="email" 
              value={formData.email} 
              onChange={(e: any) => setFormData({...formData, email: e.target.value})} 
            />
            
            <div className="relative group">
               <span className="text-purple-400 text-sm absolute top-4 left-0">const</span>
               <textarea
                 rows={4}
                 required
                 value={formData.message}
                 onChange={(e) => setFormData({...formData, message: e.target.value})}
                 className="w-full bg-transparent outline-none pl-16 py-3 text-green-400 font-mono border-b border-gray-800 focus:border-green-500 leading-relaxed resize-none"
               />
               {!formData.message && <span className="absolute left-16 top-3 text-gray-600 pointer-events-none">message = `String`</span>}
               <span className="text-yellow-300 absolute left-16 top-3 pointer-events-none">{formData.message ? '`' : ''}</span>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/20 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-center gap-2">
                 {isSubmitting ? <><Loader2 className="animate-spin w-5 h-5"/> Sending...</> : <>{data.btnText} <Send className="w-4 h-4" /></>}
              </div>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function DevCard({ icon, label, value }: any) {
  return (
    <div className="flex items-center gap-6 p-6 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-green-500/50 transition-all hover:-translate-y-1">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-gray-800 text-green-400">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold mb-1 text-gray-500">{label}</p>
        <p className="text-lg font-medium text-gray-200">{value}</p>
      </div>
    </div>
  );
}

function DevInput({ variable, type, value, onChange }: any) {
  return (
    <div className="relative group">
      <span className="text-purple-400 text-sm absolute top-4 left-0">const</span>
      <input
        type={type}
        required
        value={value}
        onChange={onChange}
        className="w-full bg-transparent outline-none pl-12 py-3 text-green-400 font-mono border-b border-gray-800 focus:border-green-500"
      />
      {!value && <span className="absolute left-12 top-3 text-gray-600 pointer-events-none">{variable} = "String"</span>}
      {value && <span className="absolute right-0 top-3 text-gray-600 pointer-events-none">;</span>}
    </div>
  );
}

function SuccessState({ data, setIsSent }: any) {
  return (
    <div className="text-center py-12 animate-fade-in-up font-mono">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 bg-green-900/20 text-green-400">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <h3 className="text-2xl font-bold mb-2 text-white">{data.successTitle}</h3>
      <p className="mb-8 text-gray-400">{data.successDesc}</p>
      <button onClick={() => setIsSent(false)} className="px-6 py-2 rounded-full font-bold text-sm bg-gray-800 text-gray-300 hover:text-white transition-colors">
        Reset Connection
      </button>
    </div>
  );
}