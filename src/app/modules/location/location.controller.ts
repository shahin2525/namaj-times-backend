import { Request, Response } from 'express';

import { z } from 'zod';
import catchAsync2 from '../../utils/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import LocationService from './lication.service';
// import catchAsync from '../../../shared/catchAsync';
// import sendResponse from '../../../shared/sendResponse';

const bodySchema = z.object({
  lat: z
    .number({
      required_error: 'lat is required and must be a number',
      invalid_type_error: 'lat must be a number',
    })
    .min(-90, 'lat must be >= -90')
    .max(90, 'lat must be <= 90'),
  lon: z
    .number({
      required_error: 'lon is required and must be a number',
      invalid_type_error: 'lon must be a number',
    })
    .min(-180, 'lon must be >= -180')
    .max(180, 'lon must be <= 180'),
});

export const reverse = catchAsync2(async (req: Request, res: Response) => {
  // Validate body
  const parseResult = bodySchema.safeParse(req.body);
  if (!parseResult.success) {
    const firstError = parseResult.error.errors[0];
    return sendResponse(res, {
      statusCode: 400,
      success: false,
      message: firstError.message,
    });
  }

  const { lat, lon } = parseResult.data;

  const result = await LocationService.reverseGeocode({ lat, lon });

  if (!result) {
    return sendResponse(res, {
      statusCode: 404,
      success: false,
      message: 'Unable to resolve location for the provided coordinates.',
    });
  }

  return sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Location resolved',
    data: result,
  });
});

export default { reverse };
