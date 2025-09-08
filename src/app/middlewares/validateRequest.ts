//
// import { AnyZodObject } from 'zod';

// const validateRequest = (schema: AnyZodObject) => {
//   return async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       // console.log('data2', req.body);
//       await schema.parseAsync({
//         body: req.body,
//         query: req.query,
//         params: req.params,
//       });
//       next();
//     } catch (err) {
//       next(err);
//     }
//   };
// };

// export default validateRequest;
import { ZodTypeAny } from 'zod';
import { NextFunction, Request, Response } from 'express';
const validateRequest = (schema: ZodTypeAny) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default validateRequest;
