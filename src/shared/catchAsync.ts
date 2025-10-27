import { RequestHandler } from 'express';

const catchAsync = (fn: RequestHandler): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default catchAsync;
// shared/catchAsync.ts - Modified version
// import { Request, Response, NextFunction, RequestHandler } from 'express';

// const catchAsync = (
//   fn: (req: Request, res: Response, next: NextFunction) => Promise<any>,
// ): RequestHandler => {
//   return (req: Request, res: Response, next: NextFunction): void => {
//     Promise.resolve(fn(req, res, next)).catch(next);
//   };
// };

// export default catchAsync;
