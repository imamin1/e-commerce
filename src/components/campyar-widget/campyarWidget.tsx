import { useState } from "react";
import AIAssistantCard from "./AIAssistantCard";
import AIChatPanel from "./AIChatPanel";
import WeatherForecast from "./WeatherForecast";
import "./styles.css";

export default function KompyarWidget() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section
      dir="rtl"
      className="kompyar-widget relative isolate mx-auto w-full max-w-7xl px-1 text-white sm:px-2 lg:px-4"
      aria-label="داشبورد آب‌وهوا و دستیار هوشمند campyar"
    >
      <div className="grid min-w-0 gap-2 lg:grid-cols-[minmax(0,1.8fr)_minmax(220px,0.65fr)] lg:gap-4">
        <WeatherForecast />
        <AIAssistantCard onOpen={() => setIsChatOpen(true)} />
      </div>

      <AIChatPanel open={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </section>
  );
}
