"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { getProviderListings, updateProviderListing, type ProviderListing } from "@/lib/api/provider";
import { ListingForm } from "@/components/provider/listing-form";
import { EmptyBlock, ErrorBlock, LoadingBlock, ProviderPageHeader, StatusTag, formatNpr, primaryButton, secondaryButton } from "@/components/provider/provider-ui";
import { useProviderData } from "@/components/provider/use-provider-data";

export default function ProviderListingsPage() {
  const startWithForm = useSearchParams().get("new") === "1";
  const { data, loading, error, reload } = useProviderData(getProviderListings);
  const [editing, setEditing] = useState<ProviderListing | "new" | null>(startWithForm ? "new" : null);

  if (editing) {
    return (
      <ListingForm
        listing={editing === "new" ? null : editing}
        onCancel={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          reload();
        }}
      />
    );
  }

  return (
    <>
      <ProviderPageHeader
        title="My listings"
        text="Keep prices, rooms and contact details correct. New listings are published after a Pahuna admin approves them."
        action={<button type="button" onClick={() => setEditing("new")} className={primaryButton}>Add a listing</button>}
      />
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}
      {loading ? <LoadingBlock label="Loading your listings" /> : null}
      {data && !data.length ? <EmptyBlock title="No listings yet" text="Add your hotel, homestay or lodge so travellers can find it." /> : null}
      {data?.length ? (
        <ul className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
          {data.map((listing) => (
            <ListingRow key={listing._id} listing={listing} onEdit={() => setEditing(listing)} onChanged={reload} />
          ))}
        </ul>
      ) : null}
    </>
  );
}

function ListingRow({ listing, onEdit, onChanged }: { listing: ProviderListing; onEdit: () => void; onChanged: () => void }) {
  const [rooms, setRooms] = useState(String(listing.availableRooms ?? 0));
  const [saving, setSaving] = useState(false);
  const inputId = `rooms-${listing._id}`;
  const changed = rooms !== String(listing.availableRooms ?? 0);

  async function saveRooms(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\d+$/.test(rooms)) {
      toast.error("Enter a whole number of rooms");
      return;
    }
    setSaving(true);
    try {
      await updateProviderListing(listing._id, { availableRooms: Number(rooms) });
      toast.success("Available rooms updated");
      onChanged();
    } catch (saveError) {
      toast.error(saveError instanceof Error ? saveError.message : "Unable to update rooms");
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-bold">{listing.name}</h2>
          <StatusTag status={listing.status} />
        </div>
        <p className="mt-1 text-sm text-stone-600">{listing.propertyType}, {listing.address}</p>
        <p className="mt-1 text-sm text-stone-600">{formatNpr(listing.priceMin)} to {formatNpr(listing.priceMax || listing.priceMin)} a night</p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <form onSubmit={saveRooms} className="flex items-end gap-2">
          <label htmlFor={inputId} className="text-sm text-stone-600">
            Rooms free{listing.totalRooms ? ` (of ${listing.totalRooms})` : ""}
            <input id={inputId} inputMode="numeric" value={rooms} onChange={(event) => setRooms(event.target.value)} className="mt-1 block min-h-11 w-24 rounded-lg border border-stone-300 px-3 text-sm text-stone-950" />
          </label>
          <button type="submit" disabled={!changed || saving} className={secondaryButton}>{saving ? "Saving..." : "Update"}</button>
        </form>
        <button type="button" onClick={onEdit} className={secondaryButton}>Edit details</button>
        {listing.status === "PUBLISHED" ? <Link href={`/hotels/${listing._id}`} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-emerald-800 underline underline-offset-4">View page</Link> : null}
      </div>
    </li>
  );
}
