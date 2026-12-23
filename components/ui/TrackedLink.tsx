"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import type { ComponentPropsWithoutRef } from "react";

type Tracking =
  | {
      placement: "hero" | "footer";
      eventName: "github_click" | "linkedin_click" | "resume_download" | "schedule_call_click";
      project?: never;
    }
  | { placement: "projects"; eventName: "project_click" | "github_click"; project: string };

type Props = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick" | "onAuxClick"> &
  Tracking & { href: string };

export default function TrackedLink({ placement, eventName, project, href, ...props }: Props) {
  function track() {
    sendGTMEvent({
      event: eventName,
      link_location: placement,
      link_url: href,
      // Clear the previous project's name on subsequent non-project clicks.
      project_name: project ?? "",
    });
  }

  return (
    <a
      {...props}
      href={href}
      onClick={track}
      onAuxClick={(event) => {
        if (event.button === 1) track();
      }}
    />
  );
}
