// import { Request, Response } from 'express';

// import PrayerService from './prayer.service';
// import catchAsync from '../../../shared/catchAsync';
// import sendResponse from '../../../shared/sendResponse';

// export const getPrayerTimes = catchAsync(
//   async (req: Request, res: Response) => {
//     const lat = parseFloat(req.query.lat as string);
//     const lng = parseFloat(req.query.lng as string);
//     const date = (req.query.date as string) || undefined; // optional ISO yyyy-mm-dd
//     const tz = (req.query.tz as string) || 'UTC';

//     if (!lat || !lng) {
//       return sendResponse(res, {
//         statusCode: 400,
//         success: false,
//         message: 'lat and lng query parameters are required',
//       });
//     }

//     const result = await PrayerService.computePrayerTimes({
//       latitude: lat,
//       longitude: lng,
//       date,
//       timezone: tz,
//     });

//     return sendResponse(res, {
//       statusCode: 200,
//       success: true,
//       message: 'Prayer times calculated',
//       data: result,
//     });
//   },
// );

// export default { getPrayerTimes };
import { Request, Response } from 'express';
import PrayerService from './prayer.service';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';

interface PrayerQueryParams {
  lat?: string;
  lng?: string;
  date?: string;
  tz?: string;
}

function isValidISODate(dateString: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}

function isValidTimezone(timezone: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}

export const getPrayerTimes = catchAsync(
  async (req: Request, res: Response) => {
    const { lat, lng, date, tz = 'UTC' } = req.query as PrayerQueryParams;

    // Input validation
    if (!lat || !lng) {
      sendResponse(res, {
        statusCode: 400,
        success: false,
        message: 'lat and lng query parameters are required',
      });
      return;
    }

    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);

    if (isNaN(latNum) || isNaN(lngNum)) {
      sendResponse(res, {
        statusCode: 400,
        success: false,
        message: 'lat and lng must be valid numbers',
      });
      return;
    }

    if (latNum < -90 || latNum > 90 || lngNum < -180 || lngNum > 180) {
      sendResponse(res, {
        statusCode: 400,
        success: false,
        message:
          'Invalid coordinates: lat must be between -90 and 90, lng between -180 and 180',
      });
      return;
    }

    if (date && !isValidISODate(date)) {
      sendResponse(res, {
        statusCode: 400,
        success: false,
        message: 'Invalid date format. Use YYYY-MM-DD',
      });
      return;
    }

    if (tz && !isValidTimezone(tz)) {
      sendResponse(res, {
        statusCode: 400,
        success: false,
        message: 'Invalid timezone',
      });
      return;
    }

    // Add cache headers for performance
    res.set('Cache-Control', 'public, max-age=3600');

    const result = await PrayerService.computePrayerTimes({
      latitude: latNum,
      longitude: lngNum,
      date,
      timezone: tz,
    });

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Prayer times calculated successfully',
      data: result,
    });
  },
);

export default { getPrayerTimes };
