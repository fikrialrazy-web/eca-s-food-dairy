export interface LatLng {
  lat: number;
  lng: number;
}

// Known location coordinates mapping for popular Indonesian & Regional culinary hubs (Tasikmalaya, Ciamis, Garut, Bandung, Jabodetabek, Jogja, Bali, etc.)
export const POPULAR_LOCATIONS_GEO: Record<string, LatLng> = {
  // Tasikmalaya & Priangan Timur (Sering dikunjungi & relevan)
  'jl. tarumanagara no.38': { lat: -7.3245, lng: 108.2230 },
  'jl. tarumanagara no. 38': { lat: -7.3245, lng: 108.2230 },
  'jl tarumanagara no 38': { lat: -7.3245, lng: 108.2230 },
  'tarumanagara no.38': { lat: -7.3245, lng: 108.2230 },
  'tarumanagara no. 38': { lat: -7.3245, lng: 108.2230 },
  'tarumanagara no 38': { lat: -7.3245, lng: 108.2230 },
  'tarumanagara': { lat: -7.3248, lng: 108.2232 },
  'tarumanegara': { lat: -7.3248, lng: 108.2232 },
  'jl tarumanagara': { lat: -7.3248, lng: 108.2232 },
  'jl. tarumanagara': { lat: -7.3248, lng: 108.2232 },
  'jalan tarumanagara': { lat: -7.3248, lng: 108.2232 },
  'kota tasikmalaya': { lat: -7.3274, lng: 108.2207 },
  'kabupaten tasikmalaya': { lat: -7.3518, lng: 108.1122 },
  'tasikmalaya': { lat: -7.3274, lng: 108.2207 },
  'tasik': { lat: -7.3274, lng: 108.2207 },
  'hazet': { lat: -7.3289, lng: 108.2215 },
  'hz mustofa': { lat: -7.3289, lng: 108.2215 },
  'h.z. mustofa': { lat: -7.3289, lng: 108.2215 },
  'jl hz mustofa': { lat: -7.3289, lng: 108.2215 },
  'jl. hz mustofa': { lat: -7.3289, lng: 108.2215 },
  'unsil': { lat: -7.3444, lng: 108.2225 },
  'siliwangi': { lat: -7.3425, lng: 108.2240 },
  'jl. siliwangi': { lat: -7.3425, lng: 108.2240 },
  'kahuripan': { lat: -7.3400, lng: 108.2210 },
  'cihideung': { lat: -7.3298, lng: 108.2173 },
  'tawang': { lat: -7.3265, lng: 108.2255 },
  'tawangsari': { lat: -7.3240, lng: 108.2245 },
  'yudanegara': { lat: -7.3275, lng: 108.2235 },
  'nagarawangi': { lat: -7.3315, lng: 108.2205 },
  'mitrabatik': { lat: -7.3210, lng: 108.2165 },
  'sutisna senjaya': { lat: -7.3250, lng: 108.2285 },
  'sutisnasenjaya': { lat: -7.3250, lng: 108.2285 },
  'otista': { lat: -7.3260, lng: 108.2230 },
  'oto iskandardinata': { lat: -7.3260, lng: 108.2230 },
  'dokar': { lat: -7.3265, lng: 108.2220 },
  'cipedes': { lat: -7.3150, lng: 108.2190 },
  'cigeureung': { lat: -7.3060, lng: 108.2180 },
  'indihiang': { lat: -7.2980, lng: 108.1960 },
  'bungursari': { lat: -7.2890, lng: 108.1850 },
  'mangkubumi': { lat: -7.3550, lng: 108.1880 },
  'kawalu': { lat: -7.3750, lng: 108.2050 },
  'tamansari': { lat: -7.3620, lng: 108.2430 },
  'cibeureum': { lat: -7.3520, lng: 108.2580 },
  'purbaratu': { lat: -7.3280, lng: 108.2620 },
  'dadaha': { lat: -7.3380, lng: 108.2260 },
  'komplek dadaha': { lat: -7.3380, lng: 108.2260 },
  'masjid agung tasikmalaya': { lat: -7.3268, lng: 108.2225 },
  'alun-alun tasikmalaya': { lat: -7.3262, lng: 108.2238 },
  'alun alun tasikmalaya': { lat: -7.3262, lng: 108.2238 },
  'stasiun tasikmalaya': { lat: -7.3215, lng: 108.2242 },
  'bkr': { lat: -7.3430, lng: 108.2140 },
  'letnan harun': { lat: -7.3080, lng: 108.1980 },
  'juanda': { lat: -7.3190, lng: 108.2040 },
  'ir. h. djuanda': { lat: -7.3190, lng: 108.2040 },
  'singaparna': { lat: -7.3518, lng: 108.1122 },
  'manonjaya': { lat: -7.3580, lng: 108.3050 },
  'rajapolah': { lat: -7.2180, lng: 108.1920 },
  'ciawi': { lat: -7.1450, lng: 108.1400 },
  'ciamis': { lat: -7.3262, lng: 108.3537 },
  'garut': { lat: -7.2167, lng: 107.9000 },
  'tarogong': { lat: -7.1950, lng: 107.8860 },
  'banjar': { lat: -7.3700, lng: 108.5300 },
  'pangandaran': { lat: -7.6978, lng: 108.6536 },
  'sumedang': { lat: -6.8584, lng: 107.9266 },

  // Jakarta areas
  'pantai indah kapuk': { lat: -6.1088, lng: 106.7408 },
  'pik': { lat: -6.1088, lng: 106.7408 },
  'senopati': { lat: -6.2363, lng: 106.8095 },
  'senopati, jakarta selatan': { lat: -6.2363, lng: 106.8095 },
  'blok m': { lat: -6.2443, lng: 106.7991 },
  'kemang': { lat: -6.2741, lng: 106.8155 },
  'menteng': { lat: -6.1901, lng: 106.8407 },
  'menteng, jakarta pusat': { lat: -6.1901, lng: 106.8407 },
  'kelapa gading': { lat: -6.1583, lng: 106.9056 },
  'tebet': { lat: -6.2297, lng: 106.8584 },
  'kuningan': { lat: -6.2297, lng: 106.8294 },
  'scbd': { lat: -6.2255, lng: 106.8090 },
  'jakarta': { lat: -6.2088, lng: 106.8456 },
  'jakarta selatan': { lat: -6.2615, lng: 106.8106 },
  'jakarta pusat': { lat: -6.1818, lng: 106.8227 },
  'jakarta barat': { lat: -6.1683, lng: 106.7588 },
  'jakarta utara': { lat: -6.1384, lng: 106.8640 },
  'jakarta timur': { lat: -6.2250, lng: 106.9004 },
  'tangerang': { lat: -6.1783, lng: 106.6319 },
  'bsd': { lat: -6.3016, lng: 106.6525 },
  'gading serpong': { lat: -6.2441, lng: 106.6264 },
  'bekasi': { lat: -6.2383, lng: 106.9756 },
  'depok': { lat: -6.4025, lng: 106.7942 },

  // Bandung & West Java
  'dago': { lat: -6.8617, lng: 107.6253 },
  'dago atas, bandung': { lat: -6.8617, lng: 107.6253 },
  'punclut': { lat: -6.8456, lng: 107.6205 },
  'lembang': { lat: -6.8168, lng: 107.6184 },
  'braga': { lat: -6.9175, lng: 107.6094 },
  'braga, bandung': { lat: -6.9175, lng: 107.6094 },
  'riau, bandung': { lat: -6.9082, lng: 107.6186 },
  'tahura, bandung': { lat: -6.8576, lng: 107.6321 },
  'buah batu': { lat: -6.9450, lng: 107.6290 },
  'cimbuleuit': { lat: -6.8670, lng: 107.6020 },
  'dipatiukur': { lat: -6.8920, lng: 107.6180 },
  'bandung': { lat: -6.9175, lng: 107.6191 },
  'bogor': { lat: -6.5971, lng: 106.8060 },
  'puncak': { lat: -6.7022, lng: 106.9928 },
  'surken, bogor': { lat: -6.6022, lng: 106.8005 },
  'sukabumi': { lat: -6.9277, lng: 106.9299 },
  'cirebon': { lat: -6.7320, lng: 108.5523 },

  // Yogyakarta & Central Java
  'yogyakarta': { lat: -7.7956, lng: 110.3695 },
  'jogja': { lat: -7.7956, lng: 110.3695 },
  'prawirotaman': { lat: -7.8188, lng: 110.3705 },
  'tirtodipuran': { lat: -7.8169, lng: 110.3644 },
  'kaliurang': { lat: -7.5969, lng: 110.4284 },
  'malioboro': { lat: -7.7928, lng: 110.3658 },
  'solo': { lat: -7.5755, lng: 110.8243 },
  'surakarta': { lat: -7.5755, lng: 110.8243 },
  'semarang': { lat: -6.9667, lng: 110.4167 },
  'magelang': { lat: -7.4705, lng: 110.2178 },
  'purwokerto': { lat: -7.4243, lng: 109.2391 },

  // Bali & Lombok
  'canggu': { lat: -8.6478, lng: 115.1385 },
  'canggu, bali': { lat: -8.6478, lng: 115.1385 },
  'ubud': { lat: -8.5069, lng: 115.2625 },
  'ubud, bali': { lat: -8.5069, lng: 115.2625 },
  'seminyak': { lat: -8.6892, lng: 115.1686 },
  'uluwatu': { lat: -8.8149, lng: 115.0884 },
  'sanur': { lat: -8.6882, lng: 115.2634 },
  'kintamani': { lat: -8.2436, lng: 115.3377 },
  'bali': { lat: -8.4095, lng: 115.1889 },
  'lombok': { lat: -8.5833, lng: 116.1167 },

  // East Java
  'surabaya': { lat: -7.2575, lng: 112.7521 },
  'malang': { lat: -7.9666, lng: 112.6326 },
  'batu': { lat: -7.8712, lng: 112.5273 },

  // Other Regions
  'medan': { lat: 3.5952, lng: 98.6722 },
  'padang': { lat: -0.9471, lng: 100.4172 },
  'palembang': { lat: -2.9761, lng: 104.7754 },
  'lampung': { lat: -5.4500, lng: 105.2667 },
  'makassar': { lat: -5.1477, lng: 119.4327 },
  'singapore': { lat: 1.3521, lng: 103.8198 },
  'tokyo': { lat: 35.6762, lng: 139.6503 }
};

export const REGIONS = [
  { id: 'all', name: '🗺️ Semua Wilayah', center: [-7.3, 108.5] as [number, number], zoom: 7 },
  { id: 'tasik', name: '🍃 Tasikmalaya & Priangan', center: [-7.3274, 108.2207] as [number, number], zoom: 13 },
  { id: 'bandung', name: '☕ Bandung & Sekitarnya', center: [-6.9175, 107.6191] as [number, number], zoom: 12 },
  { id: 'jakarta', name: '🏙️ Jabodetabek', center: [-6.2088, 106.8456] as [number, number], zoom: 11 },
  { id: 'jogja', name: '🏮 Yogyakarta & Solo', center: [-7.7956, 110.3695] as [number, number], zoom: 12 },
  { id: 'bali', name: '🌴 Bali & Island Trip', center: [-8.5069, 115.2000] as [number, number], zoom: 10 },
  { id: 'eastjava', name: '🌿 Surabaya & Malang', center: [-7.9666, 112.6326] as [number, number], zoom: 10 },
];

/**
 * Searches coordinates by address/place name using Nominatim OpenStreetMap Search with multi-pattern fallback
 */
export async function searchAddressGeocode(queryText: string): Promise<LatLng | null> {
  if (!queryText || queryText.trim().length < 2) return null;
  
  const raw = queryText.trim();
  const candidates: string[] = [];
  candidates.push(raw);

  // Strip No. / # / Rt / Rw
  const withoutNumber = raw
    .replace(/no\.?\s*\d+[a-zA-Z]?/gi, '')
    .replace(/#\s*\d+/g, '')
    .replace(/rt\.?\s*\d+\s*\/?\s*rw\.?\s*\d+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (withoutNumber && withoutNumber !== raw) {
    candidates.push(withoutNumber);
  }

  // Convert Jl. -> Jalan
  const jalanExpanded = raw.replace(/\bjl\.?\s+/gi, 'Jalan ').trim();
  if (jalanExpanded && jalanExpanded !== raw) {
    candidates.push(jalanExpanded);
  }

  for (const q of candidates) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const encoded = encodeURIComponent(q);
      const resp = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encoded}&format=json&limit=1&countrycodes=id`,
        {
          headers: {
            'User-Agent': 'EcaFoodDiaryApp/1.0'
          },
          signal: controller.signal
        }
      );
      clearTimeout(timeoutId);

      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data) && data.length > 0 && data[0].lat && data[0].lon) {
          return {
            lat: parseFloat(data[0].lat),
            lng: parseFloat(data[0].lon)
          };
        }
      }
    } catch (err) {
      console.warn('Geocoding search attempt fallback:', err);
    }
  }

  return null;
}

/**
 * Resolves coordinate for an address string or place name.
 * Generates a consistent jitter so multiple cafes in the same district don't perfectly overlap.
 * Automatically recalibrates if coordinates were saved with an obsolete default fallback.
 */
export function resolveCoordinates(locationStr: string, placeName = '', explicitCoords?: { lat: number; lng: number }): LatLng {
  const query = (locationStr + ' ' + placeName).toLowerCase();

  // If explicit coordinates exist, verify they aren't severely mismatched (e.g. Jakarta coords for Tasikmalaya address)
  if (explicitCoords && typeof explicitCoords.lat === 'number' && typeof explicitCoords.lng === 'number' && !isNaN(explicitCoords.lat) && !isNaN(explicitCoords.lng)) {
    const isTasikmalayaText = query.includes('tasik') || query.includes('tarumanag') || query.includes('hazet') || query.includes('hz mustofa') || query.includes('unsil') || query.includes('ciamis') || query.includes('garut');
    const isOldJakartaCoord = explicitCoords.lat > -6.5 && explicitCoords.lat < -6.0 && explicitCoords.lng > 106.5 && explicitCoords.lng < 107.1;
    
    // Only trust explicitCoords if not an old erroneous Jakarta default for a Tasikmalaya address
    if (!(isTasikmalayaText && isOldJakartaCoord)) {
      return explicitCoords;
    }
  }
  
  // Try exact or partial matches in the lookup table (prioritize longer keys)
  const sortedKeys = Object.keys(POPULAR_LOCATIONS_GEO).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    if (query.includes(key)) {
      const coords = POPULAR_LOCATIONS_GEO[key];
      // Deterministic slight offset based on place name hash so pins don't overlap completely
      const hash = Math.abs(
        placeName.split('').reduce((acc, char) => (acc << 5) - acc + char.charCodeAt(0), 0)
      );
      const latOffset = ((hash % 100) - 50) * 0.00015;
      const lngOffset = (((hash >> 2) % 100) - 50) * 0.00015;
      return {
        lat: coords.lat + latOffset,
        lng: coords.lng + lngOffset
      };
    }
  }

  // Default fallback: Center around Tasikmalaya / Priangan Timur as base regional anchor
  const fallbackHash = Math.abs(
    (placeName + locationStr).split('').reduce((acc, char) => (acc << 5) - acc + char.charCodeAt(0), 0)
  );
  return {
    lat: -7.3274 + ((fallbackHash % 100) - 50) * 0.0008,
    lng: 108.2207 + (((fallbackHash >> 3) % 100) - 50) * 0.0008
  };
}

/**
 * Calculates distance in kilometers between two GPS coordinates using Haversine formula
 */
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of Earth in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Formats distance nicely for romantic / friendly UI (e.g. "320 m", "1.8 km")
 */
export function formatDistance(lat1: number, lon1: number, lat2: number, lon2: number): string {
  const km = calculateDistanceKm(lat1, lon1, lat2, lon2);
  if (km < 1) {
    const meters = Math.round(km * 1000);
    return `${meters} m`;
  }
  return `${km.toFixed(1)} km`;
}

/**
 * Reverse geocodes coordinates to a human-readable Indonesian location name using Nominatim with graceful fallback
 */
export async function reverseGeocodeCoords(lat: number, lng: number): Promise<string> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);
    const resp = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=id`,
      {
        headers: {
          'User-Agent': 'EcaFoodDiaryApp/1.0'
        },
        signal: controller.signal
      }
    );
    clearTimeout(timeoutId);
    if (resp.ok) {
      const data = await resp.json();
      if (data && data.address) {
        const addr = data.address;
        const subdistrict = addr.suburb || addr.neighbourhood || addr.village || addr.quarter || '';
        const city = addr.city || addr.town || addr.municipality || addr.county || addr.state || '';
        if (subdistrict && city) return `${subdistrict}, ${city}`;
        if (city) return city;
        if (data.display_name) return data.display_name.split(',').slice(0, 3).join(', ');
      }
    }
  } catch (err) {
    console.warn('Reverse geocode fallback:', err);
  }

  // Find closest known hub
  let closestName = 'Lokasi Terdeteksi';
  let minDistance = Infinity;
  for (const [name, coords] of Object.entries(POPULAR_LOCATIONS_GEO)) {
    const dist = calculateDistanceKm(lat, lng, coords.lat, coords.lng);
    if (dist < minDistance) {
      minDistance = dist;
      closestName = name.charAt(0).toUpperCase() + name.slice(1);
    }
  }

  if (minDistance < 25) {
    return `Dekat ${closestName}`;
  }

  return `Koordinat (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
}

/**
 * Generates Google Maps Directions URL
 */
export function getDirectionsUrl(destName: string, destLat?: number, destLng?: number, originLat?: number, originLng?: number): string {
  if (destLat !== undefined && destLng !== undefined) {
    if (originLat !== undefined && originLng !== undefined) {
      return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}`;
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destName)}`;
}

