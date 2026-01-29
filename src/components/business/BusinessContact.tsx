import { Send, CheckCircle2, Loader2 } from 'lucide-react';

export default function BusinessContact({ data, formData, setFormData, handleSubmit, isSubmitting, isSent, setIsSent, error }: any) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
      {/* Left Info */}
      <div className="space-y-12">
        <div>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-6 tracking-wide uppercase bg-blue-100 text-blue-700">
            {data.badge}
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900">
            {data.titlePrefix} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{data.titleHighlight}</span>
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">
            {data.description}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-6">
          <ContactCard icon={data.iconMail} label={data.emailLabel} value={data.emailValue} color="blue" />
          <ContactCard icon={data.iconPin} label={data.locationLabel} value={data.locationValue} color="purple" />
        </div>
      </div>

      {/* Right Form */}
      <div className="relative p-8 md:p-10 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
        {isSent ? (
          <SuccessState data={data} setIsSent={setIsSent} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <BusinessInput 
              type="text" 
              placeholder="Your Name" 
              value={formData.name} 
              onChange={(e: any) => setFormData({...formData, name: e.target.value})} 
            />
            <BusinessInput 
              type="email" 
              placeholder="Email Address" 
              value={formData.email} 
              onChange={(e: any) => setFormData({...formData, email: e.target.value})} 
            />
            <textarea
              rows={4}
              required
              placeholder="Tell us about your project..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full bg-transparent outline-none pt-4 pb-2 border-b-2 border-gray-200 focus:border-blue-600 text-slate-900 placeholder-slate-400 transition-colors resize-none"
            />
            
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative py-4 rounded-xl font-bold text-white overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? <><Loader2 className="animate-spin w-5 h-5"/> Sending...</> : <>{data.btnText} <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
              </div>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function ContactCard({ icon, label, value, color }: any) {
  // 1. Explicitly map the styles so Tailwind detects them
  const styles: any = {
    blue: {
      card: "hover:shadow-blue-500/10",
      icon: "bg-blue-50 text-blue-600 group-hover:bg-blue-600"
    },
    purple: {
      card: "hover:shadow-purple-500/10",
      icon: "bg-purple-50 text-purple-600 group-hover:bg-purple-600"
    }
  };

  // Fallback if a color isn't defined
  const currentStyle = styles[color] || styles.blue;

  return (
    <div className={`group flex items-center gap-6 p-6 rounded-2xl bg-white/60 backdrop-blur-md border border-white/60 shadow-lg ${currentStyle.card} transition-all hover:-translate-y-1`}>
      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors group-hover:text-white ${currentStyle.icon}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold mb-1 text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-lg font-medium text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function BusinessInput({ type, placeholder, value, onChange }: any) {
  return (
    <input
      type={type}
      required
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full bg-transparent outline-none pt-4 pb-2 border-b-2 border-gray-200 focus:border-blue-600 text-slate-900 placeholder-slate-400 transition-colors"
    />
  );
}

function SuccessState({ data, setIsSent }: any) {
  return (
    <div className="text-center py-12 animate-fade-in-up">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 bg-green-100 text-green-600">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <h3 className="text-2xl font-bold mb-2 text-slate-900">{data.successTitle}</h3>
      <p className="mb-8 text-slate-600">{data.successDesc}</p>
      <button onClick={() => setIsSent(false)} className="px-6 py-2 rounded-full font-bold text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors">
        Send another message
      </button>
    </div>
  );
}