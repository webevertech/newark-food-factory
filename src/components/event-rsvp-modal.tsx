"use client";

import { FormModal } from "./form-modal-button";
import { formatEventDate } from "@/lib/event-date";
import type { PublicEvent } from "@/lib/events-store";

export function EventRsvpModal({
  event,
  onClose,
}: {
  event: PublicEvent;
  onClose: () => void;
}) {
  const when = formatEventDate(event.date, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <FormModal
      form={{
        id: "JLWRIL4on189edG06T6b",
        name: "Workshop Registration Form",
        height: 1468,
        // "workshop_selection" is the Query Key of the form's event field in GHL.
        prefill: { workshop_selection: event.title },
      }}
      heading={event.title}
      description={[when, event.time, event.venue].filter(Boolean).join(" · ")}
      thankYouHref={`/events/thank-you/?event=${encodeURIComponent(event.id)}`}
      onClose={onClose}
    />
  );
}
