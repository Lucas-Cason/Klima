import { WeatherCondition } from '@/lib/weatherService';
import bgSunny from '@/assets/bg-sunny.webp';
import bgRainy from '@/assets/bg-rainy.webp';
import bgCloudy from '@/assets/bg-cloudy.webp';
import bgSnowy from '@/assets/bg-snowy.webp';
import bgStormy from '@/assets/bg-stormy.webp';

const backgrounds: Record<WeatherCondition, string> = {
  sunny: bgSunny,
  rainy: bgRainy,
  cloudy: bgCloudy,
  snowy: bgSnowy,
  stormy: bgStormy,
};

interface Props {
  condition: WeatherCondition | null;
}

const WeatherBackground = ({ condition }: Props) => {
  const allConditions: WeatherCondition[] = ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy'];

  return (
    <div className="fixed inset-0 -z-10">
      {/* Default dark bg */}
      <div className="absolute inset-0 bg-background" />

      {allConditions.map((c) => (
        <div
          key={c}
          className="weather-bg absolute inset-0"
          style={{
            opacity: condition === c ? 1 : 0,
            backgroundImage: `url(${backgrounds[c]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      ))}

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
      <div className="absolute inset-0" style={{ background: 'hsla(210, 20%, 10%, 0.35)' }} />
    </div>
  );
};

export default WeatherBackground;
