import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BookPageClient } from "@/components/BookPageClient";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule a personalized Vedic astrology, Kundli analysis, marriage matching, or Vastu consultation with Rameshbhai Shastri.",
};

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-[#CFC5B1]">
          Loading consultation form...
        </div>
      }
    >
      <BookPageClient />
    </Suspense>
  );
}
