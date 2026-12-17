"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { GHL_ORIGIN, isGhlSubmission } from "@/lib/ghl";

export type FormModalVariant = "primary" | "outline" | "outline-light" | "white";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-colors cursor-pointer";

const variants: Record<FormModalVariant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  "outline-light":
    "border-2 border-white text-white hover:bg-white hover:text-gray-900",
  white: "bg-white text-gray-900 hover:bg-gray-100",
};

/** Blank space GHL renders above a survey's card, in px. */
const SURVEY_TOP_GAP = 30;

/** Lets GHL finish its own post-submit tracking before the form unloads, in ms. */
const THANK_YOU_DELAY = 1000;

export type GhlForm = {
  /** GHL embed type; surveys live under /widget/survey/. Defaults to "form". */
  kind?: "form" | "survey";
  id: string;
  name: string;
  /** Form: data-height from the embed code. Survey: starting height before form_embed.js resizes it. */
  height: number;
  /** Field values to fill in, keyed by each field's Query Key in GHL. Forms only. */
  prefill?: Record<string, string>;
};

export function FormModalButton({
  label,
  icon,
  variant = "outline",
  className = "",
  form,
  heading,
  description,
}: {
  label: string;
  icon?: ReactNode;
  variant?: FormModalVariant;
  className?: string;
  form: GhlForm;
  heading: string;
  description?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {icon}
        {label}
      </button>

      {open && (
        <FormModal
          form={form}
          heading={heading}
          description={description}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export function FormModal({
  form,
  heading,
  description,
  thankYouHref,
  onClose,
}: {
  form: GhlForm;
  heading: string;
  description?: string;
  /** Page to show once the form is submitted. Without it, GHL's own message stays up. */
  thankYouHref?: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (!thankYouHref) return;
    let timer: number | undefined;
    const onMessage = (e: MessageEvent) => {
      if (timer || !isGhlSubmission(e) || e.source !== iframeRef.current?.contentWindow) return;
      timer = window.setTimeout(() => router.push(thankYouHref), THANK_YOU_DELAY);
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timer);
    };
  }, [thankYouHref, router]);

  const iframeId = `inline-${form.id}-modal`;
  const prefillQuery = Object.entries(form.prefill ?? {})
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");

  return createPortal(
    <div
      className="fixed inset-0 flex items-start sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
      style={{ zIndex: 2147483647 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={heading}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="sticky top-3 float-right mr-3 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors shadow-sm"
          aria-label="Close form"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="p-4 sm:p-5 pt-3">
          <h2
            className={`text-2xl font-bold text-gray-900 ${description ? "mb-2" : "mb-4"}`}
          >
            {heading}
          </h2>
          {description && (
            <p className="text-gray-600 text-sm mb-4">{description}</p>
          )}
          {form.kind === "survey" ? (
            // The survey renders its own margins inside the iframe, which
            // CSS can't reach: bleed it over the modal padding and clip
            // the empty band GHL puts above the survey card.
            <div className="-mx-4 sm:-mx-5 overflow-hidden">
              <iframe
                src={`${GHL_ORIGIN}/widget/survey/${form.id}`}
                style={{
                  width: "100%",
                  minHeight: `${form.height}px`,
                  marginTop: `-${SURVEY_TOP_GAP}px`,
                  border: "none",
                }}
                scrolling="no"
                id={form.id}
                title={form.name}
                data-cookie-consent="true"
                data-cookie-consent-provider="auto"
              />
            </div>
          ) : (
            <iframe
              ref={iframeRef}
              src={`${GHL_ORIGIN}/widget/form/${form.id}${prefillQuery && `?${prefillQuery}`}`}
              style={{
                width: "100%",
                minHeight: `${form.height + 26}px`,
                border: "none",
                borderRadius: "8px",
              }}
              id={iframeId}
              data-layout="{'id':'INLINE'}"
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name={form.name}
              data-height={form.height}
              data-layout-iframe-id={iframeId}
              data-form-id={form.id}
              title={form.name}
            />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
