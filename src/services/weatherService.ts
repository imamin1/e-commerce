import type {
  WeatherApiResponse,
  WeatherCondition,
  WeatherConditionType,
  WeatherForecast,
  WeatherLocation,
} from "../components/campyar-widget/types";

interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

interface WeatherCacheEntry {
  forecast: WeatherForecast;
}

const WEATHER_CACHE_PREFIX = "campyar-weather-forecast-v1:";
const WEATHER_CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1000;
const DEFAULT_TEHRAN_LOCATION: GeocodingResult = {
  name: "Tehran",
  latitude: 35.69439,
  longitude: 51.42151,
  timezone: "Asia/Tehran",
};
const WEATHER_CONDITION_TYPES: readonly string[] = [
  "sunny",
  "cloudy",
  "partly-cloudy",
  "rainy",
  "stormy",
  "snowy",
  "foggy",
];

function isWeatherConditionType(
  value: unknown,
): value is WeatherConditionType {
  return (
    typeof value === "string" && WEATHER_CONDITION_TYPES.includes(value)
  );
}

const CONDITION_DESCRIPTIONS: Record<WeatherConditionType, string> = {
  sunny: "آفتابی",
  cloudy: "ابری",
  "partly-cloudy": "نیمه‌ابری",
  rainy: "بارانی",
  stormy: "رعدوبرقی",
  snowy: "برفی",
  foggy: "مه‌آلود",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isNumberArray(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === "number" && Number.isFinite(item))
  );
}

function getForecastCacheKey(cityQuery: string): string {
  return `${WEATHER_CACHE_PREFIX}${encodeURIComponent(
    cityQuery.trim().toLowerCase(),
  )}`;
}

function getSessionStorage(): Storage | null {
  try {
    return window.sessionStorage;
  } catch (error) {
    if (error instanceof DOMException && error.name === "SecurityError") {
      console.warn("Weather forecast cache is unavailable in this browser.", error);
      return null;
    }
    throw error;
  }
}

function parseCachedForecast(value: unknown): WeatherForecast | null {
  if (
    !isRecord(value) ||
    !isRecord(value.city) ||
    typeof value.city.name !== "string" ||
    typeof value.city.latitude !== "number" ||
    !Number.isFinite(value.city.latitude) ||
    typeof value.city.longitude !== "number" ||
    !Number.isFinite(value.city.longitude) ||
    typeof value.city.timezone !== "string" ||
    typeof value.fetchedAt !== "string" ||
    !Number.isFinite(Date.parse(value.fetchedAt)) ||
    !Array.isArray(value.days)
  ) {
    return null;
  }

  const days: WeatherForecast["days"] = [];
  for (const day of value.days) {
    if (
      !isRecord(day) ||
      typeof day.date !== "string" ||
      !Number.isFinite(Date.parse(`${day.date}T12:00:00`)) ||
      !isRecord(day.condition) ||
      !isWeatherConditionType(day.condition.type) ||
      typeof day.condition.description !== "string" ||
      typeof day.temperatureC !== "number" ||
      !Number.isFinite(day.temperatureC) ||
      typeof day.maximumC !== "number" ||
      !Number.isFinite(day.maximumC) ||
      typeof day.minimumC !== "number" ||
      !Number.isFinite(day.minimumC)
    ) {
      return null;
    }

    days.push({
      date: day.date,
      condition: {
        type: day.condition.type,
        description: day.condition.description,
      },
      temperatureC: day.temperatureC,
      maximumC: day.maximumC,
      minimumC: day.minimumC,
    });
  }

  if (days.length !== 5) return null;

  return {
    city: {
      name: value.city.name,
      latitude: value.city.latitude,
      longitude: value.city.longitude,
      timezone: value.city.timezone,
    },
    days,
    fetchedAt: value.fetchedAt,
  };
}

export function readCachedWeatherForecast(
  cityQuery: string,
): WeatherForecast | null {
  const storage = getSessionStorage();
  if (!storage) return null;

  const key = getForecastCacheKey(cityQuery);
  const serialized = storage.getItem(key);
  if (!serialized) return null;

  let cached: unknown;
  try {
    cached = JSON.parse(serialized) as unknown;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    storage.removeItem(key);
    return null;
  }

  if (!isRecord(cached) || !("forecast" in cached)) {
    storage.removeItem(key);
    return null;
  }

  const forecast = parseCachedForecast(cached.forecast);
  if (
    !forecast ||
    Date.now() - Date.parse(forecast.fetchedAt) > WEATHER_CACHE_MAX_AGE_MS
  ) {
    storage.removeItem(key);
    return null;
  }

  return forecast;
}

function cacheForecast(cityQuery: string, forecast: WeatherForecast): void {
  const storage = getSessionStorage();
  if (!storage) return;

  try {
    const entry: WeatherCacheEntry = { forecast };
    storage.setItem(
      getForecastCacheKey(cityQuery),
      JSON.stringify(entry),
    );
  } catch (error) {
    if (
      error instanceof DOMException &&
      (error.name === "QuotaExceededError" || error.name === "SecurityError")
    ) {
      console.warn("Could not cache the latest weather forecast.", error);
      return;
    }
    throw error;
  }
}

function parseWeatherApiResponse(value: unknown): WeatherApiResponse {
  if (!isRecord(value) || !isRecord(value.daily)) {
    throw new Error("پاسخ سرویس آب‌وهوا معتبر نیست.");
  }

  const { daily } = value;
  if (
    typeof value.latitude !== "number" ||
    !Number.isFinite(value.latitude) ||
    typeof value.longitude !== "number" ||
    !Number.isFinite(value.longitude) ||
    typeof value.timezone !== "string" ||
    !isStringArray(daily.time) ||
    !isNumberArray(daily.weather_code) ||
    !isNumberArray(daily.temperature_2m_max) ||
    !isNumberArray(daily.temperature_2m_min)
  ) {
    throw new Error("ساختار داده‌های دریافتی آب‌وهوا معتبر نیست.");
  }

  const daysCount = daily.time.length;
  if (
    daysCount === 0 ||
    daily.weather_code.length !== daysCount ||
    daily.temperature_2m_max.length !== daysCount ||
    daily.temperature_2m_min.length !== daysCount
  ) {
    throw new Error("داده‌های پیش‌بینی آب‌وهوا کامل نیستند.");
  }

  return {
    latitude: value.latitude,
    longitude: value.longitude,
    timezone: value.timezone,
    daily: {
      time: daily.time,
      weather_code: daily.weather_code,
      temperature_2m_max: daily.temperature_2m_max,
      temperature_2m_min: daily.temperature_2m_min,
    },
  };
}

function parseGeocodingResult(value: unknown): GeocodingResult {
  if (
    !isRecord(value) ||
    typeof value.name !== "string" ||
    typeof value.latitude !== "number" ||
    !Number.isFinite(value.latitude) ||
    typeof value.longitude !== "number" ||
    !Number.isFinite(value.longitude) ||
    (value.timezone !== undefined && typeof value.timezone !== "string")
  ) {
    throw new Error("موقعیت دریافتی از سرویس جستجوی شهر معتبر نیست.");
  }

  return {
    name: value.name,
    latitude: value.latitude,
    longitude: value.longitude,
    timezone: value.timezone,
  };
}

function conditionFromCode(code: number): WeatherCondition {
  let type: WeatherConditionType;

  if (code === 0) {
    type = "sunny";
  } else if (code === 1 || code === 2) {
    type = "partly-cloudy";
  } else if (code === 3) {
    type = "cloudy";
  } else if (code === 45 || code === 48) {
    type = "foggy";
  } else if (code >= 71 && code <= 77 || code === 85 || code === 86) {
    type = "snowy";
  } else if (code === 95 || code === 96 || code === 99) {
    type = "stormy";
  } else if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    type = "rainy";
  } else {
    type = "cloudy";
  }

  return { type, description: CONDITION_DESCRIPTIONS[type] };
}

function displayCityName(query: string, providerName: string): string {
  const cityWasEnteredInPersian = /[\u0600-\u06FF]/u.test(query);
  if (cityWasEnteredInPersian) return query.trim();
  if (query.trim().toLowerCase() === "tehran") return "تهران";
  return providerName;
}

async function fetchGeocodingResult(
  cityQuery: string,
  signal?: AbortSignal,
): Promise<GeocodingResult> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.search = new URLSearchParams({
    name: cityQuery,
    count: "1",
    language: "en",
    format: "json",
  }).toString();

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("جستجوی شهر از سرویس آب‌وهوا ناموفق بود.");
  }

  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.results)) {
    throw new Error("پاسخ جستجوی شهر معتبر نیست.");
  }

  const firstResult = body.results[0];
  if (firstResult === undefined) {
    throw new Error("شهری با این نام پیدا نشد.");
  }

  return parseGeocodingResult(firstResult);
}

function isDefaultTehranQuery(cityQuery: string): boolean {
  const normalizedQuery = cityQuery.trim().toLocaleLowerCase();
  return normalizedQuery === "tehran" || normalizedQuery === "تهران";
}

export async function fetchWeatherForecast(
  cityQuery: string,
  signal?: AbortSignal,
): Promise<WeatherForecast> {
  const normalizedQuery = cityQuery.trim();
  if (!normalizedQuery) {
    throw new Error("نام شهر را وارد کنید.");
  }

  const result = isDefaultTehranQuery(normalizedQuery)
    ? DEFAULT_TEHRAN_LOCATION
    : await fetchGeocodingResult(normalizedQuery, signal);
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: String(result.latitude),
    longitude: String(result.longitude),
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: "5",
    timezone: result.timezone ?? "auto",
  }).toString();

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("دریافت پیش‌بینی آب‌وهوا ناموفق بود.");
  }

  const body: unknown = await response.json();
  const weather = parseWeatherApiResponse(body);
  const city: WeatherLocation = {
    name: displayCityName(normalizedQuery, result.name),
    latitude: weather.latitude,
    longitude: weather.longitude,
    timezone: weather.timezone,
  };

  const forecast: WeatherForecast = {
    city,
    days: weather.daily.time.map((date, index) => {
      const maximumC = weather.daily.temperature_2m_max[index];
      const minimumC = weather.daily.temperature_2m_min[index];
      const code = weather.daily.weather_code[index];

      if (maximumC === undefined || minimumC === undefined || code === undefined) {
        throw new Error("داده‌های یکی از روزهای پیش‌بینی ناقص است.");
      }

      return {
        date,
        condition: conditionFromCode(code),
        temperatureC: Math.round((maximumC + minimumC) / 2),
        maximumC,
        minimumC,
      };
    }),
    fetchedAt: new Date().toISOString(),
  };

  cacheForecast(normalizedQuery, forecast);
  return forecast;
}
