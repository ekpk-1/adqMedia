"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * The visitor's path, for the 404 page. Next prerenders that page once, with the
 * pathname "/_not-found", so this stays empty until hydration is done.
 */
export function VisitedPath() {
    const pathname = usePathname();
    const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
    return hydrated ? pathname : "";
}
