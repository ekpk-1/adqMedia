"use client";

import { Analytics } from "@vercel/analytics/next";
import { skipStudio } from "@/lib/analytics";

/** Cookieless page views. A client component because the layout can't pass it a function. */
export function SiteAnalytics() {
    return <Analytics beforeSend={skipStudio} />;
}
