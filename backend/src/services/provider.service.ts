import mongoose from "mongoose";
import {
  ProviderCreateListingDTO,
  ProviderInquiryQueryDTO,
  ProviderReplyInquiryDTO,
  ProviderReservationQueryDTO,
  ProviderUpdateListingDTO,
  ProviderUpdateReservationDTO,
} from "../dtos/provider.dto";
import { HttpException } from "../exceptions/http-exception";
import { HotelModel, IHotel } from "../models/hotel.model";
import { InquiryModel } from "../models/inquiry.model";
import { IReservation, ReservationModel } from "../models/reservation.model";
import { RoomTypeModel } from "../models/room-type.model";

// Which statuses a provider may move a reservation to from its current one.
const reservationMoves: Record<ProviderUpdateReservationDTO["status"], string[]> = {
  CONFIRMED: ["PENDING"],
  REJECTED: ["PENDING"],
  COMPLETED: ["CONFIRMED"],
};

function listingStatus(hotel: IHotel) {
  if (hotel.isActive) return "PUBLISHED";
  return hotel.isVerified ? "PAUSED" : "IN_REVIEW";
}

function pageMeta(page: number, limit: number, total: number) {
  return { page, limit, total, totalPages: Math.max(Math.ceil(total / limit), 1) };
}

// Every query below carries the owner id taken from the verified token.
// A provider id is never accepted from the client.
export class ProviderService {
  private assertValidId(id: string, label: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new HttpException(400, `Invalid ${label} id`);
    }
  }

  private assertListingNumbers(listing: {
    priceMin?: number;
    priceMax?: number;
    totalRooms?: number;
    availableRooms?: number;
  }) {
    if ((listing.priceMax ?? 0) < (listing.priceMin ?? 0)) {
      throw new HttpException(400, "Highest price cannot be lower than the lowest price");
    }
    if ((listing.availableRooms ?? 0) > (listing.totalRooms ?? 0)) {
      throw new HttpException(400, "Available rooms cannot be more than total rooms");
    }
  }

  private toListing(hotel: IHotel) {
    return {
      _id: hotel._id.toString(),
      name: hotel.name,
      description: hotel.description,
      address: hotel.address,
      district: hotel.district,
      propertyType: hotel.propertyType,
      priceMin: hotel.priceMin,
      priceMax: hotel.priceMax,
      amenities: hotel.amenities || [],
      contactPhone: hotel.contactPhone,
      images: hotel.images || [],
      totalRooms: hotel.totalRooms,
      availableRooms: hotel.availableRooms,
      isVerified: hotel.isVerified,
      status: listingStatus(hotel),
      updatedAt: hotel.updatedAt,
    };
  }

  private toReservation(reservation: any) {
    return {
      _id: reservation._id.toString(),
      listing: reservation.hotelId?.name || "Stay",
      room: reservation.roomTypeId?.name || "Room",
      guestName: reservation.guestName,
      email: reservation.email,
      phone: reservation.phone,
      checkIn: reservation.checkIn,
      checkOut: reservation.checkOut,
      adults: reservation.adults,
      children: reservation.children,
      numberOfRooms: reservation.numberOfRooms,
      specialRequests: reservation.specialRequests,
      estimatedTotal: reservation.estimatedTotal,
      status: reservation.status,
      createdAt: reservation.createdAt,
    };
  }

  private toInquiry(inquiry: any) {
    return {
      _id: inquiry._id.toString(),
      listing: inquiry.hotelId?.name || "Stay",
      travellerName: inquiry.userId?.fullName || "Traveller",
      title: inquiry.title,
      message: inquiry.message,
      status: inquiry.status,
      response: inquiry.response,
      createdAt: inquiry.createdAt,
    };
  }

  private async ownHotelIds(ownerId: string) {
    const hotels = await HotelModel.find({ ownerId }).select("_id");
    return hotels.map((hotel) => hotel._id);
  }

  async getOverview(ownerId: string) {
    const hotels = await HotelModel.find({ ownerId });
    const hotelId = { $in: hotels.map((hotel) => hotel._id) };
    const [pendingReservations, confirmedReservations, newInquiries, recent] =
      await Promise.all([
        ReservationModel.countDocuments({ hotelId, status: "PENDING" }),
        ReservationModel.countDocuments({ hotelId, status: "CONFIRMED" }),
        InquiryModel.countDocuments({ hotelId, status: { $in: ["NEW", "IN_PROGRESS"] } }),
        ReservationModel.find({ hotelId })
          .populate("hotelId", "name")
          .populate("roomTypeId", "name")
          .sort({ createdAt: -1 })
          .limit(5),
      ]);

    return {
      listings: hotels.length,
      publishedListings: hotels.filter((hotel) => hotel.isActive).length,
      listingsInReview: hotels.filter((hotel) => listingStatus(hotel) === "IN_REVIEW").length,
      pendingReservations,
      confirmedReservations,
      newInquiries,
      recentReservations: recent.map((item) => this.toReservation(item)),
    };
  }

  async listListings(ownerId: string) {
    const hotels = await HotelModel.find({ ownerId }).sort({ createdAt: -1 });
    return hotels.map((hotel) => this.toListing(hotel));
  }

  async createListing(ownerId: string, payload: ProviderCreateListingDTO) {
    this.assertListingNumbers(payload);
    // New listings stay hidden until an administrator publishes them.
    const hotel = await HotelModel.create({
      ...payload,
      ownerId,
      isActive: false,
      isVerified: false,
      isFeatured: false,
    });
    return this.toListing(hotel);
  }

  async updateListing(ownerId: string, id: string, payload: ProviderUpdateListingDTO) {
    this.assertValidId(id, "listing");
    const hotel = await HotelModel.findOne({ _id: id, ownerId });
    if (!hotel) throw new HttpException(404, "Listing not found");

    this.assertListingNumbers({
      priceMin: payload.priceMin ?? hotel.priceMin,
      priceMax: payload.priceMax ?? hotel.priceMax ?? payload.priceMin ?? hotel.priceMin,
      totalRooms: payload.totalRooms ?? hotel.totalRooms ?? payload.availableRooms,
      availableRooms: payload.availableRooms ?? hotel.availableRooms,
    });

    hotel.set(payload);
    await hotel.save();
    return this.toListing(hotel);
  }

  async listReservations(ownerId: string, params: ProviderReservationQueryDTO) {
    const filter: Record<string, unknown> = { hotelId: { $in: await this.ownHotelIds(ownerId) } };
    if (params.status) filter.status = params.status;
    const [items, total] = await Promise.all([
      ReservationModel.find(filter)
        .populate("hotelId", "name")
        .populate("roomTypeId", "name")
        .sort({ createdAt: -1 })
        .skip((params.page - 1) * params.limit)
        .limit(params.limit),
      ReservationModel.countDocuments(filter),
    ]);
    return {
      reservations: items.map((item) => this.toReservation(item)),
      meta: pageMeta(params.page, params.limit, total),
    };
  }

  // The visitor's reservation check relies on confirmed rooms, so the provider
  // must not be able to confirm more rooms than the room type holds.
  private async assertRoomsFree(reservation: any) {
    const roomType = await RoomTypeModel.findById(reservation.roomTypeId);
    if (!roomType) return;
    const overlapping = await ReservationModel.aggregate([
      {
        $match: {
          _id: { $ne: reservation._id },
          roomTypeId: roomType._id,
          status: "CONFIRMED",
          checkIn: { $lt: reservation.checkOut },
          checkOut: { $gt: reservation.checkIn },
        },
      },
      { $group: { _id: null, rooms: { $sum: "$numberOfRooms" } } },
    ]);
    if ((overlapping[0]?.rooms || 0) + reservation.numberOfRooms > roomType.totalRooms) {
      throw new HttpException(409, "Not enough free rooms for these dates");
    }
  }

  async updateReservation(ownerId: string, id: string, payload: ProviderUpdateReservationDTO) {
    this.assertValidId(id, "reservation");
    const own = { _id: id, hotelId: { $in: await this.ownHotelIds(ownerId) } };
    const current = await ReservationModel.findOne(own);
    if (!current) throw new HttpException(404, "Reservation not found");
    if (payload.status === "CONFIRMED") await this.assertRoomsFree(current);

    const updated = await ReservationModel.findOneAndUpdate(
      { ...own, status: { $in: reservationMoves[payload.status] as IReservation["status"][] } },
      { status: payload.status },
      { returnDocument: "after", runValidators: true },
    )
      .populate("hotelId", "name")
      .populate("roomTypeId", "name");
    if (!updated) {
      throw new HttpException(
        409,
        `A ${current.status.toLowerCase()} reservation cannot be changed to ${payload.status.toLowerCase()}`,
      );
    }
    return this.toReservation(updated);
  }

  async listInquiries(ownerId: string, params: ProviderInquiryQueryDTO) {
    const filter: Record<string, unknown> = { hotelId: { $in: await this.ownHotelIds(ownerId) } };
    if (params.status) filter.status = params.status;
    const [items, total] = await Promise.all([
      InquiryModel.find(filter)
        .populate("hotelId", "name")
        .populate("userId", "fullName")
        .sort({ createdAt: -1 })
        .skip((params.page - 1) * params.limit)
        .limit(params.limit),
      InquiryModel.countDocuments(filter),
    ]);
    return {
      inquiries: items.map((item) => this.toInquiry(item)),
      meta: pageMeta(params.page, params.limit, total),
    };
  }

  async replyToInquiry(ownerId: string, id: string, payload: ProviderReplyInquiryDTO) {
    this.assertValidId(id, "inquiry");
    const own = { _id: id, hotelId: { $in: await this.ownHotelIds(ownerId) } };
    const inquiry = await InquiryModel.findOneAndUpdate(
      { ...own, status: { $ne: "CLOSED" } },
      { response: payload.response, status: "RESPONDED" },
      { returnDocument: "after", runValidators: true },
    )
      .populate("hotelId", "name")
      .populate("userId", "fullName");
    if (!inquiry) {
      const exists = await InquiryModel.exists(own);
      throw new HttpException(
        exists ? 409 : 404,
        exists ? "This inquiry is closed" : "Inquiry not found",
      );
    }
    return this.toInquiry(inquiry);
  }
}
