// Adds demo accounts and sample records for usability testing and demonstrations.
// Safe to re-run: it only adds what is missing and never deletes or overwrites
// other records. Run with: npm run seed:demo
import bcryptjs from "bcryptjs";
import mongoose from "mongoose";
import { MONGODB_URL } from "../src/configs/constant";
import { hotelSeedData } from "../src/data/hotel-seed.data";
import { HotelModel } from "../src/models/hotel.model";
import { InquiryModel } from "../src/models/inquiry.model";
import { PartnerApplicationModel } from "../src/models/partner-application.model";
import { ReservationModel } from "../src/models/reservation.model";
import { UserModel } from "../src/models/user.model";
import { ReservationService } from "../src/services/reservation.service";
import { RoomTypeModel } from "../src/models/room-type.model";

const DEMO_PASSWORD = process.env.DEMO_PASSWORD || "Pahuna-demo-1";

async function ensureUser(email: string, fullName: string, role: "user" | "provider") {
  const existing = await UserModel.findOne({ email });
  if (existing) {
    if (existing.role !== role) throw new Error(`${email} already exists with the role "${existing.role}"`);
    return existing;
  }
  return UserModel.create({
    email,
    fullName,
    role,
    phoneNumber: "9800000001",
    location: "Birendranagar, Surkhet",
    password: await bcryptjs.hash(DEMO_PASSWORD, 10),
    isActive: true,
    emailVerified: true,
  });
}

function daysFromNow(days: number) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
}

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Demo accounts must not be added to a production database");
  }
  await mongoose.connect(MONGODB_URL);
  if ((await HotelModel.estimatedDocumentCount()) === 0) await HotelModel.insertMany(hotelSeedData);

  const visitor = await ensureUser("visitor@pahuna.com", "Demo Visitor", "user");
  const provider = await ensureUser("provider@pahuna.com", "Demo Provider", "provider");

  let listing = await HotelModel.findOne({ ownerId: provider._id, isActive: true });
  if (!listing) {
    // Only a stay nobody manages yet is linked to the demo provider.
    listing = await HotelModel.findOneAndUpdate(
      { ownerId: { $exists: false }, isActive: true },
      { ownerId: provider._id },
      { returnDocument: "after", sort: { createdAt: 1 } },
    );
  }
  if (!listing) throw new Error("No unmanaged active stay was found to link to the demo provider");

  const hotelId = listing._id;
  if (!(await InquiryModel.exists({ hotelId, userId: visitor._id }))) {
    await InquiryModel.create({
      userId: visitor._id,
      hotelId,
      title: "Parking and breakfast",
      message: "Do you have space to park one car, and is breakfast included?",
      inquiryType: "HOTEL",
    });
  }
  if (!(await ReservationModel.exists({ hotelId, userId: visitor._id }))) {
    await new ReservationService().ensureDefaultRoomTypes(hotelId.toString());
    const room = await RoomTypeModel.findOne({ hotelId, active: true });
    if (room) {
      await ReservationModel.create({
        userId: visitor._id,
        hotelId,
        roomTypeId: room._id,
        checkIn: daysFromNow(14),
        checkOut: daysFromNow(16),
        adults: 2,
        numberOfRooms: 1,
        guestName: visitor.fullName,
        email: visitor.email,
        phone: "9800000001",
        specialRequests: "We will arrive late, around 8 pm.",
        estimatedTotal: room.pricePerNight * 2,
      });
    }
  }
  // Work waiting for the administrator: one hidden listing and one application.
  if (!(await HotelModel.exists({ ownerId: provider._id, name: "Demo Waiting Homestay" }))) {
    await HotelModel.create({
      ownerId: provider._id,
      name: "Demo Waiting Homestay",
      description: "A family homestay with three rooms near Bulbule Lake.",
      address: "Birendranagar-6, Surkhet",
      district: "Surkhet",
      propertyType: "Homestay",
      priceMin: 1500,
      priceMax: 2500,
      amenities: ["Wi-Fi", "Home-cooked meals"],
      contactPhone: "9800000002",
      totalRooms: 3,
      availableRooms: 2,
      isActive: false,
    });
  }
  if (!(await PartnerApplicationModel.exists({ email: "demo.partner@pahuna.com" }))) {
    await PartnerApplicationModel.create({
      businessName: "Demo Hillside Lodge",
      partnerType: "HOTEL",
      ownerName: "Demo Applicant",
      email: "demo.partner@pahuna.com",
      phone: "9800000003",
      address: "Birendranagar, Surkhet",
      totalRooms: 5,
    });
  }
  console.log(`Demo visitor and provider are ready. "${listing.name}" is managed by provider@pahuna.com.`);
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
