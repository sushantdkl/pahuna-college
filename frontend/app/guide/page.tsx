import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { Container } from "@/components/layout";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "User manual: how to use Pahuna",
  description: "What Pahuna is for, where everything is and how to do each task, for visitors, service providers and administrators.",
  alternates: { canonical: "/guide" },
};

type Task = { title: string; steps: string[]; link?: { label: string; href: string } };

const places = [
  { name: "Explore Surkhet", href: "/explore", text: "An overview of Surkhet: sights, food and places to stay." },
  { name: "Stays", href: "/hotels", text: "Hotels, resorts, lodges and homestays, with filters and a map." },
  { name: "Food", href: "/food", text: "Cafés, momo places and restaurants." },
  { name: "Destinations", href: "/destinations", text: "Rara, Phoksundo, Surkhet and other places in Karnali." },
  { name: "Trip Planner", href: "/trip-planner", text: "Choose place, days, budget and style, then send your plan." },
  { name: "Packages", href: "/packages", text: "Ready-made trips." },
  { name: "Trip Routes", href: "/routes", text: "How to travel between places, how long it takes and what it costs. Under Services." },
  { name: "Things To Do", href: "/experiences", text: "Activities and experiences. Under Services." },
  { name: "Contact", href: "/contact", text: "Phone, email and a message form." },
];

const roles: Array<{ id: string; title: string; who: string; start: { label: string; href: string }; tasks: Task[] }> = [
  {
    id: "visitor",
    title: "For visitors",
    who: "You want to travel in Surkhet or Karnali. You can look at everything without an account. You need one to send a question or request a room.",
    start: { label: "Take the tour", href: "/?tour=1" },
    tasks: [
      { title: "Create an account", steps: ["Press Login, then the link to register.", "Enter your name, email and a password.", "Log in with the same email."], link: { label: "Register", href: "/register" } },
      { title: "Find a place to stay", steps: ["Open Stays.", "Choose a type, or press Filters for district, budget and services.", "Press View Details to read more, or Open Map to see where it is."], link: { label: "Open Stays", href: "/hotels" } },
      { title: "Ask a stay a question", steps: ["Press Ask Availability on the stay.", "Fill in the fields marked with a star. If you stop halfway, your answers are kept.", "Press Send Inquiry."] },
      { title: "Request a room", steps: ["Open the page of the stay.", "Choose dates, rooms and guests, then send the request.", "Wait until the status says Confirmed. A request is not a booking yet."] },
      { title: "Plan a trip", steps: ["Open Trip Planner.", "Choose a destination, days, budget and travel style.", "Press Send this plan. Pahuna checks it and answers."], link: { label: "Open Trip Planner", href: "/trip-planner" } },
      { title: "See the answers", steps: ["Open your profile from the picture at the top right.", "My Reservations shows the status of each room request. You can cancel there.", "My Inquiries shows your questions and the replies."], link: { label: "Open my profile", href: "/profile" } },
    ],
  },
  {
    id: "provider",
    title: "For service providers",
    who: "You run a hotel, homestay or another service. You get your own area and see only your own listings, reservations and questions.",
    start: { label: "Tour of the provider area", href: "/provider?tour=1" },
    tasks: [
      { title: "Become a provider", steps: ["Create a normal account.", "Open Partner With Us and apply with the same email.", "When the application is approved, log in again. You now arrive in the provider area."], link: { label: "Partner With Us", href: "/partner" } },
      { title: "Add a listing", steps: ["Open My listings and press Add a listing.", "Fill in the name, address, price and services, then save.", "Pahuna checks it. The label changes to Published when visitors can see it."] },
      { title: "Update free rooms", steps: ["Open My listings.", "Change the number of free rooms next to the listing.", "Press Update."] },
      { title: "Answer a room request", steps: ["Open Reservations.", "Check the dates and guests.", "Press Confirm or Decline. After the stay, mark it as completed."] },
      { title: "Reply to a question", steps: ["Open Inquiries.", "Write your reply under the question.", "Press Send reply. The traveller reads it on their profile."] },
    ],
  },
  {
    id: "admin",
    title: "For administrators",
    who: "You work for Pahuna. You approve providers, check listings and answer visitors. Administrators have their own login page.",
    start: { label: "Tour of the dashboard", href: "/admin?tour=1" },
    tasks: [
      { title: "Approve a provider", steps: ["Open Partners and choose an application.", "Read the details.", "Set the status to Approved. The applicant becomes a service provider."] },
      { title: "Publish a listing", steps: ["Open Stays & Services and edit the new listing.", "Check the details and who manages it.", "Tick Active listing. Tick Verified only if the details were checked. Save."] },
      { title: "Answer an inquiry", steps: ["Open Inquiries.", "Choose the question and write a response.", "Save it. The visitor sees the answer on their profile."] },
      { title: "Keep the content correct", steps: ["Use the menu for food, destinations, routes, packages and blog posts.", "Open an item, change it and save.", "Check the public page afterwards."] },
    ],
  },
];

const words = [
  { word: "Public Listing", text: "The details come from public sources. Ask before you travel." },
  { word: "Verified", text: "The Pahuna team has checked the details." },
  { word: "Inquiry", text: "A question to a stay, a service or Pahuna." },
  { word: "Pending confirmation", text: "Your request was sent, and nobody has confirmed it yet." },
  { word: "Confirmed", text: "The room is kept for you." },
];

const textLink = "font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950";

export default function GuidePage() {
  return (
    <>
      <PageHero
        badge={{ icon: <BookOpen />, label: "User manual" }}
        title="How to use"
        highlight="Pahuna"
        subtitle="Pahuna brings stays, food, places and routes in Surkhet and Karnali together, and lets you ask local people before you travel. Payments are not made on this website."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/?tour=1">Take the one-minute tour</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/faq">Search the FAQ</Link>
          </Button>
        </div>
      </PageHero>

      <Container className="grid gap-12 py-14 lg:grid-cols-[13rem_1fr] lg:py-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm lg:flex-col">
            {[["places", "Where everything is"], ...roles.map((role) => [role.id, role.title]), ["words", "Words we use"]].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center font-medium text-stone-700 underline-offset-4 hover:text-emerald-900 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl space-y-20">
          <section id="places" className="scroll-mt-28">
            <h2 className="text-3xl text-emerald-900">Where everything is</h2>
            <p className="mt-3 leading-7 text-stone-700">These pages are in the menu at the top. On a phone, press the menu button at the top right.</p>
            <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
              {places.map((place) => (
                <div key={place.href} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt><Link href={place.href} className={textLink}>{place.name}</Link></dt>
                  <dd className="leading-7 text-stone-700">{place.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          {roles.map((role) => (
            <section key={role.id} id={role.id} className="scroll-mt-28">
              <h2 className="text-3xl text-emerald-900">{role.title}</h2>
              <p className="mt-3 leading-7 text-stone-700">{role.who}</p>
              <p className="mt-2"><Link href={role.start.href} className={textLink}>{role.start.label}</Link></p>
              <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {role.tasks.map((task) => (
                  <div key={task.title}>
                    <h3 className="text-xl text-emerald-900">{task.title}</h3>
                    <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-6 text-stone-700 marker:font-semibold marker:text-emerald-800">
                      {task.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                    {task.link ? <p className="mt-3 text-sm"><Link href={task.link.href} className={textLink}>{task.link.label}</Link></p> : null}
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section id="words" className="scroll-mt-28">
            <h2 className="text-3xl text-emerald-900">Words we use</h2>
            <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
              {words.map((item) => (
                <div key={item.word} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-stone-950">{item.word}</dt>
                  <dd className="leading-7 text-stone-700">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 leading-7 text-stone-700">
              Still stuck? <Link href="/contact" className={textLink}>Write or call us</Link>.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
