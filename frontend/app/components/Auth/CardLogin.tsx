import Image from "next/image";

interface AuthCardLayoutProps {
  children: React.ReactNode;
  mode: "login" | "register" | "forgot";
  setMode: (mode: "login" | "register" | "forgot") => void;
  leftTitle: string;
  leftSubtitle: string;
  rightTitle: string;
  rightSubtitle: string;
  dotIndex: 1 | 2 | 3;
}

export default function CardLogin({ children, mode, setMode, leftTitle, leftSubtitle, rightTitle, rightSubtitle, dotIndex }: AuthCardLayoutProps) {
  return (
    <div className="w-full max-w-[1150px] min-h-[580px] md:h-[640px] bg-white rounded-3xl shadow-2xl border border-stone-200/40 flex flex-col md:flex-row overflow-hidden font-josefin items-stretch my-auto">
      <div className="w-full md:w-[548px] p-12 relative bg-gradient-to-br from-brand-pink-light/30 to-brand-peach-light/40 flex flex-col justify-between overflow-hidden border-r border-stone-100 shrink-0">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" alt="LOKA Background" className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none" />
        <div className="relative z-10 space-y-4 mt-8">
          <h2 className="text-3xl font-bold text-brand-dark leading-tight whitespace-pre-line">{leftTitle}</h2>
          <p className="text-small text-stone-600 leading-relaxed max-w-sm">{leftSubtitle}</p>
        </div>

        <div className="relative z-10 flex items-center space-x-2 mt-12">
          <div className={`h-1.5 rounded-full transition-all ${dotIndex === 1 ? "w-8 bg-brand-rose" : "w-4 bg-brand-navy/30"}`} />
          <div className={`h-1.5 rounded-full transition-all ${dotIndex === 2 ? "w-8 bg-brand-rose" : "w-4 bg-brand-navy/30"}`} />
          <div className={`h-1.5 rounded-full transition-all ${dotIndex === 3 ? "w-8 bg-brand-rose" : "w-4 bg-brand-navy/30"}`} />
        </div>
      </div>

      <div className={`flex-1 px-12 flex flex-col ${mode === "forgot" ? "pt-12 pb-8 md:pt-24 md:pb-10" : "py-5"}`}>
        {mode !== "forgot" && (
          <div className="w-full border-b border-stone-200/60 flex space-x-8 mb-5">
            <button onClick={() => setMode("login")} className={`pb-2 text-Medium font-bold transition-all border-b-2 ${mode === "login" ? "border-brand-rose text-brand-rose" : "border-transparent text-stone-400 hover:text-stone-600"}`}>
              Login
            </button>
            <button
              onClick={() => setMode("register")}
              className={`pb-2 text-medium font-bold transition-all border-b-2 ${mode === "register" ? "border-brand-rose text-brand-rose" : "border-transparent text-stone-400 hover:text-stone-600"}`}
            >
              Daftar
            </button>
          </div>
        )}

        <div className="w-full text-center mb-4 space-y-0.5">
          <p className="text-normal font-bold text-brand-dark">{rightTitle}</p>
          <p className="text-medium text-stone-500">{rightSubtitle}</p>
        </div>

        <div className="w-full flex flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}
