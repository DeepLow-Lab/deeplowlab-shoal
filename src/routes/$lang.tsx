import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { getPreferredLocale, isLocale } from "@/i18n/detect";

export const Route = createFileRoute("/$lang")({
  beforeLoad: async ({ params, location }) => {
    if (isLocale(params.lang)) return;

    const locale = await getPreferredLocale();
    const suffix = location.pathname.split("/").filter(Boolean).slice(1).join("/");

    throw redirect({
      to: suffix ? `/${locale}/${suffix}` : `/${locale}`,
      replace: true,
      statusCode: 302,
      hash: location.hash,
    });
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  return <Outlet />;
}
