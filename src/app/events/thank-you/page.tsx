import type { Metadata } from "next";
import { CalendarDays, CircleCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/button";
import { formatEventDate } from "@/lib/event-date";
import { getAllEvents } from "@/lib/events-store";

export const metadata: Metadata = {
  title: "Thank You for Registering",
  description: "Your Newark Food Factory event registration has been received.",
  robots: { index: false, follow: true },
};

export default async function EventThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ event?: string | string[] }>;
}) {
  const { event: eventId } = await searchParams;
  const event =
    typeof eventId === "string"
      ? (await getAllEvents()).find(({ id }) => id === eventId)
      : undefined;

  return (
    <section className="bg-gray-50 px-6 sm:px-10 py-20 lg:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <CircleCheck className="mx-auto h-16 w-16 text-primary" aria-hidden="true" />
        <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
          Thank You for Registering!
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-600">
          We&apos;ve received your registration and look forward to seeing you.
        </p>

        {event && (
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 text-left">
            <h2 className="text-xl font-bold text-gray-900">{event.title}</h2>
            <ul className="mt-4 space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {formatEventDate(event.date, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </li>
              {event.time && (
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  {event.time}
                </li>
              )}
              {event.venue && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {event.venue}
                    {event.address && event.address !== event.venue && (
                      <span className="block text-sm text-gray-500">{event.address}</span>
                    )}
                  </span>
                </li>
              )}
            </ul>
          </div>
        )}

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/events#upcoming-events">See More Events</Button>
          <Button href="/" variant="outline">
            Back to Home
          </Button>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-gray-600">
          <span>Questions?</span>
          <a
            href="tel:+16095445569"
            className="inline-flex items-center gap-2 font-medium text-gray-900 hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            +1 609-544-5569
          </a>
          <a
            href="mailto:info@newarkfoodfactory.com"
            className="inline-flex items-center gap-2 font-medium text-gray-900 hover:text-primary transition-colors"
          >
            <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
            info@newarkfoodfactory.com
          </a>
        </div>
      </div>
    </section>
  );
}
