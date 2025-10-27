// import {
//   Coordinates,
//   CalculationMethod,
//   PrayerTimes,
//   SunnahTimes,
// } from 'adhan';
// import * as adhan from 'adhan';
// import moment from 'moment-timezone';
// import { toHijri } from './prayer.utils';

// type ComputeParams = {
//   latitude: number;
//   longitude: number;
//   date?: string; // ISO yyyy-mm-dd
//   timezone?: string; // IANA tz (e.g., Asia/Dhaka)
// };

// function formatTime(date: Date | null, timezone: string) {
//   if (!date) return null;
//   return moment(date).tz(timezone).format('HH:mm');
// }

// const PrayerService = {
//   computePrayerTimes: async (opts: ComputeParams) => {
//     const { latitude, longitude, date, timezone = 'UTC' } = opts;

//     // Build date object (local date in timezone)
//     const targetDate = date
//       ? moment.tz(date, 'YYYY-MM-DD', timezone).toDate()
//       : moment.tz(timezone).toDate();

//     // Coordinates for adhan
//     const coordinates = new adhan.Coordinates(latitude, longitude);

//     // Use Karachi method as requested
//     const params = adhan.CalculationMethod.Karachi();
//     // You can configure madhab or adjustments here if needed:
//     // params.madhab = adhan.Madhab.Shafi;
//     // params.adjustments = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };

//     // compute prayer times
//     const prayerTimes = new adhan.PrayerTimes(coordinates, targetDate, params);

//     // Format times in provided timezone
//     const tz = timezone;

//     // Basic times
//     const fajr = prayerTimes.fajr;
//     const sunrise = prayerTimes.sunrise;
//     const dhuhr = prayerTimes.dhuhr;
//     const asr = prayerTimes.asr;
//     const maghrib = prayerTimes.maghrib;
//     const isha = prayerTimes.isha;

//     // Extended calculations:
//     // Night duration = time between maghrib and next day's fajr
//     // To get next day's fajr, calculate prayerTimes for next day
//     const nextDay = moment(targetDate).add(1, 'day').toDate();
//     const prayerTimesNextDay = new adhan.PrayerTimes(
//       coordinates,
//       nextDay,
//       params,
//     );
//     const fajrNext = prayerTimesNextDay.fajr;

//     // night duration (ms)
//     const nightDurationMs = fajrNext.getTime() - maghrib.getTime();
//     // last third start (Tahajjud start)
//     const lastThirdStartDate = new Date(
//       fajrNext.getTime() - Math.floor(nightDurationMs / 3),
//     );

//     // Islamic midnight: some use midpoint between sunset and sunrise (or maghrib and fajr)
//     // We'll use the midpoint between maghrib and fajrNext (classical)
//     const midnightDate = new Date(
//       maghrib.getTime() + Math.floor(nightDurationMs / 2),
//     );

//     // Zawal ~ solar noon, use dhuhr value
//     const zawal = dhuhr;

//     // Prepare Gregorian & Hijri
//     const gregorian = {
//       day: moment(targetDate).tz(tz).date(),
//       month: moment(targetDate).tz(tz).format('MMMM'), // English month name
//       year: moment(targetDate).tz(tz).year(),
//     };

//     const hijri = toHijri(targetDate); // returns { day, monthEn, monthBn, year }

//     // Final JSON
//     const data = {
//       date: {
//         gregorian,
//         hijri,
//       },
//       prayer: {
//         fajr: formatTime(fajr, tz),
//         sunrise: formatTime(sunrise, tz),
//         dhuhr: formatTime(dhuhr, tz),
//         asr: formatTime(asr, tz),
//         maghrib: formatTime(maghrib, tz),
//         isha: formatTime(isha, tz),
//       },
//       extended: {
//         midnight: formatTime(midnightDate, tz),
//         lastThirdStart: formatTime(lastThirdStartDate, tz),
//         zawal: formatTime(zawal, tz),
//       },
//       meta: {
//         latitude,
//         longitude,
//         timezone: tz,
//         method: 'Karachi',
//       },
//     };

//     return data;
//   },
// };

// export default PrayerService;
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
import moment from 'moment-timezone';
import { toHijri } from './prayer.utils';

type ComputeParams = {
  latitude: number;
  longitude: number;
  date?: string; // ISO yyyy-mm-dd
  timezone?: string; // IANA tz (e.g., Asia/Dhaka)
};

interface PrayerData {
  date: {
    gregorian: {
      day: number;
      month: string;
      year: number;
    };
    hijri: ReturnType<typeof toHijri>;
  };
  prayer: Record<string, string | null>;
  extended: Record<string, string | null>;
  meta: {
    latitude: number;
    longitude: number;
    timezone: string;
    method: string;
    calculationDate: string;
  };
}

const PrayerService = {
  computePrayerTimes: async (opts: ComputeParams): Promise<PrayerData> => {
    try {
      const { latitude, longitude, date, timezone = 'UTC' } = opts;

      // Input validation
      if (typeof latitude !== 'number' || typeof longitude !== 'number') {
        throw new Error('Latitude and longitude must be numbers');
      }

      if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
        throw new Error('Invalid coordinates provided');
      }

      // Date handling
      const baseMoment = date
        ? moment.tz(date, 'YYYY-MM-DD', timezone)
        : moment.tz(timezone);

      if (!baseMoment.isValid()) {
        throw new Error('Invalid date provided');
      }

      const targetDate = baseMoment.toDate();
      const coordinates = new Coordinates(latitude, longitude);
      const params = CalculationMethod.Karachi();

      // Calculate prayer times
      const prayerTimes = new PrayerTimes(coordinates, targetDate, params);

      // Calculate next day's fajr for night calculations
      const nextDay = moment(targetDate).add(1, 'day').toDate();
      const prayerTimesNextDay = new PrayerTimes(coordinates, nextDay, params);

      const nightDurationMs =
        prayerTimesNextDay.fajr.getTime() - prayerTimes.maghrib.getTime();
      const lastThirdStartDate = new Date(
        prayerTimesNextDay.fajr.getTime() - Math.floor(nightDurationMs / 3),
      );
      const midnightDate = new Date(
        prayerTimes.maghrib.getTime() + Math.floor(nightDurationMs / 2),
      );

      // Format times
      const formatTime = (date: Date | null): string | null => {
        if (!date) return null;
        return moment(date).tz(timezone).format('HH:mm');
      };

      // Prepare response
      return {
        date: {
          gregorian: {
            day: baseMoment.date(),
            month: baseMoment.format('MMMM'),
            year: baseMoment.year(),
          },
          hijri: toHijri(targetDate),
        },
        prayer: {
          fajr: formatTime(prayerTimes.fajr),
          sunrise: formatTime(prayerTimes.sunrise),
          dhuhr: formatTime(prayerTimes.dhuhr),
          asr: formatTime(prayerTimes.asr),
          maghrib: formatTime(prayerTimes.maghrib),
          isha: formatTime(prayerTimes.isha),
        },
        extended: {
          midnight: formatTime(midnightDate),
          lastThirdStart: formatTime(lastThirdStartDate),
          zawal: formatTime(prayerTimes.dhuhr), // Zawal is solar noon (dhuhr time)
        },
        meta: {
          latitude,
          longitude,
          timezone,
          method: 'Karachi',
          calculationDate: baseMoment.format('YYYY-MM-DD'),
        },
      };
    } catch (error) {
      console.error('Error in computePrayerTimes:', error);

      if (error instanceof Error) {
        throw new Error(`Failed to compute prayer times: ${error.message}`);
      } else {
        throw new Error(
          'Failed to compute prayer times: An unknown error occurred',
        );
      }
    }
  },
};

export default PrayerService;
