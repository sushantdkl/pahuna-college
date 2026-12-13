"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { getProviderInquiries, replyToProviderInquiry, type ProviderInquiry } from "@/lib/api/provider";
import { EmptyBlock, ErrorBlock, LoadingBlock, Pager, ProviderPageHeader, StatusFilter, StatusTag, formatDate, primaryButton } from "@/components/provider/provider-ui";
import { useProviderData } from "@/components/provider/use-provider-data";

export default function ProviderInquiriesPage() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const load = useCallback(() => getProviderInquiries({ page, status }), [page, status]);
  const { data, totalPages, loading, error, reload } = useProviderData(load);

  return (
    <>
      <ProviderPageHeader
        title="Inquiries"
        text="Answer questions travellers ask about your listings. They see your reply on their profile."
        action={<StatusFilter value={status} options={["NEW", "IN_PROGRESS", "RESPONDED", "CLOSED"]} onChange={(value) => { setStatus(value); setPage(1); }} />}
      />
      {error ? <ErrorBlock message={error} onRetry={reload} /> : null}
      {loading ? <LoadingBlock label="Loading inquiries" /> : null}
      {data && !data.length ? <EmptyBlock title={status ? "Nothing with this status" : "No inquiries yet"} text={status ? "Choose All to see every inquiry." : "Questions about your listings will appear here."} /> : null}
      {data?.length ? (
        <ul className="space-y-4">
          {data.map((item) => <InquiryItem key={item._id} item={item} onChanged={reload} />)}
        </ul>
      ) : null}
      <Pager page={page} totalPages={totalPages} onChange={setPage} />
    </>
  );
}

function InquiryItem({ item, onChanged }: { item: ProviderInquiry; onChanged: () => void }) {
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const id = `reply-${item._id}`;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!reply.trim()) {
      setError("Write a reply first");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await replyToProviderInquiry(item._id, reply.trim());
      toast.success("Reply sent");
      onChanged();
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : "Unable to send your reply");
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="rounded-lg border border-stone-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{item.title}</h2>
          <p className="text-sm text-stone-600">{item.travellerName} about {item.listing}, {formatDate(item.createdAt)}</p>
        </div>
        <StatusTag status={item.status} />
      </div>
      <p className="mt-4 whitespace-pre-line text-sm leading-6">{item.message}</p>
      {item.response ? (
        <div className="mt-4 rounded-lg bg-stone-50 p-4 text-sm">
          <p className="font-semibold">Your reply</p>
          <p className="mt-1 whitespace-pre-line leading-6 text-stone-700">{item.response}</p>
        </div>
      ) : null}
      {!item.response && item.status !== "CLOSED" ? (
        <form onSubmit={submit} className="mt-4">
          <label htmlFor={id} className="text-sm font-semibold">Your reply</label>
          <textarea id={id} rows={3} value={reply} onChange={(event) => { setReply(event.target.value); setError(""); }} aria-invalid={Boolean(error)} className="mt-1 block w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100" />
          {error ? <p role="alert" className="mt-1 text-sm text-red-700">{error}</p> : null}
          <button type="submit" disabled={saving} className={`mt-3 ${primaryButton}`}>{saving ? "Sending..." : "Send reply"}</button>
        </form>
      ) : null}
    </li>
  );
}
