import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://examoapp.vercel.app";
const description =
  "Prepare for university exams with a realistic study planner. Organize courses, plan revision, practice active recall and track your progress in Examo.";

export const metadata: Metadata = {
  title: {
    default: "Examo | University Exam Study Planner",
    template: "%s | Examo",
  },
  applicationName: "Examo",
  category: "education",
  description,
  keywords: [
    "university exam preparation",
    "study planner",
    "revision plan",
    "active recall",
    "study progress",
  ],
  metadataBase: new URL(siteUrl),
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Examo | University Exam Study Planner",
    description,
    url: siteUrl,
    siteName: "Examo",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Examo helps university students plan, practice and track exam preparation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Examo | University Exam Study Planner",
    description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#4057ff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("examo-theme")==="dark"){document.documentElement.classList.add("dark")}}catch{}',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
