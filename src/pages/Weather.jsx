import Card from "../components/Card";
import { weatherData } from "../services/dummyData";

const Weather = () => {
  const current = weatherData.current;
  const forecast = weatherData.forecast;

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold">Current Weather</h2>
            <div className="text-sm text-gray-600">{current.location}</div>
          </div>
          <div className="text-4xl font-bold">{current.temperature}°C</div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Humidity</div>
            <div className="font-medium">{current.humidity}%</div>
          </div>
          <div>
            <div className="text-gray-500">Wind</div>
            <div className="font-medium">{current.windSpeed} km/h</div>
          </div>
          <div>
            <div className="text-gray-500">Condition</div>
            <div className="font-medium">{current.condition}</div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold mb-3">3-Day Forecast</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {forecast.map((f) => (
            <div key={f.date} className="p-4 rounded-lg border border-gray-200">
              <div className="text-sm text-gray-600">{f.date}</div>
              <div className="text-xl font-bold mt-1">{f.low}° / {f.high}°C</div>
              <div className="text-sm">{f.condition}</div>
              <div className="text-xs text-gray-500">Precipitation: {f.precipitation}%</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Weather;


