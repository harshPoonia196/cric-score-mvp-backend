import { Response } from 'express';

import { HttpStatusCodes } from '@src/common/constants';

interface SuccessResponse<T> {
  success: true;
  data: T;
}

interface ErrorResponse {
  success: false;
  error: string;
}

export function sendSuccess<T>(
  res: Response,
  data: T,
  status: number = HttpStatusCodes.OK,
): void {
  const body: SuccessResponse<T> = { success: true, data };
  res.status(status).json(body);
}

export function sendError(
  res: Response,
  message: string,
  status: number = HttpStatusCodes.INTERNAL_SERVER_ERROR,
): void {
  const body: ErrorResponse = { success: false, error: message };
  res.status(status).json(body);
}
