"use client";
import posthog from "posthog-js";
import { ReactNode, useState } from "react";

interface CollapsingSectionProps {
  title: string;
  children: ReactNode;
  initiallyCollapsed?: boolean;
}

export default function CollapsingSection(props: CollapsingSectionProps) {
  const [isCollapsed, setIsCollapsed] = useState(
    props.initiallyCollapsed ?? true,
  );

  const handleToggle = () => {
    if (isCollapsed) {
      posthog.capture("content_section_expanded");
      posthog.logger.info("Content section expanded");
    }

    setIsCollapsed((collapsed) => !collapsed);
  };

  return (
    <div className="my-4 border-b-2 border-b-indigo-300 pb-2">
      <div>
        <h2 className="clickable" onClick={handleToggle}>
          {props.title}
          {isCollapsed ? (
            <i className="arrow up" />
          ) : (
            <i className="arrow down" />
          )}
        </h2>
        <div
          style={{
            display: isCollapsed ? "none" : "block",
          }}
        >
          {props.children}
        </div>
      </div>
    </div>
  );
}
