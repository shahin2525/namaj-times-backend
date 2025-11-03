// import express from 'express';
// import { ApplicationController } from './prayer.controller';
// import auth from '../../middlewares/auth';
// import validateRequest from '../../middlewares/validateRequest';
// import { ApplicationValidation } from './prayer.validation';
// import { USER_ROLE } from '../user/user.const';

// const router = express.Router();

// // Apply for a job (Candidate only)
// router.post(
//   '/',
//   auth(USER_ROLE.candidate),
//   validateRequest(ApplicationValidation.createApplicationSchema),
//   ApplicationController.createApplication,
// );

// // Get my applications (Candidate only)
// router.get(
//   '/my-applications',
//   auth(USER_ROLE.candidate),
//   ApplicationController.getCandidateApplications,
// );

// // Get applications for a specific job (Recruiter/Admin)
// router.get(
//   '/job/:jobId',
//   auth(USER_ROLE.recruiter, USER_ROLE.admin),
//   ApplicationController.getApplicationsForJob,
// );

// // Update application status (Recruiter/Admin)
// router.patch(
//   '/:id/status',
//   auth(USER_ROLE.recruiter, USER_ROLE.admin),
//   validateRequest(ApplicationValidation.updateApplicationStatusSchema),
//   ApplicationController.updateApplicationStatus,
// );

// // Get application details (Candidate/Recruiter/Admin)
// router.get(
//   '/:id',
//   auth(USER_ROLE.candidate, USER_ROLE.recruiter, USER_ROLE.admin),
//   ApplicationController.getApplicationById,
// );

// // Delete application (Candidate or Admin)
// router.delete(
//   '/:id',
//   auth(USER_ROLE.candidate, USER_ROLE.admin),
//   ApplicationController.deleteApplication,
// );

// export const ApplicationRoutes = router;
// curl -s "http://localhost:5000/api/v1/prayer-times?lat=23.7104&lng=90.4074&tz=Asia/Dhaka" | jq

// curl -s "http://localhost:5000/api/v1/prayer-times?lat=23.7104&lng=90.4074&tz=Asia/Dhaka" | jq

import { Router } from 'express';
import { getPrayerTimes } from './prayer.controller';

const router = Router();

/**
 * GET /api/v1/prayer-times
 * Query params:
 *   lat (required), lng (required), date (optional ISO yyyy-mm-dd), tz (optional IANA timezone)
 *
 * Example:
 *  /api/v1/prayer-times?lat=23.7104&lng=90.4074&date=2025-01-24&tz=Asia/Dhaka
 */
router.get('/', getPrayerTimes);
export const PrayerRoutes = router;
