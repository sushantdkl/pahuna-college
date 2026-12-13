import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { InquiryCollector } from "@/components/inquiries/InquiryCollector";
import { FaqList } from "@/components/shared/faq-list";
import { filtersFromQuery, queryFromFilters, emptyHotelFilters } from "@/lib/hotel-filter-url";
import { filterAndSortHotels, filterChoices } from "@/lib/services/hotels";
import { isPhoneNumber, validateInquiry } from "@/lib/inquiry-form";

const createInquiryApi = vi.hoisted(() => vi.fn());
vi.mock("@/lib/api/inquiries", () => ({ createInquiryApi }));
vi.mock("@/context/AuthContext", () => ({ useAuth: () => ({ isAuthenticated: true }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const good = {
  fullName: "Test Visitor",
  phone: "9800000000",
  email: "",
  preferredContactMethod: "WHATSAPP",
  travelDate: "",
  travelersCount: "2",
  consentToContact: true,
};

describe("inquiry checks (error prevention)", () => {
  test("accepts a complete inquiry", () => {
    expect(validateInquiry(good)).toEqual({});
  });

  test("accepts Nepali and international numbers and refuses others", () => {
    for (const number of ["9812345678", "+977 9812345678", "977-9712345678", "083-520000", "+44 7700 900123"])
      expect(isPhoneNumber(number)).toBe(true);
    for (const number of ["12345", "98123", "hello", "981234567890"]) expect(isPhoneNumber(number)).toBe(false);
  });

  test("asks only for the contact detail the visitor chose", () => {
    expect(validateInquiry({ ...good, phone: "" }).phone).toContain("WhatsApp");
    const byEmail = validateInquiry({ ...good, phone: "", preferredContactMethod: "EMAIL" });
    expect(byEmail.phone).toBeUndefined();
    expect(byEmail.email).toBeTruthy();
  });

  test("refuses a date in the past but not today", () => {
    expect(validateInquiry({ ...good, travelDate: "2026-12-12" }, "2026-12-13").travelDate).toBeTruthy();
    expect(validateInquiry({ ...good, travelDate: "2026-12-13" }, "2026-12-13").travelDate).toBeUndefined();
  });
});

describe("inquiry window", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    createInquiryApi.mockReset();
  });
  const show = () => render(<InquiryCollector open onOpenChange={() => {}} leadType="STAY_INQUIRY" selectedStay="Demo" />);
  const fill = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.type(screen.getByLabelText(/Full name/), "Test Visitor");
    await user.type(screen.getByLabelText(/Phone number/), "9800000000");
    await user.click(screen.getByLabelText(/I agree/));
  };

  test("names each problem, focuses the first one and sends nothing", async () => {
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: "Send Inquiry" }));
    expect(screen.getByText("Enter your name so we know who to reply to.")).toBeInTheDocument();
    expect(screen.getByLabelText(/Full name/)).toHaveFocus();
    expect(createInquiryApi).not.toHaveBeenCalled();
    await user.type(screen.getByLabelText(/Full name/), "T");
    expect(screen.queryByText("Enter your name so we know who to reply to.")).not.toBeInTheDocument();
  });

  test("keeps the answers after closing, and Start again clears them", async () => {
    const user = userEvent.setup();
    const first = show();
    await user.type(screen.getByLabelText(/Full name/), "Test Visitor");
    first.unmount();
    show();
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Test Visitor");
    await user.click(screen.getByRole("button", { name: "Start again" }));
    expect(screen.getByLabelText(/Full name/)).toHaveValue("");
  });

  test("keeps the answers and explains what to do when sending fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    createInquiryApi.mockRejectedValueOnce(new Error("boom"));
    const user = userEvent.setup();
    show();
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Send Inquiry" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Your answers are kept");
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Test Visitor");
  });

  test("sends once everything is right and forgets the draft", async () => {
    createInquiryApi.mockResolvedValueOnce({});
    const user = userEvent.setup();
    show();
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Send Inquiry" }));
    expect(await screen.findByText(/My inquiries/)).toBeInTheDocument();
    expect(window.sessionStorage.length).toBe(0);
  });
});

describe("stays filters in the address (efficiency)", () => {
  test("round trip", () => {
    const filters = { ...emptyHotelFilters, search: "lake", propertyType: "HOMESTAY", starRating: 4, amenities: ["WiFi", "Hot Water"], sortBy: "price-low" };
    expect(filtersFromQuery(queryFromFilters(filters))).toEqual(filters);
    expect(queryFromFilters(emptyHotelFilters)).toBe("");
  });

  test("ignores values it does not know", () => {
    expect(filtersFromQuery("sortBy=nonsense&starRating=99")).toEqual(emptyHotelFilters);
  });
});

describe("stays filters really filter", () => {
  const stays = [
    { name: "A", propertyType: "Hotel", district: "Surkhet", priceMin: 4800, starRating: 4.6, amenities: ["Wi-Fi"], verificationStatus: "PUBLIC_LISTING" },
    { name: "B", propertyType: "Guest House", district: "Dailekh / Surkhet route", priceMin: 2200, amenities: ["Parking"], verificationStatus: "VERIFIED", isFeatured: true },
    { name: "C", propertyType: "Homestay", district: "Dailekh", amenities: ["WiFi"], verificationStatus: "PUBLIC_LISTING" },
  ];
  const names = (change: object) => filterAndSortHotels(stays, { ...emptyHotelFilters, ...change }).map((stay) => stay.name).join("");

  test.each([
    [{}, "BAC"],
    [{ propertyType: "GUEST_HOUSE" }, "B"],
    [{ search: "surkhet hotel" }, "A"],
    [{ district: "Surkhet" }, "BA"],
    [{ priceRange: "0-4000" }, "B"],
    [{ priceRange: "4000-10000" }, "A"],
    [{ priceRange: "25000-" }, ""],
    [{ starRating: 4 }, "A"],
    [{ amenities: ["WiFi"] }, "AC"],
    [{ verificationStatus: "VERIFIED" }, "B"],
    [{ sortBy: "price-low" }, "BAC"],
    [{ sortBy: "price-high" }, "ABC"],
    [{ sortBy: "rating" }, "ABC"],
  ])("%o gives %s", (change, expected) => expect(names(change)).toBe(expected));

  test("offers only types and services that exist", () => {
    const choices = filterChoices(stays);
    expect(choices.types.map((type) => type.label)).toEqual(["Hotel", "Guest House", "Homestay"]);
    expect(choices.amenities).toEqual(["Wi-Fi", "Parking"]);
  });
});

describe("help search", () => {
  const items = [
    { question: "I forgot my password", answer: "Reset it", steps: ["Open login", "Reset it"] },
    { question: "How do I request a room?", answer: "Choose dates", steps: ["Choose dates"] },
  ];

  test("finds by word and says what to do when nothing matches", async () => {
    const user = userEvent.setup();
    render(<FaqList items={items} />);
    await user.type(screen.getByLabelText("Search the help"), "password");
    expect(screen.getByText("1 answer")).toBeInTheDocument();
    expect(screen.queryByText("How do I request a room?")).not.toBeInTheDocument();
    await user.type(screen.getByLabelText("Search the help"), " zzz");
    expect(screen.getByText(/Try one shorter word/)).toBeInTheDocument();
  });
});
