import { useEffect, useState, type FormEvent } from "react";
import { LoaderCircle, MapPin, RefreshCw, Search } from "lucide-react";
import {
  fetchWeatherForecast,
  readCachedWeatherForecast,
} from "../../services/weatherService";
import type { WeatherForecast as WeatherForecastData } from "./types";
import WeatherCard from "./WeatherCard";

const DEFAULT_CITY_QUERY = "Tehran";
const REFRESH_INTERVAL_MS = 30 * 60 * 1000;

export default function WeatherForecast() {
  const [initialForecast] = useState(() =>
    readCachedWeatherForecast(DEFAULT_CITY_QUERY),
  );
  const [cityInput, setCityInput] = useState("");
  const [cityQuery, setCityQuery] = useState(DEFAULT_CITY_QUERY);
  const [refreshKey, setRefreshKey] = useState(0);
  const [forecast, setForecast] =
    useState<WeatherForecastData | null>(initialForecast);
  const [isLoading, setIsLoading] = useState(initialForecast === null);
  const [isRefreshing, setIsRefreshing] = useState(initialForecast !== null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const cachedForecast = readCachedWeatherForecast(cityQuery);
    let hasLoaded = cachedForecast !== null;

    const loadForecast = async () => {
      if (hasLoaded) setIsRefreshing(true);
      else setIsLoading(true);
      setError(null);

      try {
        const nextForecast = await fetchWeatherForecast(
          cityQuery,
          controller.signal,
        );
        setForecast(nextForecast);
        hasLoaded = true;
      } catch (requestError) {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "دریافت اطلاعات آب‌وهوا با خطا روبه‌رو شد.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    };

    void loadForecast();
    const refreshTimer = window.setInterval(
      () => void loadForecast(),
      REFRESH_INTERVAL_MS,
    );

    return () => {
      window.clearInterval(refreshTimer);
      controller.abort();
    };
  }, [cityQuery, refreshKey]);

  const handleCitySearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedCity = cityInput.trim();
    if (!normalizedCity) return;

    const cachedForecast = readCachedWeatherForecast(normalizedCity);
    setForecast(cachedForecast);
    setIsLoading(cachedForecast === null);
    setIsRefreshing(cachedForecast !== null);
    setError(null);

    if (normalizedCity === cityQuery) setRefreshKey((key) => key + 1);
    else setCityQuery(normalizedCity);
  };

  const handleRefresh = () => setRefreshKey((key) => key + 1);

  return (
    <section
      className="min-w-0 rounded-2xl border border-white/20 bg-slate-950/40 p-2.5 shadow-xl shadow-black/20 backdrop-blur-md sm:p-3"
      aria-labelledby="kompyar-weather-heading"
      aria-busy={isLoading || isRefreshing}
    >
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-medium text-primary sm:text-xs">آب‌وهوا برای برنامه‌ریزی بهتر</p>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <h1
              id="kompyar-weather-heading"
              className="text-sm font-semibold text-white sm:text-base"
            >
              پیش‌بینی پنج‌روزه
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-200">
              <MapPin aria-hidden="true" className="h-2.5 w-2.5 text-primary" />
              {forecast?.city.name ?? "تهران"}
            </span>
          </div>
        </div>

        <form
          className="flex w-full gap-1 sm:w-auto"
          onSubmit={handleCitySearch}
          role="search"
          aria-label="جستجوی شهر برای پیش‌بینی آب‌وهوا"
        >
          <input
            type="search"
            value={cityInput}
            onChange={(event) => setCityInput(event.target.value)}
            placeholder="جستجوی شهر"
            aria-label="نام شهر"
            className="min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-950/35 px-2 py-1 text-[11px] text-white outline-none transition placeholder:text-slate-300/70 focus:border-primary/60 focus:ring-2 focus:ring-primary/20 sm:w-28 sm:flex-none"
          />
          <button
            type="submit"
            aria-label="جستجو"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-slate-950 transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Search aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleRefresh}
            aria-label="به‌روزرسانی پیش‌بینی"
            disabled={isRefreshing}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-slate-200 transition hover:border-primary/30 hover:text-primary disabled:cursor-wait disabled:opacity-60"
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
          </button>
        </form>
      </header>

      {error && (
        <div
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-300/15 bg-rose-400/5 px-3 py-2 text-xs text-rose-100"
          role="alert"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={handleRefresh}
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            تلاش دوباره
          </button>
        </div>
      )}

      {forecast?.days.length ? (
        <div
          className="kompyar-weather-scroll mt-2.5 flex snap-x snap-mandatory gap-1.5 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0"
          aria-label="پیش‌بینی روزانه"
        >
          {forecast.days.map((day, index) => (
            <WeatherCard key={day.date} forecast={day} index={index} />
          ))}
        </div>
      ) : isLoading ? (
        <div className="mt-2.5 flex gap-1.5 overflow-hidden lg:grid lg:grid-cols-5">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="h-32 w-24 shrink-0 animate-pulse rounded-xl border border-white/10 bg-white/10 sm:w-28 lg:w-full"
              aria-hidden="true"
            />
          ))}
          <span className="sr-only">در حال دریافت پیش‌بینی آب‌وهوا</span>
        </div>
      ) : forecast ? (
        <p className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center text-xs text-slate-300">
          پیش‌بینی‌ای برای این شهر در دسترس نیست.
        </p>
      ) : !error ? (
        <div className="mt-3 flex items-center justify-center gap-2 py-6 text-xs text-slate-400">
          <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
          در حال دریافت اطلاعات آب‌وهوا…
        </div>
      ) : null}

      <p className="mt-2 hidden text-[10px] text-slate-500 sm:block">
        اطلاعات آب‌وهوا از Open‑Meteo دریافت می‌شود.
      </p>
    </section>
  );
}
