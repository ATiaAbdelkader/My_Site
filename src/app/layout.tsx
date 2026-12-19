import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/language-context";
import { orcidId, googleScholarId } from "@/data/academic-profiles";
import { SITE_URL, SITE_NAME } from "@/lib/site";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: "Abdelkader Atia | PhD Researcher & Agricultural Innovator",
  description:
    "Abdelkader Atia — PhD Researcher, Agricultural Trainer, and Digital Innovation Expert. Specializing in semen quality and sustainable livestock production.",
  keywords: [
    "smart agriculture",
    "PhD researcher",
    "agricultural training",
    "digital innovation",
    "livestock production",
    "Abdelkader Atia",
  ],
  authors: [{ name: "Abdelkader Atia" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Abdelkader Atia | PhD Researcher & Agricultural Innovator",
    description:
      "Professional specializing in scientific research, training, and digital innovation in agriculture",
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_US',
    alternateLocale: ['ar_DZ', 'fr_FR'],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelkader Atia | PhD Researcher & Agricultural Innovator",
    description:
      "Professional specializing in scientific research, training, and digital innovation in agriculture",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data for Person schema
  // Helps Google Scholar and search engines discover academic profiles
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abdelkader Atia",
    jobTitle: "PhD Researcher & Agricultural Innovator",
    description:
      "PhD Researcher specializing in animal sciences, semen quality, and sustainable livestock production",
    url: SITE_URL,
    identifier: {
      "@type": "PropertyValue",
      name: "ORCID iD",
      value: orcidId,
    },
    sameAs: [
      `https://orcid.org/${orcidId}`,
      `https://scholar.google.com/citations?user=${googleScholarId}`,
      "https://www.linkedin.com/in/abdelkaderatia/",
      "https://www.researchgate.net/profile/Atia-Abdelkader?ev=hdr_xprf",
      "https://github.com/ATiaAbdelkader",
    ],
    knowsAbout: [
      "Animal Sciences",
      "Semen Quality",
      "Livestock Production",
      "Sustainable Agriculture",
      "Digital Agriculture",
      "Agricultural Training",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body
        className={`${cairo.variable} antialiased bg-background text-foreground`}
        style={{ fontFamily: "'Cairo', sans-serif" }}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
