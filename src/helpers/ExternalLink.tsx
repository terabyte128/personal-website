"use client";

import posthog from "posthog-js";
import { HTMLProps, MouseEvent } from "react";

export const ExternalLink = ({
  children,
  href,
  onClick,
  ...props
}: HTMLProps<HTMLAnchorElement>) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    const destinationDomain =
      typeof href === "string" ? new URL(href).hostname : undefined;

    posthog.capture("external_link_clicked", {
      destination_domain: destinationDomain,
    });
    posthog.logger.info("External link opened", {
      destination_domain: destinationDomain,
    });
  };

  return (
    <a
      {...props}
      href={href}
      onClick={handleClick}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  );
};
