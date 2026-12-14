"use client";

import { useEffect, useState } from "react";
import { PhoneIcon } from "@/components/icons";
import { trackEvent } from "@/lib/analytics";
import { BOOKING_SCRIPT_URL, BOOKING_URL } from "@/lib/booking";
import { site } from "@/lib/site";

type BookingWindow = Window & { HCPWidget?: { openModal: () => void } };

// Every booking link on the site, so individual buttons need no extra wiring.
const BOOKING_LINKS = 'a[href="/book"], a[href^="https://book.housecallpro.com/book/"]';

let loading: Promise<void> | null = null;

// Housecall Pro's scheduler only renders when opened through their own script.
function loadScheduler() {
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      loading = null;
      script.remove();
      reject(new Error("Booking script did not load"));
    };
    const timer = window.setTimeout(fail, 6000);
    script.src = BOOKING_SCRIPT_URL;
    script.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      fail();
    };
    document.body.appendChild(script);
  });
  return loading;
}

export default function BookingPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    async function openScheduler() {
      try {
        await loadScheduler();
        const widget = (window as BookingWindow).HCPWidget;
        if (!widget) throw new Error("Booking widget unavailable");
        widget.openModal();
        setOpen(true);
      } catch {
        // If the popup is blocked or down, go straight to the booking page.
        window.location.href = BOOKING_URL;
      }
    }

    function handleClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element) || !e.target.closest(BOOKING_LINKS)) return;
      // Capture phase: cancels the page change before the link handles the click.
      e.preventDefault();
      openScheduler();
    }

    function handleMessage(e: MessageEvent) {
      if (e.data === "hcp:close") setOpen(false);
    }

    document.addEventListener("click", handleClick, true);
    window.addEventListener("message", handleMessage);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  if (!open) return null;

  return (
    <a
      href={site.phoneHref}
      onClick={() => trackEvent("call_click", { location: "booking_popup" })}
      className="fixed inset-x-0 bottom-0 z-[2147483647] flex h-14 items-center justify-center gap-2 bg-rose text-sm font-bold uppercase tracking-wide text-ink"
    >
      <PhoneIcon className="h-5 w-5" />
      Or call {site.phone}
    </a>
  );
}
