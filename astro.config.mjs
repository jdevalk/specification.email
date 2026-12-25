// @ts-check
import { defineConfig } from "astro/config";
import seoGraph from "@jdevalk/astro-seo-graph/integration";

const SITE = "https://specification.email";

export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  integrations: [
    seoGraph({
      validateH1: true,
      validateUniqueMetadata: true,
      validateImageAlt: true,
      validateMetadataLength: true,
      validateInternalLinks: true,
    }),
  ],
  server: { port: 31337, host: true },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
      defaultColor: false,
      wrap: true,
    },
  },
  build: { inlineStylesheets: "auto" },
});
