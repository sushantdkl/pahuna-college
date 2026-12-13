"use client";

import { useCallback, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { getProviderReservations, updateProviderReservation, type ProviderReservation } from "@/lib/api/provider";
import { EmptyBlock, ErrorBlock, LoadingBlock, Pager, ProviderPageHeader, StatusFilter, StatusTag, formatDate, formatNpr, primaryButton, secondaryButton } from "@/components/provider/provider-ui";
import { useProviderData } from "@/components/provider/use-provider-data";

const statuses = ["PENDING", "CONFIRMED", "COMPLETED", "REJECTED", "CANCELLED"];

export default function ProviderReservationsPage() {
  const requested = useSearchParams().get("status") || "";
  const [status, setStatus] = useState(statuses.includes(requested) ? requested : "");
  const [page, setPage] = useState(1);
  const load = useCallback(() => getProviderReservations({ page, status }), [page, status]);
  const { data, totalPages, loading, error, reload } = useProviderData(load);

  return (
    <>
      <ProviderPageHeader
        title="Reservations"
        text="Confirm or decline each room request. The traveller sees your answer on their profile."
        action={<StatusFilter value={status} options={statuses} onChange={(value) => { setStatus(value); setPage(1); }} />}
      />
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}
      {loading ? <LoadingBlock label="Loading reservations" /> : null}
      {data && !data.length ? <EmptyBlock title={status ? "Nothing with this status" : "No reservations yet"} text={status ? "Choose All to see every reservation." : "Room requests for your listings will appear here."} /> : null}
      {data?.length ? (
        <ul className="space-y-4">
          {data.map((item) => <ReservationItem key={item._id} item={item} onChanged={reload} />)}
        </ul>
      ) : null}
      <Pager page={page} totalPages={totalPages} onChange={setPage} />
    </>
  );
}

const count = (value: number, noun: string) => `${value} ${noun}${value === 1 ? "" : "s"}`;

function ReservationItem({ item, onChanged }: { item: ProviderReservation; onChanged: () => void }) {
  const [saving, setSaving] = useState(false);
  const [declining, setDeclining] = useState(false);

  async function change(status: "CONFIRMED" | "REJECTED" | "COMPLETED", message: string) {
    setSaving(true);
    try {
      await updateProviderReservation(item._id, status);
      toast.success(message);
      onChanged();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update this reservation");
    } finally {
      setSaving(false);
      setDeclining(false);
    }
  }

  return (
    <li className="rounded-lg border border-stone-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{item.guestName}</h2>
          <p className="text-sm text-stone-600">{item.listing}, {item.room}</p>
        </div>
        <StatusTag status={item.status} />
      </div>
      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div><dt className="text-stone-600">Dates</dt><dd className="font-medium">{formatDate(item.checkIn)} to {formatDate(item.checkOut)}</dd></div>
        <div><dt className="text-stone-600">Guests and rooms</dt><dd className="font-medium">{count(item.adults + item.children, "guest")}, {count(item.numberOfRooms, "room")}</dd></div>
        <div><dt className="text-stone-600">Estimated total</dt><dd className="font-medium">{formatNpr(item.estimatedTotal)}</dd></div>
        <div><dt className="text-stone-600">Contact</dt><dd className="break-words font-medium">{item.phone}<br />{item.email}</dd></div>
      </dl>
      {item.specialRequests ? <p className="mt-4 rounded-lg bg-stone-50 p-3 text-sm text-stone-700">Request: {item.specialRequests}</p> : null}
      {item.status === "PENDING" ? (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {declining ? (
            <>
              <p className="text-sm font-medium">Decline this request? You cannot undo it.</p>
              <button type="button" disabled={saving} onClick={() => change("REJECTED", "Reservation declined")} className="min-h-11 rounded-lg bg-red-700 px-4 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-50">Yes, decline</button>
              <button type="button" disabled={saving} onClick={() => setDeclining(false)} className={secondaryButton}>Keep it</button>
            </>
          ) : (
            <>
              <button type="button" disabled={saving} onClick={() => change("CONFIRMED", "Reservation confirmed")} className={primaryButton}>{saving ? "Saving..." : "Confirm"}</button>
              <button type="button" disabled={saving} onClick={() => setDeclining(true)} className={secondaryButton}>Decline</button>
            </>
          )}
        </div>
      ) : null}
      {item.status === "CONFIRMED" ? (
        <button type="button" disabled={saving} onClick={() => change("COMPLETED", "Marked as completed")} className={`mt-5 ${secondaryButton}`}>Mark stay as completed</button>
      ) : null}
    </li>
  );
}
