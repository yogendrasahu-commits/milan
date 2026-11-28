// ====================================================================
// MILAN PLATFORM — PRIVACY-PRESERVING LOCATION SERVICE
// Protects exact residential addresses through coordinate fuzzing,
// distance bounding, and approximate geo-discovery.
// ====================================================================

export interface GeoCoordinate {
  lat: number;
  lng: number;
}

export const LocationService = {
  /**
   * Applies privacy jitter (approx ±1.2 km) so exact residences are never exposed
   */
  obfuscateCoordinates(coord: GeoCoordinate): GeoCoordinate {
    // 0.01 deg is approximately 1.11 km
    const latOffset = (Math.random() - 0.5) * 0.018;
    const lngOffset = (Math.random() - 0.5) * 0.018;
    return {
      lat: Number((coord.lat + latOffset).toFixed(4)),
      lng: Number((coord.lng + lngOffset).toFixed(4)),
    };
  },

  /**
   * Computes approximate distance in km using the Haversine equation
   */
  calculateDistanceKm(coord1: GeoCoordinate, coord2: GeoCoordinate): number {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const R = 6371; // Earth's radius in km

    const dLat = toRad(coord2.lat - coord1.lat);
    const dLng = toRad(coord2.lng - coord1.lng);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(coord1.lat)) *
        Math.cos(toRad(coord2.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  },

  /**
   * Requests browser or device permission safely with fallback
   */
  async getCurrentLocation(): Promise<GeoCoordinate> {
    if (!navigator.geolocation) {
      // Default to central Bengaluru if unavailable
      return { lat: 12.9716, lng: 77.5946 };
    }

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve(
            LocationService.obfuscateCoordinates({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            })
          );
        },
        () => {
          // Graceful fallback without crashing
          resolve({ lat: 12.9716, lng: 77.5946 });
        },
        { timeout: 8000 }
      );
    });
  },
};
