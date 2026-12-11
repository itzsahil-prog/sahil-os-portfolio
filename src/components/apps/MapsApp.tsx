import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Navigation,
  Search,
  Layers,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Map as MapIcon,
  Home,
  Briefcase,
  GraduationCap,
  Coffee,
} from 'lucide-react';
import { CyberCard } from '../ui/CyberCard';
import { CyberButton } from '../ui/CyberButton';
import { CyberBadge } from '../ui/CyberBadge';
import { debounce } from '../../utils/performance';

interface Location {
  id: string;
  name: string;
  type: 'home' | 'work' | 'education' | 'favorite';
  address: string;
  coordinates: { lat: number; lng: number };
  icon: React.ReactElement;
}

const LOCATIONS: Location[] = [
  {
    id: '1',
    name: 'Home',
    type: 'home',
    address: 'Ambala, Haryana, India',
    coordinates: { lat: 30.3752, lng: 76.7821 },
    icon: <Home className="w-5 h-5" />,
  },
  {
    id: '2',
    name: 'MMDU University',
    type: 'education',
    address: 'Maharishi Markandeshwar University, Ambala',
    coordinates: { lat: 30.3858, lng: 76.7912 },
    icon: <GraduationCap className="w-5 h-5" />,
  },
  {
    id: '3',
    name: 'Tech Hub',
    type: 'work',
    address: 'IT District, Ambala',
    coordinates: { lat: 30.3680, lng: 76.7750 },
    icon: <Briefcase className="w-5 h-5" />,
  },
  {
    id: '4',
    name: 'Favorite Cafe',
    type: 'favorite',
    address: 'Coffee Shop, Ambala City',
    coordinates: { lat: 30.3800, lng: 76.7700 },
    icon: <Coffee className="w-5 h-5" />,
  },
];

export function MapsApp() {
  const [selectedLocation, setSelectedLocation] = useState<Location>(LOCATIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [mapStyle, setMapStyle] = useState<'default' | 'satellite' | 'dark'>('dark');
  const [zoom, setZoom] = useState(13);

  // Debounce search to avoid filtering on every keystroke
  const debouncedSetSearchQuery = useMemo(
    () => debounce((value: string) => setDebouncedSearchQuery(value), 300),
    []
  );

  const filteredLocations = LOCATIONS.filter((loc) =>
    loc.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
    loc.address.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 1, 18));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 1, 8));

  return (
    <div className="h-full flex bg-gray-900">
      <div className="w-96 border-r border-gray-800 flex flex-col bg-gray-900/95">
        <div className="p-4 border-b border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search locations..."
              value={searchQuery}
              onChange={(e) => {
                const value = e.target.value;
                setSearchQuery(value);
                debouncedSetSearchQuery(value);
              }}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>
        </div>
        <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-cyan-900/20 to-blue-900/20">
          <div className="flex items-start gap-3">
            <div className="p-3 bg-cyan-500/20 rounded-lg">
              <Navigation className="w-6 h-6 text-cyan-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white mb-1">Current Location</h3>
              <p className="text-sm text-gray-400 truncate">
                {selectedLocation.address}
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <span>{selectedLocation.coordinates.lat.toFixed(4)}°N</span>
                <span>•</span>
                <span>{selectedLocation.coordinates.lng.toFixed(4)}°E</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          <div className="p-4 space-y-3">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
              Saved Places
            </h3>
            {filteredLocations.map((location) => (
              <motion.button
                key={location.id}
                onClick={() => setSelectedLocation(location)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedLocation.id === location.id
                    ? 'bg-cyan-900/20 border-cyan-500'
                    : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      selectedLocation.id === location.id
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                  >
                    {location.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-white">{location.name}</h4>
                      <CyberBadge variant="info" className="text-[10px]">
                        {location.type}
                      </CyberBadge>
                    </div>
                    <p className="text-sm text-gray-400 truncate">
                      {location.address}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-gray-800">
          <div className="flex gap-2">
            <CyberButton
              variant={mapStyle === 'default' ? 'primary' : 'ghost'}
              onClick={() => setMapStyle('default')}
              className="flex-1 text-xs"
            >
              Default
            </CyberButton>
            <CyberButton
              variant={mapStyle === 'satellite' ? 'primary' : 'ghost'}
              onClick={() => setMapStyle('satellite')}
              className="flex-1 text-xs"
            >
              Satellite
            </CyberButton>
            <CyberButton
              variant={mapStyle === 'dark' ? 'primary' : 'ghost'}
              onClick={() => setMapStyle('dark')}
              className="flex-1 text-xs"
            >
              Dark
            </CyberButton>
          </div>
        </div>
      </div>
      <div className="flex-1 relative bg-gray-950">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gMTAwIDAgTCAwIDAgMCAxMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDI1NSwyNTUsMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-64 h-64 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl"
          />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <MapPin className="w-16 h-16 text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]" />
          </motion.div>
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-4 border-cyan-400"
          />
        </div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-96"
        >
          <CyberCard className="bg-gray-900/95 backdrop-blur-xl border-cyan-500/50">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
                  {selectedLocation.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {selectedLocation.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3">
                    {selectedLocation.address}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Zoom: {zoom}x</span>
                    <span>•</span>
                    <span>Style: {mapStyle}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <CyberButton variant="primary" className="flex-1 gap-2">
                  <Navigation className="w-4 h-4" />
                  Directions
                </CyberButton>
                <CyberButton variant="ghost" className="flex-1 gap-2">
                  <MapIcon className="w-4 h-4" />
                  Street View
                </CyberButton>
              </div>
            </div>
          </CyberCard>
        </motion.div>
        <div className="absolute top-4 right-4 space-y-2">
          <CyberButton
            onClick={handleZoomIn}
            variant="ghost"
            className="w-10 h-10 p-0 bg-gray-900/90 backdrop-blur-sm"
          >
            <ZoomIn className="w-5 h-5" />
          </CyberButton>
          <CyberButton
            onClick={handleZoomOut}
            variant="ghost"
            className="w-10 h-10 p-0 bg-gray-900/90 backdrop-blur-sm"
          >
            <ZoomOut className="w-5 h-5" />
          </CyberButton>
          <CyberButton
            variant="ghost"
            className="w-10 h-10 p-0 bg-gray-900/90 backdrop-blur-sm"
          >
            <Layers className="w-5 h-5" />
          </CyberButton>
          <CyberButton
            variant="ghost"
            className="w-10 h-10 p-0 bg-gray-900/90 backdrop-blur-sm"
          >
            <Maximize2 className="w-5 h-5" />
          </CyberButton>
        </div>
        <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-800">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-gray-400">Lat:</span>
            <span className="text-cyan-400 font-mono">
              {selectedLocation.coordinates.lat.toFixed(6)}°
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-400">Lng:</span>
            <span className="text-cyan-400 font-mono">
              {selectedLocation.coordinates.lng.toFixed(6)}°
            </span>
          </div>
        </div>
        <div className="absolute bottom-4 left-4">
          <CyberBadge variant="info" className="bg-gray-900/90 backdrop-blur-sm">
            Interactive Map Demo - Production would integrate Google Maps / Leaflet.js
          </CyberBadge>
        </div>
      </div>
    </div>
  );
}
