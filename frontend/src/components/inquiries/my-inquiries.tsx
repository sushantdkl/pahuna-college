"use client";

import { useEffect, useState } from "react";
import { getMyInquiriesApi, type MyInquiry } from "@/lib/api/inquiries";

const labels: Record<MyInquiry["status"], string> = {
  NEW: "Sent",
  IN_PROGRESS: "Being checked",
  RESPONDED: "Answered",
  CLOSED: "Closed",
};

export function MyInquiries() {
  const [inquiries, setInquiries] = useState<MyInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getMyInquiriesApi()
      .then((response) => active && setInquiries(response.data || []))
      .catch((loadError: unknown) => active && setError(loadError instanceof Error ? loadError.message : "Unable to load inquiries"))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="inquiries" className="scroll-mt-24 rounded-[30px] border border-emerald-900/10 bg-white p-6 shadow-lg shadow-emerald-900/5">
      <h2 className="text-2xl font-black text-stone-950">My Inquiries</h2>
      {loading ? <p className="mt-5 text-sm font-semibold text-stone-500">Loading inquiries...</p> : null}
      {error ? <p role="alert" className="mt-5 rounded-lg bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</p> : null}
      {!loading && !error && !inquiries.length ? (
        <p className="mt-5 rounded-lg border border-dashed border-emerald-200 bg-emerald-50/50 p-5 text-sm leading-6 text-stone-600">
          No inquiries yet. When you ask about a stay or trip, the answer will appear here.
        </p>
      ) : null}
      <div className="mt-5 grid gap-3">
        {inquiries.map((inquiry) => (
          <article key={inquiry._id} className="rounded-lg border border-stone-200 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-black text-stone-950">{inquiry.title}</h3>
                {inquiry.hotelName ? <p className="mt-1 text-sm text-stone-500">{inquiry.hotelName}</p> : null}
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800">{labels[inquiry.status]}</span>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-stone-600">{inquiry.message}</p>
            {inquiry.response ? (
              <div className="mt-3 rounded-lg bg-emerald-50/60 p-3 text-sm leading-6 text-stone-700">
                <p className="font-bold text-stone-950">Reply</p>
                <p className="whitespace-pre-line">{inquiry.response}</p>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
