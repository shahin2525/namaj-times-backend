/**
 * Reverse geocode using Nominatim (OpenStreetMap)
 *
 * Notes:
 * - Nominatim usage policy asks for a valid User-Agent or Referer.
 * - Respect rate limit (≈1 request/sec). Add caching in production.
 */

// import fetch from 'node-fetch'; // optional: Node 18+ has global fetch; if you use node <18, install node-fetch
// If you use Node >=18 remove the above import and use global fetch instead.

type ReverseParams = {
  lat: number;
  lon: number;
};

type ReverseResult = {
  city?: string | null;
  town?: string | null;
  village?: string | null;
  state?: string | null;
  county?: string | null;
  postcode?: string | null;
  country?: string | null;
  countryCode?: string | null;
  displayName?: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  raw?: any;
};

const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org/reverse';

const LocationService = {
  reverseGeocode: async ({
    lat,
    lon,
  }: ReverseParams): Promise<ReverseResult | null> => {
    try {
      const url = new URL(NOMINATIM_BASE);
      url.searchParams.set('format', 'jsonv2');
      url.searchParams.set('lat', String(lat));
      url.searchParams.set('lon', String(lon));
      url.searchParams.set('addressdetails', '1');
      url.searchParams.set('zoom', '10'); // controls detail level (adjust if you want more/less)
      // optional: accept-language to prefer Bangla or English responses from nominatim
      // url.searchParams.set("accept-language", "en");

      const res = await fetch(url.toString(), {
        headers: {
          // IMPORTANT: identify your application politely per Nominatim policy.
          // Replace example@example.com with your contact if you deploy publicly.
          'User-Agent': 'PS-University-Prayer-App/1.0 (example@example.com)',
          Referer: 'https://your-domain.example', // change to your domain in production
        },
      });

      if (!res.ok) {
        // Non-2xx from Nominatim
        console.error('Nominatim responded with status', res.status);
        return null;
      }

      const json = await res.json();

      // Nominatim returns address details under `address`
      const address = json.address || {};

      // Prefer city > town > village pattern
      const city = address.city || address.town || address.village || null;
      const state = address.state || address.state_district || null;
      const county = address.county || null;
      const country = address.country || null;
      const countryCode = address.country_code || null;
      const postcode = address.postcode || null;

      const displayName = json.display_name || null;

      const result: ReverseResult = {
        city,
        town: address.town || null,
        village: address.village || null,
        state,
        county,
        postcode,
        country,
        countryCode,
        displayName,
        raw: json,
      };

      return result;
    } catch (error) {
      console.error('reverseGeocode error:', error);
      return null;
    }
  },
};

export default LocationService;
