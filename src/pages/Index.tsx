import { useState } from 'react';
import { Cloud } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import WeatherDisplay from '@/components/WeatherDisplay';
import WeatherBackground from '@/components/WeatherBackground';
import { fetchWeather, WeatherData } from '@/lib/weatherService';

const Index = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCitySelect = async (city: { name: string; country: string; latitude: number; longitude: number }) => {
    setLoading(true);
    try {
      const data = await fetchWeather(city.latitude, city.longitude, city.name, city.country);
      setWeather(data);
    } catch (err) {
      console.error('Erro ao buscar clima:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <WeatherBackground condition={weather?.condition ?? null} />

      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Cloud className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold font-display text-foreground text-shadow-lg">
              Previsão do Tempo
            </h1>
          </div>
          <p className="text-muted-foreground text-shadow-sm">
            Pesquise uma cidade para ver o clima atual
          </p>
        </div>

        {/* Search */}
        <div className="w-full mb-10 animate-fade-in" style={{ animationDelay: '0.15s' }}>
          <SearchBar onSelect={handleCitySelect} />
        </div>

        {/* Weather */}
        {loading && (
          <div className="flex items-center gap-2 text-foreground/70">
            <div className="h-5 w-5 border-2 border-muted-foreground border-t-primary rounded-full animate-spin" />
            <span className="ml-2 font-display">Carregando...</span>
          </div>
        )}

        {!loading && weather && <WeatherDisplay data={weather} />}
      </main>
    </>
  );
};

export default Index;
