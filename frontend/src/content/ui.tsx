"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { uiAccountGroup } from "./groups/ui-account";
import type { uiCommonGroup } from "./groups/ui-common";
import type { uiShopGroup } from "./groups/ui-shop";
import type { Company } from "./server";

/**
 * Admin-edited interface text for client components.
 *
 * Server components call `getContent()` directly; client components cannot, so
 * the root layout loads the `ui:*` groups once and provides them here. Every
 * group is merged over its defaults on the server, so a field is never missing.
 */
export interface UiCopy {
  common: (typeof uiCommonGroup)["defaults"];
  shop: (typeof uiShopGroup)["defaults"];
  account: (typeof uiAccountGroup)["defaults"];
  /** Company details (Admin → Content → Company details), for invoices and the like. */
  company: Company;
}

const UiCopyContext = createContext<UiCopy | null>(null);

export function UiCopyProvider({ value, children }: { value: UiCopy; children: ReactNode }) {
  return <UiCopyContext.Provider value={value}>{children}</UiCopyContext.Provider>;
}

export function useUi(): UiCopy {
  const copy = useContext(UiCopyContext);
  if (!copy) throw new Error("useUi() must be used inside <UiCopyProvider>");
  return copy;
}
