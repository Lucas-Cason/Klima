import { WeatherData, WeatherCondition } from '@/lib/weatherService';
import { Droplets, Wind, Thermometer, ArrowUp, ArrowDown, Sun, Cloud, CloudRain, Snowflake, CloudLightning } from 'lucide-react';

interface Props {
  data: WeatherData;
}

const conditionIcons: Record<WeatherCondition, React.ReactNode> = {
  sunny: <Sun className="h-5 w-5 text-yellow-400" />,
  cloudy: <Cloud className="h-5 w-5 text-muted-foreground" />,
  rainy: <CloudRain className="h-5 w-5 text-blue-400" />,
  snowy: <Snowflake className="h-5 w-5 text-sky-300" />,
  stormy: <CloudLightning className="h-5 w-5 text-amber-400" />,
};

function formatDay(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const diff = Math.round((date.getTime() - today.getTime()) / 86400000);
  if (diff === 0) return 'Hoje';
  if (diff === 1) return 'Amanhã';
  return date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
}

const WeatherDisplay = ({ data }: Props) => {
  return (
    <div className="animate-fade-in w-full max-w-lg mx-auto">
      {/* Main temperature */}
      <div className="text-center mb-8">
        <h2 className="text-lg font-display text-foreground/80 text-shadow-sm mb-1">
          {data.city}, {data.country}
        </h2>
        <div className="temperature-display text-8xl md:text-9xl text-foreground text-shadow-lg leading-none">
          {data.temperature}°
        </div>
        <p className="text-xl font-display text-foreground/90 text-shadow-sm mt-2">
          {data.conditionLabel}
        </p>
        <div className="flex items-center justify-center gap-4 mt-2 text-foreground/70 text-shadow-sm text-sm">
          <span className="flex items-center gap-1">
            <ArrowUp className="h-3.5 w-3.5" /> {data.tempMax}°
          </span>
          <span className="flex items-center gap-1">
            <ArrowDown className="h-3.5 w-3.5" /> {data.tempMin}°
          </span>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <DetailCard
          icon={<Thermometer className="h-5 w-5 text-primary" />}
          label="Sensação"
          value={`${data.feelsLike}°`}
        />
        <DetailCard
          icon={<Droplets className="h-5 w-5 text-primary" />}
          label="Umidade"
          value={`${data.humidity}%`}
        />
        <DetailCard
          icon={<Wind className="h-5 w-5 text-primary" />}
          label="Vento"
          value={`${data.windSpeed} km/h`}
        />
      </div>

      {/* Weekly forecast */}
      <div className="glass-card rounded-lg p-5">
        <h3 className="text-base font-display text-muted-foreground mb-4">Previsão da Semana</h3>
        <div className="space-y-2">
          {data.daily.map((day) => (
            <div key={day.date} className="flex items-center justify-between py-2 border-b border-foreground/5 last:border-0">
              <span className="text-base font-display text-foreground/80 w-24 capitalize">{formatDay(day.date)}</span>
              <div className="flex items-center gap-2">
                {conditionIcons[day.condition]}
                <span className="text-sm text-muted-foreground w-28 truncate">{day.conditionLabel}</span>
              </div>
              <div className="flex items-center gap-3 text-base font-display">
                <span className="text-foreground">{day.tempMax}°</span>
                <span className="text-muted-foreground">{day.tempMin}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DetailCard = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="glass-card rounded-lg p-4 text-center">
    <div className="flex justify-center mb-2">{icon}</div>
    <p className="text-xs text-muted-foreground font-display">{label}</p>
    <p className="text-lg font-display text-foreground temperature-display">{value}</p>
  </div>
);

export default WeatherDisplay;
