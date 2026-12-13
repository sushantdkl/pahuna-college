import { NextFunction, Response } from "express";
import { AuthRequest } from "../types/auth-request.type";
import { ApiResponseHelper } from "../uttils/apihelper.util";

// Service providers (stay owners, guides and tourism businesses) share one role.
export const providerOnly = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  if (!req.user) {
    return ApiResponseHelper.error(res, "Authentication token is required", 401);
  }

  if (req.user.role !== "provider") {
    return ApiResponseHelper.error(res, "Service provider access is required", 403);
  }

  if (req.user.isActive === false) {
    return ApiResponseHelper.error(res, "Account is inactive", 403);
  }

  return next();
};
