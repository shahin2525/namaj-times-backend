import { Response } from 'express';

type SendOptions = {
  statusCode?: number;
  success?: boolean;
  message?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
};

const sendResponse = (res: Response, options: SendOptions) => {
  const {
    statusCode = 200,
    success = true,
    message = '',
    data = null,
  } = options;
  return res.status(statusCode).json({
    success,
    statusCode,
    message,
    data,
  });
};

export default sendResponse;
