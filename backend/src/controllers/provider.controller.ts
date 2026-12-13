import { Response } from "express";
import { z } from "zod";
import {
  ProviderCreateListingDTO,
  ProviderInquiryQueryDTO,
  ProviderReplyInquiryDTO,
  ProviderReservationQueryDTO,
  ProviderUpdateListingDTO,
  ProviderUpdateReservationDTO,
} from "../dtos/provider.dto";
import { HttpException } from "../exceptions/http-exception";
import { ProviderService } from "../services/provider.service";
import { AuthRequest } from "../types/auth-request.type";
import { ApiResponseHelper, PaginationMeta } from "../uttils/apihelper.util";

const providerService = new ProviderService();

type Result = { data: unknown; message: string; status?: number; meta?: PaginationMeta };

function parse<T>(schema: z.ZodType<T>, value: unknown): T {
  const parsed = schema.safeParse(value);
  if (!parsed.success) throw new HttpException(400, z.prettifyError(parsed.error));
  return parsed.data;
}

function idParam(req: AuthRequest) {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
}

// Wraps each action so the owner id always comes from the verified token.
function handle(action: (req: AuthRequest, ownerId: string) => Promise<Result>) {
  return async (req: AuthRequest, res: Response) => {
    try {
      const result = await action(req, req.user!._id.toString());
      return ApiResponseHelper.success(res, result.data, result.message, result.status, result.meta);
    } catch (error: Error | any | unknown) {
      return ApiResponseHelper.error(res, error.message || "Internal Server Error", error.status || 500);
    }
  };
}

export class ProviderController {
  overview = handle(async (_req, ownerId) => ({
    data: await providerService.getOverview(ownerId),
    message: "Provider overview fetched successfully",
  }));

  listListings = handle(async (_req, ownerId) => ({
    data: await providerService.listListings(ownerId),
    message: "Listings fetched successfully",
  }));

  createListing = handle(async (req, ownerId) => ({
    data: await providerService.createListing(ownerId, parse(ProviderCreateListingDTO, req.body)),
    message: "Listing sent for review",
    status: 201,
  }));

  updateListing = handle(async (req, ownerId) => ({
    data: await providerService.updateListing(ownerId, idParam(req), parse(ProviderUpdateListingDTO, req.body)),
    message: "Listing updated successfully",
  }));

  listReservations = handle(async (req, ownerId) => {
    const { reservations, meta } = await providerService.listReservations(ownerId, parse(ProviderReservationQueryDTO, req.query));
    return { data: reservations, meta, message: "Reservations fetched successfully" };
  });

  updateReservation = handle(async (req, ownerId) => ({
    data: await providerService.updateReservation(ownerId, idParam(req), parse(ProviderUpdateReservationDTO, req.body)),
    message: "Reservation updated successfully",
  }));

  listInquiries = handle(async (req, ownerId) => {
    const { inquiries, meta } = await providerService.listInquiries(ownerId, parse(ProviderInquiryQueryDTO, req.query));
    return { data: inquiries, meta, message: "Inquiries fetched successfully" };
  });

  replyToInquiry = handle(async (req, ownerId) => ({
    data: await providerService.replyToInquiry(ownerId, idParam(req), parse(ProviderReplyInquiryDTO, req.body)),
    message: "Reply sent",
  }));
}
