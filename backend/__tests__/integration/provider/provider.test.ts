import jwt from "jsonwebtoken";
import { SECRET_KEY } from "../../../src/configs/constant";
import { HotelModel } from "../../../src/models/hotel.model";
import { InquiryModel } from "../../../src/models/inquiry.model";
import { PartnerApplicationModel } from "../../../src/models/partner-application.model";
import { ReservationModel } from "../../../src/models/reservation.model";
import { RoomTypeModel } from "../../../src/models/room-type.model";
import { IUser, UserModel } from "../../../src/models/user.model";
import { createAdmin, createProvider, createUser, qaEmail } from "../../helpers/factories";
import { api } from "../../helpers/requests";

const bearer = (user: IUser) => `Bearer ${jwt.sign({ id: user._id }, SECRET_KEY)}`;

const listingInput = {
  name: "QA-TEST Riverside Homestay",
  description: "Three rooms near Bulbule Lake.",
  address: "Birendranagar-6, Surkhet",
  district: "Surkhet",
  propertyType: "Homestay",
  priceMin: 1500,
  priceMax: 2500,
  amenities: ["Wi-Fi"],
  contactPhone: "9800000000",
  totalRooms: 3,
  availableRooms: 2,
};

async function createListing(owner: IUser, overrides: Record<string, unknown> = {}) {
  return HotelModel.create({ ...listingInput, ownerId: owner._id, isActive: true, ...overrides });
}

async function createReservation(hotelId: unknown, guest: IUser, overrides: Record<string, unknown> = {}) {
  const room = (await RoomTypeModel.findOne({ hotelId: hotelId as string }))
    || (await RoomTypeModel.create({ hotelId, name: "QA-TEST Room", capacity: 2, pricePerNight: 1500, totalRooms: 1 }));
  return ReservationModel.create({
    userId: guest._id,
    hotelId,
    roomTypeId: room._id,
    checkIn: new Date("2030-01-10"),
    checkOut: new Date("2030-01-12"),
    adults: 2,
    numberOfRooms: 1,
    guestName: "QA-TEST Guest",
    email: qaEmail("guest"),
    phone: "9800000000",
    estimatedTotal: 3000,
    ...overrides,
  });
}

describe("provider access rules", () => {
  test("a visitor, an admin and a signed-out person cannot use provider routes", async () => {
    const [visitor, admin] = [await createUser(), await createAdmin()];
    await api().get("/api/v1/provider/overview").expect(401);
    await api().get("/api/v1/provider/overview").set("Authorization", bearer(visitor)).expect(403);
    await api().get("/api/v1/provider/overview").set("Authorization", bearer(admin)).expect(403);
  });

  test("a provider cannot use admin routes", async () => {
    const provider = await createProvider();
    for (const path of ["users", "hotels", "reservations", "partner-applications"]) {
      await api().get(`/api/v1/admin/${path}`).set("Authorization", bearer(provider)).expect(403);
    }
  });

  test("an inactive provider is refused", async () => {
    const provider = await createProvider({ isActive: false });
    await api().get("/api/v1/provider/overview").set("Authorization", bearer(provider)).expect(403);
  });

  test("registration cannot create a provider or an admin", async () => {
    for (const role of ["provider", "admin"]) {
      const response = await api()
        .post("/api/v1/auth/register")
        .send({ fullName: "QA-TEST Role", email: qaEmail("role"), password: "123456", role })
        .expect(200);
      expect(response.body.data.user.role).toBe("user");
    }
  });
});

describe("provider listings", () => {
  test("a new listing is hidden until an admin publishes it", async () => {
    const [provider, admin] = [await createProvider(), await createAdmin()];
    const created = await api()
      .post("/api/v1/provider/listings")
      .set("Authorization", bearer(provider))
      .send(listingInput)
      .expect(201);
    const id = created.body.data._id;
    expect(created.body.data.status).toBe("IN_REVIEW");
    await api().get(`/api/v1/hotels/${id}`).expect(404);

    await api()
      .patch(`/api/v1/admin/hotels/${id}`)
      .set("Authorization", bearer(admin))
      .send({ isActive: true, isVerified: true })
      .expect(200);
    await api().get(`/api/v1/hotels/${id}`).expect(200);

    const mine = await api().get("/api/v1/provider/listings").set("Authorization", bearer(provider)).expect(200);
    expect(mine.body.data[0].status).toBe("PUBLISHED");
  });

  test("a provider cannot verify, feature, publish or reassign a listing", async () => {
    const provider = await createProvider();
    const listing = await createListing(provider, { isActive: false });
    for (const body of [{ isVerified: true }, { isFeatured: true }, { isActive: true }, { ownerId: provider._id.toString() }]) {
      await api().patch(`/api/v1/provider/listings/${listing._id}`).set("Authorization", bearer(provider)).send(body).expect(400);
    }
    await api().post("/api/v1/provider/listings").set("Authorization", bearer(provider)).send({ ...listingInput, isActive: true }).expect(400);
  });

  test("updates are saved and cannot exceed total rooms", async () => {
    const provider = await createProvider();
    const listing = await createListing(provider);
    const send = (body: object) =>
      api().patch(`/api/v1/provider/listings/${listing._id}`).set("Authorization", bearer(provider)).send(body);
    await send({ availableRooms: 1, priceMax: 3000 }).expect(200);
    await send({ availableRooms: 9 }).expect(400);
    await send({ priceMax: 100 }).expect(400);
    const saved = await HotelModel.findById(listing._id);
    expect(saved?.availableRooms).toBe(1);
    expect(saved?.priceMax).toBe(3000);
    expect(saved?.isActive).toBe(true);
  });

  test("a provider cannot see or change another provider's listing", async () => {
    const [owner, other] = [await createProvider(), await createProvider()];
    const listing = await createListing(owner);
    const mine = await api().get("/api/v1/provider/listings").set("Authorization", bearer(other)).expect(200);
    expect(mine.body.data).toHaveLength(0);
    await api().patch(`/api/v1/provider/listings/${listing._id}`).set("Authorization", bearer(other)).send({ availableRooms: 0 }).expect(404);
  });
});

describe("provider reservations and inquiries", () => {
  test("only the owner can confirm a reservation and the visitor sees the result", async () => {
    const [owner, other, visitor] = [await createProvider(), await createProvider(), await createUser()];
    const listing = await createListing(owner);
    const reservation = await createReservation(listing._id, visitor);
    const path = `/api/v1/provider/reservations/${reservation._id}`;

    await api().patch(path).set("Authorization", bearer(other)).send({ status: "CONFIRMED" }).expect(404);
    await api().patch(path).set("Authorization", bearer(owner)).send({ status: "CANCELLED" }).expect(400);
    await api().patch(path).set("Authorization", bearer(owner)).send({ status: "COMPLETED" }).expect(409);
    await api().patch(path).set("Authorization", bearer(owner)).send({ status: "CONFIRMED" }).expect(200);

    const mine = await api().get("/api/v1/reservations/me").set("Authorization", bearer(visitor)).expect(200);
    expect(mine.body.data[0].status).toBe("CONFIRMED");
  });

  test("rooms cannot be confirmed twice for the same dates", async () => {
    const [owner, visitor] = [await createProvider(), await createUser()];
    const listing = await createListing(owner);
    const [first, second] = [await createReservation(listing._id, visitor), await createReservation(listing._id, visitor)];
    const confirm = (id: unknown) =>
      api().patch(`/api/v1/provider/reservations/${id}`).set("Authorization", bearer(owner)).send({ status: "CONFIRMED" });
    await confirm(first._id).expect(200);
    await confirm(second._id).expect(409);
  });

  test("the owner's reply reaches the visitor, and other providers cannot read it", async () => {
    const [owner, other, visitor] = [await createProvider(), await createProvider(), await createUser()];
    const listing = await createListing(owner);
    const inquiry = await InquiryModel.create({
      userId: visitor._id, hotelId: listing._id, title: "QA-TEST Parking", message: "Is there parking?", inquiryType: "HOTEL",
    });
    const path = `/api/v1/provider/inquiries/${inquiry._id}`;
    const hidden = await api().get("/api/v1/provider/inquiries").set("Authorization", bearer(other)).expect(200);
    expect(hidden.body.data).toHaveLength(0);
    await api().patch(path).set("Authorization", bearer(other)).send({ response: "Yes" }).expect(404);
    await api().patch(path).set("Authorization", bearer(owner)).send({ response: "Yes, for two cars." }).expect(200);

    const mine = await api().get("/api/v1/inquiries/me").set("Authorization", bearer(visitor)).expect(200);
    expect(mine.body.data[0]).toMatchObject({ status: "RESPONDED", response: "Yes, for two cars." });
  });
});

describe("becoming a provider", () => {
  test("approving an application upgrades the applicant's visitor account only", async () => {
    const [admin, applicant, bystander] = [await createAdmin(), await createUser(), await createUser()];
    const application = await PartnerApplicationModel.create({
      businessName: "QA-TEST Lodge", partnerType: "HOTEL", ownerName: "QA-TEST Owner", email: applicant.email, phone: "9800000000",
    });
    const update = (status: string) =>
      api().patch(`/api/v1/admin/partner-applications/${application._id}`).set("Authorization", bearer(admin)).send({ status }).expect(200);
    await update("UNDER_REVIEW");
    expect((await UserModel.findById(applicant._id))?.role).toBe("user");
    await update("APPROVED");
    expect((await UserModel.findById(applicant._id))?.role).toBe("provider");
    expect((await UserModel.findById(bystander._id))?.role).toBe("user");
  });
});
