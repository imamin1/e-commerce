import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Snowflake,
  Sun,
  Thermometer,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  WeatherConditionType,
  WeatherForecastDay,
} from "./types";

const conditionIcons: Record<WeatherConditionType, LucideIcon> = {
  sunny: Sun,
  cloudy: Cloud,
  "partly-cloudy": CloudSun,
  rainy: CloudRain,
  stormy: CloudLightning,
  snowy: Snowflake,
  foggy: CloudFog,
};

interface WeatherCardProps {
  forecast: WeatherForecastDay;
  index: number;
}

function formatPersianNumber(value: number): string {
  return new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(
    Math.round(value),
  );
}

function formatDate(date: string): { dayName: string; dateLabel: string } {
  const parsedDate = new Date(`${date}T12:00:00`);
  return {
    dayName: new Intl.DateTimeFormat("fa-IR", { weekday: "long" }).format(
      parsedDate,
    ),
    dateLabel: new Intl.DateTimeFormat("fa-IR", {
      day: "numeric",
      month: "short",
    }).format(parsedDate),
  };
}

export default function WeatherCard({ forecast, index }: WeatherCardProps) {
  const Icon = conditionIcons[forecast.condition.type];
  const { dayName, dateLabel } = formatDate(forecast.date);

  return (
    <article
      className="kompyar-weather-card group min-h-32 w-24 shrink-0 snap-start rounded-xl border border-white/20 bg-slate-950/30 p-2 shadow-lg shadow-black/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-slate-900/55 sm:w-28 sm:p-2.5 lg:w-full"
      style={{ animationDelay: `${index * 80}ms` }}
      aria-label={`${dayName}، ${forecast.condition.description}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-[11px] font-semibold text-white">{dayName}</h3>
          <p className="mt-0.5 text-[9px] text-slate-300">{dateLabel}</p>
        </div>
        <Icon
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110"
          strokeWidth={1.7}
        />
      </div>

      <p className="mt-1.5 text-[9px] text-slate-200">{forecast.condition.description}</p>
      <p className="mt-0.5 text-xl font-semibold tracking-tight text-white">
        {formatPersianNumber(forecast.temperatureC)}
        <span className="ml-0.5 align-top text-xs text-primary">°</span>
      </p>

      <div className="mt-1.5 flex items-center justify-between border-t border-white/15 pt-1.5 text-[9px]">
        <span className="flex items-center gap-0.5 text-slate-200" aria-label="بیشینه دما">
          <Thermometer aria-hidden="true" className="h-2.5 w-2.5 text-orange-300" />
          {formatPersianNumber(forecast.maximumC)}°
        </span>
        <span className="flex items-center gap-0.5 text-slate-300" aria-label="کمینه دما">
          <Thermometer
            aria-hidden="true"
            className="h-2.5 w-2.5 rotate-180 text-sky-300"
          />
          {formatPersianNumber(forecast.minimumC)}°
        </span>
      </div>
    </article>
  );
}
