export type TourArea = "visitor" | "provider" | "admin";

export type TourStep = { target: string; title: string; text: string };

type AreaGuide = {
  startPath: string;
  title: string;
  intro: string;
  points: Array<{ title: string; text: string }>;
  steps: TourStep[];
};

// A step is skipped when its target is not on screen, so phones get the menu button instead of the menu items.
export const areaGuides: Record<TourArea, AreaGuide> = {
  visitor: {
    startPath: "/",
    title: "Welcome to Pahuna",
    intro: "Pahuna helps you plan a trip to Surkhet and the rest of Karnali, with local stays, food and routes in one place.",
    points: [
      { title: "Find", text: "Compare stays, cafés and destinations." },
      { title: "Plan", text: "Choose your days, budget and travel style." },
      { title: "Ask", text: "Send one question and read the answer on your profile." },
    ],
    steps: [
      {
        target: 'header button[aria-haspopup="dialog"]',
        title: "The menu",
        text: "Stays, food, destinations, the trip planner and your account are all in here.",
      },
      {
        target: 'header nav a[href="/hotels"]',
        title: "Find a place to stay",
        text: "Filter by type, district or budget. Then press Ask Availability to send a question to the stay.",
      },
      {
        target: 'header nav a[href="/destinations"]',
        title: "Choose where to go",
        text: "See Rara, Phoksundo, Surkhet and more. Food next to it lists cafés and restaurants.",
      },
      {
        target: 'header nav a[href="/trip-planner"]',
        title: "Plan the trip",
        text: "Pick a destination, days and budget, then send the plan. Your choices are remembered.",
      },
      {
        target: "header nav button[aria-haspopup]",
        title: "More services",
        text: "Check road routes and costs, find things to do, or list your own business under Partner With Us.",
      },
      {
        target: 'header a[href="/login"], header button[aria-label="Open profile menu"]',
        title: "Your account",
        text: "You can look around without an account. Log in to send a question or request a room, and to read the answers.",
      },
      {
        target: 'a[aria-label="Ask Pahuna AI"]',
        title: "Not sure where to start?",
        text: "Tell Ask Pahuna AI what you like and it suggests a trip for you.",
      },
    ],
  },
  provider: {
    startPath: "/provider",
    title: "Welcome, host",
    intro: "This is your own area. You see only your listings, your reservations and the questions sent to you.",
    points: [
      { title: "List", text: "Add your place. It goes public after a quick check." },
      { title: "Confirm", text: "Accept or decline requests for a room." },
      { title: "Reply", text: "Answer travellers in one place." },
    ],
    steps: [
      {
        target: 'nav a[href="/provider/listings"]',
        title: "My listings",
        text: "Add a place, edit its details and keep the number of free rooms up to date.",
      },
      {
        target: 'nav a[href="/provider/reservations"]',
        title: "Reservations",
        text: "Confirm or decline each request. The traveller sees the new status on their profile.",
      },
      {
        target: 'nav a[href="/provider/inquiries"]',
        title: "Inquiries",
        text: "Read questions about your listings and write a reply.",
      },
      {
        target: 'nav a[href="/guide#provider"]',
        title: "Help",
        text: "The user manual for service providers is always here.",
      },
    ],
  },
  admin: {
    startPath: "/admin",
    title: "Welcome, administrator",
    intro: "From here you keep the listings correct and make sure nobody waits for an answer.",
    points: [
      { title: "Approve", text: "Check partners and new listings." },
      { title: "Answer", text: "Reply to inquiries and messages." },
      { title: "Update", text: "Keep places, routes and prices correct." },
    ],
    steps: [
      {
        target: 'nav a[href="/dashboard/partners"]',
        title: "Partners",
        text: "Read applications. Approving one gives that person a service provider account.",
      },
      {
        target: 'nav a[href="/dashboard/hotels"]',
        title: "Stays & Services",
        text: "Check new listings here. They stay hidden until you publish them.",
      },
      {
        target: 'nav a[href="/dashboard/inquiries"]',
        title: "Inquiries",
        text: "Answer the questions that visitors send to Pahuna.",
      },
      {
        target: 'nav a[href="/dashboard/users"]',
        title: "Users",
        text: "See every account and its role: visitor, service provider or administrator.",
      },
      {
        target: 'nav a[href="/guide#admin"]',
        title: "Help",
        text: "The user manual for administrators is always here.",
      },
    ],
  },
};

// Which welcome belongs to this page and this person. Nothing opens on other pages, so shared links are not interrupted.
export function areaFor(pathname: string, role?: string, replay = false): TourArea | null {
  const who = role?.toLowerCase();
  if (pathname === "/provider") return who === "provider" ? "provider" : null;
  if (pathname === "/admin" || pathname === "/dashboard") return who === "admin" ? "admin" : null;
  if (pathname === "/") return replay || (who !== "provider" && who !== "admin") ? "visitor" : null;
  return null;
}

const storageKey = (area: TourArea) => `pahuna.welcomeSeen.${area}`;
const guestCookie = "pahuna_welcome_seen=1";

// Signed-in people see a welcome once, ever. Guests see it again after they close and reopen the browser,
// so for them the mark is a cookie without an end date, which the browser drops when it closes.
export function hasSeenWelcome(area: TourArea, signedIn: boolean) {
  try {
    const seenBefore = window.localStorage.getItem(storageKey(area)) === "1";
    return signedIn ? seenBefore : document.cookie.split("; ").includes(guestCookie);
  } catch {
    return true; // storage is blocked: better no welcome than one on every page load
  }
}

export function markWelcomeSeen(area: TourArea) {
  try {
    window.localStorage.setItem(storageKey(area), "1");
    document.cookie = `${guestCookie}; path=/; SameSite=Lax`;
  } catch {
    // nothing to remember
  }
}

type Box = { top: number; left: number; width: number; height: number };

// Puts the note under, above or to the right of the target and always inside the window
export function placeNote(target: Box, note: { width: number; height: number }, view: { width: number; height: number }) {
  const gap = 18;
  const edge = 12;
  const clamp = (value: number, max: number) => Math.max(edge, Math.min(value, max - edge));
  const right = target.left + target.width + gap;
  if (target.left < 40 && target.width < view.width / 2 && right + note.width + edge <= view.width)
    return { left: right, top: clamp(target.top - 8, view.height - note.height) };
  const left = clamp(target.left + target.width / 2 - note.width / 2, view.width - note.width);
  const below = target.top + target.height + gap;
  const top = below + note.height + edge <= view.height ? below : target.top - gap - note.height;
  return { left, top: clamp(top, view.height - note.height) };
}
