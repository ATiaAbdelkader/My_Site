import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Abdelkader Atia's portfolio website handles contact, booking, and analytics data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="space-y-4 text-sm leading-relaxed opacity-90">
        <p>
          This is the personal portfolio website of Abdelkader Atia, PhD
          researcher at the University of El Oued, Algeria. This page explains
          what data the site collects and why.
        </p>
        <h2 className="text-lg font-semibold pt-4">Data you send</h2>
        <p>
          If you use the contact form or booking calendar, the site stores the
          name, email address, and message or booking details you submit, so
          Abdelkader can reply to you. This data is not sold or shared with
          third parties for marketing.
        </p>
        <h2 className="text-lg font-semibold pt-4">Chatbot</h2>
        <p>
          Messages sent to the site chatbot are processed to generate a reply
          and may be logged to improve answers. Please do not share sensitive
          personal information with the chatbot.
        </p>
        <h2 className="text-lg font-semibold pt-4">Analytics and cookies</h2>
        <p>
          The site may record basic, aggregated visit statistics (pages
          viewed, approximate region, device type) to understand which content
          is useful. Theme and language preferences are stored locally in your
          browser.
        </p>
        <h2 className="text-lg font-semibold pt-4">Your rights</h2>
        <p>
          To ask what data about you is stored, or to have it corrected or
          deleted, contact{" "}
          <a className="underline" href="mailto:atia.abdelkader@gmail.com">
            atia.abdelkader@gmail.com
          </a>
          .
        </p>
        <p className="pt-4">
          <Link className="inline-flex items-center min-h-[44px] underline" href="/">
            ← Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
