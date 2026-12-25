export const site = {
  name: "The Email Specification",
  shortName: "Email Spec",
  url: "https://specification.email",
  description:
    "Email standards for reliable delivery, authentication, accessible content, privacy, and rendering across clients.",
  tagline: "What a good email does, regardless of the platform that sends it.",
  repo: "https://github.com/jdevalk/specification.email",
  author: { name: "Joost de Valk", url: "https://joost.blog" },
  themeColor: "#6d28d9",
  themeColorDark: "#100d16",
  mcp: {
    endpoint: "https://mcp.specification.email/mcp",
    landing: "https://mcp.specification.email/",
  },
} as const;

import categoriesData from "~/data/categories.json";

export const categories = categoriesData;

export type CategorySlug = string;
export const categoryFor = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const statusLabel: Record<string, string> = {
  required: "Required",
  recommended: "Recommended",
  optional: "Optional",
  avoid: "Avoid",
};

export const consideredReasonLabel: Record<string, string> = {
  "too-early": "Too early",
  "out-of-scope": "Out of scope",
  "too-narrow": "Too narrow",
};

// Shown as the intro under each group heading on /considered/.
export const consideredReasonBlurb: Record<string, string> = {
  "too-early":
    "Promising, but adoption, client support, or standardisation is not yet strong enough for a recommendation.",
  "out-of-scope": "Addresses a concern outside what this specification covers.",
  "too-narrow":
    "Depends on particular providers, or serves a specialised use rather than email in general.",
};

export const consideredReasonOrder = ["too-early", "out-of-scope", "too-narrow"] as const;
