// @ts-nocheck
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/AuthContext";
import { createInquiryApi } from "@/lib/api/inquiries";
import { cn } from "@/lib/utils";
import {
  clearInquiryDraft,
  inquiryErrorOrder,
  readInquiryDraft,
  saveInquiryDraft,
  submissionErrorMessage,
  todayIso,
  validateInquiry,
  type InquiryFieldErrors,
} from "@/lib/inquiry-form";

const SUCCESS_MESSAGE =
  "Your inquiry has been sent to Pahuna. Our team will confirm availability, route, and final cost before booking.";

const INTEREST_OPTIONS = [
  "Culture",
  "Nature",
  "Religious",
  "Food",
  "Adventure",
  "Family",
  "Photography",
  "Hidden places",
];

export type InquiryLeadType =
  | "TRIP_PLAN"
  | "STAY_INQUIRY"
  | "SERVICE_INQUIRY"
  | "DESTINATION_INQUIRY"
  | "ITINERARY_INQUIRY"
  | "TRAINING"
  | "CONSULTING";

interface InquiryCollectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  leadType: InquiryLeadType;
  sourcePage?: string;
  leadSource?: string;
  selectedDestination?: string;
  selectedStay?: string;
  selectedItinerary?: string;
  selectedService?: string;
  generatedPlanJson?: unknown;
  defaultBudgetRange?: string;
  defaultTravelersCount?: number;
  defaultInterests?: string[];
}

const LEAD_LABELS: Record<InquiryLeadType, string> = {
  TRIP_PLAN: "Trip plan",
  STAY_INQUIRY: "Stay",
  SERVICE_INQUIRY: "Local service",
  DESTINATION_INQUIRY: "Destination",
  ITINERARY_INQUIRY: "Itinerary",
  TRAINING: "Training",
  CONSULTING: "Consulting",
};

const FIELD_IDS: Record<keyof InquiryFieldErrors, string> = {
  fullName: "lead-full-name",
  phone: "lead-phone",
  email: "lead-email",
  travelDate: "lead-date",
  travelersCount: "lead-travelers",
  consentToContact: "lead-consent",
};

function Required() {
  return <span className="text-destructive" aria-hidden="true">*</span>;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={`${id}-error`} className="text-sm text-destructive">{message}</p>;
}

type SubmissionState = "idle" | "submitting" | "sent";

function toInquiryType(leadType: InquiryLeadType) {
  if (leadType === "STAY_INQUIRY") return "HOTEL";
  if (leadType === "TRIP_PLAN") return "TRAVEL_SUPPORT";
  if (leadType === "ITINERARY_INQUIRY") return "TRAVEL_SUPPORT";
  if (leadType === "DESTINATION_INQUIRY") return "GENERAL";
  return "GENERAL";
}

export function InquiryCollector({
  open,
  onOpenChange,
  leadType,
  sourcePage,
  leadSource,
  selectedDestination,
  selectedStay,
  selectedItinerary,
  selectedService,
  generatedPlanJson,
  defaultBudgetRange,
  defaultTravelersCount = 2,
  defaultInterests = [],
}: InquiryCollectorProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const normalizedInterests = useMemo(
    () =>
      defaultInterests
        .map((interest) => interest.charAt(0).toUpperCase() + interest.slice(1))
        .filter(Boolean),
    [defaultInterests],
  );

  const [state, setState] = useState<SubmissionState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<InquiryFieldErrors>({});
  const [restored, setRestored] = useState(false);
  const ready = useRef(false);
  const emptyForm = {
    fullName: "",
    phone: "",
    email: "",
    preferredContactMethod: "WHATSAPP",
    travelDate: "",
    flexibleDate: true,
    travelersCount: String(defaultTravelersCount),
    roomsCount: "",
    budgetRange: defaultBudgetRange ?? "",
    specialRequests: "",
    consentToContact: false,
  };
  const [form, setForm] = useState(emptyForm);
  const [interests, setInterests] = useState<string[]>(normalizedInterests);

  const selectedLabel =
    selectedDestination ||
    selectedStay ||
    selectedItinerary ||
    selectedService ||
    "your Karnali inquiry";

  // Answers survive closing the window or being sent to log in. They stay in this browser tab only.
  useEffect(() => {
    if (!open) {
      ready.current = false;
      return;
    }
    const draft = readInquiryDraft();
    if (draft) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the draft exists only in the browser
      setForm((prev) => ({ ...prev, ...draft.form, consentToContact: false }));
      if (draft.interests.length) setInterests(draft.interests);
    }
    setRestored(Boolean(draft));
    setState("idle");
    setError(null);
    setFieldErrors({});
    ready.current = true;
  }, [open]);

  const changed = (nextForm: typeof form, nextInterests: string[]) => {
    if (ready.current) saveInquiryDraft({ form: nextForm, interests: nextInterests });
  };

  const update = (key: keyof typeof form, value: string | boolean) => {
    const next = { ...form, [key]: value };
    setForm(next);
    changed(next, interests);
    // once a message is on screen, keep it in step with what is typed
    if (Object.keys(fieldErrors).length) {
      const latest = validateInquiry(next);
      setFieldErrors((current) =>
        Object.fromEntries(Object.keys(current).filter((k) => latest[k]).map((k) => [k, latest[k]])),
      );
    }
  };

  const checkField = (key: keyof InquiryFieldErrors) => {
    const message = validateInquiry(form)[key];
    // leaving an empty field is fine until the visitor presses Send
    if (message && String(form[key]).trim()) setFieldErrors((current) => ({ ...current, [key]: message }));
  };

  const startAgain = () => {
    clearInquiryDraft();
    setForm(emptyForm);
    setInterests(normalizedInterests);
    setFieldErrors({});
    setError(null);
    setRestored(false);
  };

  const errorProps = (key: keyof InquiryFieldErrors) => ({
    "aria-invalid": Boolean(fieldErrors[key]),
    "aria-describedby": fieldErrors[key] ? `${FIELD_IDS[key]}-error` : undefined,
    onBlur: () => checkField(key),
  });

  const toggleInterest = (interest: string) => {
    const next = interests.includes(interest)
      ? interests.filter((item) => item !== interest)
      : [...interests, interest];
    setInterests(next);
    changed(form, next);
  };

  const submit = async () => {
    setError(null);

    const problems = validateInquiry(form);
    setFieldErrors(problems);
    const first = inquiryErrorOrder.find((key) => problems[key]);
    if (first) {
      document.getElementById(FIELD_IDS[first])?.focus();
      return;
    }

    if (!isAuthenticated) {
      toast.info("Log in to send your inquiry. Your answers are kept.");
      router.push(`/login?redirect=${encodeURIComponent(sourcePage || window.location.pathname)}`);
      return;
    }

    setState("submitting");

    try {
      const title = `Inquiry for ${selectedLabel}`;
      const details = [
        form.fullName ? `Name: ${form.fullName}` : null,
        form.phone ? `Phone: ${form.phone}` : null,
        form.email ? `Email: ${form.email}` : null,
        `Preferred contact: ${form.preferredContactMethod}`,
        form.travelDate ? `Travel date: ${form.travelDate}` : null,
        form.flexibleDate ? "Date flexible: yes" : "Date flexible: no",
        form.travelersCount ? `Travelers: ${Number(form.travelersCount)}` : null,
        form.roomsCount ? `Rooms: ${Number(form.roomsCount)}` : null,
        form.budgetRange ? `Budget: ${form.budgetRange}` : null,
        interests.length ? `Interests: ${interests.join(", ")}` : null,
        sourcePage ? `Source page: ${sourcePage}` : null,
        leadSource ? `Lead source: ${leadSource}` : null,
        selectedDestination ? `Destination: ${selectedDestination}` : null,
        selectedStay ? `Stay: ${selectedStay}` : null,
        selectedItinerary ? `Itinerary: ${selectedItinerary}` : null,
        selectedService ? `Service: ${selectedService}` : null,
        form.specialRequests ? `Requests: ${form.specialRequests}` : null,
        generatedPlanJson ? `Generated plan: ${JSON.stringify(generatedPlanJson)}` : null,
      ].filter(Boolean).join("\n");

      await createInquiryApi({
        title,
        hotelName: selectedStay,
        inquiryType: toInquiryType(leadType),
        message: details || title,
      });

      clearInquiryDraft();
      setState("sent");
      toast.success(SUCCESS_MESSAGE);
    } catch (submissionError) {
      console.error(
        "Inquiry submission failed",
        submissionError instanceof Error ? submissionError.message : submissionError,
      );
      setError(submissionErrorMessage(submissionError));
      setState("idle");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-lg border-emerald-100 bg-amber-50/95 p-0 shadow-2xl sm:max-w-2xl">
        <div className="bg-card p-6 sm:p-8">
          <DialogHeader>
            <div className="mb-2 flex flex-wrap gap-2">
              <Badge className="bg-primary text-primary-foreground">Pahuna Inquiry</Badge>
              <Badge variant="outline">{LEAD_LABELS[leadType] ?? "Inquiry"}</Badge>
            </div>
            <DialogTitle className="text-2xl">Send Inquiry</DialogTitle>
            <DialogDescription>
              Share a few details for {selectedLabel.replace(/ \([a-z0-9-]+\)$/, "")}. Pahuna will verify
              availability, route, and final cost before confirmation.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          {state === "sent" ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
              <p className="font-semibold">{SUCCESS_MESSAGE}</p>
              <p className="mt-2 text-emerald-900/80">
                You can read the answer on your profile, under My inquiries.{" "}
                Submitting this form does not confirm booking. Pahuna will verify
                availability, route, and final cost before confirmation.
              </p>
              <Button className="mt-5" onClick={() => onOpenChange(false)}>
                Close
              </Button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <p>
                  Fields marked <Required /> are needed.
                  {restored && " We kept the answers you typed earlier."}
                </p>
                {restored && (
                  <Button type="button" variant="ghost" size="sm" onClick={startAgain}>
                    Start again
                  </Button>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="lead-full-name">Full name <Required /></Label>
                  <Input
                    id="lead-full-name"
                    value={form.fullName}
                    onChange={(event) => update("fullName", event.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-required="true"
                    {...errorProps("fullName")}
                  />
                  <FieldError id="lead-full-name" message={fieldErrors.fullName} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-phone">
                    Phone number {form.preferredContactMethod === "EMAIL" ? "(optional)" : <Required />}
                  </Label>
                  <Input
                    id="lead-phone"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    type="tel"
                    placeholder="+977 98XXXXXXXX"
                    autoComplete="tel"
                    aria-required={form.preferredContactMethod !== "EMAIL"}
                    {...errorProps("phone")}
                  />
                  <FieldError id="lead-phone" message={fieldErrors.phone} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-email">
                    Email {form.preferredContactMethod === "EMAIL" ? <Required /> : "(optional)"}
                  </Label>
                  <Input
                    id="lead-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-required={form.preferredContactMethod === "EMAIL"}
                    {...errorProps("email")}
                  />
                  <FieldError id="lead-email" message={fieldErrors.email} />
                </div>
                <div className="space-y-2">
                  <Label>Preferred contact method</Label>
                  <Select
                    value={form.preferredContactMethod}
                    onValueChange={(value) => update("preferredContactMethod", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choose contact method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PHONE">Phone</SelectItem>
                      <SelectItem value="WHATSAPP">WhatsApp</SelectItem>
                      <SelectItem value="EMAIL">Email</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-date">Travel date (optional)</Label>
                  <Input
                    id="lead-date"
                    type="date"
                    min={todayIso()}
                    value={form.travelDate}
                    onChange={(event) => update("travelDate", event.target.value)}
                    {...errorProps("travelDate")}
                  />
                  <FieldError id="lead-date" message={fieldErrors.travelDate} />
                </div>
                <div className="flex items-center gap-3 rounded-lg border bg-background px-4 py-3">
                  <input
                    id="lead-flexible-date"
                    type="checkbox"
                    checked={form.flexibleDate}
                    onChange={(event) => update("flexibleDate", event.target.checked)}
                    className="h-4 w-4 rounded border-primary text-primary"
                  />
                  <Label htmlFor="lead-flexible-date" className="text-sm">
                    My travel date is flexible
                  </Label>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-travelers">Number of travellers <Required /></Label>
                  <Input
                    id="lead-travelers"
                    type="number"
                    min={1}
                    max={50}
                    value={form.travelersCount}
                    onChange={(event) => update("travelersCount", event.target.value)}
                    aria-required="true"
                    {...errorProps("travelersCount")}
                  />
                  <FieldError id="lead-travelers" message={fieldErrors.travelersCount} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lead-rooms">Number of rooms (optional)</Label>
                  <Input
                    id="lead-rooms"
                    type="number"
                    min={1}
                    max={20}
                    value={form.roomsCount}
                    onChange={(event) => update("roomsCount", event.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lead-budget">Budget range</Label>
                <Input
                  id="lead-budget"
                  value={form.budgetRange}
                  onChange={(event) => update("budgetRange", event.target.value)}
                  placeholder="Example: NPR 20,000 - 35,000"
                />
              </div>

              <div className="space-y-3">
                <Label>Interests</Label>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      aria-pressed={interests.includes(interest)}
                      onClick={() => toggleInterest(interest)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition-colors",
                        interests.includes(interest)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40",
                      )}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lead-requests">Special requests</Label>
                <Textarea
                  id="lead-requests"
                  value={form.specialRequests}
                  onChange={(event) => update("specialRequests", event.target.value)}
                  placeholder="Dates, preferred stay, route questions, accessibility needs, or anything Pahuna should verify."
                  className="min-h-24"
                />
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                <p>
                  Submitting this form does not confirm booking. Pahuna will verify
                  availability, route, and final cost before confirmation.
                </p>
                <p className="mt-2">
                  Routes, fares, flights, and availability may change due to weather,
                  season, road condition, and operator schedule.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-lg border bg-background px-4 py-3">
                <input
                  id="lead-consent"
                  type="checkbox"
                  checked={form.consentToContact}
                  onChange={(event) => update("consentToContact", event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-primary text-primary"
                  aria-required="true"
                  aria-invalid={Boolean(fieldErrors.consentToContact)}
                  aria-describedby={fieldErrors.consentToContact ? "lead-consent-error" : undefined}
                />
                <div className="space-y-1">
                  <Label htmlFor="lead-consent" className="text-sm leading-relaxed">
                    I agree that Pahuna may contact me about this inquiry. <Required />
                  </Label>
                  <FieldError id="lead-consent" message={fieldErrors.consentToContact} />
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                className="w-full sm:w-auto"
                onClick={submit}
                disabled={state === "submitting"}
              >
                {state === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending inquiry...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Inquiry
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                disabled={state === "submitting"}
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

