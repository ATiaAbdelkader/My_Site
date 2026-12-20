import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for Abdelkader Atia's portfolio website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">Terms of Use</h1>
      <div className="space-y-4 text-sm leading-relaxed opacity-90">
        <p>
          This website presents the research, publications, and projects of
          Abdelkader Atia. By using it, you agree to these terms.
        </p>
        <h2 className="text-lg font-semibold pt-4">Content</h2>
        <p>
          Publication summaries link to the publisher or indexing service for
          the authoritative version. Content on this site is provided for
          information and academic networking; it is not professional advice
          for your specific farm, flock, or business decisions.
        </p>
        <h2 className="text-lg font-semibold pt-4">Acceptable use</h2>
        <p>
          Do not misuse the contact form, booking calendar, chatbot, or admin
          area, attempt to gain unauthorized access, or submit automated spam.
          Rate limits and other protections are in place.
        </p>
        <h2 className="text-lg font-semibold pt-4">External links</h2>
        <p>
          Links to ResearchGate, ORCID, LinkedIn, publishers, and project
          sites are provided for convenience; their content and policies are
          their own.
        </p>
        <h2 className="text-lg font-semibold pt-4">Contact</h2>
        <p>
          Questions about these terms:{" "}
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
