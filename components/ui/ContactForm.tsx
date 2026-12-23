"use client";

import { useForm, ValidationError } from "@formspree/react";
import { sendGTMEvent } from "@next/third-parties/google";
import Button from "./Button";
import { useEffect } from "react";

const ContactForm = () => {
  const [state, handleSubmit] = useForm("myegoned");

  useEffect(() => {
    if (state.succeeded) {
      sendGTMEvent({
        event: "form_submission",
        form_name: "contact_us",
        lead_type: "general_inquiry",
      });
    }
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <div className="rounded-lg border border-border bg-card-surface p-5 sm:p-6">
        <h2 className="text-xl font-semibold">Request sent</h2>
        <p className="mt-3 text-sm leading-relaxed text-secondary-text">
          Thanks, I got your message. I&apos;ll read through the details and follow up soon.
        </p>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-card-surface p-5 sm:p-6"
    >
      <input type="hidden" name="_subject" value="Contact me today" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          Name
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            className="w-full rounded-lg border border-border bg-card-surface px-4 py-3 text-sm transition-colors outline-none placeholder:text-secondary-text/70 hover:border-border/80 focus:border-border"
          />
          <ValidationError
            field="name"
            errors={state.errors}
            className="block text-xs text-red-300"
          />
        </label>

        <label className="space-y-2 text-sm font-medium">
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="w-full rounded-lg border border-border bg-card-surface px-4 py-3 text-sm transition-colors outline-none placeholder:text-secondary-text/70 hover:border-border/80 focus:border-border"
          />
          <ValidationError
            field="email"
            errors={state.errors}
            className="block text-xs text-red-300"
          />
        </label>
      </div>

      <label className="mt-4 block space-y-2 text-sm font-medium">
        Tell me more
        <textarea
          required
          name="message"
          rows={5}
          placeholder="What are you working on?"
          className="w-full resize-none rounded-lg border border-border bg-card-surface px-4 py-3 text-sm leading-relaxed transition-colors outline-none placeholder:text-secondary-text/70 hover:border-border/80 focus:border-border"
        />
        <ValidationError
          field="message"
          errors={state.errors}
          className="block text-xs text-red-300"
        />
      </label>

      <input name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          disabled={state.submitting}
          className="w-full cursor-pointer sm:w-auto"
        >
          {state.submitting ? "Sending..." : "Send Message"}
        </Button>
        <ValidationError errors={state.errors} className="text-sm text-red-300" />
      </div>
    </form>
  );
};

export default ContactForm;
