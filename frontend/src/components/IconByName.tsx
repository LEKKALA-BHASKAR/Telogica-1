import type { ComponentType } from "react";
import * as Icons from "./Icons";

type IconComponent = ComponentType<{ className?: string }>;

/**
 * Icons chosen in the admin panel are stored by name ("Signal", "Factory"),
 * so content can pick any icon without the page importing it.
 */
const registry = Icons as unknown as Record<string, IconComponent>;

/** Every icon an editor can choose from, for the admin dropdown. */
export const iconNames = Object.keys(registry)
  .filter((name) => /^[A-Z]/.test(name) && typeof registry[name] === "function")
  .sort();

export function IconByName({
  name,
  className,
  fallback = "Sparkle",
}: {
  name: string | undefined;
  className?: string;
  fallback?: string;
}) {
  const Icon = (name && registry[name]) || registry[fallback];
  return Icon ? <Icon className={className} /> : null;
}
