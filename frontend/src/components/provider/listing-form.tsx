"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { createProviderListing, updateProviderListing, type ProviderListing, type ProviderListingInput } from "@/lib/api/provider";
import { providerListingSchema } from "@/schemas/provider-listing.schema";
import { primaryButton, secondaryButton } from "./provider-ui";

const propertyTypes = ["Hotel", "Resort", "Guest House", "Lodge", "Homestay", "Inn"];
const inputClass = "mt-1 block min-h-11 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-950 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100";

export function ListingForm({ listing, onCancel, onSaved }: { listing: ProviderListing | null; onCancel: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    name: listing?.name || "",
    propertyType: listing?.propertyType || "Homestay",
    address: listing?.address || "",
    district: listing?.district || "Surkhet",
    contactPhone: listing?.contactPhone || "",
    priceMin: String(listing?.priceMin ?? ""),
    priceMax: String(listing?.priceMax ?? ""),
    totalRooms: String(listing?.totalRooms ?? ""),
    availableRooms: String(listing?.availableRooms ?? ""),
    amenities: listing?.amenities.join(", ") || "",
    description: listing?.description || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  type Key = keyof typeof form;
  const bind = (key: Key) => ({
    id: key,
    value: form[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [key]: event.target.value })),
    className: inputClass,
  });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setSaveError("");
    const parsed = providerListingSchema.safeParse({
      ...form,
      amenities: form.amenities.split(",").map((item) => item.trim()).filter(Boolean),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      document.getElementById(String(parsed.error.issues[0]?.path[0]))?.focus();
      return;
    }
    const input = parsed.data as ProviderListingInput;
    setErrors({});
    setSaving(true);
    try {
      if (listing) await updateProviderListing(listing._id, input);
      else await createProviderListing(input);
      toast.success(listing ? "Listing updated" : "Listing sent for approval");
      onSaved();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Unable to save this listing");
    } finally {
      setSaving(false);
    }
  }

  const field = (key: Key, label: string, control: ReactNode, hint?: string) => (
    <div>
      <label htmlFor={key} className="text-sm font-semibold text-stone-800">{label}</label>
      {control}
      {hint ? <p className="mt-1 text-xs text-stone-600">{hint}</p> : null}
      {errors[key] ? <p id={`${key}-error`} className="mt-1 text-sm text-red-700">{errors[key]}</p> : null}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-6 rounded-lg border border-stone-200 bg-white p-5 sm:p-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{listing ? `Edit ${listing.name}` : "Add a listing"}</h1>
        <p className="mt-1 text-sm text-stone-600">
          {listing?.status === "PUBLISHED" ? "Changes show on the public page as soon as you save." : "An admin checks new listings before travellers can see them."}
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", <input {...bind("name")} />)}
        {field("propertyType", "Type", <select {...bind("propertyType")}>{Array.from(new Set([form.propertyType, ...propertyTypes])).map((type) => <option key={type}>{type}</option>)}</select>)}
        {field("address", "Address", <input {...bind("address")} placeholder="Birendranagar-6, Surkhet" />)}
        {field("district", "District", <input {...bind("district")} />)}
        {field("contactPhone", "Contact phone", <input {...bind("contactPhone")} type="tel" />)}
        {field("amenities", "Amenities", <input {...bind("amenities")} placeholder="Wi-Fi, Parking, Meals" />, "Separate each one with a comma")}
        {field("priceMin", "Lowest price a night (NPR)", <input {...bind("priceMin")} inputMode="numeric" />)}
        {field("priceMax", "Highest price a night (NPR)", <input {...bind("priceMax")} inputMode="numeric" />)}
        {field("totalRooms", "Total rooms", <input {...bind("totalRooms")} inputMode="numeric" />)}
        {field("availableRooms", "Rooms free now", <input {...bind("availableRooms")} inputMode="numeric" />)}
        <div className="sm:col-span-2">{field("description", "Description", <textarea {...bind("description")} rows={5} />)}</div>
      </div>
      {saveError ? <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{saveError}</p> : null}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className={secondaryButton}>Cancel</button>
        <button type="submit" disabled={saving} className={primaryButton}>{saving ? "Saving..." : listing ? "Save changes" : "Send for approval"}</button>
      </div>
    </form>
  );
}
