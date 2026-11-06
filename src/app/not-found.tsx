import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChefHat,
  Mail,
  Phone,
  Rocket,
  Warehouse,
} from "lucide-react";
import { Button } from "@/components/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has moved.",
  // Override the root layout's "index, follow" so it doesn't contradict the
  // noindex Next.js injects on 404 responses.
  robots: { index: false, follow: true },
};

const popularPages = [
  {
    title: "Start a Food Business",
    desc: "Launch your food brand with kitchen access, mentorship, and support.",
    href: "/start-a-food-business",
    icon: Rocket,
  },
  {
    title: "Kitchen Membership",
    desc: "Licensed commissary space with tiers for every stage of your business.",
    href: "/kitchen-membership",
    icon: Warehouse,
  },
  {
    title: "Event Space",
    desc: "A 5,000 sq ft venue for chef-driven celebrations and brand activations.",
    href: "/events",
    icon: CalendarDays,
  },
  {
    title: "Chef Studio",
    desc: "Create content, host live dining experiences, and grow your audience.",
    href: "/chef-studio",
    icon: ChefHat,
  },
];

export default function NotFound() {
  return (
    <>
      {/* Hero, dark with warm brand glow */}
      <section className="relative bg-gray-950 overflow-hidden">
        <Image
          src="/Updated Images/culinary hall.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-linear-to-br from-primary/30 via-gray-950/80 to-gray-950" />
        <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-gray-950/40 to-transparent" />
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 right-0 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl"
        />

        <div className="relative z-10 px-6 sm:px-10 lg:px-16 xl:px-20 py-20 lg:py-28 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-[7rem] sm:text-[10rem] lg:text-[12rem] font-bold leading-none tracking-tighter bg-linear-to-b from-primary-bright to-primary-light bg-clip-text text-transparent select-none">
              404
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-bright">
              Page Not Found
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
              This page isn&apos;t on the menu.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-gray-300 max-w-xl mx-auto leading-relaxed">
              The link may be broken, or the page may have moved. Let&apos;s
              get you back to the kitchen.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/">Back to Home</Button>
              <Button href="/contact" variant="outline-light">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular pages, light section to separate from the dark footer */}
      <section className="py-20 px-6 sm:px-10 lg:px-16 xl:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              Popular Pages
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Maybe You Were Looking For
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularPages.map(({ title, desc, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col rounded-2xl bg-white border border-gray-200 p-6 hover:border-primary/30 hover:shadow-lg transition-[border-color,box-shadow] duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                  {desc}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-3 transition-[gap] duration-200">
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-gray-600">
            <span>Still can&apos;t find it?</span>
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
    </>
  );
}
