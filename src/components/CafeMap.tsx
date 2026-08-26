import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import L from 'leaflet';
import { CafeEntry, WishlistItem, CategoryType } from '../types';
import { 
  resolveCoordinates, 
  REGIONS, 
  calculateDistanceKm, 
  formatDistance, 
  reverseGeocodeCoords,
  searchAddressGeocode,
  getDirectionsUrl 
} from '../utils/geoUtils';
import { 
  MapPin, 
  Sparkles, 
  Heart, 
  Compass, 
  Layers, 
  Eye, 
  Navigation, 
  Coffee, 
  ExternalLink,
  ChevronRight,
  Info,
  Crosshair,
  Loader2,
  Route,
  LocateFixed,
  AlertCircle,
  Search,
  Move,
  CheckCircle2,
  RotateCcw
} from 'lucide-react';
import { THEMES, ThemeConfig } from '../utils/theme';

const STORAGE_KEY_USER_POS = 'eca_user_custom_location';

interface CafeMapProps {
  entries: CafeEntry[];
  wishlists?: WishlistItem[];
  theme?: ThemeConfig;
  onSelectEntry: (entry: CafeEntry) => void;
  onOpenAddModal?: (presetLocation?: string) => void;
}

export const CafeMap: React.FC<CafeMapProps> = ({
  entries,
  wishlists = [],
  theme = THEMES.matcha,
  onSelectEntry,
  onOpenAddModal
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerLayerRef = useRef<L.LayerGroup | null>(null);
  const watchIdRef = useRef<number | null>(null);

  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [showWishlists, setShowWishlists] = useState(true);
  const [activeHighlightEntry, setActiveHighlightEntry] = useState<CafeEntry | null>(null);
  const [activeHighlightWishlist, setActiveHighlightWishlist] = useState<WishlistItem | null>(null);

  // GPS / Live User Location State
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number; accuracy?: number } | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER_POS);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return null;
  });
  const [isLocatingUser, setIsLocatingUser] = useState(false);
  const [isLiveGpsActive, setIsLiveGpsActive] = useState(false);
  const [userLocationName, setUserLocationName] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_USER_POS + '_name');
    } catch {}
    return null;
  });
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [isPickLocationMode, setIsPickLocationMode] = useState(false);
  const [searchLocationQuery, setSearchLocationQuery] = useState('');
  const [isSearchingLocation, setIsSearchingLocation] = useState(false);
  const [posSuccessMsg, setPosSuccessMsg] = useState<string | null>(null);

  // Save custom user location to localStorage
  const saveUserPosition = useCallback(async (coords: { lat: number; lng: number; accuracy?: number }, explicitName?: string) => {
    setUserCoords(coords);
    try {
      localStorage.setItem(STORAGE_KEY_USER_POS, JSON.stringify(coords));
    } catch {}

    let name = explicitName;
    if (!name) {
      try {
        name = await reverseGeocodeCoords(coords.lat, coords.lng);
      } catch {
        name = 'Lokasi Kita Terkunci';
      }
    }
    setUserLocationName(name || 'Lokasi Kita');
    try {
      if (name) localStorage.setItem(STORAGE_KEY_USER_POS + '_name', name);
    } catch {}

    setPosSuccessMsg(`Posisi Aku & Eca diperbarui: ${name || ''} (${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)})`);
    setTimeout(() => setPosSuccessMsg(null), 5000);
  }, []);

  // Filtered lists
  const filteredEntries = useMemo(() => {
    return entries.filter((e) => {
      if (showOnlyFavorites && !e.isFavorite) return false;
      if (selectedCategory !== 'Semua' && e.category !== selectedCategory) return false;
      return true;
    });
  }, [entries, showOnlyFavorites, selectedCategory]);

  const filteredWishlists = useMemo(() => {
    if (!showWishlists) return [];
    return wishlists.filter((w) => !w.isVisited);
  }, [wishlists, showWishlists]);

  // Unique cities/regions calculated
  const uniqueCities = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      const parts = e.location.split(',');
      const city = parts[parts.length - 1]?.trim() || e.location;
      if (city) set.add(city);
    });
    return Array.from(set);
  }, [entries]);

  // Nearest visited cafe from current user GPS
  const nearestCafe = useMemo(() => {
    if (!userCoords || entries.length === 0) return null;
    let closest: { entry: CafeEntry; distanceKm: number } | null = null;

    entries.forEach((entry) => {
      const coords = resolveCoordinates(entry.location, entry.name, entry.coordinates);
      const dist = calculateDistanceKm(userCoords.lat, userCoords.lng, coords.lat, coords.lng);
      if (!closest || dist < closest.distanceKm) {
        closest = { entry, distanceKm: dist };
      }
    });

    return closest;
  }, [userCoords, entries]);

  // 1. Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Center on Java / Indonesia archipelago overview
    const map = L.map(mapContainerRef.current, {
      center: [-6.8, 107.5],
      zoom: 8,
      zoomControl: false,
      scrollWheelZoom: true,
      attributionControl: false
    });

    // Clean OpenStreetMap standard tile layer (Free, no API key required, crisp & fast)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add custom positioned zoom controls
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Custom attribution
    L.control.attribution({ position: 'bottomleft', prefix: false })
      .addAttribution('&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors')
      .addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    const userMarkerLayer = L.layerGroup().addTo(map);
    
    markersLayerRef.current = markersLayer;
    userMarkerLayerRef.current = userMarkerLayer;
    mapInstanceRef.current = map;

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
      userMarkerLayerRef.current = null;
    };
  }, []);

  // 2. Render Markers whenever entries, wishlists, filters or userCoords change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();
    const bounds = L.latLngBounds([]);

    // Visited Cafe Markers
    filteredEntries.forEach((entry) => {
      const coords = resolveCoordinates(entry.location, entry.name, entry.coordinates);
      const latLng = L.latLng(coords.lat, coords.lng);
      bounds.extend(latLng);

      const isFav = entry.isFavorite;
      const photoThumb = entry.photos[0] || '';

      // Distance from user if GPS active
      let distanceBadge = '';
      if (userCoords) {
        const distStr = formatDistance(userCoords.lat, userCoords.lng, coords.lat, coords.lng);
        distanceBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#5A6E4B]/10 text-[#5A6E4B] text-[10px] font-bold">📏 ${distStr} dari kita</span>`;
      }

      // Direction link
      const directionsUrl = getDirectionsUrl(
        entry.name,
        coords.lat,
        coords.lng,
        userCoords?.lat,
        userCoords?.lng
      );

      // Custom HTML Marker Pin
      const iconHtml = `
        <div class="custom-cafe-marker" id="marker-entry-${entry.id}">
          <div class="relative flex items-center justify-center">
            <div class="w-10 h-10 rounded-full bg-white p-0.5 shadow-md border-2 ${
              isFav ? 'border-[#5A6E4B] ring-2 ring-[#5A6E4B]/30' : 'border-[#D1D9C5]'
            } overflow-hidden">
              ${
                photoThumb
                  ? `<img src="${photoThumb}" class="w-full h-full object-cover rounded-full" alt="${entry.name}" />`
                  : `<div class="w-full h-full bg-[#F1F3ED] flex items-center justify-center text-[#5A6E4B] font-bold text-xs">☕</div>`
              }
            </div>
            ${
              isFav
                ? `<span class="absolute -top-1 -right-1 w-4 h-4 bg-[#5A6E4B] text-white rounded-full flex items-center justify-center text-[9px] shadow-xs">❤️</span>`
                : `<span class="absolute -bottom-1 -right-1 bg-white text-[#2C3327] font-bold text-[9px] px-1 rounded-full border border-[#D1D9C5] shadow-2xs">${entry.rating}★</span>`
            }
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-leaflet-pin',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -22]
      });

      // Custom Popup HTML
      const popupHtml = `
        <div class="w-64 p-3 text-left">
          ${
            photoThumb
              ? `<div class="w-full h-28 rounded-xl overflow-hidden mb-2.5 relative">
                  <img src="${photoThumb}" class="w-full h-full object-cover" alt="${entry.name}" />
                  <span class="absolute bottom-1.5 left-1.5 bg-[#2C3327]/85 text-white text-[10px] px-2 py-0.5 rounded-full backdrop-blur-xs font-semibold">
                    ${entry.category}
                  </span>
                  ${isFav ? `<span class="absolute top-1.5 right-1.5 bg-[#5A6E4B] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Favorit Eca ✨</span>` : ''}
                </div>`
              : ''
          }
          <h4 class="text-sm font-bold text-[#2C3327] font-serif mb-0.5 line-clamp-1">${entry.name}</h4>
          <p class="text-[11px] text-[#8C9B7E] flex items-center gap-1 mb-1.5">
            <span>📍 ${entry.location}</span>
          </p>
          
          <div class="flex items-center justify-between text-[11px] py-1 px-2 rounded-lg bg-[#F1F3ED] text-[#2C3327] mb-2 font-medium">
            <span>Rating: <strong>${entry.rating}/5</strong></span>
            <span>📅 ${entry.date}</span>
          </div>

          ${distanceBadge ? `<div class="mb-2">${distanceBadge}</div>` : ''}

          ${
            entry.menuItems.length > 0
              ? `<p class="text-[11px] text-[#5A6E4B] font-semibold mb-2.5 line-clamp-1">
                  🌿 Menu: ${entry.menuItems.map(m => m.name).join(', ')}
                </p>`
              : ''
          }

          <div class="flex items-center gap-2">
            <button
              id="btn-popup-detail-${entry.id}"
              class="flex-1 py-1.5 px-3 bg-[#5A6E4B] text-white text-xs font-bold rounded-full hover:bg-[#4A5A3E] transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs"
            >
              <span>Detail</span>
              <span>→</span>
            </button>
            <a
              href="${directionsUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="py-1.5 px-3 bg-white border border-[#D1D9C5] text-[#2C3327] hover:bg-[#F1F3ED] text-xs font-bold rounded-full transition-all flex items-center gap-1 shadow-2xs"
              title="Buka Navigasi Google Maps"
            >
              <span>🧭 Rute</span>
            </a>
          </div>
        </div>
      `;

      const marker = L.marker(latLng, { icon: customIcon }).bindPopup(popupHtml, {
        maxWidth: 280,
        className: 'custom-cafe-popup'
      });

      marker.on('click', () => {
        setActiveHighlightEntry(entry);
        setActiveHighlightWishlist(null);
      });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-popup-detail-${entry.id}`);
        if (btn) {
          btn.onclick = () => {
            onSelectEntry(entry);
          };
        }
      });

      marker.addTo(markersLayer);
    });

    // Wishlist Markers
    filteredWishlists.forEach((item) => {
      const coords = resolveCoordinates(item.location, item.name, item.coordinates);
      const latLng = L.latLng(coords.lat, coords.lng);
      bounds.extend(latLng);

      let distanceBadge = '';
      if (userCoords) {
        const distStr = formatDistance(userCoords.lat, userCoords.lng, coords.lat, coords.lng);
        distanceBadge = `<div class="mb-2"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#96623E]/10 text-[#96623E] text-[10px] font-bold">📏 ${distStr} dari kita</span></div>`;
      }

      const directionsUrl = getDirectionsUrl(
        item.name,
        coords.lat,
        coords.lng,
        userCoords?.lat,
        userCoords?.lng
      );

      const wishlistHtml = `
        <div class="custom-cafe-marker" id="marker-wish-${item.id}">
          <div class="w-8 h-8 rounded-full bg-[#96623E] text-white border-2 border-white shadow-md flex items-center justify-center text-xs">
            🧭
          </div>
        </div>
      `;

      const wishlistIcon = L.divIcon({
        html: wishlistHtml,
        className: 'custom-leaflet-pin-wish',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18]
      });

      const popupHtml = `
        <div class="w-60 p-3 text-left">
          <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#96623E]/15 text-[#96623E] mb-1.5">
            Destinasi Impian (Wishlist)
          </span>
          <h4 class="text-sm font-bold text-[#2C3327] font-serif mb-0.5">${item.name}</h4>
          <p class="text-[11px] text-[#8C9B7E] mb-2">📍 ${item.location}</p>
          ${distanceBadge}
          <p class="text-xs text-[#2C3327] italic bg-[#F1F3ED] p-2 rounded-xl border border-[#D1D9C5] mb-2.5 leading-relaxed">
            "${item.reason}"
          </p>
          <a
            href="${directionsUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[11px] text-[#5A6E4B] hover:underline font-bold flex items-center gap-1"
          >
            <span>Buka Rute di Google Maps</span>
            <span>↗</span>
          </a>
        </div>
      `;

      const marker = L.marker(latLng, { icon: wishlistIcon }).bindPopup(popupHtml, {
        maxWidth: 260
      });

      marker.on('click', () => {
        setActiveHighlightWishlist(item);
        setActiveHighlightEntry(null);
      });

      marker.addTo(markersLayer);
    });

    // Auto-fit bounds if we have markers, no user custom region selected and no live GPS
    if (selectedRegion === 'all' && !userCoords && (filteredEntries.length > 0 || filteredWishlists.length > 0)) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
    }
  }, [filteredEntries, filteredWishlists, onSelectEntry, selectedRegion, userCoords]);

  // 3. Render User Live GPS / Custom Marker (Draggable)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const userLayer = userMarkerLayerRef.current;
    if (!map || !userLayer) return;

    userLayer.clearLayers();

    if (userCoords) {
      const userLatLng = L.latLng(userCoords.lat, userCoords.lng);

      // Accuracy circle
      if (userCoords.accuracy && userCoords.accuracy < 2000) {
        L.circle(userLatLng, {
          radius: userCoords.accuracy,
          color: '#5A6E4B',
          fillColor: '#5A6E4B',
          fillOpacity: 0.12,
          weight: 1,
          dashArray: '3, 6'
        }).addTo(userLayer);
      }

      // Adorable Romantic User Position Marker Pin
      const userMarkerHtml = `
        <div class="custom-user-gps-marker flex flex-col items-center justify-center cursor-grab active:cursor-grabbing">
          <div class="relative flex items-center justify-center">
            <!-- Pulsing Halo Animation -->
            <div class="absolute -inset-2 bg-[#5A6E4B]/30 rounded-full animate-ping"></div>
            <div class="absolute -inset-1 bg-[#5A6E4B]/40 rounded-full animate-pulse"></div>
            <!-- Main Avatar Circle -->
            <div class="relative w-11 h-11 rounded-full bg-white p-0.5 shadow-xl border-2 border-[#5A6E4B] flex items-center justify-center bg-radial from-[#F1F3ED] to-white z-10 hover:scale-105 transition-transform">
              <span class="text-lg select-none">💑</span>
            </div>
            <!-- Indicator Badge -->
            <span class="absolute -top-1 -right-1.5 w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold ring-2 ring-white shadow-xs z-20">
              ✓
            </span>
          </div>
          <div class="mt-1 px-2.5 py-0.5 rounded-full bg-[#2C3327] text-white text-[10px] font-bold shadow-md whitespace-nowrap z-20 border border-white/40 flex items-center gap-1">
            <span>Aku & Eca 💕</span>
            <span class="text-[8px] opacity-75 font-normal">⇕ geser</span>
          </div>
        </div>
      `;

      const userIcon = L.divIcon({
        html: userMarkerHtml,
        className: 'custom-user-gps-icon',
        iconSize: [90, 75],
        iconAnchor: [45, 37],
        popupAnchor: [0, -37]
      });

      const userPopupHtml = `
        <div class="w-64 p-3 text-center">
          <div class="w-12 h-12 rounded-full bg-[#5A6E4B]/15 text-[#5A6E4B] flex items-center justify-center mx-auto mb-2 text-2xl border border-[#D1D9C5]">
            💑
          </div>
          <h4 class="text-sm font-bold text-[#2C3327] font-serif mb-0.5">
            Posisi Aku & Eca
          </h4>
          <p class="text-xs text-[#5A6E4B] font-semibold mb-1">
            📍 ${userLocationName || 'Lokasi Terkunci'}
          </p>
          <p class="text-[10px] text-[#8C9B7E] mb-2 font-mono">
            ${userCoords.lat.toFixed(5)}, ${userCoords.lng.toFixed(5)} ${userCoords.accuracy ? `(±${Math.round(userCoords.accuracy)}m)` : ''}
          </p>
          <div class="p-2 rounded-xl bg-[#F1F3ED] text-[11px] text-[#2C3327] font-medium border border-[#D1D9C5] mb-2">
            ${
              nearestCafe
                ? `Kafe terdekat: <strong>${nearestCafe.entry.name}</strong> (${formatDistance(userCoords.lat, userCoords.lng, resolveCoordinates(nearestCafe.entry.location, nearestCafe.entry.name, nearestCafe.entry.coordinates).lat, resolveCoordinates(nearestCafe.entry.location, nearestCafe.entry.name, nearestCafe.entry.coordinates).lng)})`
                : 'Siap menjelajah kafe favorit bersama Eca! 🌿'
            }
          </div>
          <p class="text-[10px] text-[#8C9B7E] italic">
            💡 Tips: Tarik pin ini langsung di peta untuk menyesuaikan posisi dengan tepat!
          </p>
        </div>
      `;

      const userMarker = L.marker(userLatLng, { 
        icon: userIcon, 
        zIndexOffset: 1000,
        draggable: true,
        autoPan: true
      });

      userMarker.bindPopup(userPopupHtml, { maxWidth: 280 });

      // Handle drag end event to update custom position
      userMarker.on('dragend', (e: L.LeafletEvent) => {
        const marker = e.target as L.Marker;
        const position = marker.getLatLng();
        saveUserPosition({ lat: position.lat, lng: position.lng, accuracy: 5 });
      });

      userMarker.addTo(userLayer);
    }
  }, [userCoords, userLocationName, nearestCafe, saveUserPosition]);

  // Handle map click to pick position if pick mode is active
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const handleMapClick = (e: L.LeafletMouseEvent) => {
      if (isPickLocationMode) {
        saveUserPosition({ lat: e.latlng.lat, lng: e.latlng.lng, accuracy: 5 });
        setIsPickLocationMode(false);
      }
    };

    map.on('click', handleMapClick);
    return () => {
      map.off('click', handleMapClick);
    };
  }, [isPickLocationMode, saveUserPosition]);

  // Handle GPS location trigger using watchPosition for high accuracy and continuous updates
  const handleLocateUser = useCallback(async (flyToMap = true) => {
    if (!navigator.geolocation) {
      setGpsError('Perangkat Anda tidak mendukung fitur GPS Geolocation.');
      return;
    }

    setIsLocatingUser(true);
    setGpsError(null);

    // Clear existing watcher if any before initiating new watch
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    let isFirstFix = true;

    // Use watchPosition instead of getCurrentPosition for continuously refining accuracy
    const watchId = navigator.geolocation.watchPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const accuracy = pos.coords.accuracy;

        setIsLocatingUser(false);
        setIsLiveGpsActive(true);
        saveUserPosition({ lat, lng, accuracy });

        // Fly map smoothly to user location on initial fix or when explicitly requested
        if (isFirstFix && flyToMap && mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([lat, lng], 16, {
            duration: 1.5,
            easeLinearity: 0.25
          });
          isFirstFix = false;
        }
      },
      (err) => {
        setIsLocatingUser(false);
        console.warn('Geolocation watchPosition error:', err);
        if (err.code === 1) {
          setGpsError('Izin akses lokasi ditolak oleh browser. Anda dapat menggunakan fitur "Cari Alamat" atau "Klik di Peta" di bawah untuk menentukan posisi.');
        } else if (err.code === 2) {
          setGpsError('Sinyal GPS lemah atau tidak tersedia. Silakan gunakan fitur pencarian alamat atau geser pin di peta.');
        } else {
          setGpsError('Waktu pencarian GPS habis. Gunakan tombol "Cari Alamat" atau "Tentukan di Peta".');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      }
    );

    watchIdRef.current = watchId;
  }, [saveUserPosition]);

  // Handle address/city search for user location
  const handleSearchUserLocation = async () => {
    if (!searchLocationQuery.trim()) return;
    setIsSearchingLocation(true);
    setGpsError(null);

    const found = await searchAddressGeocode(searchLocationQuery.trim());
    setIsSearchingLocation(false);

    if (found) {
      saveUserPosition(found, searchLocationQuery.trim());
      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo([found.lat, found.lng], 15, { duration: 1.2 });
      }
    } else {
      const fallback = resolveCoordinates(searchLocationQuery.trim(), searchLocationQuery.trim());
      saveUserPosition(fallback, searchLocationQuery.trim());
      if (mapInstanceRef.current) {
        mapInstanceRef.current.flyTo([fallback.lat, fallback.lng], 14, { duration: 1.2 });
      }
    }
  };

  // Reset custom position
  const handleResetUserPosition = () => {
    localStorage.removeItem(STORAGE_KEY_USER_POS);
    localStorage.removeItem(STORAGE_KEY_USER_POS + '_name');
    setUserCoords(null);
    setUserLocationName(null);
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsLiveGpsActive(false);
    setPosSuccessMsg('Posisi di-reset.');
    setTimeout(() => setPosSuccessMsg(null), 3000);
  };

  // Toggle Continuous Watch Position
  const handleToggleLiveGps = () => {
    if (isLiveGpsActive) {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
      setIsLiveGpsActive(false);
      setPosSuccessMsg('Live tracking GPS dinonaktifkan.');
      setTimeout(() => setPosSuccessMsg(null), 3000);
    } else {
      handleLocateUser(true);
    }
  };

  // Handle region switch flyTo
  const handleSelectRegion = (regionId: string) => {
    setSelectedRegion(regionId);
    const reg = REGIONS.find((r) => r.id === regionId);
    if (!reg || !mapInstanceRef.current) return;

    if (regionId === 'all') {
      // fit to all available markers
      const map = mapInstanceRef.current;
      const bounds = L.latLngBounds([]);
      entries.forEach((e) => {
        const c = resolveCoordinates(e.location, e.name, e.coordinates);
        bounds.extend(L.latLng(c.lat, c.lng));
      });
      wishlists.forEach((w) => {
        const c = resolveCoordinates(w.location, w.name, w.coordinates);
        bounds.extend(L.latLng(c.lat, c.lng));
      });
      if (userCoords) {
        bounds.extend(L.latLng(userCoords.lat, userCoords.lng));
      }

      if (bounds.isValid()) {
        map.flyToBounds(bounds, { padding: [50, 50], duration: 1.2 });
      } else {
        map.flyTo(reg.center, reg.zoom, { duration: 1.2 });
      }
    } else {
      mapInstanceRef.current.flyTo(reg.center, reg.zoom, {
        duration: 1.2,
        easeLinearity: 0.25
      });
    }
  };

  const handleFlyToEntry = (entry: CafeEntry) => {
    const coords = resolveCoordinates(entry.location, entry.name, entry.coordinates);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([coords.lat, coords.lng], 15, { duration: 1.0 });
      setActiveHighlightEntry(entry);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Banner / Regional Navigator */}
      <div className="bg-white rounded-[28px] border border-[#D1D9C5] p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#5A6E4B]/15 text-[#5A6E4B] border border-[#D1D9C5] flex items-center justify-center shrink-0">
              <Compass size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#2C3327] font-serif flex items-center gap-2">
                <span>Peta Jejak Petualangan Kuliner Eca</span>
                <span className="text-xs font-sans font-bold px-2.5 py-0.5 rounded-full bg-[#5A6E4B] text-white">
                  {entries.length} Kafe
                </span>
              </h3>
              <p className="text-xs text-[#8C9B7E]">
                Jelajahi titik kencan, cangkir kopi, dan lacak posisi kita berdua secara akurat
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats, User Location Search & Actions */}
        <div className="mt-4 pt-3 border-t border-[#D1D9C5] space-y-3">
          {/* User Location Control Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
            {/* Search location or city */}
            <div className="flex items-center gap-2 flex-1 max-w-lg">
              <div className="relative flex-1">
                <Search size={14} className="absolute left-3.5 top-2.5 text-[#8C9B7E]" />
                <input
                  type="text"
                  value={searchLocationQuery}
                  onChange={(e) => setSearchLocationQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearchUserLocation();
                  }}
                  placeholder="Cari lokasi kita (misal: Tasikmalaya, HZ Mustofa, Bandung)..."
                  className="w-full text-xs p-2 pl-9 pr-3 rounded-full border border-[#D1D9C5] bg-[#F1F3ED] focus:bg-white text-[#2C3327] focus:outline-hidden focus:ring-2 focus:ring-[#5A6E4B]/40"
                />
              </div>
              <button
                type="button"
                onClick={handleSearchUserLocation}
                disabled={isSearchingLocation}
                className="px-3.5 py-2 rounded-full bg-[#5A6E4B] text-white text-xs font-bold hover:bg-[#4A5A3E] transition-all cursor-pointer shrink-0 shadow-2xs flex items-center gap-1"
              >
                {isSearchingLocation ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Search size={13} />
                )}
                <span>Cari</span>
              </button>
            </div>

            {/* GPS & Pin Placement Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                id="btn-detect-user-gps"
                onClick={() => (isLiveGpsActive ? handleToggleLiveGps() : handleLocateUser(true))}
                disabled={isLocatingUser}
                className={`px-3.5 py-2 rounded-full font-bold flex items-center gap-1.5 transition-all cursor-pointer border shadow-2xs ${
                  isLiveGpsActive
                    ? 'bg-emerald-600 text-white border-emerald-600 ring-2 ring-emerald-400/40'
                    : userCoords
                    ? 'bg-[#5A6E4B] text-white border-[#5A6E4B]'
                    : 'bg-[#F1F3ED] text-[#2C3327] hover:bg-white border-[#D1D9C5]'
                }`}
                title="Deteksi posisi GPS perangkat secara live dan real-time"
              >
                {isLocatingUser ? (
                  <Loader2 size={13} className="animate-spin text-[#5A6E4B]" />
                ) : (
                  <Crosshair size={13} className={isLiveGpsActive || userCoords ? 'text-white' : 'text-[#5A6E4B]'} />
                )}
                <span>
                  {isLocatingUser
                    ? 'Mengunci GPS...'
                    : isLiveGpsActive
                    ? '🟢 Live GPS Aktif'
                    : userCoords
                    ? 'GPS Terkunci 💑'
                    : 'Ambil Sinyal GPS'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsPickLocationMode(!isPickLocationMode)}
                className={`px-3.5 py-2 rounded-full font-bold flex items-center gap-1.5 transition-all cursor-pointer border shadow-2xs ${
                  isPickLocationMode
                    ? 'bg-amber-600 text-white border-amber-600 ring-2 ring-amber-400/50 animate-pulse'
                    : 'bg-white text-[#2C3327] hover:bg-[#F1F3ED] border-[#D1D9C5]'
                }`}
                title="Klik di peta untuk menentukan posisi kita"
              >
                <Move size={13} className={isPickLocationMode ? 'text-white' : 'text-amber-700'} />
                <span>{isPickLocationMode ? '👉 Klik Peta Sekarang' : 'Klik di Peta'}</span>
              </button>

              {userCoords && (
                <button
                  type="button"
                  onClick={handleResetUserPosition}
                  className="p-2 rounded-full bg-white text-[#8C9B7E] hover:text-[#9E5A63] border border-[#D1D9C5] transition-colors cursor-pointer"
                  title="Reset Posisi Kita"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </div>
          </div>

          {/* Success Message Banner */}
          {posSuccessMsg && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
              <span className="font-medium">{posSuccessMsg}</span>
            </div>
          )}

          {/* Map Pick Mode Helper Notice */}
          {isPickLocationMode && (
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-center justify-between gap-2 animate-in fade-in">
              <div className="flex items-center gap-2">
                <span className="text-base animate-bounce">📍</span>
                <span>
                  <strong>Mode Penentuan Posisi Aktif:</strong> Silakan klik atau ketuk di mana saja pada peta untuk menempatkan pin <strong>"Aku & Eca 💕"</strong>.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPickLocationMode(false)}
                className="text-xs font-bold text-amber-800 hover:underline shrink-0"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        {/* GPS Error Alert */}
        {gpsError && (
          <div className="mt-3 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
            <AlertCircle size={15} className="shrink-0 text-amber-600" />
            <span>{gpsError}</span>
          </div>
        )}

        {/* Live GPS Nearest Cafe Spotlight Banner */}
        {userCoords && (
          <div className="mt-3 p-3.5 rounded-2xl bg-[#F1F3ED] border border-[#D1D9C5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">💑</span>
              <div>
                <p className="text-xs font-bold text-[#2C3327] font-serif">
                  Posisi Kita: <span className="text-[#5A6E4B]">{userLocationName || 'Lokasi Terkunci'}</span>
                </p>
                <p className="text-[11px] text-[#8C9B7E]">
                  {nearestCafe
                    ? `Kafe terdekat dari kita: ${nearestCafe.entry.name} (${formatDistance(userCoords.lat, userCoords.lng, resolveCoordinates(nearestCafe.entry.location, nearestCafe.entry.name, nearestCafe.entry.coordinates).lat, resolveCoordinates(nearestCafe.entry.location, nearestCafe.entry.name, nearestCafe.entry.coordinates).lng)})`
                    : 'GPS siap menemani petualangan kuliner berdua.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {nearestCafe && (
                <button
                  onClick={() => handleFlyToEntry(nearestCafe.entry)}
                  className="px-3 py-1 bg-[#5A6E4B] text-white text-xs font-bold rounded-full hover:bg-[#4A5A3E] transition-all cursor-pointer shadow-2xs"
                >
                  Lihat Kafe Terdekat ☕
                </button>
              )}
              <button
                onClick={handleToggleLiveGps}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  isLiveGpsActive
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-[#2C3327] border-[#D1D9C5] hover:bg-[#F1F3ED]'
                }`}
              >
                {isLiveGpsActive ? '🟢 Live GPS Aktif' : 'Aktifkan Live Tracking'}
              </button>
            </div>
          </div>
        )}

        {/* Region Quick Filters */}
        <div className="mt-4 pt-3 border-t border-[#D1D9C5] flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#2C3327] flex items-center gap-1 mr-1">
            <Navigation size={13} className="text-[#5A6E4B]" />
            <span>Fokus Wilayah:</span>
          </span>
          {REGIONS.map((r) => (
            <button
              key={r.id}
              id={`btn-region-${r.id}`}
              onClick={() => handleSelectRegion(r.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedRegion === r.id
                  ? 'bg-[#2C3327] text-white shadow-2xs'
                  : 'bg-[#F1F3ED] text-[#2C3327] hover:bg-white border border-[#D1D9C5]'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      {/* Map Main Canvas with Floating Controls */}
      <div className="relative w-full h-[520px] sm:h-[580px] rounded-[32px] overflow-hidden border border-[#D1D9C5] shadow-md">
        {/* Leaflet Map Target Div */}
        <div
          ref={mapContainerRef}
          id="cafe-leaflet-map"
          className="w-full h-full z-0"
          style={{ minHeight: '100%' }}
        />

        {/* Floating Top Control Bar (Category & Wishlist Toggle & Locate Me) */}
        <div className="absolute top-4 left-4 right-4 sm:right-auto z-20 flex flex-wrap items-center gap-2 pointer-events-auto">
          {/* Quick GPS Floating Action Button */}
          <button
            onClick={handleLocateUser}
            disabled={isLocatingUser}
            className={`px-3.5 py-2 rounded-full text-xs font-bold shadow-md backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer border ${
              userCoords
                ? 'bg-[#5A6E4B] text-white border-[#5A6E4B]'
                : 'bg-white/95 text-[#2C3327] border-[#D1D9C5]'
            }`}
            title="Temukan posisi Aku & Eca di Peta"
          >
            {isLocatingUser ? (
              <Loader2 size={13} className="animate-spin text-[#5A6E4B]" />
            ) : (
              <LocateFixed size={13} className={userCoords ? 'text-white' : 'text-[#5A6E4B]'} />
            )}
            <span>{userCoords ? 'Posisi Kita 💑' : 'Lokasi Aku & Eca'}</span>
          </button>

          {/* Wishlist Toggle Button */}
          <button
            onClick={() => setShowWishlists(!showWishlists)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold shadow-md backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer border ${
              showWishlists
                ? 'bg-white/95 text-[#2C3327] border-[#D1D9C5]'
                : 'bg-white/70 text-[#8C9B7E] border-white/60'
            }`}
          >
            <span>🧭</span>
            <span>{showWishlists ? 'Tampilkan Wishlist' : 'Sembunyikan Wishlist'}</span>
          </button>

          {/* Only Favorites Button */}
          <button
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold shadow-md backdrop-blur-md flex items-center gap-1.5 transition-all cursor-pointer border ${
              showOnlyFavorites
                ? 'bg-[#5A6E4B] text-white border-[#5A6E4B]'
                : 'bg-white/95 text-[#2C3327] border-[#D1D9C5]'
            }`}
          >
            <Heart size={13} className={showOnlyFavorites ? 'fill-white' : 'text-[#5A6E4B]'} />
            <span>Favorit Eca</span>
          </button>
        </div>

        {/* Floating Info / Legend Pill */}
        <div className="hidden sm:flex absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#D1D9C5] shadow-sm items-center gap-3 text-[11px] font-semibold text-[#2C3327]">
          {userCoords && (
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 border border-white inline-block shadow-2xs animate-pulse" />
              <span>Posisi Kita</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#5A6E4B] border border-white inline-block shadow-2xs" />
            <span>Kafe Dikunjungi</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#96623E] border border-white inline-block shadow-2xs" />
            <span>Destinasi Wishlist</span>
          </div>
        </div>

        {/* Floating Highlight Card on Click */}
        {activeHighlightEntry && (
          <div className="absolute bottom-4 right-4 max-w-sm w-[calc(100%-2rem)] sm:w-80 z-20 bg-white/95 backdrop-blur-md rounded-[24px] border border-[#D1D9C5] p-3.5 shadow-xl transition-all animate-in fade-in slide-in-from-bottom-3">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-2xl overflow-hidden bg-[#F1F3ED] shrink-0 border border-[#D1D9C5]">
                  {activeHighlightEntry.photos[0] ? (
                    <img
                      src={activeHighlightEntry.photos[0]}
                      alt={activeHighlightEntry.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#5A6E4B]">☕</div>
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#2C3327] font-serif line-clamp-1">
                    {activeHighlightEntry.name}
                  </h4>
                  <p className="text-[10px] text-[#8C9B7E] line-clamp-1">
                    📍 {activeHighlightEntry.location}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveHighlightEntry(null)}
                className="text-[#8C9B7E] hover:text-[#2C3327] text-xs p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {userCoords && (
              <div className="mb-2 px-2.5 py-1 rounded-lg bg-[#5A6E4B]/10 text-[#5A6E4B] text-[11px] font-bold flex items-center justify-between">
                <span>📏 Jarak dari kalian:</span>
                <span>
                  {formatDistance(
                    userCoords.lat,
                    userCoords.lng,
                    resolveCoordinates(activeHighlightEntry.location, activeHighlightEntry.name, activeHighlightEntry.coordinates).lat,
                    resolveCoordinates(activeHighlightEntry.location, activeHighlightEntry.name, activeHighlightEntry.coordinates).lng
                  )}
                </span>
              </div>
            )}

            <p className="text-[11px] text-[#2C3327] line-clamp-2 italic mb-2.5 bg-[#F1F3ED]/70 p-2 rounded-xl">
              "{activeHighlightEntry.memoryNote}"
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectEntry(activeHighlightEntry)}
                className="flex-1 py-1.5 px-3 bg-[#5A6E4B] text-white text-xs font-bold rounded-full hover:bg-[#4A5A3E] transition-all text-center cursor-pointer shadow-xs"
              >
                Buka Cerita Lengkap
              </button>
              <a
                href={getDirectionsUrl(
                  activeHighlightEntry.name,
                  resolveCoordinates(activeHighlightEntry.location, activeHighlightEntry.name, activeHighlightEntry.coordinates).lat,
                  resolveCoordinates(activeHighlightEntry.location, activeHighlightEntry.name, activeHighlightEntry.coordinates).lng,
                  userCoords?.lat,
                  userCoords?.lng
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-3 bg-white border border-[#D1D9C5] text-[#2C3327] hover:bg-[#F1F3ED] text-xs font-bold rounded-full transition-all flex items-center gap-1 shadow-2xs"
                title="Petunjuk Arah Google Maps"
              >
                <Route size={12} className="text-[#5A6E4B]" />
                <span>Rute</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Places Strip below map for quick jump */}
      <div className="bg-[#F1F3ED] rounded-[28px] border border-[#D1D9C5] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A6E4B] font-serif flex items-center gap-1.5">
            <span>📍 Jelajahi Pin Tempat di Peta</span>
          </h4>
          <span className="text-[11px] text-[#8C9B7E]">Klik untuk meluncur ke lokasi</span>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {filteredEntries.map((entry) => {
            const coords = resolveCoordinates(entry.location, entry.name, entry.coordinates);
            const distStr = userCoords ? formatDistance(userCoords.lat, userCoords.lng, coords.lat, coords.lng) : null;

            return (
              <button
                key={entry.id}
                onClick={() => handleFlyToEntry(entry)}
                className="flex items-center gap-2.5 p-2 rounded-2xl bg-white border border-[#D1D9C5] hover:border-[#5A6E4B] hover:shadow-sm shrink-0 transition-all text-left cursor-pointer group w-60"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#F1F3ED] shrink-0 border border-[#D1D9C5]">
                  {entry.photos[0] ? (
                    <img
                      src={entry.photos[0]}
                      alt={entry.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#5A6E4B] font-bold text-xs">
                      ☕
                    </div>
                  )}
                </div>
                <div className="overflow-hidden flex-1">
                  <p className="text-xs font-bold text-[#2C3327] font-serif truncate group-hover:text-[#5A6E4B]">
                    {entry.name}
                  </p>
                  <p className="text-[10px] text-[#8C9B7E] truncate">
                    {entry.location}
                  </p>
                  {distStr && (
                    <p className="text-[9px] text-[#5A6E4B] font-bold">
                      📏 {distStr} dari kita
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

