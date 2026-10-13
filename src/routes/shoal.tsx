import { createFileRoute, redirect } from "@tanstack/react-router";

import { getPreferredLocale } from "@/i18n/detect";

export const Route = createFileRoute("/shoal")({
  beforeLoad: async ({ location }) => {
    const locale = await getPreferredLocale();

    throw redirect({
      to: `/${locale}/shoal`,
      replace: true,
      statusCode: 302,
      hash: location.hash,
    });
  },
  component: () => null,
});
