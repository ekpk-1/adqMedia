"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

const CHOICES = [
    { id: "old", label: "Old copy" },
    { id: "new", label: "New copy" },
];

/** Local review tool. The layout only renders it when the copy preview is on. */
export function CopySwitch({ cookieName, showing }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();

    const choose = (id) => {
        document.cookie = `${cookieName}=${id}; path=/; max-age=2592000; samesite=lax`;
        startTransition(() => router.refresh());
    };

    return (
        <div
            role="group"
            aria-label="Compare copy"
            aria-busy={pending}
            className="fixed bottom-24 left-5 z-[70] flex rounded-full border border-line bg-surface p-1 text-text md:left-10"
        >
            {CHOICES.map((choice) => (
                <button
                    key={choice.id}
                    type="button"
                    aria-pressed={showing === choice.id}
                    onClick={() => choose(choice.id)}
                    className={`rounded-full px-4 py-2 text-[14px] font-medium leading-5 ${
                        showing === choice.id ? "bg-text text-background" : "text-text-muted hover:text-text"
                    }`}
                >
                    {choice.label}
                </button>
            ))}
        </div>
    );
}
