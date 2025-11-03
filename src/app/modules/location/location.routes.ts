import { Router } from 'express';
import locationController from './location.controller';

const router = Router();

/**
 * POST /api/v1/location/reverse
 * Body: { lat: number, lon: number }
 *
 * Returns: { city?, town?, village?, state?, country?, countryCode? }
 */
router.post('/reverse', locationController.reverse);
export const LocationRoutes = router;
