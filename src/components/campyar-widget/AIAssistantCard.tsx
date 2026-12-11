import { ArrowLeft, Bot, Sparkles } from "lucide-react";

interface AIAssistantCardProps {
  onOpen: () => void;
}

export default function AIAssistantCard({ onOpen }: AIAssistantCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex min-h-[56px] w-full flex-row items-center gap-2 overflow-hidden rounded-xl border border-white/35 bg-gradient-to-br from-amber-200/45 via-yellow-400/35 to-amber-500/45 p-2 text-right text-slate-950 shadow-lg shadow-black/10 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-400/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300 lg:min-h-32 lg:flex-col lg:items-start lg:gap-0 lg:rounded-2xl lg:p-3"
      aria-label="شروع گفتگو با دستیار هوشمند Kompyar"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -top-14 h-40 w-40 rounded-full bg-white/30 blur-3xl transition duration-500 group-hover:scale-125"
      />
      <div className="relative flex shrink-0 items-center justify-between gap-2 lg:w-full lg:items-start">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/50 bg-white/40 shadow-inner backdrop-blur lg:h-9 lg:w-9 lg:rounded-xl">
          <Bot aria-hidden="true" className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.7} />
        </span>
        <Sparkles aria-hidden="true" className="hidden h-4 w-4 text-amber-900/70 lg:block" />
      </div>

      <div className="relative min-w-0 flex-1 lg:mt-3 lg:flex-none">
        <p className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-950/70 lg:block">
          campyar AI
        </p>
        <h2 className="text-[11px] font-bold leading-4 sm:text-xs lg:mt-1 lg:text-base lg:leading-6">
          سلام! چطور می‌تونم کمکتون کنم؟
        </h2>
      </div>

      <span className="relative inline-flex shrink-0 items-center gap-0.5 text-[9px] font-bold sm:text-[10px] lg:mt-auto lg:pt-2 lg:text-xs">
        شروع گفتگو
        <ArrowLeft
          aria-hidden="true"
          className="h-2.5 w-2.5 transition-transform group-hover:-translate-x-1 lg:h-3 lg:w-3"
        />
      </span>
    </button>
  );
}
