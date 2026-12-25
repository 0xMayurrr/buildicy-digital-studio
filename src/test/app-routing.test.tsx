import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const CORPORATE_ROUTES = [
  "/",
  "/founders",
  "/verticals/ai-growth-systems",
  "/verticals/custom-software",
  "/verticals/edutech",
  "/verticals/dedicated-teams",
  "/work",
  "/insights",
  "/contact",
  "/locations",
  "/locations/coimbatore",
  "/locations/bengaluru",
  "/admin",
];

describe("App routing", () => {
  it.each(CORPORATE_ROUTES)(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      const router = createRouter({
        routeTree,
        context: { queryClient: new QueryClient() },
      });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});
