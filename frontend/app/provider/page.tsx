"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getProviderOverview } from "@/lib/api/provider";
import { EmptyBlock, ErrorBlock, LoadingBlock, ProviderPageHeader, StatusTag, formatDate, primaryButton } from "@/components/provider/provider-ui";
import { useProviderData } from "@/components/provider/use-provider-data";

export default function ProviderOverviewPage() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useProviderData(getProviderOverview);

  const facts = data
    ? [
        { label: "Reservations to answer", value: data.pendingReservations, href: "/provider/reservations?status=PENDING" },
        { label: "Inquiries to answer", value: data.newInquiries, href: "/provider/inquiries" },
        { label: "Published listings", value: data.publishedListings, href: "/provider/listings" },
        { label: "Waiting for approval", value: data.listingsInReview, href: "/provider/listings" },
      ]
    : [];

  return (
    <>
      <ProviderPageHeader title={`Welcome, ${user?.fullName || "partner"}`} text="See what needs your attention today and keep your listings up to date." />
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}
      {loading ? <LoadingBlock label="Loading your overview" /> : null}
      {data ? (
        <>
          <dl className="grid grid-cols-2 divide-stone-200 rounded-lg border border-stone-200 bg-white lg:grid-cols-4 lg:divide-x">
            {facts.map((fact) => (
              <div key={fact.label} className="p-4 sm:p-5">
                <dt className="text-sm text-stone-600">{fact.label}</dt>
                <dd className="mt-1">
                  <Link href={fact.href} aria-label={`${fact.value} ${fact.label}`} className="text-3xl font-bold text-stone-950 underline-offset-4 hover:text-emerald-800 hover:underline">{fact.value}</Link>
                </dd>
              </div>
            ))}
          </dl>
          {data.listings === 0 ? (
            <EmptyBlock title="Add your first listing" text="Tell travellers about your stay. Pahuna checks it, then publishes it on the Stays page." action={<Link href="/provider/listings?new=1" className={primaryButton}>Add a listing</Link>} />
          ) : (
            <section className="rounded-lg border border-stone-200 bg-white">
              <h2 className="border-b border-stone-200 px-5 py-4 font-bold">Latest reservations</h2>
              {data.recentReservations.length ? (
                <ul className="divide-y divide-stone-200">
                  {data.recentReservations.map((item) => (
                    <li key={item._id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm">
                      <div>
                        <p className="font-semibold">{item.guestName}</p>
                        <p className="text-stone-600">{item.listing}, {formatDate(item.checkIn)} to {formatDate(item.checkOut)}</p>
                      </div>
                      <StatusTag status={item.status} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 py-6 text-sm text-stone-600">No reservation requests yet. They appear here as soon as a traveller asks for a room.</p>
              )}
            </section>
          )}
        </>
      ) : null}
    </>
  );
}
