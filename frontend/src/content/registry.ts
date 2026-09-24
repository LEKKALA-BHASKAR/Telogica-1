import type { ContentGroup } from "./types";
import { aboutGroup } from "./groups/about";
import { brandingGroup } from "./groups/branding";
import { bseGroup } from "./groups/bse";
import { investorSectionsGroup } from "./groups/investor-sections";
import { storeGroup } from "./groups/store";
import { capabilitiesGroup } from "./groups/capabilities";
import { clientsGroup } from "./groups/clients";
import { companyGroup } from "./groups/company";
import { contactGroup } from "./groups/contact";
import { formsPagesGroup } from "./groups/forms-pages";
import { homeGroup } from "./groups/home";
import { defenceGroup, railwayGroup, telecomGroup } from "./groups/industries";
import { investorsGroup } from "./groups/investors";
import { manufacturingGroup } from "./groups/manufacturing";
import { navigationGroup } from "./groups/navigation";
import { notFoundGroup } from "./groups/not-found";
import { privacyGroup } from "./groups/privacy";
import { productDetailGroup } from "./groups/product-detail";
import { productsPageGroup } from "./groups/products-page";
import { solutionsGroup } from "./groups/solutions";
import { termsGroup } from "./groups/terms";
import { uiAccountGroup } from "./groups/ui-account";
import { uiCommonGroup } from "./groups/ui-common";
import { uiShopGroup } from "./groups/ui-shop";

/**
 * Every admin-editable group, in the order the admin index lists them within
 * each section. Adding a group here is all it takes to give it an editor.
 */
export const contentGroups = [
  // Site
  companyGroup,
  brandingGroup,
  navigationGroup,
  storeGroup,
  // Pages
  homeGroup,
  aboutGroup,
  productsPageGroup,
  productDetailGroup,
  manufacturingGroup,
  capabilitiesGroup,
  clientsGroup,
  contactGroup,
  formsPagesGroup,
  notFoundGroup,
  // Industries
  solutionsGroup,
  telecomGroup,
  railwayGroup,
  defenceGroup,
  // Investors
  investorsGroup,
  investorSectionsGroup,
  bseGroup,
  // Shop & account
  uiCommonGroup,
  uiShopGroup,
  uiAccountGroup,
  // Legal
  privacyGroup,
  termsGroup,
] as unknown as ContentGroup[];

export const groupByKey = (key: string) => contentGroups.find((g) => g.key === key) ?? null;
