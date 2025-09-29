import React from "react";

// Simple render-only ContentBlock component to avoid invalid element errors.
// Props: area, value, user, tag (default 'div'), className, and any other HTML props.
export default function ContentBlock({ area, value, user, tag = "div", className, ...rest }) {
  const Tag = tag || "div";
  return (
    <Tag className={className} {...rest}>
      {value}
    </Tag>
  );
}