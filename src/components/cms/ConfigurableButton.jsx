import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ConfigurableButton({ button }) {
  if (!button || button.is_visible === false) return null;
  const label = button.label || "Button";
  const pageName = button.page_name || "";
  const url = button.url || "";
  const fontSize = button.font_size ? `${button.font_size}px` : undefined;
  const className = button.class_name || "rounded-none pixel-font";
  const variant = button.variant || "default";
  const size = button.size || "lg";

  const Btn = (
    <Button className={className} variant={variant} size={size} style={{ fontSize }}>
      {label}
    </Button>
  );

  if (pageName) return <Link to={createPageUrl(pageName)}>{Btn}</Link>;
  if (url) return <a href={url} target="_blank" rel="noopener noreferrer">{Btn}</a>;
  return Btn;
}