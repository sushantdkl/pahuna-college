"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { areaFor, areaGuides, hasSeenWelcome, markWelcomeSeen, placeNote, type TourArea, type TourStep } from "@/lib/first-visit";

const onScreen = (target: string) =>
  [...document.querySelectorAll<HTMLElement>(target)].find((element) => element.getClientRects().length > 0);

const layer = "fixed inset-0 z-[130]";
const closeButton =
  "absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-stone-600 hover:bg-stone-100 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-emerald-700";

export function FirstVisitGuide() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const signedIn = Boolean(user);
  const [area, setArea] = useState<TourArea | null>(null);
  const [steps, setSteps] = useState<TourStep[] | null>(null);

  useEffect(() => {
    if (loading) return;
    const timer = window.setTimeout(() => {
      const replay = new URLSearchParams(window.location.search).get("tour") === "1";
      const next = areaFor(pathname, user?.role, replay);
      if (!next || (!replay && hasSeenWelcome(next, signedIn))) return;
      if (replay) window.history.replaceState(window.history.state, "", pathname);
      setSteps(null);
      setArea(next);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [loading, pathname, signedIn, user?.role]);

  const close = useCallback(() => {
    if (area) markWelcomeSeen(area);
    setArea(null);
    setSteps(null);
  }, [area]);

  if (!area) return null;
  const guide = areaGuides[area];

  if (steps) return <Tour area={area} steps={steps} onClose={close} />;

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && close()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className={`${layer} bg-emerald-950/60 duration-300 animate-in fade-in-0 motion-reduce:animate-none`} />
        <DialogPrimitive.Content onCloseAutoFocus={(event) => event.preventDefault()} className="fixed left-1/2 top-1/2 z-[130] grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-[#faf7f0] shadow-2xl duration-300 animate-in fade-in-0 focus:outline-none motion-reduce:animate-none md:grid-cols-[0.8fr_1fr]">
          <div className="relative h-32 sm:h-44 md:h-auto">
            <Image src="/images/karnali/phoksundo-lake-3.jpg" alt="Two yaks beside Phoksundo Lake in Dolpa, Karnali" fill sizes="(max-width: 768px) 100vw, 380px" className="object-cover" priority />
          </div>
          <div className="p-6 sm:p-9">
            <Image src="/logo/pahuna-logo-clean.svg" alt="" width={788} height={422} className="h-12 w-auto" />
            <DialogPrimitive.Title className="mt-5 text-3xl leading-tight text-emerald-900 sm:text-4xl">{guide.title}</DialogPrimitive.Title>
            {area === "visitor" ? <p lang="ne" className="mt-1 text-base text-stone-600">पाहुनालाई स्वागत छ</p> : null}
            <DialogPrimitive.Description className="mt-3 leading-7 text-stone-700">{guide.intro}</DialogPrimitive.Description>
            <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
              {guide.points.map((point) => (
                <div key={point.title} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5 text-sm leading-6">
                  <dt className="font-semibold text-emerald-900">{point.title}</dt>
                  <dd className="text-stone-700">{point.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button
                className="h-11"
                onClick={() => {
                  markWelcomeSeen(area);
                  setSteps(guide.steps.filter((step) => onScreen(step.target)));
                }}
              >
                Show me around
              </Button>
              <Button variant="outline" className="h-11" onClick={close}>
                Skip for now
              </Button>
            </div>
            <p className="mt-4 text-sm leading-6 text-stone-600">
              Takes less than a minute. You can also read the{" "}
              <Link href={`/guide#${area}`} onClick={close} className="font-semibold text-emerald-800 underline underline-offset-4">
                user manual
              </Link>
              .
            </p>
          </div>
          <DialogPrimitive.Close className={`${closeButton} bg-[#faf7f0]`} aria-label="Close">
            <X className="h-5 w-5" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function Tour({ area, steps, onClose }: { area: TourArea; steps: TourStep[]; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [light, setLight] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const note = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const step = steps[index]; // undefined on the closing note
  const total = steps.length;

  useLayoutEffect(() => {
    const place = () => {
      const size = note.current?.getBoundingClientRect();
      if (!size) return;
      const view = { width: window.innerWidth, height: window.innerHeight };
      const element = step ? onScreen(step.target) : undefined;
      if (!element) {
        setLight(null);
        setPosition({ left: (view.width - size.width) / 2, top: (view.height - size.height) / 2 });
        return;
      }
      element.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
      const box = element.getBoundingClientRect();
      const pad = 6;
      const around = { top: box.top - pad, left: box.left - pad, width: box.width + pad * 2, height: box.height + pad * 2 };
      setLight(around);
      setPosition(placeNote(around, size, view));
    };
    const frame = window.requestAnimationFrame(place);
    window.addEventListener("resize", place);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [step]);

  const go = (to: number) => {
    setIndex(Math.max(0, Math.min(to, total)));
    next.current?.focus();
  };

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <div aria-hidden="true" className={`${layer} ${light ? "" : "bg-emerald-950/60"}`}>
          {light ? (
            <div
              className="absolute rounded-lg ring-2 ring-white transition-all duration-300 ease-out motion-reduce:transition-none"
              style={{ ...light, boxShadow: "0 0 0 2px #fff, 0 0 0 200vmax rgb(2 44 34 / 0.62)" }}
            />
          ) : null}
        </div>
        <DialogPrimitive.Content
          ref={note}
          onInteractOutside={(event) => event.preventDefault()}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            next.current?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" && step) go(index + 1);
            if (event.key === "ArrowLeft") go(index - 1);
          }}
          style={position ?? { top: 0, left: 0, opacity: 0 }}
          className="fixed z-[131] w-[min(21rem,calc(100vw-1.5rem))] rounded-xl bg-white p-5 text-stone-950 shadow-2xl transition-[top,left] duration-300 ease-out focus:outline-none motion-reduce:transition-none"
        >
          <div aria-live="polite" className="pr-9">
            <p className="text-sm text-stone-600">{step ? `${index + 1} of ${total}` : "Done"}</p>
            <DialogPrimitive.Title className="mt-1 text-xl leading-snug text-emerald-900">{step ? step.title : "You are ready to go"}</DialogPrimitive.Title>
            <DialogPrimitive.Description className="mt-2 text-sm leading-6 text-stone-700">
              {step ? step.text : "The user manual explains every task step by step. Open it any time from Help."}
            </DialogPrimitive.Description>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            {step ? (
              <Button type="button" variant="ghost" className="h-11 px-3" onClick={onClose}>
                Skip
              </Button>
            ) : (
              <Button asChild variant="outline" className="h-11">
                <Link href={`/guide#${area}`} onClick={onClose}>User manual</Link>
              </Button>
            )}
            <div className="flex gap-2">
              {index > 0 && step ? (
                <Button type="button" variant="outline" className="h-11" onClick={() => go(index - 1)}>
                  Back
                </Button>
              ) : null}
              <Button ref={next} type="button" className="h-11" onClick={() => (step ? go(index + 1) : onClose())}>
                {step ? "Next" : "Start exploring"}
              </Button>
            </div>
          </div>
          <DialogPrimitive.Close className={closeButton} aria-label="Close the tour">
            <X className="h-4 w-4" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
