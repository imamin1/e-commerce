export type WeatherConditionType =
  | "sunny"
  | "cloudy"
  | "partly-cloudy"
  | "rainy"
  | "stormy"
  | "snowy"
  | "foggy";

export interface WeatherCondition {
  type: WeatherConditionType;
  description: string;
}

export interface WeatherLocation {
  name: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface WeatherForecastDay {
  date: string;
  condition: WeatherCondition;
  temperatureC: number;
  maximumC: number;
  minimumC: number;
}

export interface WeatherForecast {
  city: WeatherLocation;
  days: WeatherForecastDay[];
  fetchedAt: string;
}

export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}
