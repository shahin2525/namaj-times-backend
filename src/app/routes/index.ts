import { Router } from 'express';
import { PrayerRoutes } from '../modules/prayer/prayer.routes';
import { LocationRoutes } from '../modules/location/location.routes';
// import { AuthRoutes } from '../modules/auth/auth.routes';
// import { UserRoutes } from '../modules/user/user.routes';
// import { JobRoutes } from '../modules/job/job.routes';
const router = Router();
const routesModule = [
  { path: '/prayer-times', route: PrayerRoutes },
  { path: '/location', route: LocationRoutes },
];

routesModule.forEach((route) => router.use(route.path, route.route));
export default router;
