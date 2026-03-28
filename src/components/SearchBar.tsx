import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, MapPin } from 'lucide-react';
import { searchCity } from '@/lib/weatherService';

interface CityResult {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  state?: string;
}

interface Props {
  onSelect: (city: CityResult) => void;
}

const SearchBar = ({ onSelect }: Props) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});

  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastRequestRef = useRef(0);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;

      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!open || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    setDropdownStyle({
      position: 'absolute',
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
      width: rect.width,
      zIndex: 9999,
    });
  }, [open]);

  const handleChange = (value: string) => {
    setQuery(value);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (value.length < 2) {
      setResults([]);
      setOpen(false);
      return;
    }

    setLoading(true);
    const requestId = ++lastRequestRef.current;

    timeoutRef.current = setTimeout(async () => {
      const res = await searchCity(value);

      if (requestId !== lastRequestRef.current) return;

      const unique = res.filter(
        (city, index, self) =>
          index ===
          self.findIndex(
            (c) =>
              c.name === city.name &&
              c.country === city.country &&
              Math.abs(c.latitude - city.latitude) < 0.1 &&
              Math.abs(c.longitude - city.longitude) < 0.1
          )
      );

      setResults(unique);
      setOpen(unique.length > 0);
      setLoading(false);
    }, 350);
  };

  const handleSelect = (city: CityResult) => {
    setQuery(city.name);
    setOpen(false);
    onSelect(city);
  };

  return (
    <>
      {/* INPUT */}
      <div ref={containerRef} className="relative w-full max-w-md mx-auto">
        <div className="glass-input flex items-center gap-3 rounded-lg px-4 py-3 transition-all focus-within:border-primary/30">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />

          <input
            type="text"
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Buscar cidade..."
            className="w-full bg-transparent outline-none text-foreground placeholder:text-muted-foreground font-display"
          />

          {loading && (
            <div className="h-4 w-4 border-2 border-muted-foreground border-t-primary rounded-full animate-spin shrink-0" />
          )}
        </div>
      </div>

      {/* DROPDOWN */}
      {open &&
        createPortal(
          <div
            ref={dropdownRef}
            style={dropdownStyle}
            className="glass-card bg-black/50 backdrop-blur-md rounded-lg overflow-hidden shadow-lg"
          >
            {results.length === 0 && !loading && (
              <div className="px-4 py-3 text-muted-foreground text-sm">
                Nenhuma cidade encontrada
              </div>
            )}

            {results.map((city) => (
              <button
                key={`${city.latitude}-${city.longitude}`}
                onClick={() => handleSelect(city)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/10"
              >
                <MapPin className="h-4 w-4 text-primary shrink-0" />

                <span className="text-foreground font-display">
                  {city.name}
                  <span className="text-muted-foreground ml-2 text-sm">
                    {city.state && `${city.state}, `}{city.country}
                  </span>
                </span>
              </button>
            ))}
          </div>,
          document.body
        )}
    </>
  );
};

export default SearchBar;